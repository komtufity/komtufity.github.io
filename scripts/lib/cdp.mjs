// Minimal raw CDP harness for the portfolio hub and its plate capture/verification
// scripts. No Playwright/Puppeteer: just the Chrome DevTools Protocol over Node's
// built-in WebSocket. Hardware GPU flags only — never software WebGL.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

export const EDGE =
  process.env.EDGE_PATH ||
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForJson(url, timeoutMs = 20000) {
  const started = Date.now();
  let lastErr = null;
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (err) {
      lastErr = err;
    }
    await sleep(160);
  }
  throw new Error(`Timed out waiting for ${url}: ${lastErr instanceof Error ? lastErr.message : 'no response'}`);
}

class CDPConnection {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.handlers = new Map();
    this.closed = false;
  }
  async open() {
    await new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      ws.addEventListener('open', () => resolve());
      ws.addEventListener('error', (e) => reject(new Error(`WebSocket error: ${e?.message || 'unknown'}`)));
      ws.addEventListener('close', () => {
        this.closed = true;
        for (const { reject: rej } of this.pending.values()) rej(new Error('CDP socket closed'));
        this.pending.clear();
      });
      ws.addEventListener('message', (ev) => {
        let msg;
        try {
          msg = JSON.parse(typeof ev.data === 'string' ? ev.data : String(ev.data));
        } catch {
          return;
        }
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(`${msg.error.message}${msg.error.data ? ` (${msg.error.data})` : ''}`));
          else res(msg.result);
          return;
        }
        if (msg.method) {
          const list = this.handlers.get(msg.method);
          if (list) for (const fn of list) fn(msg.params, msg.sessionId);
        }
      });
    });
    return this;
  }
  on(method, fn) {
    if (!this.handlers.has(method)) this.handlers.set(method, []);
    this.handlers.get(method).push(fn);
  }
  send(method, params = {}, sessionId = undefined) {
    if (this.closed) return Promise.reject(new Error(`CDP closed before ${method}`));
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      const message = { id, method, params };
      if (sessionId) message.sessionId = sessionId;
      this.ws.send(JSON.stringify(message));
    });
  }
  close() {
    try {
      this.ws?.close();
    } catch {
      // ignore
    }
    this.closed = true;
  }
}

export const GPU_VERIFY_SCRIPT = `(() => {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true, antialias: false });
    if (!gl) return { ok: false, renderer: 'none', reason: 'no webgl2 context with failIfMajorPerformanceCaveat' };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER));
    const vendor = ext ? String(gl.getParameter(ext.UNMASKED_VENDOR_WEBGL)) : String(gl.getParameter(gl.VENDOR));
    const bad = /(swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic|warp|mesa offscreen|angle \\(google)/i.test(renderer + ' ' + vendor);
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return { ok: !bad, renderer, vendor, software: bad };
  } catch (err) {
    return { ok: false, renderer: 'error', reason: String(err) };
  }
})()`;

export async function launchBrowser(options = {}) {
  const {
    width = 1440,
    height = 900,
    deviceScaleFactor = 1,
    mobile = false,
    extraArgs = [],
    preloadScript = null,
    url = 'about:blank',
    port = 9430,
    profilePrefix = 'hub-edge-',
    headless = true,
  } = options;

  const userDataDir = mkdtempSync(path.join(tmpdir(), profilePrefix));
  const args = [
    ...(headless ? ['--headless=new'] : []),
    `--remote-debugging-port=${port}`,
    '--remote-allow-origins=*',
    '--use-angle=d3d11',
    '--enable-gpu',
    '--ignore-gpu-blocklist',
    '--enable-gpu-rasterization',
    '--force_high_performance_gpu',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-sync',
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--mute-audio',
    `--window-size=${width},${height}`,
    `--user-data-dir=${userDataDir}`,
    ...extraArgs,
    'about:blank',
  ];

  const proc = spawn(EDGE, args, { stdio: 'ignore', windowsHide: true });
  proc.on('error', () => {});

  let version;
  try {
    version = await waitForJson(`http://127.0.0.1:${port}/json/version`, 25000);
  } catch (err) {
    try {
      proc.kill();
    } catch {
      // ignore
    }
    throw err;
  }

  const browserConn = await new CDPConnection(version.webSocketDebuggerUrl).open();
  const { targetId } = await browserConn.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await browserConn.send('Target.attachToTarget', { targetId, flatten: true });
  const page = new PageSession(browserConn, sessionId);

  await page.send('Page.enable');
  await page.send('Runtime.enable');
  await page.send('Log.enable');
  await page.send('Network.enable');
  await page.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile });
  if (preloadScript) {
    await page.send('Page.addScriptToEvaluateOnNewDocument', { source: preloadScript });
  }

  const browser = {
    proc,
    userDataDir,
    port,
    version,
    browserConn,
    page,
    async newPage(opts = {}) {
      const { width: w = width, height: h = height, deviceScaleFactor: dsf = 1, mobile: m = false, preloadScript: pre = null, url: u = 'about:blank' } = opts;
      const { targetId: tid } = await browserConn.send('Target.createTarget', { url: 'about:blank' });
      const { sessionId: sid } = await browserConn.send('Target.attachToTarget', { targetId: tid, flatten: true });
      const p = new PageSession(browserConn, sid);
      await p.send('Page.enable');
      await p.send('Runtime.enable');
      await p.send('Log.enable');
      await p.send('Network.enable');
      await p.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dsf, mobile: m });
      if (pre) await p.send('Page.addScriptToEvaluateOnNewDocument', { source: pre });
      if (u && u !== 'about:blank') await p.navigate(u);
      return p;
    },
    async close() {
      page.dispose();
      try {
        await Promise.race([browserConn.send('Browser.close'), sleep(1500)]);
      } catch {
        // ignore
      }
      browserConn.close();
      try {
        proc.kill();
      } catch {
        // ignore
      }
      await sleep(400);
      for (let i = 0; i < 8; i++) {
        try {
          if (existsSync(userDataDir)) rmSync(userDataDir, { recursive: true, force: true });
          break;
        } catch {
          await sleep(300);
        }
      }
    },
  };

  if (url && url !== 'about:blank') await page.navigate(url);
  return browser;
}

class PageSession {
  constructor(conn, sessionId) {
    this.conn = conn;
    this.sessionId = sessionId;
    this.console = [];
    this.exceptions = [];
    this.logEntries = [];
    this.requests = [];
    this.responses = [];
    this.failedRequests = [];

    conn.on('Runtime.consoleAPICalled', (params, evSession) => {
      if (evSession !== sessionId) return;
      this.console.push({
        type: params.type,
        text: params.args.map((a) => (a.value !== undefined ? String(a.value) : a.description || a.type)).join(' '),
        ts: params.timestamp,
      });
    });
    conn.on('Runtime.exceptionThrown', (params, evSession) => {
      if (evSession !== sessionId) return;
      const d = params.exceptionDetails;
      this.exceptions.push({
        text: d.text,
        description: d.exception?.description || '',
        url: d.url,
        line: d.lineNumber,
        stack: d.stackTrace?.callFrames?.slice(0, 4).map((f) => `${f.functionName}@${f.url}:${f.lineNumber + 1}`) || [],
      });
    });
    conn.on('Log.entryAdded', (params, evSession) => {
      if (evSession !== undefined && evSession !== sessionId) return;
      this.logEntries.push({ level: params.entry.level, text: params.entry.text, source: params.entry.source });
    });
    conn.on('Network.requestWillBeSent', (params, evSession) => {
      if (evSession !== sessionId) return;
      this.requests.push({ url: params.request.url, method: params.request.method, type: params.type });
    });
    conn.on('Network.responseReceived', (params, evSession) => {
      if (evSession !== sessionId) return;
      this.responses.push({ url: params.response.url, status: params.response.status });
    });
    conn.on('Network.loadingFailed', (params, evSession) => {
      if (evSession !== sessionId) return;
      this.failedRequests.push({ error: params.errorText, type: params.type });
    });
  }

  send(method, params = {}) {
    return this.conn.send(method, params, this.sessionId);
  }

  dispose() {
    this._disposed = true;
  }

  async navigate(url, { waitForLoad = true } = {}) {
    const loaded = waitForLoad ? this.waitEvent('Page.loadEventFired', 45000) : Promise.resolve();
    await this.send('Page.navigate', { url });
    await loaded;
    await this.send('Page.bringToFront').catch(() => {});
  }

  waitEvent(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timed out waiting for event ${method}`)), timeoutMs);
      const handler = (params, evSession) => {
        if (evSession !== undefined && evSession !== this.sessionId) return;
        clearTimeout(timer);
        const list = this.conn.handlers.get(method);
        if (list) {
          const idx = list.indexOf(handler);
          if (idx >= 0) list.splice(idx, 1);
        }
        resolve(params);
      };
      this.conn.on(method, handler);
    });
  }

  async evaluate(expression, { awaitPromise = true, returnByValue = true } = {}) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise,
      returnByValue,
      userGesture: true,
    });
    if (res.exceptionDetails) {
      const d = res.exceptionDetails;
      throw new Error(`evaluate failed: ${d.text} ${d.exception?.description || ''}`);
    }
    return returnByValue ? res.result?.value : res.result;
  }

  async waitFor(expression, { timeoutMs = 20000, intervalMs = 150, label = expression } = {}) {
    const started = Date.now();
    let last;
    while (Date.now() - started < timeoutMs) {
      try {
        last = await this.evaluate(expression);
        if (last) return last;
      } catch (err) {
        last = String(err);
      }
      await sleep(intervalMs);
    }
    throw new Error(`waitFor timed out (${label}). Last value: ${typeof last === 'string' ? last : JSON.stringify(last)}`);
  }

  async setViewport({ width, height, deviceScaleFactor = 1, mobile = false }) {
    await this.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile });
    await sleep(500);
  }

  async mouseMove(x, y, steps = 6) {
    for (let i = 1; i <= steps; i++) {
      await this.send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: (x * i) / steps + 1 * (1 - i / steps),
        y: (y * i) / steps + 1 * (1 - i / steps),
        button: 'none',
        pointerType: 'mouse',
      });
      await sleep(18);
    }
  }

  async mouseClick(x, y, { button = 'left', clickCount = 1, move = true } = {}) {
    if (move) await this.mouseMove(x, y, 4);
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button, clickCount, pointerType: 'mouse' });
    await sleep(40);
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button, clickCount, pointerType: 'mouse' });
    await sleep(100);
  }

  async drag(x1, y1, x2, y2, steps = 10) {
    await this.mouseMove(x1, y1, 3);
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: x1, y: y1, button: 'left', clickCount: 1, pointerType: 'mouse' });
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t, button: 'left', buttons: 1, pointerType: 'mouse' });
      await sleep(20);
    }
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x2, y: y2, button: 'left', clickCount: 1, pointerType: 'mouse' });
    await sleep(120);
  }

  async key(key, { code = '', windowsVirtualKeyCode = 0, text = '', modifiers = 0 } = {}) {
    const base = { key, code: code || key, windowsVirtualKeyCode, nativeVirtualKeyCode: windowsVirtualKeyCode, modifiers };
    const down = { ...base, type: text ? 'keyDown' : 'rawKeyDown', ...(text ? { text } : {}) };
    await this.send('Input.dispatchKeyEvent', down);
    await this.send('Input.dispatchKeyEvent', { ...base, type: 'keyUp' });
    await sleep(80);
  }

  async screenshot({ format = 'png', quality } = {}) {
    const params = { format, captureBeyondViewport: false, fromSurface: true };
    if (quality !== undefined) params.quality = quality;
    const res = await this.send('Page.captureScreenshot', params);
    return Buffer.from(res.data, 'base64');
  }

  errors() {
    const errs = [];
    for (const c of this.console) if (c.type === 'error') errs.push(`console.error: ${c.text}`);
    for (const e of this.exceptions) errs.push(`exception: ${e.text} ${e.description} @${e.url}:${(e.line ?? 0) + 1}`);
    for (const l of this.logEntries) if (l.level === 'error') errs.push(`log.${l.source}: ${l.text}`);
    return errs;
  }

  warnings() {
    const out = [];
    for (const c of this.console) if (c.type === 'warning' || c.type === 'warn') out.push(`console.warn: ${c.text}`);
    return out;
  }
}

export function saveShot(buffer, file) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, buffer);
}
