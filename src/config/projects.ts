/**
 * The ten portfolio sites — the catalogue's single source of truth.
 * Plate images are imported so Vite fingerprints them and resolves them under
 * any base path. Live URLs are derived from the slug and the deployed base.
 */
import astrarium1 from '../assets/plates/astrarium-1.webp';
import astrarium2 from '../assets/plates/astrarium-2.webp';
import astrarium3 from '../assets/plates/astrarium-3.webp';
import vesper1 from '../assets/plates/vesper-1.webp';
import vesper2 from '../assets/plates/vesper-2.webp';
import vesper3 from '../assets/plates/vesper-3.webp';
import atelierLune1 from '../assets/plates/atelier-lune-1.webp';
import atelierLune2 from '../assets/plates/atelier-lune-2.webp';
import atelierLune3 from '../assets/plates/atelier-lune-3.webp';
import meridian1 from '../assets/plates/meridian-1.webp';
import meridian2 from '../assets/plates/meridian-2.webp';
import meridian3 from '../assets/plates/meridian-3.webp';
import lanternQuarter1 from '../assets/plates/lantern-quarter-1.webp';
import lanternQuarter2 from '../assets/plates/lantern-quarter-2.webp';
import lanternQuarter3 from '../assets/plates/lantern-quarter-3.webp';
import velaHouse1 from '../assets/plates/vela-house-1.webp';
import velaHouse2 from '../assets/plates/vela-house-2.webp';
import velaHouse3 from '../assets/plates/vela-house-3.webp';
import tidefall1 from '../assets/plates/tidefall-1.webp';
import tidefall2 from '../assets/plates/tidefall-2.webp';
import tidefall3 from '../assets/plates/tidefall-3.webp';
import solara1 from '../assets/plates/solara-1.webp';
import solara2 from '../assets/plates/solara-2.webp';
import solara3 from '../assets/plates/solara-3.webp';
import glyphRoom1 from '../assets/plates/glyph-room-1.webp';
import glyphRoom2 from '../assets/plates/glyph-room-2.webp';
import glyphRoom3 from '../assets/plates/glyph-room-3.webp';
import rainTree1 from '../assets/plates/rain-tree-meadow-1.webp';
import rainTree2 from '../assets/plates/rain-tree-meadow-2.webp';
import rainTree3 from '../assets/plates/rain-tree-meadow-3.webp';

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface Project {
  /** URL segment of the deployed site, e.g. "astrarium" -> /astrarium/ */
  readonly id: string;
  /** Catalogue number as printed, "01" ... "10". */
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
  readonly kind: string;
  readonly year: string;
  /** One-sentence card and entry summary. */
  readonly summary: string;
  /** Preview-sheet description. */
  readonly description: string;
  readonly stack: readonly string[];
  readonly highlights: readonly string[];
  /** Small print accent used on the index-desk card, entry and dialog. */
  readonly accent: string;
  readonly images: readonly [ProjectImage, ProjectImage, ProjectImage];
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'astrarium',
    number: '01',
    title: 'Astrarium',
    subtitle: 'The Library of Night',
    kind: 'Immersive observatory',
    year: '2026',
    summary: 'A winter observatory-library in six scroll chapters, with a working brass armillary and a real night sky.',
    description:
      'A fictional winter-season observatory-library in the Abbey of Saint-Orrin. Scroll through six chapters of a candlelit rotunda built in Blender, then pick one of six real constellations and watch the Great Armillary turn to its J2000 right ascension and declination. A planisphere, specimen close-ups and a reading room reward a slow visit.',
    stack: ['Vue 3', 'Three.js', 'Blender', 'Vite'],
    highlights: [
      'Six constellation alignments on the Great Armillary',
      'Streamed ultra close-up geometry for specimens',
      'A reading room, star atlas and night-pass drawer',
    ],
    accent: '#2a3a6e',
    images: [
      {
        src: astrarium1,
        alt: 'The candlelit rotunda of Astrarium with the Great Armillary centred under the domed ceiling.',
        caption: 'The rotunda — the Great Armillary under the dome.',
      },
      {
        src: astrarium2,
        alt: 'The Great Armillary aligned to Ursa Major beside the star atlas panel.',
        caption: 'Chapter II — the armillary locked to Ursa Major.',
      },
      {
        src: astrarium3,
        alt: 'Five instrument cards in front of the Great Armillary and the Meridian Telescope.',
        caption: 'The Collection — five instruments, five ways of looking.',
      },
    ],
  },
  {
    id: 'vesper',
    number: '02',
    title: 'Vesper',
    subtitle: 'Calibre Astral 01, The Stellar Chronometer',
    kind: 'Horology launch',
    year: '2026',
    summary: "A Geneva maison's astronomical wristwatch, rendered live in WebGPU with a 566-part exploded calibre.",
    description:
      'An editorial launch for a fictional Geneva horology house and its astronomical skeleton watch. React owns the page and enquiry flow while a native Three.js WebGPU/TSL engine renders the watch across four levels of detail, a 566-part exploded calibre, a real J2000 sky backdrop and a physical sapphire crystal.',
    stack: ['React 19', 'Three.js WebGPU', 'TSL', 'Blender'],
    highlights: [
      'A 566-part exploded calibre with sub-part picking',
      'Physical sapphire crystal over a mirror floor',
      'A real J2000 sky behind the watch and planisphere',
    ],
    accent: '#9a7638',
    images: [
      {
        src: vesper1,
        alt: 'Vesper hero: the Calibre Astral 01 wristwatch with a midnight-blue celestial dial on a dark starry backdrop.',
        caption: 'Overture — Calibre Astral 01 in 5N gold.',
      },
      {
        src: vesper2,
        alt: 'The exploded calibre of the watch floating above its plinth beside a parts index.',
        caption: 'The calibre at 100% — ten layers, 566 parts.',
      },
      {
        src: vesper3,
        alt: 'A macro close-up of the blue enamel dial with its celestial sky, subdials and gold hands.',
        caption: 'A sapphire vault over grand feu enamel.',
      },
    ],
  },
  {
    id: 'atelier-lune',
    number: '03',
    title: 'Atelier Lune',
    subtitle: 'La Lune N° 03',
    kind: '3D product configurator',
    year: '2026',
    summary: 'A Paris table-lamp configurator: four finishes, ten labelled parts, a desk preview and a day-to-night switch.',
    description:
      'A fictional Paris lighting atelier and its hand-finished table lamp. Configure shade material, hardware and light temperature in real time, explode the lamp into ten labelled parts, or set it on a walnut desk with a self-turning book. The lamp switch re-lights the whole site from paper daylight to a warm evening atelier.',
    stack: ['React 19', 'React Three Fiber', 'Three.js', 'Vite'],
    highlights: [
      'Studio, Exploded and Desk views of the lamp',
      'The lamp switch turns the whole site to night',
      'Live pricing and a local reservation drawer',
    ],
    accent: '#a45a2a',
    images: [
      {
        src: atelierLune1,
        alt: 'The Atelier Lune hero: an opal-glass table lamp with a brass arm beside the live configurator.',
        caption: 'Studio — La Lune N° 03 in opal glass and brushed brass.',
      },
      {
        src: atelierLune2,
        alt: 'The lamp switched on above a walnut desk with a book, espresso and a plant in a dark, warm room.',
        caption: 'Desk, lamp on — the whole site turns to evening.',
      },
      {
        src: atelierLune3,
        alt: 'The exploded lamp with each part floating apart and labelled by name.',
        caption: 'Exploded view — every part separated and labelled.',
      },
    ],
  },
  {
    id: 'meridian',
    number: '04',
    title: 'Meridian',
    subtitle: 'A living atlas of clean power',
    kind: 'Data storytelling',
    year: '2026',
    summary: 'A dark editorial atlas of a fictional clean-energy network, led by an interactive Three.js globe.',
    description:
      'A fictional clean-energy network mapped as a premium editorial data story. A native Three.js globe connects 23 hubs across 20 countries with 29 animated corridors; filter by wind, solar or hydro and open a hub to read its portfolio entry. React 19 handles the interface while Three.js owns the globe.',
    stack: ['React 19', 'Three.js', 'Vite', 'TypeScript'],
    highlights: [
      'Filter 23 wind, solar and hydro hubs on the globe',
      '29 animated corridors between 20 countries',
      'A methodology and three regional portfolio stories',
    ],
    accent: '#2b7c73',
    images: [
      {
        src: meridian1,
        alt: 'Meridian hero: a dark editorial page with an interactive globe of dotted continents and glowing network arcs, flanked by capacity figures and a hub directory.',
        caption: 'Atlas 01 — 23 hubs, 29 corridors, one living globe.',
      },
      {
        src: meridian2,
        alt: 'Meridian network overview with a combined capacity figure of 19,880 MW and wind, solar and hydro bars.',
        caption: 'Network overview — 19,880 MW across 23 hubs.',
      },
      {
        src: meridian3,
        alt: 'Three selected portfolio columns beneath the heading Three places where the network comes together.',
        caption: 'Selected portfolios — three regional stories.',
      },
    ],
  },
  {
    id: 'lantern-quarter',
    number: '05',
    title: 'Lantern Quarter',
    subtitle: 'A rainy night market',
    kind: 'Interactive festival diorama',
    year: '2026',
    summary: 'A rain-washed night market on a wooden plinth — five kitchens, paper lanterns and falling rain.',
    description:
      'A fictional festival in an old harbour quarter, built as a procedural night-market diorama you can orbit. Five food stalls, paper lanterns, wet cobbles and rising steam share a rounded plinth as you move the light from dusk to midnight and send rain across the lane.',
    stack: ['Vue 3', 'TresJS', 'Cientos', 'Three.js'],
    highlights: [
      'Five individually built food stalls on one plinth',
      'Dusk-to-midnight lighting and a rain switch',
      'Vendor cards, a festival planner and saved visits',
    ],
    accent: '#b2722a',
    images: [
      {
        src: lanternQuarter1,
        alt: "Lantern Quarter's night-market diorama: five glowing stalls, strings of paper lanterns and wet cobbles at dusk.",
        caption: 'The quarter at 20:02 — five kitchens under paper lanterns.',
      },
      {
        src: lanternQuarter2,
        alt: 'The same night market at midnight in heavy rain, lanterns glowing over wet cobbles.',
        caption: 'Midnight rain — lantern light on the wet cobbles.',
      },
      {
        src: lanternQuarter3,
        alt: 'Close-up of the Dumpling House stall with its vendor card open beside it.',
        caption: 'Stall 01 — Dumpling House in close-up.',
      },
    ],
  },
  {
    id: 'vela-house',
    number: '06',
    title: 'Vela House',
    subtitle: 'A cliffside retreat above the fog',
    kind: 'Architectural scroll story',
    year: '2026',
    summary: 'Six scroll chapters carry a cliffside house from pale fog through golden hour into a starry night.',
    description:
      'A fictional cliffside retreat told in six scroll chapters. A cantilevered concrete-and-cedar house sits on a procedural Atlantic cliff as the sky travels from mist to golden hour to a moonlit night. Material hotspots open notes on concrete, cedar, bronze, terrazzo and linen, backed by a complete static edition.',
    stack: ['Vue 3', 'Three.js', 'GLSL', 'Vite'],
    highlights: [
      'Six scroll chapters from mist to starlight',
      'Five material hotspots anchored in the scene',
      'A rooms-and-rates section and booking drawer',
    ],
    accent: '#5b7286',
    images: [
      {
        src: velaHouse1,
        alt: 'The cantilevered concrete-and-cedar Vela House on a grassy cliff under a pale golden sky.',
        caption: 'Chapter 02 — the house on the cliff.',
      },
      {
        src: velaHouse2,
        alt: 'The terrace of Vela House looking out over the ocean in warm light.',
        caption: 'Chapter 03 — the terrace above the sea.',
      },
      {
        src: velaHouse3,
        alt: 'The cedar-clad bedroom glowing at night on the cliff beneath a starry sky.',
        caption: 'Chapter 05 — the bedroom at night.',
      },
    ],
  },
  {
    id: 'tidefall',
    number: '07',
    title: 'Tidefall',
    subtitle: 'A living coral shoal',
    kind: 'Living WebGL reef',
    year: '2026',
    summary: 'A procedural underwater reef drifting through a 24-hour cycle of light, current and bioluminescence.',
    description:
      "A self-contained procedural coral shoal that moves through day, golden hour and night. Hand-written shaders paint caustics, swaying coral, swimming fish and god rays while Web Audio synthesises the entire soundscape at runtime. A field guide identifies the reef's inhabitants, and there is a full static fallback.",
    stack: ['Svelte 5', 'Three.js', 'GLSL', 'Web Audio'],
    highlights: [
      'A full day-to-night light and bioluminescence cycle',
      'A synthesized underwater soundscape',
      'A field guide to the shoal and a static fallback',
    ],
    accent: '#1b7b93',
    images: [
      {
        src: tidefall1,
        alt: "Tidefall's underwater reef at midday: a coral bommie, sea fans, fish and shafts of sunlight beneath a rippling surface.",
        caption: 'Day — a living shoal under the lagoon surface.',
      },
      {
        src: tidefall2,
        alt: 'The Tidefall reef at night, lit by blue and violet bioluminescence.',
        caption: 'Night — bioluminescence takes over the reef.',
      },
      {
        src: tidefall3,
        alt: 'The Tidefall field guide overlay listing reef species beside the darkened reef.',
        caption: 'Field guide — the species of the shoal.',
      },
    ],
  },
  {
    id: 'solara',
    number: '08',
    title: 'Solara',
    subtitle: 'Catch the light. Sip the sun.',
    kind: 'Shader-led product launch',
    year: '2026',
    summary: 'A botanical sparkling drink floating over a liquid-chrome surface, rippled by a real GPU wave simulation.',
    description:
      'A fictional sparkling botanical drink presented as an art-directed product page. A procedurally modelled can floats over a liquid-chrome surface with a real GPU wave simulation; pointer ripples refract the scene, and scrolling rotates the can while sunrise orange dissolves into deep teal across WebGL and the page.',
    stack: ['TypeScript', 'Three.js', 'GLSL', 'Vite'],
    highlights: [
      'GPU wave simulation with refraction and dispersion',
      'Scroll turns the can from sunrise to deep teal',
      'Three flavours with live label swaps',
    ],
    accent: '#c65a2c',
    images: [
      {
        src: solara1,
        alt: 'Solara hero: a coral-orange can of sparkling botanical drink floating over a liquid-chrome surface at sunrise.',
        caption: 'Sunrise — a botanical can over liquid chrome.',
      },
      {
        src: solara2,
        alt: "Solara's hero shifted to deep teal tones with the can turned to reveal its other side.",
        caption: 'Deep teal — the palette after the scroll.',
      },
      {
        src: solara3,
        alt: 'Three botanical flavour cards in yellow, red-orange and green for yuzu, blood orange and cucumber.',
        caption: 'Botanicals — three flavour notes on colour fields.',
      },
    ],
  },
  {
    id: 'glyph-room',
    number: '09',
    title: 'Glyph Room',
    subtitle: 'Cadence Variable',
    kind: 'Kinetic type specimen',
    year: '2026',
    summary: 'A launch for a fictional variable typeface, played as a particle specimen you can stir and print.',
    description:
      'A single-page launch for Cadence Variable, a fictional display typeface from the Glyph Room Type Foundry. Thousands of particles sampled from the font morph through four chapters — LOUD, SOFT, SLOW and FAST — while you stir them with the pointer, refit the weight and lock a printed specimen sheet.',
    stack: ['TypeScript', 'Three.js', 'GLSL', 'Variable fonts'],
    highlights: [
      'Playable particle type with pointer physics',
      'Weight and motion controls with live specimen pills',
      'Lock composition into a printable poster sheet',
    ],
    accent: '#c4472b',
    images: [
      {
        src: glyphRoom1,
        alt: 'The word LOUD set in large letters built from thousands of black particles on cream paper, with weight and motion controls below.',
        caption: 'LOUD — Cadence Variable played as a particle specimen.',
      },
      {
        src: glyphRoom2,
        alt: 'The word SOFT formed from scattered particles on a warm paper background.',
        caption: 'SOFT — a calmer weight of the same face.',
      },
      {
        src: glyphRoom3,
        alt: 'A locked specimen sheet showing the word LOUD beside live weight and metadata controls.',
        caption: 'Lock composition — the cloud settles into a printed sheet.',
      },
    ],
  },
  {
    id: 'rain-tree-meadow',
    number: '10',
    title: 'Rain Tree Meadow',
    subtitle: 'Samanea saman',
    kind: 'Procedural nature study',
    year: '2026',
    summary: 'One rain tree in a wildflower meadow, with ponds, birds, wind, weather and a living soundscape.',
    description:
      'A real-time procedural study of a Samanea saman rain tree in a wildflower meadow beside frog ponds. Every leaf, grass blade, cloud, bark ridge and water ripple is generated at runtime. Orbit the tree from a sunlit painterly afternoon into dusk and night while wind, birds and a living soundscape follow the hour.',
    stack: ['TypeScript', 'Three.js', 'Web Audio', 'Vite'],
    highlights: [
      'Every leaf, cloud and ripple generated at runtime',
      'Day, golden hour and night under changing weather',
      'A living soundscape with birdsong and frogs',
    ],
    accent: '#3a7350',
    images: [
      {
        src: rainTree1,
        alt: 'A broad Samanea saman rain tree in a sunlit meadow of wildflowers with ponds and billowing clouds.',
        caption: 'Noon — the rain tree in full leaf over its meadow.',
      },
      {
        src: rainTree2,
        alt: 'The rain tree and meadow under pink and orange golden-hour clouds.',
        caption: 'Golden hour — the meadow turns warm before dusk.',
      },
      {
        src: rainTree3,
        alt: 'The rain tree silhouetted under a starry night sky with fireflies glowing over the grass.',
        caption: 'Night — fireflies and stars over the darkened meadow.',
      },
    ],
  },
];

export const PROJECT_COUNT = PROJECTS.length;

/** Wrap any integer (including negatives) into 0..count-1. */
export function wrapIndex(index: number, count: number = PROJECT_COUNT): number {
  if (count <= 0) return 0;
  return ((index % count) + count) % count;
}

/** Relative URL of a deployed project, resolved against the hub's base. */
export function liveHref(project: Project): string {
  return `${import.meta.env.BASE_URL}${project.id}/`;
}

/** Relative URL used by anchors inside the hub (keeps base handling in one place). */
export function hubHref(relative: string): string {
  return `${import.meta.env.BASE_URL}${relative.replace(/^\/+/, '')}`;
}
