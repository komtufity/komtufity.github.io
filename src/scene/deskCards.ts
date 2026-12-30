/**
 * Builds the ten index cards that ride the spindle of the Index Desk: thick
 * die-cut paper cards with printed front and back faces, brass eyelets, and
 * staggered index tabs. The wheel group rotates about X to bring a card forward.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Project } from '../config/projects';
import type { QualitySettings } from '../core/quality';
import {
  CARD_HOLE_Y,
  CARD_PLANE,
  drawCardBack,
  drawCardFront,
  drawTabLabel,
  loadCatalogueFonts,
  loadImage,
} from './cardArt';

export const CARD_COUNT_SPACING = 0.062;
const CARD_WIDTH = 1.0;
const CARD_HEIGHT = 1.2;
const CARD_BOTTOM = 0.11;
const CARD_CORNER = 0.055;
const CARD_HOLE_RADIUS = 0.06;
const TAB_WIDTH = 0.3;

export interface CardRig {
  readonly index: number;
  readonly slot: THREE.Group;
  readonly pivot: THREE.Group;
  readonly hitMeshes: readonly THREE.Object3D[];
  /** 0 = seated in the wheel, 1 = lifted out toward the reader. */
  lift: number;
}

export interface CardsBuild {
  readonly wheelGroup: THREE.Group;
  readonly cards: readonly CardRig[];
  readonly step: number;
  readonly spacing: number;
  dispose(): void;
}

function roundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x0 = -width / 2;
  const x1 = width / 2;
  const y0 = CARD_BOTTOM;
  const y1 = CARD_BOTTOM + height;
  s.moveTo(x0 + radius, y0);
  s.lineTo(x1 - radius, y0);
  s.quadraticCurveTo(x1, y0, x1, y0 + radius);
  s.lineTo(x1, y1 - radius);
  s.quadraticCurveTo(x1, y1, x1 - radius, y1);
  s.lineTo(x0 + radius, y1);
  s.quadraticCurveTo(x0, y1, x0, y1 - radius);
  s.lineTo(x0, y0 + radius);
  s.quadraticCurveTo(x0, y0, x0 + radius, y0);
  return s;
}

function canvasTexture(canvas: HTMLCanvasElement, anisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export async function createCards(
  projects: readonly Project[],
  quality: QualitySettings,
  maxAnisotropy: number,
): Promise<CardsBuild> {
  const anisotropy = Math.min(maxAnisotropy, quality.maxAnisotropy);
  await loadCatalogueFonts();
  const plates = await Promise.all(projects.map((p) => loadImage(p.images[0].src)));

  const textures: THREE.Texture[] = [];
  const materials: THREE.Material[] = [];
  const geometries: THREE.BufferGeometry[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };
  const trackTex = <T extends THREE.Texture>(tex: T): T => {
    textures.push(tex);
    return tex;
  };

  const count = projects.length;
  const step = (Math.PI * 2) / count;
  const spacing = CARD_COUNT_SPACING;

  // --- Shared geometry -----------------------------------------------------
  const outline = roundedRectShape(CARD_WIDTH, CARD_HEIGHT, CARD_CORNER);
  const hole = new THREE.Path();
  hole.absarc(0, CARD_HOLE_Y, CARD_HOLE_RADIUS, 0, Math.PI * 2, true);
  outline.holes.push(hole);

  const bodyGeo = trackGeo(
    new THREE.ExtrudeGeometry(outline, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.011,
      bevelSize: 0.009,
      bevelSegments: 2,
      curveSegments: quality.curveSegments,
      steps: 1,
    }),
  );
  bodyGeo.translate(0, 0, -0.015);
  bodyGeo.computeVertexNormals();

  const planeGeo = trackGeo(new THREE.PlaneGeometry(CARD_PLANE.width, CARD_PLANE.height));
  const eyeletGeo = trackGeo(new THREE.TorusGeometry(0.064, 0.013, 8, quality.radialSegments >= 22 ? 28 : 18));
  const tabGeo = trackGeo(new RoundedBoxGeometry(TAB_WIDTH, 0.085, 0.038, 2, 0.013));
  const tabLabelGeo = trackGeo(new THREE.PlaneGeometry(0.272, 0.076));

  // --- Shared materials ----------------------------------------------------
  const paperEdgeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6dbc6,
      roughness: 0.9,
      metalness: 0,
    }),
  );
  const tabPaperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf0e8d7,
      roughness: 0.86,
      metalness: 0,
    }),
  );
  const eyeletMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc59a55,
      metalness: 0.94,
      roughness: 0.26,
      envMapIntensity: 1.25,
    }),
  );

  // --- Cards ---------------------------------------------------------------
  const wheelGroup = new THREE.Group();
  wheelGroup.name = 'CardWheel';
  const cards: CardRig[] = [];

  for (let i = 0; i < count; i++) {
    const project = projects[i];
    const plate = plates[i];
    if (!project || !plate) continue;

    const frontTex = trackTex(canvasTexture(drawCardFront({ project, plate, index: i, total: count }), anisotropy));
    const backTex = trackTex(canvasTexture(drawCardBack({ project, index: i }), anisotropy));
    const tabTex = trackTex(canvasTexture(drawTabLabel(project), anisotropy));

    const frontMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: frontTex,
        alphaTest: 0.5,
        roughness: 0.86,
        metalness: 0,
      }),
    );
    const backMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: backTex,
        alphaTest: 0.5,
        roughness: 0.88,
        metalness: 0,
      }),
    );
    const tabMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: tabTex,
        roughness: 0.84,
        metalness: 0,
      }),
    );

    const slot = new THREE.Group();
    slot.name = `CardSlot-${project.id}`;
    slot.position.x = (i - (count - 1) / 2) * spacing;
    // Cards fan backwards from the front: the next card waits behind the top.
    slot.rotation.x = -i * step;

    const pivot = new THREE.Group();
    pivot.name = `CardPivot-${project.id}`;

    const body = new THREE.Mesh(bodyGeo, paperEdgeMat);
    body.castShadow = quality.shadows;
    body.receiveShadow = quality.shadows;
    body.userData.cardIndex = i;
    pivot.add(body);

    const front = new THREE.Mesh(planeGeo, frontMat);
    front.position.set(0, CARD_PLANE.centerY, 0.0315);
    front.userData.cardIndex = i;
    pivot.add(front);

    const back = new THREE.Mesh(planeGeo, backMat);
    back.position.set(0, CARD_PLANE.centerY, -0.0315);
    back.rotation.y = Math.PI;
    back.userData.cardIndex = i;
    pivot.add(back);

    const eyelet = new THREE.Mesh(eyeletGeo, eyeletMat);
    eyelet.position.set(0, CARD_HOLE_Y, 0.036);
    pivot.add(eyelet);

    // Staggered index tabs: left, centre, right, repeating on a 3-card cycle.
    const tabX = [-0.3, 0, 0.3][i % 3] ?? 0;
    const tab = new THREE.Mesh(tabGeo, tabPaperMat);
    tab.position.set(tabX, 1.3425, 0);
    tab.castShadow = quality.shadows;
    tab.userData.cardIndex = i;
    pivot.add(tab);

    const tabLabel = new THREE.Mesh(tabLabelGeo, tabMat);
    tabLabel.position.set(tabX, 1.3425, 0.0205);
    tabLabel.userData.cardIndex = i;
    pivot.add(tabLabel);

    slot.add(pivot);
    wheelGroup.add(slot);
    cards.push({ index: i, slot, pivot, hitMeshes: [front, back, body, tab, tabLabel], lift: 0 });
  }

  return {
    wheelGroup,
    cards,
    step,
    spacing,
    dispose(): void {
      for (const tex of textures) tex.dispose();
      for (const mat of materials) mat.dispose();
      for (const geo of geometries) geo.dispose();
    },
  };
}
