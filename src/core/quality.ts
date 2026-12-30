/** Quality tiers for the File Cabinet scene (no Three.js imports). */

export type QualityTier = 'high' | 'medium' | 'low';

export interface QualitySettings {
  readonly tier: QualityTier;
  readonly maxPixelRatio: number;
  readonly antialias: boolean;
  readonly shadows: boolean;
  readonly shadowMapSize: number;
  readonly dustCount: number;
  readonly environmentSize: number;
  readonly curveSegments: number;
  readonly radialSegments: number;
  readonly maxAnisotropy: number;
}

const PRESETS: Readonly<Record<QualityTier, QualitySettings>> = {
  high: {
    tier: 'high',
    maxPixelRatio: 2,
    antialias: true,
    shadows: true,
    shadowMapSize: 2048,
    dustCount: 90,
    environmentSize: 512,
    curveSegments: 6,
    radialSegments: 28,
    maxAnisotropy: 8,
  },
  medium: {
    tier: 'medium',
    maxPixelRatio: 1.5,
    antialias: true,
    shadows: true,
    shadowMapSize: 1024,
    dustCount: 48,
    environmentSize: 256,
    curveSegments: 5,
    radialSegments: 22,
    maxAnisotropy: 4,
  },
  low: {
    tier: 'low',
    maxPixelRatio: 1.5,
    antialias: true,
    shadows: false,
    shadowMapSize: 512,
    dustCount: 24,
    environmentSize: 128,
    curveSegments: 4,
    radialSegments: 16,
    maxAnisotropy: 2,
  },
};

export function settingsForTier(tier: QualityTier): QualitySettings {
  return PRESETS[tier];
}

/** Pick a tier from the device (or a `?quality=` override). Called once at mount. */
export function detectQuality(search: string = window.location.search): QualitySettings {
  const forced = new URLSearchParams(search).get('quality');
  if (forced === 'high' || forced === 'medium' || forced === 'low') {
    return PRESETS[forced];
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : 8;
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const narrow = window.innerWidth < 760;
  if (coarse || narrow || cores <= 4) return PRESETS.low;
  if (cores >= 8 && memory >= 8) return PRESETS.high;
  return PRESETS.medium;
}
