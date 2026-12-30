#!/usr/bin/env node
// End-to-end check of the assembled portfolio: the hub at the root plus all ten
// project sites under their subpaths. Serves a local directory on an ephemeral
// port (default .deploy/site) or checks a deployed base URL.
//
//   node scripts/verify-site.mjs [--root <dir>] [--url <base>] [--shots]
//
// For every page it asserts: successful document + assets, every same-origin
// request stays inside the site's own subpath, the app boots (title, live
// canvas, rendered copy), and no console errors / exceptions occur. Hardware
// Edge only; refuses to run without a hardware GPU.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser, saveShot, sleep, GPU_VERIFY_SCRIPT } from './lib/cdp.mjs';
import { startStaticServer } from './lib/static-server.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const hubDir = path.resolve(here, '..');
const args = process.argv.slice(2);
const argValue = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : '';
};
const wantShots = args.includes('--shots');
const shotsDir = path.join(hubDir, 'shots', 'site');
const rootArg = argValue('--root');
const urlArg = argValue('--url');

const SITES = [
  { slug: 'astrarium', title: /^Astrarium\b/, keyword: /Astrarium/i, loader: true, bootTimeout: 150000, settle: 2500 },
  { slug: 'vesper', title: /^Vesper\b/, keyword: /Vesper/i, loader: true, bootTimeout: 150000, settle: 2500 },
  { slug: 'atelier-lune', title: /^Atelier Lune\b/, keyword: /Atelier Lune/i, bootTimeout: 45000, settle: 1400 },
  { slug: 'meridian', title: /^Meridian\b/, keyword: /Meridian/i, bootTimeout: 45000, settle: 1400 },
  { slug: 'lantern-quarter', title: /^Lantern Quarter\b/, keyword: /Lantern Quarter/i, bootTimeout: 45000, settle: 1400 },
  { slug: 'vela-house', title: /^Vela House\b/, keyword: /Vela House/i, bootTimeout: 45000, settle: 1800 },
  { slug: 'tidefall', title: /^Tidefall\b/, keyword: /Tidefall|Tide fall/i, bootTimeout: 45000, settle: 1800 },
  { slug: 'solara', title: /^Solara\b/, keyword: /Solara/i, bootTimeout: 45000, settle: 1800 },
  { slug: 'glyph-room', title: /^Glyph Room\b/, keyword: /Glyph Room/i, bootTimeout: 45000, settle: 1400 },
  { slug: 'rain-tree-meadow', title: /^Samanea saman\b/, keyword: /Samanea|rain tree/i, bootTimeout: 45000, settle: 1800 },
];

const results = [];
let failed = 0;
function check(name, cond, detail = '') {
  const ok = Boolean(cond);
  if (!ok) failed += 1;
  results.push({ ok, name });
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail ? `  ->  ${detail}` : ''}`);
  return ok;
}

let server = null;
let baseUrl = urlArg;
if (!baseUrl) {
  const root = rootArg ? path.resolve(rootArg) : path.join(hubDir, '.deploy', 'site');
  if (!fs.existsSync(path.join(root, 'index.html'))) {
    console.error(`No assembled site at ${root}. Run the deploy assembly first or pass --root.`);
    process.exit(2);
  }
  server = await startStaticServer(root, 0);
  baseUrl = server.url;
}
if (!baseUrl.endsWith('/')) baseUrl += '/';
const origin = new URL(baseUrl).origin;
console.log(`Verifying assembled site at ${baseUrl} (${urlArg ? 'remote' : 'local'})`);

const browser = await launchBrowser({ port: 9442, width: 1440, height: 900 });
try {
  const gpu = await browser.page.evaluate(GPU_VERIFY_SCRIPT);
  if (!gpu.ok || gpu.software) {
    console.log(`Refusing to verify: hardware GPU not available (${JSON.stringify(gpu)})`);
    await browser.close();
    if (server) await server.close();
    process.exit(2);
  }
  console.log(`GPU: ${gpu.renderer}`);

  // ------------------------------------------------------------------- hub
  console.log('\n[root] the hub');
  const hubPage = browser.page;
  await hubPage.navigate(baseUrl);
  const hubStage = await hubPage.waitFor(
    `(() => { const s = document.getElementById('app')?.dataset.stage; return s && s !== 'loading' ? s : ''; })()`,
    { timeoutMs: 45000, label: 'hub stage' },
  );
  await sleep(1200);
  const hub = await hubPage.evaluate(`(() => {
    const app = document.getElementById('app');
    return { stage: app.dataset.stage, active: app.dataset.active, renderer: app.dataset.renderer || '', entries: document.querySelectorAll('.entry').length, links: [...document.querySelectorAll('.entry__actions a.text-link--strong')].map((a) => a.href), sw: document.documentElement.scrollWidth, iw: window.innerWidth, stats: window.__hubSceneStats ? { calls: window.__hubSceneStats.calls, tris: window.__hubSceneStats.triangles, frames: window.__hubSceneStats.frames } : null };
  })()`);
  check('hub boots its live File Cabinet at the domain root', hubStage === 'live' && hub.stage === 'live', JSON.stringify({ hubStage, stage: hub.stage }));
  check('hub renderer is a hardware GPU', !/swiftshader|software|warp|llvmpipe/i.test(hub.renderer) && hub.renderer.length > 8, hub.renderer);
  check('hub shows the 10 entries and no horizontal overflow', hub.entries === 10 && hub.sw === hub.iw, JSON.stringify(hub));
  check('hub scene is drawing geometry', hub.stats && hub.stats.calls > 10 && hub.stats.tris > 10000, JSON.stringify(hub.stats));
  const expectedLinks = SITES.map((s) => `${origin}/${s.slug}/`);
  check('catalogue live links resolve to the ten subpaths', JSON.stringify(hub.links) === JSON.stringify(expectedLinks), JSON.stringify(hub.links));
  const hubBadResponses = hubPage.responses.filter((r) => r.url.startsWith(origin) && r.status >= 400);
  check('hub root request and assets all return < 400', hubBadResponses.length === 0, JSON.stringify(hubBadResponses.slice(0, 3)));
  check('hub has no console errors', hubPage.errors().length === 0, hubPage.errors().slice(0, 3).join(' | '));
  if (wantShots) saveShot(await hubPage.screenshot(), path.join(shotsDir, 'hub-root.png'));

  // ---------------------------------------------------------------- sites
  for (const site of SITES) {
    console.log(`\n[${site.slug}] /${site.slug}/`);
    const page = await browser.newPage({ width: 1440, height: 900 });
    const url = `${baseUrl}${site.slug}/`;
    const started = Date.now();
    let navError = '';
    try {
      await page.navigate(url);
    } catch (err) {
      navError = err instanceof Error ? err.message : String(err);
    }
    check('document loads', !navError, navError);
    if (navError) continue;

    const readyExpr = site.loader
      ? `(() => { const c = document.querySelector('canvas'); const loader = document.querySelector('[data-testid="loader"]'); return !!c && c.width > 100 && c.height > 100 && !loader; })()`
      : `(() => { const c = document.querySelector('canvas'); return !!c && c.width > 100 && c.height > 100; })()`;
    let ready = true;
    let readyErr = '';
    try {
      await page.waitFor(readyExpr, { timeoutMs: site.bootTimeout, intervalMs: 300, label: `${site.slug} boot` });
    } catch (err) {
      ready = false;
      readyErr = err instanceof Error ? err.message : String(err);
    }
    await sleep(site.settle);
    const bootMs = Date.now() - started;

    const info = await page.evaluate(`(() => {
      const c = document.querySelector('canvas');
      const text = (document.body.innerText || '').replace(/\\s+/g, ' ').trim();
      return { title: document.title, canvases: document.querySelectorAll('canvas').length, canvasSize: c ? [c.width, c.height] : null, textLen: text.length, text: text.slice(0, 260), scripts: document.scripts.length };
    })()`);
    const sameOrigin = page.responses.filter((r) => r.url.startsWith(origin));
    const bad = sameOrigin.filter((r) => r.status >= 400).map((r) => `${r.status} ${new URL(r.url).pathname}`);
    const outside = sameOrigin
      .filter((r) => {
        const p = new URL(r.url).pathname;
        return !p.startsWith(`/${site.slug}/`) && p !== `/${site.slug}`;
      })
      .map((r) => `${r.status} ${new URL(r.url).pathname}`);
    const failedReqs = page.failedRequests.map((f) => `${f.errorText}:${f.type}`);
    const errors = page.errors();

    check(`app fully boots and leaves its loader (${(bootMs / 1000).toFixed(1)} s)`, ready, readyErr);
    check('title matches the project', site.title.test(info.title), info.title);
    check('live canvas is rendering', info.canvases >= 1 && info.canvasSize && info.canvasSize[0] > 100 && info.canvasSize[1] > 100, JSON.stringify(info.canvasSize));
    check('rendered copy is present', info.textLen > 300 && site.keyword.test(info.text), `len=${info.textLen} text="${info.text.slice(0, 80)}"`);
    check(`all ${sameOrigin.length} same-origin responses return < 400`, bad.length === 0 && sameOrigin.length > 0, JSON.stringify(bad.slice(0, 4)));
    check('every request stays inside the subpath (base-safe)', outside.length === 0, JSON.stringify(outside.slice(0, 4)));
    check('no failed network requests', failedReqs.length === 0, JSON.stringify(failedReqs.slice(0, 3)));
    check('no console errors or exceptions', errors.length === 0, errors.slice(0, 3).join(' | '));
    if (wantShots) {
      saveShot(await page.screenshot(), path.join(shotsDir, `${site.slug}.png`));
    }
  }
} catch (err) {
  failed += 1;
  console.error(`\nVerification aborted: ${err instanceof Error ? err.message : String(err)}`);
} finally {
  await browser.close();
  if (server) await server.close();
}

const passed = results.filter((r) => r.ok).length;
console.log(`\n${failed === 0 ? 'OK' : 'FAILED'} — ${passed}/${results.length} assembled-site checks passed`);
process.exit(failed === 0 ? 0 : 1);
