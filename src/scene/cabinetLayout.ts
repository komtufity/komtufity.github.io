/**
 * Dimensions for the File Cabinet scene: a painted cabinet with its bottom
 * drawer pulled right out and ten tabbed hanging folders standing inside it.
 * The world module builds the cabinet + drawer around these numbers, the
 * folders module places the ten folders, and the scene animates the lift.
 */
export const CABINET = {
  width: 3.3,
  height: 4.52,
  closedFrontZ: 0.55,
  backZ: -1.55,
  sideT: 0.09,
  frontT: 0.09,
  drawerH: 1.0,
  gap: 0.04,
  frontW: 3.22,
  rows: 4,
  firstCenterY: 0.66,
  openRow: 0,
  openDz: 1.5,
  frameBar: 0.125,
  frameRaise: 0.03,
  plinthH: 0.12,
} as const;

/** Centre y of a drawer front (row 0 = bottom drawer, which is pulled out). */
export function drawerCenterY(row: number): number {
  return CABINET.firstCenterY + row * (CABINET.drawerH + CABINET.gap);
}

/** Front face z of a drawer (only the bottom drawer is pulled out). */
export function drawerFrontZ(row: number): number {
  return CABINET.closedFrontZ + (row === CABINET.openRow ? CABINET.openDz : 0);
}

export const OPEN_DRAWER = {
  frontZ: CABINET.closedFrontZ + CABINET.openDz,
  boxOuterW: 3.02,
  boxSideT: 0.075,
  boxDepth: 1.92,
  bottomY: 0.25,
  bottomT: 0.05,
  wallH: 0.73,
  innerFrontZ: CABINET.closedFrontZ + CABINET.openDz - CABINET.frontT,
  get innerHalfW(): number {
    return this.boxOuterW / 2 - this.boxSideT;
  },
} as const;

export const FOLDER = {
  width: 2.62,
  height: 1.46,
  panelT: 0.026,
  frontOffset: 0.028,
  backOffset: -0.028,
  papersW: 2.5,
  papersH: 1.26,
  papersT: 0.022,
  /** World y of the folder group origin when docked in the row. */
  originY: 1.05,
  /** World z of the front-most folder; each next folder sits `spacing` deeper. */
  zFront: 1.76,
  spacing: 0.158,
  tabW: 0.64,
  tabH: 0.24,
  tabT: 0.03,
  tabY: 0.825,
  tabCols: [-0.96, -0.32, 0.32, 0.96] as const,
  labelW: 0.56,
  labelH: 0.145,
  coverW: 2.44,
  coverH: 1.24,
  coverY: -0.02,
  paperCenterY: -0.07,
} as const;

/** World z of folder `index` in the drawer (front to back). */
export function folderSlotZ(index: number): number {
  return FOLDER.zFront - index * FOLDER.spacing;
}

/**
 * Extra tab height for folders deeper in the same tab column, so every tab
 * label in the open drawer reads like a stepped card-file fan.
 */
export function tabRaise(index: number): number {
  return Math.floor(index / FOLDER.tabCols.length) * 0.14;
}

/** Where the active folder is held up for inspection, in front of the drawer. */
export const FOLDER_PRESENT = {
  x: -0.04,
  y: 3.2,
  z: 2.36,
  scale: 0.9,
  tiltX: -0.07,
  turnY: 0.1,
  /** Local x of the tab when lifted: parked left of centre, clear of the drawer labels. */
  tabX: -0.78,
} as const;

/** Warm, muted folder colours cycling through the drawer. */
export const FOLDER_COLORS: readonly number[] = [
  0x33465e, // 01 Astrarium — ink blue
  0x7c2f2b, // 02 Vesper — oxblood
  0xc7a05c, // 03 Atelier Lune — manila
  0x4f6a52, // 04 Meridian — sage
  0xbd8a3f, // 05 Lantern Quarter — ochre
  0x5d7280, // 06 Vela House — slate blue
  0x2f5d61, // 07 Tidefall — deep teal
  0xb0583c, // 08 Solara — terracotta
  0x33312d, // 09 Glyph Room — charcoal
  0x6b7443, // 10 Rain Tree Meadow — olive
];
