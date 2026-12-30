// Builds the hub's plate images (1200x750 WebP) from authored project screenshots.
// Sources are existing, human-reviewed stills from each project (docs/, tests/) or
// the fresh 1440x900 captures in shots/raw/ produced by capture-live-plates.mjs.
// Run from Hub/:  npm run plates
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const hub = path.resolve(here, '..');
const ws = path.resolve(hub, '..');
const outDir = path.join(hub, 'src', 'assets', 'plates');
mkdirSync(outDir, { recursive: true });

export const PLATE_SOURCES = {
  astrarium: [
    'Astrarium/docs/screenshots/desktop-1440x900/01-hero.png',
    'Astrarium/docs/screenshots/desktop-1440x900/02-armillary.png',
    'Astrarium/docs/screenshots/desktop-1440x900/05-collection.png',
  ],
  vesper: [
    'Vesper/docs/screenshots/v3-hero.png',
    'Vesper/docs/screenshots/v3-calibre-exploded.png',
    'Vesper/docs/screenshots/closeups/macro-celestial.png',
  ],
  'atelier-lune': [
    'Hub/shots/raw/atelier-lune-hero-studio.png',
    'Hub/shots/raw/atelier-lune-desk-night.png',
    'Hub/shots/raw/atelier-lune-exploded.png',
  ],
  meridian: [
    'Hub/shots/raw/meridian-1.png',
    'Hub/shots/raw/meridian-network.png',
    'Hub/shots/raw/meridian-projects.png',
  ],
  'lantern-quarter': [
    'LanternQuarter/tests/runtime/artifacts/gpu-1440-overview.png',
    'LanternQuarter/tests/runtime/artifacts/gpu-1440-rain-midnight.png',
    'LanternQuarter/tests/runtime/artifacts/gpu-1440-closeup-dumpling.png',
  ],
  'vela-house': [
    'VelaHouse/tests/artifacts/1440x900-ch1.png',
    'VelaHouse/tests/artifacts/1440x900-ch2.png',
    'VelaHouse/tests/artifacts/1440x900-ch4.png',
  ],
  tidefall: [
    'Tidefall/docs/screenshots/1440x900-day.png',
    'Tidefall/docs/screenshots/1440x900-night.png',
    'Tidefall/docs/screenshots/1440x900-field-guide.png',
  ],
  solara: [
    'Solara/docs/screenshots/1440-sunrise-start.jpg',
    'Solara/docs/screenshots/1440-deep-teal.jpg',
    'Solara/docs/screenshots/1440-section-botanicals.jpg',
  ],
  'glyph-room': [
    'GlyphRoom/tests/screenshots/live-1440-LOUD.png',
    'GlyphRoom/tests/screenshots/live-1440-SOFT.png',
    'GlyphRoom/tests/screenshots/poster-1440-LOUD-800.png',
  ],
  'rain-tree-meadow': [
    'Hub/shots/raw/rain-tree-meadow-noon.png',
    'Hub/shots/raw/rain-tree-meadow-golden.png',
    'Hub/shots/raw/rain-tree-meadow-night.png',
  ],
};

const WIDTH = 1200;
const HEIGHT = 750;
let total = 0;
let missing = 0;

for (const [slug, sources] of Object.entries(PLATE_SOURCES)) {
  for (let i = 0; i < sources.length; i++) {
    const src = path.join(ws, sources[i]);
    const out = path.join(outDir, `${slug}-${i + 1}.webp`);
    if (!existsSync(src)) {
      console.error(`MISSING source for ${slug}-${i + 1}: ${sources[i]}`);
      missing += 1;
      continue;
    }
    await sharp(src)
      .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' })
      .webp({ quality: 80, effort: 6, smartSubsample: true })
      .toFile(out);
    const kb = statSync(out).size / 1024;
    total += kb;
    console.log(`${slug}-${i + 1}.webp  ${kb.toFixed(0)} KB  <- ${sources[i]}`);
  }
}
console.log(`\nTotal: ${(total / 1024).toFixed(2)} MB across ${Object.keys(PLATE_SOURCES).length * 3} plates (${missing} missing).`);
if (missing > 0) process.exitCode = 1;
