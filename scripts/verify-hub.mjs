#!/usr/bin/env node
// Verifies the built portfolio hub in hardware-accelerated Edge (never software
// WebGL). Local by default: serves ./dist on an ephemeral port. Set HUB_URL to
// verify a deployed copy instead (e.g. HUB_URL=https://komtufity.github.io/).
//
//   node scripts/verify-hub.mjs [--shots]
//
// Checks: live 3D stage + renderer, content counts, selection via tabs / arrows /
// keyboard / drag / filed-folder click / open folder + drawer click, live-link
// activation, preview sheet flows
// (open, next, thumbnails, Escape, backdrop, focus return), reduced motion,
// WebGL-unavailable fallback, and mobile layout at 390 px and 320 px.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser, saveShot, sleep, GPU_VERIFY_SCRIPT } from './lib/cdp.mjs';
import { startStaticServer } from './lib/static-server.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const hubDir = path.resolve(here, '..');
const shotsDir = path.join(hubDir, 'shots', 'verify');
const wantShots = process.argv.includes('--shots') || process.env.HUB_SHOTS === '1';
const remoteUrl = process.env.HUB_URL || '';
const SLUGS = [
  'astrarium',
  'vesper',
  'atelier-lune',
  'meridian',
  'lantern-quarter',
  'vela-house',
  'tidefall',
  'solara',
  'glyph-room',
  'rain-tree-meadow',
];
const TITLES = [
  'Astrarium',
  'Vesper',
  'Atelier Lune',
  'Meridian',
  'Lantern Quarter',
  'Vela House',
  'Tidefall',
  'Solara',
  'Glyph Room',
  'Rain Tree Meadow',
];

const results = [];
let failed = 0;
function check(name, cond, detail = '') {
  const ok = Boolean(cond);
  if (!ok) failed += 1;
  results.push({ ok, name, detail });
  console.log(`${ok ? '  PASS' : '  FAIL'}  ${name}${detail && !ok ? `  ->  ${detail}` : ''}`);
  return ok;
}
function section(title) {
  console.log(`\n${title}`);
}
function eq(actual, expected) {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

// Intercepts programmatic anchor clicks so "open live site" can be asserted
// without spawning tabs. Only used inside the verification browser.
const LINKS_INTERCEPT = `(() => {
  window.__openCalls = [];
  HTMLAnchorElement.prototype.click = function () {
    window.__openCalls.push({ href: this.getAttribute('href'), target: this.target || '', rel: this.rel || '' });
  };
})();`;

// Simulates a reader without WebGL: every webgl context request returns null.
const NO_WEBGL = `(() => {
  const orig = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    if (typeof type === 'string' && type.toLowerCase().includes('webgl')) return null;
    return orig.call(this, type, ...rest);
  };
})();`;

const readDataset = (page) => page.evaluate(`({ ...document.getElementById('app').dataset })`);
const appState = (page) =>
  page.evaluate(`(() => {
    const app = document.getElementById('app');
    const s = window.__hubSceneStats || null;
    return {
      stage: app.dataset.stage || '', active: app.dataset.active || '', project: app.dataset.project || '',
      title: document.querySelector('[data-current-title]')?.textContent || '',
      stats: s ? { frames: s.frames, fps: s.fps, settled: s.settled, open: s.open, lift: s.lift, activeIndex: s.activeIndex, triangles: s.triangles, calls: s.calls, pixels: s.pixels, dpr: s.dpr } : null,
      pressed: document.querySelector('.desk__tab[aria-pressed="true"]')?.textContent || '',
      calls: (window.__openCalls || []).slice(),
    };
  })()`);
const scenePosition = async (page, expected, timeoutMs = 5000) => {
  try {
    await page.waitFor(
      `(() => { const s = window.__hubSceneStats; return !!s && s.activeIndex === ${expected} && s.settled === true; })()`,
      { timeoutMs, intervalMs: 100, label: `folder ${expected} settled` },
    );
    return true;
  } catch {
    return false;
  }
};
const rectOf = (page, selector) =>
  page.evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return null;
    el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 };
  })()`);
const clickSelector = async (page, selector, settle = 350) => {
  const r = await rectOf(page, selector);
  if (!r) throw new Error(`clickSelector: missing ${selector}`);
  await sleep(120);
  await page.mouseClick(r.cx, r.cy);
  await sleep(settle);
  return r;
};
const pressEscape = async (page) => {
  await page.key('Escape', { code: 'Escape', windowsVirtualKeyCode: 27 });
  await sleep(350);
};

let server = null;
let baseUrl = remoteUrl;
if (!baseUrl) {
  server = await startStaticServer(path.join(hubDir, 'dist'), 0);
  baseUrl = server.url;
}
if (!baseUrl.endsWith('/')) baseUrl += '/';
console.log(`Verifying ${baseUrl} (${remoteUrl ? 'remote' : 'local dist'})`);

const browser = await launchBrowser({ port: 9440, width: 1440, height: 900 });
let exitCode = 0;
try {
  // ---------------------------------------------------------------- hardware
  section('Hardware GPU');
  const gpu = await browser.page.evaluate(GPU_VERIFY_SCRIPT);
  console.log(`  renderer: ${gpu.renderer}`);
  if (!check('hardware-accelerated WebGL2 is active (not software)', gpu.ok && !gpu.software, JSON.stringify(gpu))) {
    throw new Error('Refusing to verify without a hardware GPU.');
  }

  const shot = async (page, name) => {
    if (!wantShots) return;
    saveShot(await page.screenshot(), path.join(shotsDir, `${name}.png`));
  };

  // ------------------------------------------------------------ desktop page
  section('Desktop 1440 x 900 — live File Cabinet');
  const page = browser.page;
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: LINKS_INTERCEPT });
  await page.navigate(baseUrl);
  const stage = await page.waitFor(
    `(() => { const s = document.getElementById('app')?.dataset.stage; return s === 'live' || s === 'fallback' ? s : ''; })()`,
    { timeoutMs: 40000, label: 'desk stage' },
  );
  check('stage reaches live', stage === 'live', `stage=${stage}`);
  await sleep(1400);

  let st = await appState(page);
  let ds = await readDataset(page);
  check('initial project is 01 Astrarium', st.active === '0' && st.project === 'astrarium' && st.title === 'Astrarium');
  check('renderer is hardware ANGLE D3D11', /ANGLE \(NVIDIA|ANGLE \(AMD|ANGLE \(Intel/i.test(ds.renderer || '') && !/swiftshader|software|warp/i.test(ds.renderer || ''), ds.renderer);
  check('quality tier is high at 1440 px', ds.quality === 'high', ds.quality);
  const liveInfo = await page.evaluate(`(() => {
    const c = document.querySelector('.desk__canvas'); const s = window.__hubSceneStats;
    return { canvas: !!c, w: c?.width || 0, h: c?.height || 0, dpr: s?.dpr || 0, frames: s?.frames || 0, fps: s?.fps || 0, tris: s?.triangles || 0, calls: s?.calls || 0, badge: document.querySelector('[data-badge-text]')?.textContent || '', loadingHidden: !!document.querySelector('[data-loading]')?.hidden, fallbackHidden: !!document.querySelector('[data-fallback]')?.hidden };
  })()`);
  check('WebGL canvas mounted behind the shell', liveInfo.canvas && liveInfo.w > 400 && liveInfo.h > 400, JSON.stringify(liveInfo));
  check('scene renders geometry every frame', liveInfo.frames > 10 && liveInfo.tris > 10000 && liveInfo.calls > 10 && liveInfo.fps >= 20, JSON.stringify(liveInfo));
  check('badge reads Live 3D, loading overlay hidden, fallback hidden', liveInfo.badge === 'Live 3D' && liveInfo.loadingHidden && liveInfo.fallbackHidden, JSON.stringify(liveInfo));
  const firstStats = st.stats;
  check('initial folder 01 is lifted out of the open drawer', firstStats && firstStats.settled === true && firstStats.open === 1 && firstStats.lift === 1, JSON.stringify(firstStats));
  const stageCopy = await page.evaluate(`({ heading: document.querySelector('#desk-title')?.textContent || '', plate: document.querySelector('.desk__plate')?.textContent || '', label: document.querySelector('[data-viewport]')?.getAttribute('aria-label') || '', nav: [...document.querySelectorAll('.site-nav__link')].map((a) => a.textContent) })`);
  check('stage is titled The File Cabinet with cabinet copy', stageCopy.heading === 'The File Cabinet' && stageCopy.plate === 'Plate I' && /File Cabinet/.test(stageCopy.label) && stageCopy.nav[0] === 'The File Cabinet', JSON.stringify(stageCopy));
  const f0 = liveInfo.frames;
  await sleep(700);
  check('frame counter keeps advancing', (await page.evaluate('window.__hubSceneStats.frames')) > f0 + 10);

  const content = await page.evaluate(`(() => {
    const links = [...document.querySelectorAll('.entry__actions a.text-link--strong')].map((a) => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel }));
    const previews = document.querySelectorAll('.entry [data-preview]').length;
    const entries = document.querySelectorAll('.entry').length;
    const tabs = [...document.querySelectorAll('.desk__tab')].map((b) => b.textContent);
    const imgs = [...document.querySelectorAll('.entry__img--main')].map((i) => i.getAttribute('src'));
    return { links, previews, entries, tabs, imgs, sw: document.documentElement.scrollWidth, iw: window.innerWidth, title: document.title, fonts: { f: document.fonts.check('600 20px "Fraunces Variable"'), s: document.fonts.check('500 16px "Instrument Sans Variable"'), m: document.fonts.check('500 12px "Geist Mono Variable"') }, mailto: document.querySelector('.site-nav__cta')?.getAttribute('href'), github: document.querySelector('.contact-card__links a')?.getAttribute('href') };
  })()`);
  check('10 entries, 10 preview buttons, 10 numbered tabs', content.entries === 10 && content.previews === 10 && eq(content.tabs, ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10']));
  check('catalogue live links target all ten slugs in new tabs', eq(content.links.map((l) => l.href), SLUGS.map((s) => `./${s}/`)) && content.links.every((l) => l.target === '_blank' && l.rel.includes('noopener')));
  check('all ten plate images bound', content.imgs.length === 10 && content.imgs.every((s) => s && /\.webp$/.test(s)));
  check('no horizontal overflow at 1440 px', content.sw === content.iw, `scrollWidth=${content.sw} innerWidth=${content.iw}`);
  check('title, mailto and GitHub links present', /Portfolio Catalogue/.test(content.title) && content.mailto === 'mailto:ftn.rais@gmail.com' && content.github === 'https://github.com/komtufity');
  check('local display fonts loaded', content.fonts.f && content.fonts.s && content.fonts.m, JSON.stringify(content.fonts));
  await page.evaluate('document.fonts.ready');
  await sleep(200);
  check('catalogue images decoded (first four)', await page.evaluate(`(async () => { const imgs = [...document.querySelectorAll('.entry__img--main')].slice(0, 4); for (const i of imgs) { i.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise(r => setTimeout(r, 150)); if (!i.decode) continue; try { await i.decode(); } catch { return false; } } return imgs.every(i => i.naturalWidth > 0); })()`));

  section('Desktop — selection by rail, arrows and keyboard');
  await clickSelector(page, '[data-tab="2"]', 300);
  check('rail tab 03 pulls folder 03 (Atelier Lune)', await scenePosition(page, 2) && eq(await (async () => { st = await appState(page); return [st.active, st.title, st.pressed]; })(), ['2', 'Atelier Lune', '03']), JSON.stringify(st));
  check('rail tab 03 settles with its folder fully presented', st.stats && st.stats.settled && st.stats.open === 1 && st.stats.lift === 1, JSON.stringify(st.stats));
  check('catalogue entry 03 marked current with flag', await page.evaluate(`(() => { const e = document.querySelector('[data-entry="2"]'); return e.classList.contains('is-current') && !e.querySelector('.entry__flag').hidden && document.querySelectorAll('.entry.is-current').length === 1; })()`));
  const heroLink = await page.evaluate(`(() => { const a = document.querySelector('[data-live-link]'); return { href: a.getAttribute('href'), target: a.target, rel: a.rel }; })()`);
  check('hero live link follows selection', heroLink.href === './atelier-lune/' && heroLink.target === '_blank' && heroLink.rel === 'noopener noreferrer', JSON.stringify(heroLink));
  await clickSelector(page, '[data-next]', 300);
  check('next arrow moves to 04 Meridian', await scenePosition(page, 3) && (st = await appState(page)).active === '3' && st.title === 'Meridian');
  await clickSelector(page, '[data-prev]', 300);
  check('previous arrow returns to 03 Atelier Lune', await scenePosition(page, 2) && (st = await appState(page)).active === '2' && st.title === 'Atelier Lune');
  await page.evaluate(`document.querySelector('[data-viewport]').focus()`);
  await page.key('ArrowRight', { code: 'ArrowRight', windowsVirtualKeyCode: 39 });
  check('ArrowRight on viewport moves to 04', await scenePosition(page, 3) && (st = await appState(page)).active === '3');
  await page.key('End', { code: 'End', windowsVirtualKeyCode: 35 });
  check('End jumps to 10 Rain Tree Meadow', await scenePosition(page, 9) && (st = await appState(page)).active === '9' && st.title === 'Rain Tree Meadow');
  await page.key('Home', { code: 'Home', windowsVirtualKeyCode: 36 });
  check('Home returns to 01 Astrarium', await scenePosition(page, 0) && (st = await appState(page)).active === '0' && st.title === 'Astrarium');

  section('Desktop — drag, folder click and open');
  const vp = await rectOf(page, '[data-viewport]');
  await page.evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
  await sleep(350);
  const vpNow = await page.evaluate(`(() => { const r = document.querySelector('[data-viewport]').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, scrollY: window.scrollY }; })()`);
  const vx = (u) => vpNow.x + vpNow.w * u;
  const vy = (v) => vpNow.y + vpNow.h * v;
  check('stage viewport sits in the right column at 1440 px', vp && vp.w > 520 && vp.x > 650, JSON.stringify(vp));
  check('page is at the top before pointer tests', vpNow.scrollY === 0, `scrollY=${vpNow.scrollY}`);
  await page.drag(vx(0.45), vy(0.55), vx(0.45) - 110, vy(0.55), 14);
  await sleep(250);
  st = await appState(page);
  check('dragging left lifts folder 02 Vesper', st.active === '1' && st.title === 'Vesper', JSON.stringify({ active: st.active, title: st.title }));
  check('folder 02 settles fully presented', await scenePosition(page, 1, 7000));
  const vpTop = async () => {
    await page.evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
    await sleep(320);
    return page.evaluate(`(() => { const r = document.querySelector('[data-viewport]').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, scrollY: window.scrollY }; })()`);
  };
  await clickSelector(page, '[data-tab="0"]', 300);
  check('rail returns to 01', await scenePosition(page, 0, 7000) && (st = await appState(page)).active === '0');
  let vr = await vpTop();
  await page.mouseClick(vr.x + vr.w * 0.318, vr.y + vr.h * 0.565);
  await sleep(500);
  st = await appState(page);
  check('clicking the 05 Lantern Quarter tab in the drawer lifts that folder (no open)', st.active === '4' && st.calls.length === 0 && st.title === 'Lantern Quarter', JSON.stringify({ active: st.active, calls: st.calls.length, title: st.title, scrollY: vr.scrollY }));
  check('folder 05 settles fully presented', await scenePosition(page, 4, 7000));
  await clickSelector(page, '[data-tab="0"]', 300);
  check('rail returns to 01 for activation', await scenePosition(page, 0, 7000));
  vr = await vpTop();
  await sleep(300);
  await page.mouseMove(vr.x + vr.w * 0.46, vr.y + vr.h * 0.37, 5);
  await sleep(250);
  check('hovering the lifted folder shows a pointer cursor', (await page.evaluate(`document.querySelector('.desk__canvas').style.cursor`)) === 'pointer');
  await page.mouseClick(vr.x + vr.w * 0.46, vr.y + vr.h * 0.37);
  await sleep(450);
  st = await appState(page);
  check('clicking the lifted folder requests ./astrarium/ in a new tab', st.calls.length === 1 && st.calls[0].href === './astrarium/' && st.calls[0].target === '_blank' && st.calls[0].rel.includes('noopener'), JSON.stringify(st.calls));
  await page.mouseClick(vr.x + vr.w * 0.5, vr.y + vr.h * 0.82);
  await sleep(450);
  st = await appState(page);
  check('clicking the open drawer front opens the current site too', st.calls.length === 2 && st.calls[1].href === './astrarium/' && st.calls[1].target === '_blank', JSON.stringify(st.calls));
  await page.evaluate(`document.querySelector('[data-viewport]').focus()`);
  await page.key('Enter', { code: 'Enter', windowsVirtualKeyCode: 13 });
  await sleep(250);
  st = await appState(page);
  check('Enter on the viewport opens the current site', st.calls.length === 3 && st.calls[2].href === './astrarium/', JSON.stringify(st.calls));

  section('Desktop — preview sheet dialog');
  await clickSelector(page, '[data-preview-btn]', 550);
  const openState = () =>
    page.evaluate(`(() => {
      const d = document.getElementById('preview-sheet');
      return { open: d.open, modal: d.matches(':modal'), title: document.querySelector('[data-sheet-title]')?.textContent || '', hero: document.querySelector('[data-current-title]')?.textContent || '', active: document.getElementById('app').dataset.active || '', focusClose: document.activeElement?.hasAttribute('data-sheet-close') || false, htmlClass: document.documentElement.className, main: document.querySelector('[data-sheet-main]')?.getAttribute('src') || '', caption: document.querySelector('[data-sheet-caption]')?.textContent || '', pressed: [...document.querySelectorAll('.sheet__thumb')].map((b) => b.getAttribute('aria-pressed')), live: document.querySelector('[data-sheet-live]')?.getAttribute('href') || '', count: document.querySelector('[data-sheet-count]')?.textContent || '', highlights: document.querySelectorAll('[data-sheet-highlights] li').length };
    })()`);
  let os = await openState();
  check('hero Preview sheet opens a modal dialog for Astrarium', os.open && os.modal && os.title === 'Astrarium' && os.live === './astrarium/' && os.highlights === 3, JSON.stringify(os));
  check('dialog focuses its close button and locks page scroll', os.focusClose && os.htmlClass.includes('sheet-open'), JSON.stringify({ focusClose: os.focusClose, htmlClass: os.htmlClass }));
  await shot(page, 'desktop-sheet');
  await clickSelector(page, '[data-sheet-next]', 650);
  os = await openState();
  check('Next entry advances sheet + hero to Vesper', os.title === 'Vesper' && os.hero === 'Vesper' && os.active === '1' && os.live === './vesper/' && os.count === '02 / 10', JSON.stringify(os));
  check('sheet navigation keeps focus on the nav button', await page.evaluate(`document.activeElement?.getAttribute('data-sheet-next') !== null`));
  const srcBefore = os.main;
  await clickSelector(page, '.sheet__thumb:nth-child(3)', 450);
  os = await openState();
  check('third thumbnail swaps the main plate and pressed state', os.main !== srcBefore && eq(os.pressed, ['false', 'false', 'true']) && os.caption.toLowerCase().includes('sapphire'), JSON.stringify(os));
  await shot(page, 'desktop-sheet-thumb');
  await pressEscape(page);
  const afterEsc = await page.evaluate(`({ open: document.getElementById('preview-sheet').open, htmlClass: document.documentElement.className, focusHeroPreview: document.activeElement?.hasAttribute('data-preview-btn') || false, active: document.getElementById('app').dataset.active })`);
  check('Escape closes sheet and returns focus to hero Preview sheet', !afterEsc.open && afterEsc.htmlClass === '' && afterEsc.focusHeroPreview && afterEsc.active === '1', JSON.stringify(afterEsc));

  await clickSelector(page, '[data-preview="5"]', 650);
  os = await openState();
  check('catalogue Preview sheet opens for entry 06 Vela House', os.open && os.title === 'Vela House' && os.active === '5' && os.hero === 'Vela House' && os.live === './vela-house/', JSON.stringify(os));
  await page.mouseClick(24, 450);
  await sleep(400);
  const afterBackdrop = await page.evaluate(`({ open: document.getElementById('preview-sheet').open, focusCat: document.activeElement?.getAttribute('data-preview'), htmlClass: document.documentElement.className })`);
  check('backdrop click closes sheet and restores focus to the catalogue button', !afterBackdrop.open && afterBackdrop.focusCat === '5' && afterBackdrop.htmlClass === '', JSON.stringify(afterBackdrop));
  // Leave the cabinet showing folder 02 for the hero screenshot narrative.
  await clickSelector(page, '[data-tab="1"]', 300);
  await scenePosition(page, 1, 6000);
  await page.evaluate('window.scrollTo(0, 0)');
  await sleep(300);

  check('desktop console has no errors', page.errors().length === 0, page.errors().slice(0, 3).join(' | '));
  check('desktop console has no warnings', page.warnings().length === 0, page.warnings().slice(0, 3).join(' | '));
  await page.evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
  await sleep(350);
  await shot(page, 'desktop-hero');

  // ------------------------------------------------------- reduced motion
  section('Reduced motion (prefers-reduced-motion: reduce)');
  const rm = await browser.newPage({ width: 1440, height: 900, preloadScript: LINKS_INTERCEPT });
  await rm.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await rm.navigate(baseUrl);
  await rm.waitFor(`(() => { const s = document.getElementById('app')?.dataset.stage; return s === 'live' || s === 'fallback' ? s : ''; })()`, { timeoutMs: 40000, label: 'reduced-motion stage' });
  await sleep(900);
  const rmDs = await readDataset(rm);
  const rmFrames = await rm.evaluate('window.__hubSceneStats ? window.__hubSceneStats.frames : -1');
  await sleep(1100);
  const rmFrames2 = await rm.evaluate('window.__hubSceneStats ? window.__hubSceneStats.frames : -1');
  const rmMisc = await rm.evaluate(`({ hasReveal: document.getElementById('app').classList.contains('has-reveal'), entryOpacity: getComputedStyle(document.querySelector('.entry.reveal')).opacity, scroll: getComputedStyle(document.documentElement).scrollBehavior })`);
  check('reduced motion detected, entrance reveals visible immediately', rmDs.reducedMotion === 'true' && !rmMisc.hasReveal && rmMisc.entryOpacity === '1', JSON.stringify({ ds: rmDs.reducedMotion, ...rmMisc }));
  check('scene renders on demand (no idle frames) and still starts live', rmDs.stage === 'live' && rmFrames > 0 && rmFrames === rmFrames2, `frames ${rmFrames} -> ${rmFrames2}`);
  await clickSelector(rm, '[data-tab="3"]', 500);
  const rmAfter = await rm.evaluate(`({ active: document.getElementById('app').dataset.active, open: window.__hubSceneStats?.open, lift: window.__hubSceneStats?.lift, settled: window.__hubSceneStats?.settled, ai: window.__hubSceneStats?.activeIndex, title: document.querySelector('[data-current-title]')?.textContent, frames: window.__hubSceneStats?.frames })`);
  check('selection snaps instantly to folder 04 Meridian with one extra frame', rmAfter.active === '3' && rmAfter.ai === 3 && rmAfter.open === 1 && rmAfter.lift === 1 && rmAfter.settled === true && rmAfter.title === 'Meridian' && rmAfter.frames <= rmFrames + 2, JSON.stringify(rmAfter));
  await sleep(700);
  const rmIdle = await rm.evaluate('window.__hubSceneStats?.frames');
  check('reduced-motion loop returns to rest', rmIdle === rmAfter.frames, `frames ${rmAfter.frames} -> ${rmIdle}`);
  await shot(rm, 'reduced-motion');
  check('reduced-motion page has no errors', rm.errors().length === 0, rm.errors().slice(0, 2).join(' | '));

  // ------------------------------------------------------------ fallback
  section('WebGL unavailable — printed plate fallback');
  const fb = await browser.newPage({ width: 1440, height: 900, preloadScript: NO_WEBGL });
  await fb.navigate(baseUrl);
  const fbStage = await fb.waitFor(`(() => { const s = document.getElementById('app')?.dataset.stage; return s === 'fallback' ? s : ''; })()`, { timeoutMs: 20000, label: 'fallback stage' });
  await sleep(600);
  const fbInfo = await fb.evaluate(`(() => { const el = document.querySelector('[data-fallback]'); return { stage: document.getElementById('app').dataset.stage, renderer: document.getElementById('app').dataset.renderer, hidden: el.hidden, display: getComputedStyle(el).display, badge: document.querySelector('[data-badge-text]')?.textContent || '', note: document.querySelector('[data-fallback-note]')?.textContent || '', canvas: !!document.querySelector('.desk__canvas'), loadingHidden: !!document.querySelector('[data-loading]')?.hidden, captionDisplay: getComputedStyle(document.querySelector('.desk__caption')).display, title: document.querySelector('[data-fallback-title]')?.textContent || '' }; })()`);
  check('falls back to the printed plate without WebGL', fbStage === 'fallback' && fbInfo.stage === 'fallback' && fbInfo.renderer === 'fallback' && !fbInfo.hidden && fbInfo.display === 'flex' && !fbInfo.canvas && fbInfo.loadingHidden, JSON.stringify(fbInfo));
  check('fallback badge, note and title are shown', fbInfo.badge === 'Printed plate' && /WebGL 2 is not available/.test(fbInfo.note) && fbInfo.title === 'Astrarium' && fbInfo.captionDisplay === 'none', JSON.stringify(fbInfo));
  await shot(fb, 'fallback');
  await clickSelector(fb, '[data-tab="6"]', 500);
  const fbSel = await fb.evaluate(`({ active: document.getElementById('app').dataset.active, title: document.querySelector('[data-current-title]')?.textContent, fbTitle: document.querySelector('[data-fallback-title]')?.textContent, fbNo: document.querySelector('[data-fallback-no]')?.textContent, img: document.querySelector('[data-fallback-img]')?.getAttribute('src') || '', pressed: document.querySelector('.desk__tab[aria-pressed="true"]')?.textContent || '' })`);
  check('fallback tabs still switch project + printed plate', fbSel.active === '6' && fbSel.title === 'Tidefall' && fbSel.fbTitle === 'Tidefall' && fbSel.fbNo === 'No. 07' && /tidefall-1/.test(fbSel.img) && fbSel.pressed === '07', JSON.stringify(fbSel));
  await clickSelector(fb, '[data-preview-btn]', 450);
  check('preview sheet opens over the fallback', await fb.evaluate(`document.getElementById('preview-sheet').open && document.querySelector('[data-sheet-title]').textContent === 'Tidefall'`));
  await pressEscape(fb);
  await fb.evaluate(`document.querySelector('[data-viewport]').focus()`);
  await fb.key('ArrowRight', { code: 'ArrowRight', windowsVirtualKeyCode: 39 });
  await sleep(350);
  check('fallback viewport arrow keys still step projects', await fb.evaluate(`document.getElementById('app').dataset.active === '7' && document.querySelector('[data-current-title]').textContent === 'Solara'`));
  check('fallback page has no errors', fb.errors().length === 0, fb.errors().slice(0, 2).join(' | '));

  // -------------------------------------------------------------- mobile
  section('Mobile 390 x 844 (DPR 2, touch)');
  const mob = await browser.newPage({ width: 390, height: 844, deviceScaleFactor: 2, mobile: true, preloadScript: LINKS_INTERCEPT });
  await mob.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await mob.navigate(baseUrl);
  await mob.waitFor(`(() => { const s = document.getElementById('app')?.dataset.stage; return s === 'live' || s === 'fallback' ? s : ''; })()`, { timeoutMs: 40000, label: 'mobile stage' });
  await sleep(1300);
  const mInfo = await mob.evaluate(`(() => {
    const app = document.getElementById('app'); const r = (sel) => { const el = document.querySelector(sel); if (!el) return null; const b = el.getBoundingClientRect(); return { l: Math.round(b.left), r: Math.round(b.right), w: Math.round(b.width) }; };
    const tabs = [...document.querySelectorAll('.desk__tab')].map((t) => { const b = t.getBoundingClientRect(); return { l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height) }; });
    return { stage: app.dataset.stage, quality: app.dataset.quality, rm: app.dataset.reducedMotion, sw: document.documentElement.scrollWidth, iw: window.innerWidth, dpr: window.devicePixelRatio, px: window.__hubSceneStats?.pixels, tabs, viewport: r('[data-viewport]'), title: r('.hero__title'), current: r('.current'), navLinkDisplay: getComputedStyle(document.querySelector('.site-nav__link')).display, ctaDisplay: getComputedStyle(document.querySelector('.site-nav__cta')).display, brandSub: getComputedStyle(document.querySelector('.brand__sub')).display, heroTitleFont: getComputedStyle(document.querySelector('.hero__title')).fontSize };
  })()`);
  check('mobile cabinet starts live at low quality', mInfo.stage === 'live' && mInfo.quality === 'low', JSON.stringify({ stage: mInfo.stage, quality: mInfo.quality }));
  check('no horizontal overflow at 390 px', mInfo.sw === mInfo.iw && mInfo.iw === 390, `scrollWidth=${mInfo.sw} innerWidth=${mInfo.iw}`);
  check('mobile hero, stage and current panel fit the viewport', mInfo.viewport && mInfo.viewport.l >= 0 && mInfo.viewport.r <= 390 && mInfo.title.r <= 390 && mInfo.current.r <= 390, JSON.stringify({ viewport: mInfo.viewport, title: mInfo.title, current: mInfo.current }));
  check('ten tabs laid out as two rows of five, at least 44 px tall', mInfo.tabs.length === 10 && mInfo.tabs.every((t) => t.l >= 0 && t.r <= 390 && t.h >= 44) && mInfo.tabs.slice(0, 5).every((t) => t.t === mInfo.tabs[0].t) && mInfo.tabs.slice(5).every((t) => t.t === mInfo.tabs[5].t) && mInfo.tabs[5].t > mInfo.tabs[0].t, JSON.stringify(mInfo.tabs));
  check('header collapses nav links and brand subtitle on mobile', mInfo.navLinkDisplay === 'none' && mInfo.ctaDisplay !== 'none' && mInfo.brandSub === 'none', JSON.stringify({ navLinkDisplay: mInfo.navLinkDisplay, ctaDisplay: mInfo.ctaDisplay, brandSub: mInfo.brandSub }));
  await shot(mob, 'mobile-hero');
  await mob.evaluate(`document.querySelector('[data-tab="4"]').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await sleep(250);
  const tab4Rect = await mob.evaluate(`(() => { const b = document.querySelector('[data-tab="4"]').getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })()`);
  await mob.mouseClick(tab4Rect.x, tab4Rect.y);
  await sleep(400);
  check('tapping tab 05 selects Lantern Quarter', await scenePosition(mob, 4, 6000) && await mob.evaluate(`document.getElementById('app').dataset.active === '4' && document.querySelector('[data-current-title]').textContent === 'Lantern Quarter'`));
  await mob.evaluate(`document.querySelector('[data-viewport]').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await sleep(500);
  await shot(mob, 'mobile-stage');
  const mvp = await mob.evaluate(`(() => { document.querySelector('.current').scrollIntoView({ block: 'start', behavior: 'instant' }); window.scrollBy(0, -70); const r = document.querySelector('.current').getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; })()`);
  await sleep(500);
  await shot(mob, 'mobile-current');
  const mSw = await mob.evaluate(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, curLeft: document.querySelector('.current').getBoundingClientRect().left, curRight: document.querySelector('.current').getBoundingClientRect().right })`);
  check('mobile current panel fits while scrolled', mSw.sw === mSw.iw && mSw.curLeft >= 0 && mSw.curRight <= 390, JSON.stringify({ ...mSw, ...mvp }));
  check('mobile page has no errors', mob.errors().length === 0, mob.errors().slice(0, 2).join(' | '));

  // --------------------------------------------------------- 320 px check
  section('Narrow 320 x 700 overflow check');
  const nar = await browser.newPage({ width: 320, height: 700, deviceScaleFactor: 2, mobile: true });
  await nar.navigate(baseUrl);
  await nar.waitFor(`(() => { const s = document.getElementById('app')?.dataset.stage; return s === 'live' || s === 'fallback' ? s : ''; })()`, { timeoutMs: 40000, label: 'narrow stage' });
  await sleep(800);
  const nInfo = await nar.evaluate(`(() => { const all = [...document.querySelectorAll('body *')]; let worst = []; for (const el of all) { const r = el.getBoundingClientRect(); if (r.width > 0 && r.right > window.innerWidth + 1 && !el.closest('dialog')) { worst.push(el.className || el.tagName); if (worst.length > 4) break; } } return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, worst }; })()`);
  check('no horizontal overflow at 320 px', nInfo.sw === nInfo.iw && nInfo.iw === 320 && nInfo.worst.length === 0, JSON.stringify(nInfo));
  check('narrow page has no errors', nar.errors().length === 0, nar.errors().slice(0, 2).join(' | '));
} catch (err) {
  failed += 1;
  console.error(`\nVerification aborted: ${err instanceof Error ? err.message : String(err)}`);
} finally {
  await browser.close();
  if (server) await server.close();
}

const passed = results.filter((r) => r.ok).length;
console.log(`\n${failed === 0 ? 'OK' : 'FAILED'} — ${passed}/${results.length} checks passed${wantShots ? `, screenshots in ${shotsDir}` : ''}`);
exitCode = failed === 0 ? 0 : 1;
process.exit(exitCode);
