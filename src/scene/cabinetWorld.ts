/**
 * The File Cabinet's room and furniture: a warm painted cabinet with shaker
 * drawer fronts and a bottom drawer pulled right out, lining in pale maple and
 * steel runners, brass cup pulls and label holders, and a dark slate tile floor
 * lit like a late-evening records room. Ten folders live in the open drawer
 * (built in cabinetFolders.ts). Everything is procedural; nothing is downloaded.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { QualitySettings } from '../core/quality';
import { CABINET, OPEN_DRAWER, drawerCenterY, drawerFrontZ } from './cabinetLayout';
import { drawLabelCard } from './fileArt';
import {
  canvasTexture,
  makeContactCanvas,
  makePaintedCanvas,
  makeSlateCanvas,
  makeWoodCanvas,
} from './proceduralTextures';
import { createStudioEnvironment } from './studioEnvironment';
import { mulberry32 } from './rng';

export interface CabinetWorld {
  /** Meshes of the pulled-out drawer front; clicking any opens the active site. */
  readonly openDrawerHits: readonly THREE.Object3D[];
  /** Ambient animation for dust motes. */
  update(time: number, motionEnabled: boolean): void;
  dispose(): void;
}

type Disposable = { dispose(): void };

const CLOSED_LABELS = [
  { small: 'S. K. F. RAIS · RECORDS', main: 'Archive & Commissions' },
  { small: 'S. K. F. RAIS · RECORDS', main: 'Correspondence' },
  { small: 'S. K. F. RAIS · RECORDS', main: 'References & Press' },
] as const;

export function buildCabinetWorld(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  quality: QualitySettings,
): CabinetWorld {
  const trash: Disposable[] = [];
  const keep = <T extends Disposable>(item: T): T => {
    trash.push(item);
    return item;
  };
  const owned: Disposable[] = [];
  const own = <T extends Disposable>(item: T): T => {
    owned.push(item);
    return item;
  };

  // ------------------------------------------------------------ Environment
  const env = createStudioEnvironment(renderer, quality.environmentSize);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.72;
  scene.background = new THREE.Color('#1b1816');
  scene.fog = new THREE.Fog(0x1b1816, 8.5, 16);
  keep(env);

  // ---------------------------------------------------------------- Lights
  const hemi = new THREE.HemisphereLight(0xfff1df, 0x2e2722, 0.58);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff0dc, 2.85);
  key.position.set(-3.4, 7.2, 5.8);
  key.target.position.set(0, 0.9, 1.0);
  key.castShadow = quality.shadows;
  if (quality.shadows) {
    key.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
    const cam = key.shadow.camera;
    cam.left = -3.6;
    cam.right = 3.6;
    cam.top = 4.8;
    cam.bottom = -1.8;
    cam.near = 1;
    cam.far = 24;
    cam.updateProjectionMatrix();
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.025;
    key.shadow.radius = 4;
  }
  scene.add(key, key.target);

  const fill = new THREE.DirectionalLight(0xcfd9e6, 0.5);
  fill.position.set(5.2, 3.4, 3.6);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffd8ad, 0.85);
  rim.position.set(1.8, 4.6, -4.2);
  scene.add(rim);

  // ---------------------------------------------------------- Slate floor
  const slateTex = own(
    canvasTexture(makeSlateCanvas(), { repeat: [5, 5], anisotropy: quality.maxAnisotropy }),
  );
  const floorMat = own(
    new THREE.MeshStandardMaterial({
      map: slateTex,
      roughness: 0.62,
      metalness: 0.08,
      envMapIntensity: 0.55,
    }),
  );
  const floorGeo = own(new THREE.PlaneGeometry(26, 26));
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = quality.shadows;
  scene.add(floor);

  // Soft contact shadow pooled under the cabinet and the pulled-out drawer.
  const contactTex = own(canvasTexture(makeContactCanvas(), { wrap: false }));
  const contactMat = own(
    new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, opacity: 0.6, depthWrite: false }),
  );
  const contact = new THREE.Mesh(own(new THREE.PlaneGeometry(7.4, 5.6)), contactMat);
  contact.rotation.x = -Math.PI / 2;
  contact.position.set(0.18, 0.004, 0.55);
  contact.renderOrder = 1;
  scene.add(contact);

  // ---------------------------------------------------------------- Materials
  const brassMat = own(
    new THREE.MeshStandardMaterial({ color: 0xc8a05c, metalness: 0.95, roughness: 0.25, envMapIntensity: 1.3 }),
  );
  const brassCupMat = own(
    new THREE.MeshStandardMaterial({
      color: 0xc8a05c,
      metalness: 0.95,
      roughness: 0.25,
      envMapIntensity: 1.3,
      side: THREE.DoubleSide,
    }),
  );
  const steelMat = own(
    new THREE.MeshStandardMaterial({ color: 0x878d92, metalness: 0.9, roughness: 0.38, envMapIntensity: 1.05 }),
  );
  const steelDarkMat = own(
    new THREE.MeshStandardMaterial({ color: 0x5a5f63, metalness: 0.85, roughness: 0.46, envMapIntensity: 0.9 }),
  );
  const cavityMat = own(new THREE.MeshStandardMaterial({ color: 0x110e0b, roughness: 0.95, metalness: 0 }));
  const plinthMat = own(new THREE.MeshStandardMaterial({ color: 0x2b1e15, roughness: 0.58, metalness: 0.02 }));

  const paintFrontTex = own(
    canvasTexture(makePaintedCanvas('#e7decd', '#fbf6ea', '#b6a78f', 71), {
      repeat: [1.7, 1.2],
      anisotropy: quality.maxAnisotropy,
    }),
  );
  const paintSideTex = own(
    canvasTexture(makePaintedCanvas('#e4dac8', '#f8f2e6', '#b2a288', 79), {
      repeat: [1.2, 2.2],
      anisotropy: quality.maxAnisotropy,
    }),
  );
  const paintTrimTex = own(
    canvasTexture(makePaintedCanvas('#eae1d1', '#fcf8ee', '#b9aa94', 83), {
      repeat: [2.2, 0.6],
      anisotropy: quality.maxAnisotropy,
    }),
  );
  const paintFrontMat = own(
    new THREE.MeshStandardMaterial({ map: paintFrontTex, roughness: 0.52, metalness: 0, envMapIntensity: 0.42 }),
  );
  const paintSideMat = own(
    new THREE.MeshStandardMaterial({ map: paintSideTex, roughness: 0.56, metalness: 0, envMapIntensity: 0.36 }),
  );
  const paintTrimMat = own(
    new THREE.MeshStandardMaterial({ map: paintTrimTex, roughness: 0.48, metalness: 0, envMapIntensity: 0.46 }),
  );

  const mapleTex = own(
    canvasTexture(
      makeWoodCanvas({
        base: '#d2ac76',
        light: '#f3d9ac',
        dark: '#8a6036',
        seed: 43,
        lineCount: 190,
        knots: 0,
        contrast: 0.8,
        size: 1024,
      }),
      { repeat: [2.2, 0.7], anisotropy: quality.maxAnisotropy },
    ),
  );
  const mapleMat = own(
    new THREE.MeshStandardMaterial({ map: mapleTex, roughness: 0.68, metalness: 0, envMapIntensity: 0.3 }),
  );

  // ============================================================ Cabinet shell
  const cabinet = new THREE.Group();
  cabinet.name = 'FileCabinet';
  scene.add(cabinet);

  const bodyMidY = 0.12 + (CABINET.height - 0.12) / 2;
  const bodyH = CABINET.height - 0.12;
  const bodyDepth = CABINET.closedFrontZ - CABINET.backZ;
  const bodyMidZ = (CABINET.closedFrontZ + CABINET.backZ) / 2;

  // Side boards.
  const sideGeo = own(new RoundedBoxGeometry(CABINET.sideT, bodyH, bodyDepth, 2, 0.022));
  for (const sx of [-(CABINET.width / 2 - CABINET.sideT / 2), CABINET.width / 2 - CABINET.sideT / 2]) {
    const side = new THREE.Mesh(sideGeo, paintSideMat);
    side.position.set(sx, bodyMidY, bodyMidZ);
    side.castShadow = quality.shadows;
    side.receiveShadow = quality.shadows;
    cabinet.add(side);
  }

  // Top slab (mostly above the frame, but completes the cabinet).
  const topSlab = new THREE.Mesh(
    own(new RoundedBoxGeometry(CABINET.width + 0.14, 0.1, bodyDepth + 0.12, 4, 0.03)),
    paintTrimMat,
  );
  topSlab.position.set(0, CABINET.height + 0.03, bodyMidZ + 0.01);
  topSlab.castShadow = quality.shadows;
  topSlab.receiveShadow = quality.shadows;
  cabinet.add(topSlab);

  // Recessed dark plinth / shadow gap.
  const plinth = new THREE.Mesh(own(new RoundedBoxGeometry(2.98, 0.12, 1.84, 2, 0.02)), plinthMat);
  plinth.position.set(0, 0.06, -0.52);
  plinth.castShadow = quality.shadows;
  cabinet.add(plinth);

  // Plain face-frame rail closing the gap between the top drawer and the slab.
  const topRail = new THREE.Mesh(
    own(new RoundedBoxGeometry(CABINET.width - 0.02, 0.24, 0.07, 2, 0.014)),
    paintTrimMat,
  );
  topRail.position.set(0, CABINET.height - 0.11, CABINET.closedFrontZ - 0.02);
  topRail.castShadow = quality.shadows;
  topRail.receiveShadow = quality.shadows;
  cabinet.add(topRail);

  // Bottom rail of the carcass under the drawer stack.
  const bottomRail = new THREE.Mesh(
    own(new RoundedBoxGeometry(CABINET.width - 0.02, 0.05, 0.1, 2, 0.015)),
    paintTrimMat,
  );
  bottomRail.position.set(0, 0.135, CABINET.closedFrontZ - 0.055);
  bottomRail.receiveShadow = quality.shadows;
  cabinet.add(bottomRail);

  // Dark cavity filling the carcass behind the upper drawer fronts.
  const cavity = new THREE.Mesh(
    own(new THREE.BoxGeometry(CABINET.width - 0.18, 3.3, bodyDepth - 0.14)),
    cavityMat,
  );
  cavity.position.set(0, 1.18 + 1.65, bodyMidZ - 0.02);
  cabinet.add(cavity);

  // ======================================================== Shaker drawer fronts
  const frontW = CABINET.frontW;
  const frontH = CABINET.drawerH;
  const frameBar = CABINET.frameBar;
  const frontPanelZ = -0.065;

  const panelGeo = own(new RoundedBoxGeometry(frontW - 0.01, frontH - 0.01, 0.06, 2, 0.015));
  const railGeo = own(new RoundedBoxGeometry(frontW, frameBar, 0.065, 2, 0.016));
  const stileGeo = own(new RoundedBoxGeometry(frameBar, frontH - 2 * frameBar, 0.065, 2, 0.016));

  const cupPlateGeo = own(new RoundedBoxGeometry(0.62, 0.19, 0.024, 3, 0.05));
  const cupShellGeo = own(new THREE.CylinderGeometry(0.08, 0.08, 0.56, 22, 1, true, -Math.PI / 2, Math.PI));
  const holderGeo = own(new RoundedBoxGeometry(0.92, 0.185, 0.014, 2, 0.01));
  const holderLipGeo = own(new RoundedBoxGeometry(0.96, 0.017, 0.03, 2, 0.006));
  const cardGeo = own(new THREE.PlaneGeometry(0.86, 0.148));

  const openDrawerHits: THREE.Object3D[] = [];
  const flagOpen = (mesh: THREE.Mesh): THREE.Mesh => {
    mesh.userData.openDrawer = true;
    openDrawerHits.push(mesh);
    return mesh;
  };

  function makeShakerFront(faceZ: number, centerY: number): THREE.Group {
    const front = new THREE.Group();
    front.position.set(0, centerY, faceZ);

    const shadowed = (mesh: THREE.Mesh): THREE.Mesh => {
      mesh.castShadow = quality.shadows;
      mesh.receiveShadow = quality.shadows;
      return mesh;
    };

    const panel = shadowed(new THREE.Mesh(panelGeo, paintFrontMat));
    panel.position.set(0, 0, frontPanelZ);
    front.add(panel);

    const topRail = shadowed(new THREE.Mesh(railGeo, paintTrimMat));
    topRail.position.set(0, frontH / 2 - frameBar / 2, -0.0325);
    front.add(topRail);
    const bottomIsland = shadowed(new THREE.Mesh(railGeo, paintTrimMat));
    bottomIsland.position.set(0, -(frontH / 2 - frameBar / 2), -0.0325);
    front.add(bottomIsland);
    const leftStile = shadowed(new THREE.Mesh(stileGeo, paintTrimMat));
    leftStile.position.set(-(frontW / 2 - frameBar / 2), 0, -0.0325);
    front.add(leftStile);
    const rightStile = shadowed(new THREE.Mesh(stileGeo, paintTrimMat));
    rightStile.position.set(frontW / 2 - frameBar / 2, 0, -0.0325);
    front.add(rightStile);

    return front;
  }

  function addHardware(
    front: THREE.Group,
    label: HTMLCanvasElement,
    opts: { readonly isOpen: boolean },
  ): void {
    // Brass label holder + typed card (upper half of the recessed panel).
    const labelY = 0.19;
    const holder = new THREE.Mesh(holderGeo, brassMat);
    holder.position.set(0, labelY, 0.007);
    holder.castShadow = quality.shadows;
    const topLip = new THREE.Mesh(holderLipGeo, brassMat);
    topLip.position.set(0, labelY + 0.096, 0.015);
    const bottomLip = new THREE.Mesh(holderLipGeo, brassMat);
    bottomLip.position.set(0, labelY - 0.096, 0.015);
    const labelTex = own(canvasTexture(label, { wrap: false, anisotropy: quality.maxAnisotropy }));
    const labelMat = own(
      new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.82, metalness: 0, envMapIntensity: 0.25 }),
    );
    const card = new THREE.Mesh(cardGeo, labelMat);
    card.position.set(0, labelY, 0.0148);

    // Brass cup pull (lower half of the recessed panel).
    const pullY = -0.135;
    const plate = new THREE.Mesh(cupPlateGeo, brassMat);
    plate.position.set(0, pullY, 0.012);
    plate.castShadow = quality.shadows;
    const cup = new THREE.Mesh(cupShellGeo, brassCupMat);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(0, pullY, 0.022);
    cup.castShadow = quality.shadows;

    const pieces: THREE.Mesh[] = [holder, topLip, bottomLip, card, plate, cup];
    for (const mesh of pieces) {
      if (opts.isOpen) flagOpen(mesh);
      front.add(mesh);
    }
  }

  // The three closed drawers above the open one.
  for (let row = 1; row < CABINET.rows; row++) {
    const front = makeShakerFront(drawerFrontZ(row), drawerCenterY(row));
    const def = CLOSED_LABELS[CABINET.rows - 1 - row] ?? CLOSED_LABELS[0];
    addHardware(front, drawLabelCard({ small: def?.small ?? '', main: def?.main ?? '', seed: row }), { isOpen: false });
    cabinet.add(front);
  }

  // The pulled-out bottom drawer front.
  const openFront = makeShakerFront(drawerFrontZ(CABINET.openRow), drawerCenterY(CABINET.openRow));
  addHardware(
    openFront,
    drawLabelCard({
      small: 'S. K. F. RAIS · PRIVATE FILES · 01–10',
      main: 'The Catalogue of Works',
      seed: 9,
    }),
    { isOpen: true },
  );
  for (const child of openFront.children) {
    if (child instanceof THREE.Mesh) {
      if ((child as THREE.Mesh).userData.openDrawer) continue;
      flagOpen(child as THREE.Mesh);
    }
  }
  cabinet.add(openFront);

  // ============================================================= Open drawer box
  const drawer = new THREE.Group();
  drawer.name = 'OpenDrawer';
  const innerFrontZ = OPEN_DRAWER.innerFrontZ;
  const boxCenterZ = innerFrontZ - OPEN_DRAWER.boxDepth / 2;
  const wallCenterY = OPEN_DRAWER.bottomY + OPEN_DRAWER.wallH / 2;

  // Pale maple sides, bottom and back.
  const boxSideGeo = own(new RoundedBoxGeometry(OPEN_DRAWER.boxSideT, OPEN_DRAWER.wallH, OPEN_DRAWER.boxDepth, 2, 0.012));
  for (const sx of [-(OPEN_DRAWER.boxOuterW / 2 - OPEN_DRAWER.boxSideT / 2), OPEN_DRAWER.boxOuterW / 2 - OPEN_DRAWER.boxSideT / 2]) {
    const side = new THREE.Mesh(boxSideGeo, mapleMat);
    side.position.set(sx, wallCenterY, boxCenterZ);
    side.castShadow = quality.shadows;
    side.receiveShadow = quality.shadows;
    drawer.add(side);
  }
  const boxBottom = new THREE.Mesh(
    own(new RoundedBoxGeometry(OPEN_DRAWER.boxOuterW, OPEN_DRAWER.bottomT, OPEN_DRAWER.boxDepth, 2, 0.01)),
    mapleMat,
  );
  boxBottom.position.set(0, OPEN_DRAWER.bottomY + OPEN_DRAWER.bottomT / 2, boxCenterZ);
  boxBottom.castShadow = quality.shadows;
  boxBottom.receiveShadow = quality.shadows;
  drawer.add(boxBottom);

  const boxBack = new THREE.Mesh(
    own(new RoundedBoxGeometry(OPEN_DRAWER.boxOuterW, OPEN_DRAWER.wallH, 0.045, 2, 0.01)),
    mapleMat,
  );
  boxBack.position.set(0, wallCenterY, innerFrontZ - OPEN_DRAWER.boxDepth + 0.0225);
  boxBack.castShadow = quality.shadows;
  drawer.add(boxBack);

  // Steel hanging rails along the inner sides.
  const hangerRailGeo = own(new THREE.BoxGeometry(0.024, 0.06, OPEN_DRAWER.boxDepth - 0.12));
  for (const sx of [-(OPEN_DRAWER.innerHalfW - 0.012), OPEN_DRAWER.innerHalfW - 0.012]) {
    const rail = new THREE.Mesh(hangerRailGeo, steelMat);
    rail.position.set(sx, 0.9, boxCenterZ - 0.02);
    rail.castShadow = quality.shadows;
    drawer.add(rail);
  }

  // Telescopic steel slides visible along both outer sides of the drawer.
  const slideOuterGeo = own(new THREE.BoxGeometry(0.028, 0.058, 1.74));
  const slideInnerGeo = own(new THREE.BoxGeometry(0.022, 0.044, 1.62));
  for (const sx of [-1, 1]) {
    const outer = new THREE.Mesh(slideOuterGeo, steelDarkMat);
    outer.position.set(sx * (OPEN_DRAWER.boxOuterW / 2 + 0.02), OPEN_DRAWER.bottomY + 0.12, boxCenterZ - 0.05);
    outer.castShadow = quality.shadows;
    drawer.add(outer);
    const inner = new THREE.Mesh(slideInnerGeo, steelMat);
    inner.position.set(sx * (OPEN_DRAWER.boxOuterW / 2 + 0.045), OPEN_DRAWER.bottomY + 0.12, boxCenterZ - 0.39);
    inner.castShadow = quality.shadows;
    drawer.add(inner);
  }

  cabinet.add(drawer);

  // ----------------------------------------------------------------- Dust
  let dust: THREE.Points | null = null;
  let dustBase: Float32Array | null = null;
  if (quality.dustCount > 0) {
    const count = Math.round(quality.dustCount * 0.85);
    const rnd = mulberry32(771);
    const base = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      base[i * 3] = -2.8 + rnd() * 5.6;
      base[i * 3 + 1] = 0.5 + rnd() * 3.4;
      base[i * 3 + 2] = -0.6 + rnd() * 4.4;
    }
    const geo = own(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(base), 3));
    const mat = own(
      new THREE.PointsMaterial({
        color: 0xffe9c8,
        size: quality.tier === 'high' ? 0.026 : 0.034,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    dust = new THREE.Points(geo, mat);
    dust.frustumCulled = false;
    dustBase = base;
    scene.add(dust);
  }
  const dustAttr = dust ? (dust.geometry.getAttribute('position') as THREE.BufferAttribute) : null;

  return {
    openDrawerHits,
    update(time: number, motionEnabled: boolean): void {
      if (!dust || !dustBase || !dustAttr || !motionEnabled) return;
      const arr = dustAttr.array as Float32Array;
      for (let i = 0; i < dustBase.length / 3; i++) {
        const b = i * 3;
        const phase = i * 1.71;
        arr[b] = (dustBase[b] ?? 0) + Math.sin(time * 0.11 + phase) * 0.16;
        arr[b + 1] = (dustBase[b + 1] ?? 0) + Math.sin(time * 0.24 + phase * 1.3) * 0.08;
        arr[b + 2] = (dustBase[b + 2] ?? 0) + Math.cos(time * 0.09 + phase) * 0.12;
      }
      dustAttr.needsUpdate = true;
    },
    dispose(): void {
      scene.environment = null;
      scene.fog = null;
      for (const item of owned) item.dispose();
      for (const item of trash) item.dispose();
      owned.length = 0;
      trash.length = 0;
    },
  };
}
