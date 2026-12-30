// Captures fresh 1440x900 stills for the three projects that ship no usable
// 1440x900 hero screenshots: Atelier Lune (Website1), Meridian and Rain Tree
// Meadow (TreeSimulation). Hardware Edge + D3D11 GPU only; sequential.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser, sleep, saveShot, GPU_VERIFY_SCRIPT } from './lib/cdp.mjs';
import { startStaticServer } from './lib/static-server.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const workspace = path.resolve(here, '..', '..');
const outDir = path.resolve(here, '..', 'shots', 'raw');
const port = Number(process.env.HUB_CDP_PORT || 9431);

const browser = await launchBrowser({ port, width: 1440, height: 900, url: 'about:blank' });
const page = browser.page;

async function serveProject(folder) {
  return startStaticServer(path.join(workspace, folder, 'dist'));
}

async function shot(name) {
  const buf = await page.screenshot();
  const file = path.join(outDir, `${name}.png`);
  saveShot(buf, file);
  console.log('  shot', name, `${(buf.length / 1024).toFixed(0)} KB`);
}

async function clickByText(selector, text) {
  return page.evaluate(`(() => {
    const els = [...document.querySelectorAll(${JSON.stringify(selector)})];
    const el = els.find((e) => (e.textContent || '').trim().includes(${JSON.stringify(text)}));
    if (!el) return false;
    el.click();
    return true;
  })()`);
}

try {
  const gpu = await page.evaluate(GPU_VERIFY_SCRIPT);
  console.log('GPU:', JSON.stringify(gpu));
  if (!gpu.ok) throw new Error('Hardware GPU not available; refusing to capture on software rendering.');

  // ---------------------------------------------------------------- Atelier Lune
  console.log('\n[atelier-lune]');
  {
    const server = await serveProject('Website1');
    try {
      await page.navigate(server.url);
      await page.waitFor(`!!document.querySelector('.stage-view')`, { timeoutMs: 30000, label: 'atelier-lune stage' });
      await sleep(5000);
      await page.evaluate('window.scrollTo(0, 0)');
      await sleep(600);
      await shot('atelier-lune-1');
      await page.evaluate(`document.querySelector('.stage-shell, .stage')?.scrollIntoView({ behavior: 'instant', block: 'center' })`);
      await sleep(500);
      await clickByText('.stage-view', 'Desk');
      await sleep(3800);
      await shot('atelier-lune-desk-day');
      await page.evaluate(`document.querySelector('.stage-power')?.click()`);
      await sleep(3200);
      await shot('atelier-lune-desk-night');
      await page.evaluate(`document.querySelector('.stage-power')?.click()`);
      await sleep(600);
      await clickByText('.stage-view', 'Exploded');
      await sleep(4200);
      await shot('atelier-lune-exploded');
      await clickByText('.stage-view', 'Studio');
      await sleep(1200);
      await page.evaluate('window.scrollTo(0, 0)');
      await sleep(600);
      await shot('atelier-lune-hero-studio');
      const errs = page.errors();
      console.log('  errors:', errs.length ? errs.slice(0, 4) : 'none');
      page.console.length = 0;
      page.exceptions.length = 0;
      page.logEntries.length = 0;
    } finally {
      await server.close();
    }
  }

  // -------------------------------------------------------------------- Meridian
  console.log('\n[meridian]');
  {
    const server = await serveProject('Meridian');
    try {
      await page.navigate(server.url);
      await page.waitFor(`!!document.querySelector('#hero-title')`, { timeoutMs: 20000, label: 'meridian title' });
      await sleep(6500);
      await page.evaluate('window.scrollTo(0, 0)');
      await sleep(800);
      await shot('meridian-1');
      await page.evaluate(`document.querySelector('#network')?.scrollIntoView({ behavior: 'instant', block: 'start' })`);
      await sleep(1600);
      await shot('meridian-network');
      await page.evaluate(`document.querySelector('#projects')?.scrollIntoView({ behavior: 'instant', block: 'start' })`);
      await sleep(1600);
      await shot('meridian-projects');
      await page.evaluate(`document.querySelector('#method')?.scrollIntoView({ behavior: 'instant', block: 'start' })`);
      await sleep(1400);
      await shot('meridian-method');
      const errs = page.errors();
      console.log('  errors:', errs.length ? errs.slice(0, 4) : 'none');
      page.console.length = 0;
      page.exceptions.length = 0;
      page.logEntries.length = 0;
    } finally {
      await server.close();
    }
  }

  // ----------------------------------------------------------- Rain Tree Meadow
  console.log('\n[rain-tree-meadow]');
  {
    const server = await serveProject('TreeSimulation');
    try {
      await page.navigate(server.url);
      await page.waitFor(`!!document.getElementById('start-btn')`, { timeoutMs: 30000, label: 'tree start button' });
      await sleep(3500);
      await shot('rain-tree-meadow-start');
      await page.evaluate(`document.getElementById('start-btn')?.click()`);
      await sleep(3800);
      const setTime = async (hours) => {
        await page.evaluate(`(() => { const s = document.getElementById('time-slider'); if (!s) return; s.value = '${hours}'; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); })()`);
        await sleep(1800);
      };
      // Pause the cycle so captures are stable, turn sound off if possible.
      await page.evaluate(`document.getElementById('play-btn')?.click()`);
      await setTime(12);
      await sleep(1200);
      await shot('rain-tree-meadow-noon');
      await page.drag(760, 470, 960, 455, 14);
      await sleep(1600);
      await shot('rain-tree-meadow-noon-orbit');
      await setTime(18.4);
      await sleep(1400);
      await shot('rain-tree-meadow-golden');
      await setTime(22.2);
      await sleep(1600);
      await shot('rain-tree-meadow-night');
      await setTime(8.6);
      await sleep(1400);
      await shot('rain-tree-meadow-morning');
      const errs = page.errors();
      console.log('  errors:', errs.length ? errs.slice(0, 4) : 'none');
    } finally {
      await server.close();
    }
  }
} finally {
  await browser.close();
}
console.log('\nDone. Raw captures in', outDir);
