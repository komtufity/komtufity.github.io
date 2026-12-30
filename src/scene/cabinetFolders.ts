/**
 * Ten tabbed hanging folders standing in the open drawer, front to back. Each
 * folder is a coloured card folder with a cream paper stack inside, metal
 * hanger caps on its top corners, a printed cover sheet and a tab sticker.
 * One shared set of geometries keeps the draw-call count low; the scene lifts
 * the active folder out of the row.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Project } from '../config/projects';
import type { QualitySettings } from '../core/quality';
import { FOLDER, FOLDER_COLORS, folderSlotZ, tabRaise } from './cabinetLayout';
import {
  drawFolderCover,
  drawFolderTab,
  loadCatalogueFonts,
  loadImage,
} from './fileArt';

export interface FolderRig {
  readonly index: number;
  readonly z: number;
  readonly color: number;
  /** Extra tab height this folder carries in the drawer's stepped fan. */
  readonly extra: number;
  /** Docked x of the tab along the folder's top edge. */
  readonly tabX: number;
  /** Folder group, docked at (0, FOLDER.originY, z) when lift = 0. */
  readonly group: THREE.Group;
  /** Tall tab box and its printed sticker (re-posed as the folder lifts). */
  readonly tab: THREE.Mesh;
  readonly tabLabel: THREE.Mesh;
  /** 0 = in the row, 1 = held up in front of the drawer. */
  lift: number;
  readonly hits: readonly THREE.Object3D[];
}

export interface FoldersBuild {
  readonly group: THREE.Group;
  readonly folders: readonly FolderRig[];
  readonly allHits: readonly THREE.Object3D[];
  dispose(): void;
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

/** Tab column for folder i: a four-column cycle so neighbours always differ. */
export function tabColumn(index: number): number {
  return index % FOLDER.tabCols.length;
}

export async function createFolders(projects: readonly Project[], quality: QualitySettings): Promise<FoldersBuild> {
  await loadCatalogueFonts();
  const plates = await Promise.all(projects.map((p) => loadImage(p.images[0].src)));

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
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
  const anisotropy = quality.maxAnisotropy;
  const shadows = quality.shadows;

  // --- Shared geometry ------------------------------------------------------
  const panelGeo = trackGeo(new RoundedBoxGeometry(FOLDER.width, FOLDER.height, FOLDER.panelT, 2, 0.014));
  const papersGeo = trackGeo(new THREE.BoxGeometry(FOLDER.papersW, FOLDER.papersH, FOLDER.papersT));
  const tabGeo = trackGeo(new RoundedBoxGeometry(FOLDER.tabW, FOLDER.tabH, FOLDER.tabT, 2, 0.022));
  const coverGeo = trackGeo(new THREE.PlaneGeometry(FOLDER.coverW, FOLDER.coverH));
  const labelGeo = trackGeo(new THREE.PlaneGeometry(FOLDER.labelW, FOLDER.labelH));

  // Hanger caps: two small steel clamps on the folder's top corners.
  const capParts: THREE.BufferGeometry[] = [
    new THREE.BoxGeometry(0.09, 0.082, 0.11).translate(-(FOLDER.width / 2 - 0.03), FOLDER.height / 2 + 0.014, 0),
    new THREE.BoxGeometry(0.09, 0.082, 0.11).translate(FOLDER.width / 2 - 0.03, FOLDER.height / 2 + 0.014, 0),
  ];
  const capsMerged = mergeGeometries(capParts, false);
  for (const part of capParts) part.dispose();
  if (!capsMerged) throw new Error('Could not build folder hanger caps.');
  const capsGeo = trackGeo(capsMerged);

  // --- Shared materials -----------------------------------------------------
  const paperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xf3ecdc, roughness: 0.92, metalness: 0, envMapIntensity: 0.2 }),
  );
  const capMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1e1d1b, roughness: 0.5, metalness: 0.55, envMapIntensity: 0.8 }),
  );

  const group = new THREE.Group();
  group.name = 'FileFolders';
  const folders: FolderRig[] = [];
  const allHits: THREE.Object3D[] = [];

  projects.forEach((project, i) => {
    const plate = plates[i];
    if (!plate) return;
    const z = folderSlotZ(i);
    const color = FOLDER_COLORS[i % FOLDER_COLORS.length] ?? 0xc7a05c;
    const tabX = FOLDER.tabCols[tabColumn(i)] ?? 0;

    const folderMat = trackMat(
      new THREE.MeshStandardMaterial({ color, roughness: 0.84, metalness: 0, envMapIntensity: 0.3 }),
    );

    const group_i = new THREE.Group();
    group_i.name = `Folder-${project.id}`;
    group_i.position.set(0, FOLDER.originY, z);

    // Front and back panels of the folder.
    const front = new THREE.Mesh(panelGeo, folderMat);
    front.position.set(0, 0, FOLDER.frontOffset);
    front.castShadow = shadows;
    front.receiveShadow = shadows;
    front.userData.cardIndex = i;
    group_i.add(front);

    const back = new THREE.Mesh(panelGeo, folderMat);
    back.position.set(0, 0, FOLDER.backOffset);
    back.castShadow = shadows;
    back.receiveShadow = shadows;
    back.userData.cardIndex = i;
    group_i.add(back);

    // Stack of papers between the panels.
    const papers = new THREE.Mesh(papersGeo, paperMat);
    papers.position.set(0, FOLDER.paperCenterY, 0);
    papers.castShadow = shadows;
    papers.receiveShadow = shadows;
    papers.userData.cardIndex = i;
    group_i.add(papers);

    // Hanger caps.
    const caps = new THREE.Mesh(capsGeo, capMat);
    caps.castShadow = shadows;
    caps.userData.cardIndex = i;
    group_i.add(caps);

    // Tab + typed sticker. Deeper folders in each column carry a taller tab
    // (extending upward) so every label stays legible in the stepped fan.
    const extra = tabRaise(i);
    const tabY = FOLDER.tabY + extra / 2;
    const tab = new THREE.Mesh(tabGeo, folderMat);
    tab.position.set(tabX, tabY, FOLDER.frontOffset);
    tab.scale.y = (FOLDER.tabH + extra) / FOLDER.tabH;
    tab.castShadow = shadows;
    tab.receiveShadow = shadows;
    tab.userData.cardIndex = i;
    group_i.add(tab);

    const tabTex = trackTex(canvasTexture(drawFolderTab({ project }), anisotropy));
    const tabMat = trackMat(
      new THREE.MeshStandardMaterial({ map: tabTex, roughness: 0.86, metalness: 0, envMapIntensity: 0.22 }),
    );
    const tabLabel = new THREE.Mesh(labelGeo, tabMat);
    tabLabel.position.set(
      tabX,
      FOLDER.tabY + FOLDER.tabH / 2 - 0.012 - FOLDER.labelH / 2 + extra,
      FOLDER.frontOffset + FOLDER.tabT / 2 + 0.0015,
    );
    tabLabel.userData.cardIndex = i;
    group_i.add(tabLabel);

    // Printed cover sheet on the front panel.
    const coverTex = trackTex(canvasTexture(drawFolderCover({ project, plate, index: i, total: projects.length }), anisotropy));
    const coverMat = trackMat(
      new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.88, metalness: 0, envMapIntensity: 0.22 }),
    );
    const cover = new THREE.Mesh(coverGeo, coverMat);
    cover.position.set(0, FOLDER.coverY, FOLDER.frontOffset + FOLDER.panelT / 2 + 0.0015);
    cover.userData.cardIndex = i;
    group_i.add(cover);

    group.add(group_i);
    const hits = [front, back, papers, caps, tab, tabLabel, cover];
    allHits.push(...hits);
    folders.push({ index: i, z, color, extra, tabX, group: group_i, tab, tabLabel, lift: 0, hits });
  });

  return {
    group,
    folders,
    allHits,
    dispose(): void {
      for (const tex of textures) tex.dispose();
      for (const mat of materials) mat.dispose();
      for (const geo of geometries) geo.dispose();
      textures.length = 0;
      materials.length = 0;
      geometries.length = 0;
    },
  };
}
