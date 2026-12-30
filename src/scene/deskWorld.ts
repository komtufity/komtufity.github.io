/**
 * The Index Desk environment: warm paper studio, oak desktop, an oak-and-brass
 * revolving card index (turned posts, knurled knob, ratchet wheel and pawl,
 * spindle and collars), and the archivist's props — a brass magnifying glass,
 * oxblood ribbon, stack of catalogue slips, rubber stamp and ink pad, plus
 * drifting dust in the window light. Fully procedural; nothing is downloaded.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { QualitySettings } from '../core/quality';
import {
  canvasTexture,
  makeContactCanvas,
  makeMakerPlateCanvas,
  makeSlipCanvas,
  makeWallCanvas,
  makeWoodCanvas,
} from './proceduralTextures';
import { createStudioEnvironment } from './studioEnvironment';
import { mulberry32 } from './rng';

export const AXIS_Y = 1.68;
export const PLINTH_TOP = 0.16;

export interface DeskWorld {
  /** Called every frame with the gear angle (radians) and card step angle. */
  setMechanism(angle: number, stepRad: number): void;
  /** Ambient animation for dust motes. */
  update(time: number, motionEnabled: boolean): void;
  dispose(): void;
}

type Disposable = { dispose(): void };

function lathePoints(rows: ReadonlyArray<readonly [number, number]>): THREE.Vector2[] {
  return rows.map(([r, y]) => new THREE.Vector2(Math.max(0, r), y));
}

/** A flat ribbon mesh following a Catmull-Rom curve, width along cross(tangent, N). */
function createRibbonGeometry(points: THREE.Vector3[], width: number, segments: number): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.45);
  const samples = curve.getPoints(segments);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const normal = new THREE.Vector3(0, 0.85, 0.55).normalize();
  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i];
    if (!p) continue;
    const prev = samples[Math.max(0, i - 1)] ?? p;
    const next = samples[Math.min(samples.length - 1, i + 1)] ?? p;
    tangent.subVectors(next, prev).normalize();
    side.crossVectors(tangent, normal);
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    side.normalize().multiplyScalar(width / 2);
    positions.push(p.x - side.x, p.y - side.y, p.z - side.z);
    positions.push(p.x + side.x, p.y + side.y, p.z + side.z);
    const t = i / (samples.length - 1);
    uvs.push(0, t, 1, t);
    if (i < samples.length - 1) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Trapezoid-toothed ratchet gear with hub hole and five lightening holes. */
function createGearShape(teeth: number, rootR: number, outerR: number): THREE.Shape {
  const shape = new THREE.Shape();
  const seg = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * seg;
    const pts: Array<[number, number]> = [
      [Math.cos(a) * rootR, Math.sin(a) * rootR],
      [Math.cos(a + seg * 0.18) * outerR, Math.sin(a + seg * 0.18) * outerR],
      [Math.cos(a + seg * 0.46) * outerR, Math.sin(a + seg * 0.46) * outerR],
      [Math.cos(a + seg * 0.62) * rootR, Math.sin(a + seg * 0.62) * rootR],
      [Math.cos(a + seg * 0.9) * rootR, Math.sin(a + seg * 0.9) * rootR],
    ];
    pts.forEach(([x, y], idx) => {
      if (i === 0 && idx === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();
  const hub = new THREE.Path();
  hub.absarc(0, 0, 0.092, 0, Math.PI * 2, true);
  shape.holes.push(hub);
  for (let k = 0; k < 5; k++) {
    const angle = (k / 5) * Math.PI * 2 + 0.3;
    const h = new THREE.Path();
    h.absarc(Math.cos(angle) * 0.195, Math.sin(angle) * 0.195, 0.045, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }
  return shape;
}

export function buildDeskWorld(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  quality: QualitySettings,
): DeskWorld {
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
  scene.environmentIntensity = 0.82;
  scene.background = new THREE.Color('#e7dac4');
  keep(env);

  // ---------------------------------------------------------------- Lights
  const hemi = new THREE.HemisphereLight(0xfff4e3, 0x765637, 0.62);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff0d9, 2.55);
  key.position.set(-3.8, 6.9, 5.4);
  key.target.position.set(0, 1.05, 0);
  key.castShadow = quality.shadows;
  if (quality.shadows) {
    key.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
    const cam = key.shadow.camera;
    cam.left = -3.9;
    cam.right = 3.9;
    cam.top = 4.6;
    cam.bottom = -1.5;
    cam.near = 1;
    cam.far = 20;
    cam.updateProjectionMatrix();
    key.shadow.bias = -0.00035;
    key.shadow.normalBias = 0.028;
    key.shadow.radius = 4;
  }
  scene.add(key, key.target);

  const fill = new THREE.DirectionalLight(0xccdcff, 0.5);
  fill.position.set(4.8, 3.2, 4.0);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffd7a6, 1.2);
  rim.position.set(1.4, 5.0, -3.8);
  scene.add(rim);

  // ------------------------------------------------------------ Desk & wall
  const woodOptsDesk = {
    base: '#b28354',
    light: '#e6c093',
    dark: '#4e3018',
    seed: 31,
    lineCount: 300,
    knots: 2,
  } as const;
  const woodOptsPlinth = {
    base: '#75502f',
    light: '#c08e5c',
    dark: '#2a180c',
    seed: 87,
    lineCount: 230,
    knots: 1,
  } as const;

  const deskTex = own(
    canvasTexture(makeWoodCanvas({ ...woodOptsDesk, size: 1024 }), {
      repeat: [2.1, 1.5],
      anisotropy: quality.maxAnisotropy,
    }),
  );
  const deskMat = own(new THREE.MeshStandardMaterial({ map: deskTex, roughness: 0.56, metalness: 0.0 }));
  const deskGeo = own(new RoundedBoxGeometry(17, 0.5, 9, 3, 0.05));
  const desk = new THREE.Mesh(deskGeo, deskMat);
  desk.position.set(0, -0.25, 0.55);
  desk.receiveShadow = quality.shadows;
  scene.add(desk);

  const wallTex = own(
    canvasTexture(makeWallCanvas(), { wrap: false, anisotropy: quality.maxAnisotropy }),
  );
  const wallMat = own(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 1, metalness: 0 }));
  const wallGeo = own(new THREE.PlaneGeometry(30, 12));
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.set(0, 4.9, -3.3);
  wall.receiveShadow = quality.shadows;
  scene.add(wall);

  // Soft contact shadow under the plinth (also keeps the low tier grounded).
  const contactTex = own(canvasTexture(makeContactCanvas(), { wrap: false }));
  const contactMat = own(
    new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, opacity: 0.62, depthWrite: false }),
  );
  const contactGeo = own(new THREE.PlaneGeometry(5.7, 3.1));
  const contact = new THREE.Mesh(contactGeo, contactMat);
  contact.rotation.x = -Math.PI / 2;
  contact.position.set(0.05, 0.006, 0.5);
  contact.renderOrder = 1;
  scene.add(contact);

  // ---------------------------------------------------------------- Materials
  const brassMat = own(
    new THREE.MeshStandardMaterial({ color: 0xc99d56, metalness: 0.95, roughness: 0.24, envMapIntensity: 1.3 }),
  );
  const brassSoftMat = own(
    new THREE.MeshStandardMaterial({ color: 0xb98d4c, metalness: 0.9, roughness: 0.36, envMapIntensity: 1.05 }),
  );
  const brassDarkMat = own(
    new THREE.MeshStandardMaterial({ color: 0x8a6534, metalness: 0.9, roughness: 0.4, envMapIntensity: 0.95 }),
  );
  const walnutMat = own(
    new THREE.MeshStandardMaterial({ color: 0x6b4326, metalness: 0.0, roughness: 0.34, envMapIntensity: 0.55 }),
  );
  const ebonyMat = own(
    new THREE.MeshStandardMaterial({ color: 0x261b14, metalness: 0.0, roughness: 0.3, envMapIntensity: 0.6 }),
  );
  const paperMat = own(new THREE.MeshStandardMaterial({ color: 0xf1e7d4, roughness: 0.9, metalness: 0 }));
  const paperShadeMat = own(new THREE.MeshStandardMaterial({ color: 0xe7dcc6, roughness: 0.92, metalness: 0 }));
  const ribbonMat = own(
    new THREE.MeshStandardMaterial({ color: 0x8c2b21, roughness: 0.5, metalness: 0.0, side: THREE.DoubleSide }),
  );
  const rubbersMat = own(new THREE.MeshStandardMaterial({ color: 0x5a3a3c, roughness: 0.92, metalness: 0 }));
  const inkMat = own(new THREE.MeshStandardMaterial({ color: 0x4a1816, roughness: 0.46, metalness: 0 }));
  const glassMat = own(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.24,
      roughness: 0.03,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );

  // ----------------------------------------------------------------- Plinth
  const plinthTex = own(
    canvasTexture(makeWoodCanvas({ ...woodOptsPlinth, size: 1024 }), {
      anisotropy: quality.maxAnisotropy,
    }),
  );
  const plinthMat = own(new THREE.MeshStandardMaterial({ map: plinthTex, roughness: 0.5, metalness: 0.02 }));
  const plinthGeo = own(new RoundedBoxGeometry(3.95, PLINTH_TOP, 1.74, 4, 0.055));
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.set(0, PLINTH_TOP / 2, 0.07);
  plinth.castShadow = quality.shadows;
  plinth.receiveShadow = quality.shadows;
  scene.add(plinth);

  // Brass inlay near the front edge.
  const inlayGeo = own(new RoundedBoxGeometry(3.52, 0.012, 0.022, 2, 0.005));
  const inlay = new THREE.Mesh(inlayGeo, brassMat);
  inlay.position.set(0, PLINTH_TOP + 0.002, 0.888);
  inlay.castShadow = false;
  scene.add(inlay);

  // Engraved maker's plate on the plinth face.
  const plateTex = own(canvasTexture(makeMakerPlateCanvas(), { wrap: false, anisotropy: quality.maxAnisotropy }));
  const plateMat = own(
    new THREE.MeshStandardMaterial({
      map: plateTex,
      metalness: 0.72,
      roughness: 0.34,
      envMapIntensity: 1.15,
    }),
  );
  const plateGeo = own(new THREE.PlaneGeometry(0.86, 0.128));
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.position.set(0, PLINTH_TOP / 2 + 0.004, 0.07 + 0.872);
  scene.add(plate);

  // ----------------------------------------------------------- Turned posts
  const POST_PROFILE: ReadonlyArray<readonly [number, number]> = [
    [0.0, 0.0],
    [0.195, 0.0],
    [0.2, 0.018],
    [0.2, 0.055],
    [0.185, 0.074],
    [0.13, 0.094],
    [0.105, 0.128],
    [0.105, 0.168],
    [0.085, 0.198],
    [0.085, 0.242],
    [0.1, 0.272],
    [0.1, 0.306],
    [0.075, 0.338],
    [0.07, 0.5],
    [0.086, 0.53],
    [0.086, 0.57],
    [0.068, 0.6],
    [0.064, 0.95],
    [0.08, 0.975],
    [0.08, 1.02],
    [0.064, 1.045],
    [0.06, 1.2],
    [0.076, 1.23],
    [0.092, 1.27],
    [0.118, 1.305],
    [0.15, 1.36],
    [0.168, 1.42],
    [0.168, 1.62],
    [0.148, 1.68],
    [0.1, 1.72],
    [0.076, 1.735],
    [0.076, 1.75],
    [0.06, 1.75],
    [0.0, 1.75],
  ];
  const postGeo = own(new THREE.LatheGeometry(lathePoints(POST_PROFILE), quality.radialSegments));
  const postXs = [-0.99, 0.99];
  const collarSpecs: Array<{ y: number; radius: number; tube: number }> = [
    { y: 0.074, radius: 0.118, tube: 0.02 },
    { y: 0.55, radius: 0.089, tube: 0.015 },
    { y: 1.008, radius: 0.083, tube: 0.015 },
    { y: 1.425, radius: 0.174, tube: 0.02 },
  ];
  for (const x of postXs) {
    const post = new THREE.Mesh(postGeo, walnutMat);
    post.position.set(x, PLINTH_TOP, 0);
    post.castShadow = quality.shadows;
    post.receiveShadow = quality.shadows;
    scene.add(post);

    for (const spec of collarSpecs) {
      const torusGeo = own(new THREE.TorusGeometry(spec.radius, spec.tube, 10, Math.max(18, quality.radialSegments)));
      const collar = new THREE.Mesh(torusGeo, brassMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(x, PLINTH_TOP + spec.y, 0);
      collar.castShadow = quality.shadows;
      scene.add(collar);
    }

    // Turned brass finial.
    const neckGeo = own(new THREE.CylinderGeometry(0.082, 0.104, 0.042, 20));
    const neck = new THREE.Mesh(neckGeo, brassMat);
    neck.position.set(x, PLINTH_TOP + 1.77, 0);
    neck.castShadow = quality.shadows;
    scene.add(neck);
    const ballGeo = own(new THREE.SphereGeometry(0.092, 22, 16));
    const ball = new THREE.Mesh(ballGeo, brassMat);
    ball.position.set(x, PLINTH_TOP + 1.855, 0);
    ball.castShadow = quality.shadows;
    scene.add(ball);
  }

  // Bearing caps where the spindle meets each post.
  const bearingGeo = own(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 32));
  const bearingInnerGeo = own(new THREE.CylinderGeometry(0.128, 0.128, 0.035, 28));
  const outerBearingXs = [-1.075, 1.075];
  const innerWasherXs = [-0.885, 0.885];
  for (const x of outerBearingXs) {
    const bearing = new THREE.Mesh(bearingGeo, brassMat);
    bearing.rotation.z = Math.PI / 2;
    bearing.position.set(x, AXIS_Y, 0);
    bearing.castShadow = quality.shadows;
    scene.add(bearing);
  }
  for (const x of innerWasherXs) {
    const washer = new THREE.Mesh(bearingInnerGeo, brassSoftMat);
    washer.rotation.z = Math.PI / 2;
    washer.position.set(x, AXIS_Y, 0);
    washer.castShadow = quality.shadows;
    scene.add(washer);
  }

  // Spindle through the card holes.
  const axleGeo = own(new THREE.CylinderGeometry(0.032, 0.032, 2.72, 20));
  const axle = new THREE.Mesh(axleGeo, brassMat);
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0, AXIS_Y, 0);
  axle.castShadow = quality.shadows;
  scene.add(axle);

  // --------------------------------------------------------- Knob (left)
  const KNOB_PROFILE: ReadonlyArray<readonly [number, number]> = [
    [0.0, 0.0],
    [0.07, 0.0],
    [0.078, 0.03],
    [0.064, 0.05],
    [0.1, 0.074],
    [0.158, 0.1],
    [0.196, 0.15],
    [0.208, 0.205],
    [0.202, 0.262],
    [0.172, 0.315],
    [0.118, 0.352],
    [0.062, 0.368],
    [0.0, 0.37],
  ];
  const knobGeo = own(new THREE.LatheGeometry(lathePoints(KNOB_PROFILE), quality.radialSegments));
  const knob = new THREE.Mesh(knobGeo, ebonyMat);
  knob.position.set(-1.1, AXIS_Y, 0);
  knob.rotation.z = Math.PI / 2;
  knob.castShadow = quality.shadows;
  scene.add(knob);

  const ferruleGeo = own(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 28));
  const ferrule = new THREE.Mesh(ferruleGeo, brassMat);
  ferrule.rotation.z = Math.PI / 2;
  ferrule.position.set(-1.115, AXIS_Y, 0);
  ferrule.castShadow = quality.shadows;
  scene.add(ferrule);

  // Brass button at the knob's end.
  const knobCapGeo = own(new THREE.CylinderGeometry(0.052, 0.058, 0.018, 22));
  const knobCap = new THREE.Mesh(knobCapGeo, brassMat);
  knobCap.rotation.z = Math.PI / 2;
  knobCap.position.set(-1.472, AXIS_Y, 0);
  scene.add(knobCap);

  // ------------------------------------------------- Ratchet wheel (right)
  const gearSpin = new THREE.Group();
  gearSpin.position.set(1.168, AXIS_Y, 0);
  const gearShape = createGearShape(34, 0.298, 0.35);
  const gearGeo = own(
    new THREE.ExtrudeGeometry(gearShape, {
      depth: 0.042,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.0045,
      bevelSegments: 2,
      curveSegments: 5,
    }),
  );
  gearGeo.translate(0, 0, -0.021);
  const gear = new THREE.Mesh(gearGeo, brassMat);
  gear.rotation.y = Math.PI / 2;
  gear.castShadow = quality.shadows;
  gearSpin.add(gear);
  // A raised hub ring on the outer face of the gear.
  const gearHubGeo = own(new THREE.TorusGeometry(0.095, 0.02, 10, 28));
  const gearHub = new THREE.Mesh(gearHubGeo, brassSoftMat);
  gearHub.rotation.y = Math.PI / 2;
  gearHub.position.x = 0.036;
  gearSpin.add(gearHub);
  scene.add(gearSpin);

  const axleNutGeo = own(new THREE.CylinderGeometry(0.072, 0.072, 0.065, 6));
  const axleNut = new THREE.Mesh(axleNutGeo, brassMat);
  axleNut.rotation.z = Math.PI / 2;
  axleNut.rotation.x = 0.3;
  axleNut.position.set(1.242, AXIS_Y, 0);
  axleNut.castShadow = quality.shadows;
  scene.add(axleNut);

  // Pawl lever resting on the ratchet teeth, pivoted above the wheel.
  const pawl = new THREE.Group();
  pawl.position.set(1.222, AXIS_Y, 0);
  const pawlBarGeo = own(new THREE.BoxGeometry(0.03, 0.238, 0.055));
  const pawlBar = new THREE.Mesh(pawlBarGeo, brassSoftMat);
  pawlBar.position.set(0, 0.3125, 0.2325);
  pawlBar.rotation.x = 2.615;
  pawlBar.castShadow = quality.shadows;
  pawl.add(pawlBar);
  const pawlTipGeo = own(new THREE.BoxGeometry(0.035, 0.045, 0.07));
  const pawlTip = new THREE.Mesh(pawlTipGeo, brassMat);
  pawlTip.position.set(0, 0.207, 0.305);
  pawlTip.rotation.x = 2.615;
  pawl.add(pawlTip);
  const pawlPinGeo = own(new THREE.CylinderGeometry(0.036, 0.036, 0.062, 16));
  const pawlPin = new THREE.Mesh(pawlPinGeo, brassMat);
  pawlPin.rotation.z = Math.PI / 2;
  pawlPin.position.set(0, 0.42, 0.17);
  pawlPin.castShadow = quality.shadows;
  pawl.add(pawlPin);
  const pawlBracketGeo = own(new THREE.BoxGeometry(0.228, 0.044, 0.066));
  const pawlBracket = new THREE.Mesh(pawlBracketGeo, brassDarkMat);
  pawlBracket.position.set(-0.114, 0.42, 0.17);
  pawlBracket.castShadow = quality.shadows;
  pawl.add(pawlBracket);
  scene.add(pawl);

  // -------------------------------------------------------------- Ribbon
  const ribbonPoints = [
    new THREE.Vector3(0.99, 0.172, -0.34),
    new THREE.Vector3(1.11, 0.172, -0.12),
    new THREE.Vector3(1.14, 0.172, 0.16),
    new THREE.Vector3(1.06, 0.172, 0.48),
    new THREE.Vector3(0.95, 0.172, 0.74),
    new THREE.Vector3(0.93, 0.12, 0.915),
    new THREE.Vector3(0.99, 0.045, 1.04),
    new THREE.Vector3(1.12, 0.018, 1.15),
    new THREE.Vector3(1.3, 0.015, 1.25),
    new THREE.Vector3(1.48, 0.018, 1.28),
    new THREE.Vector3(1.62, 0.024, 1.17),
  ];
  const ribbonGeo = own(createRibbonGeometry(ribbonPoints, 0.09, 96));
  const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbon.castShadow = quality.shadows;
  ribbon.receiveShadow = quality.shadows;
  scene.add(ribbon);

  // ------------------------------------------------------ Magnifying glass
  const magGroup = new THREE.Group();
  magGroup.position.set(-1.28, 0.052, 1.24);
  magGroup.rotation.y = -2.55;
  const magRingGeo = own(new THREE.TorusGeometry(0.268, 0.032, 14, 44));
  const magRing = new THREE.Mesh(magRingGeo, brassMat);
  magRing.rotation.x = Math.PI / 2;
  magRing.castShadow = quality.shadows;
  magGroup.add(magRing);
  const magGlassGeo = own(new THREE.CircleGeometry(0.256, 40));
  const magGlass = new THREE.Mesh(magGlassGeo, glassMat);
  magGlass.rotation.x = -Math.PI / 2;
  magGlass.position.y = 0.004;
  magGlass.renderOrder = 2;
  magGroup.add(magGlass);
  const magFerruleGeo = own(new THREE.CylinderGeometry(0.038, 0.046, 0.14, 18));
  const magFerrule = new THREE.Mesh(magFerruleGeo, brassMat);
  magFerrule.rotation.z = -Math.PI / 2;
  magFerrule.position.set(0.34, 0, 0);
  magFerrule.castShadow = quality.shadows;
  magGroup.add(magFerrule);
  const MAG_HANDLE: ReadonlyArray<readonly [number, number]> = [
    [0.0, 0.0],
    [0.042, 0.0],
    [0.046, 0.03],
    [0.05, 0.07],
    [0.06, 0.14],
    [0.066, 0.24],
    [0.062, 0.34],
    [0.048, 0.42],
    [0.0, 0.44],
  ];
  const magHandleGeo = own(new THREE.LatheGeometry(lathePoints(MAG_HANDLE), 22));
  const magHandle = new THREE.Mesh(magHandleGeo, ebonyMat);
  magHandle.rotation.z = -Math.PI / 2;
  magHandle.position.set(0.39, 0, 0);
  magHandle.castShadow = quality.shadows;
  magGroup.add(magHandle);
  scene.add(magGroup);

  // ---------------------------------------------------------- Slips stack
  const slips = new THREE.Group();
  slips.position.set(1.58, 0, 1.14);
  slips.rotation.y = -0.3;
  const slipBoxGeo = own(new RoundedBoxGeometry(0.62, 0.013, 0.42, 2, 0.004));
  const slipJitter: Array<[number, number, number]> = [
    [0.0, 0.0, 0.03],
    [0.022, -0.012, -0.05],
    [-0.014, 0.014, 0.04],
    [0.012, 0.01, -0.03],
    [-0.018, -0.01, 0.06],
    [0.004, 0.002, -0.02],
  ];
  slipJitter.forEach(([dx, dz, rot], i) => {
    const slip = new THREE.Mesh(slipBoxGeo, i % 2 === 0 ? paperMat : paperShadeMat);
    slip.position.set(dx, 0.008 + i * 0.0135, dz);
    slip.rotation.y = rot;
    slip.castShadow = quality.shadows;
    slip.receiveShadow = quality.shadows;
    slips.add(slip);
  });
  const slipTopGeo = own(new THREE.PlaneGeometry(0.6, 0.4));
  const slipTex = own(canvasTexture(makeSlipCanvas(), { wrap: false, anisotropy: quality.maxAnisotropy }));
  const slipMat = own(
    new THREE.MeshStandardMaterial({ map: slipTex, roughness: 0.9, metalness: 0, side: THREE.DoubleSide }),
  );
  const slipTop = new THREE.Mesh(slipTopGeo, slipMat);
  slipTop.rotation.x = -Math.PI / 2;
  slipTop.position.set(0.004, 0.0765, 0.002);
  slipTop.receiveShadow = quality.shadows;
  slips.add(slipTop);
  scene.add(slips);

  // ------------------------------------------------------- Stamp and ink pad
  const stamp = new THREE.Group();
  stamp.position.set(1.52, PLINTH_TOP, 0.66);
  const stampBaseGeo = own(new THREE.CylinderGeometry(0.118, 0.122, 0.066, 26));
  const stampBase = new THREE.Mesh(stampBaseGeo, walnutMat);
  stampBase.position.y = 0.045;
  stampBase.castShadow = quality.shadows;
  stamp.add(stampBase);
  const stampRubberGeo = own(new THREE.CylinderGeometry(0.108, 0.108, 0.014, 26));
  const stampRubber = new THREE.Mesh(stampRubberGeo, rubbersMat);
  stampRubber.position.y = 0.007;
  stamp.add(stampRubber);
  const STAMP_HANDLE: ReadonlyArray<readonly [number, number]> = [
    [0.0, 0.0],
    [0.07, 0.0],
    [0.086, 0.02],
    [0.07, 0.05],
    [0.045, 0.078],
    [0.038, 0.11],
    [0.052, 0.155],
    [0.082, 0.205],
    [0.098, 0.25],
    [0.088, 0.282],
    [0.05, 0.302],
    [0.0, 0.31],
  ];
  const stampHandleGeo = own(new THREE.LatheGeometry(lathePoints(STAMP_HANDLE), 24));
  const stampHandle = new THREE.Mesh(stampHandleGeo, ebonyMat);
  stampHandle.position.y = 0.078;
  stampHandle.castShadow = quality.shadows;
  stamp.add(stampHandle);
  const stampBandGeo = own(new THREE.CylinderGeometry(0.09, 0.09, 0.024, 26));
  const stampBand = new THREE.Mesh(stampBandGeo, brassMat);
  stampBand.position.y = 0.105;
  stamp.add(stampBand);
  scene.add(stamp);

  const inkPad = new THREE.Group();
  inkPad.position.set(1.78, PLINTH_TOP, 0.26);
  const tinGeo = own(new THREE.CylinderGeometry(0.148, 0.148, 0.036, 30));
  const tin = new THREE.Mesh(tinGeo, brassSoftMat);
  tin.position.y = 0.018;
  tin.castShadow = quality.shadows;
  inkPad.add(tin);
  const tinRimGeo = own(new THREE.TorusGeometry(0.148, 0.014, 10, 34));
  const tinRim = new THREE.Mesh(tinRimGeo, brassMat);
  tinRim.rotation.x = Math.PI / 2;
  tinRim.position.y = 0.036;
  inkPad.add(tinRim);
  const inkSurfaceGeo = own(new THREE.CircleGeometry(0.128, 32));
  const inkSurface = new THREE.Mesh(inkSurfaceGeo, inkMat);
  inkSurface.rotation.x = -Math.PI / 2;
  inkSurface.position.y = 0.0372;
  inkPad.add(inkSurface);
  scene.add(inkPad);

  // ----------------------------------------------------------------- Dust
  let dust: THREE.Points | null = null;
  let dustBase: Float32Array | null = null;
  if (quality.dustCount > 0) {
    const count = quality.dustCount;
    const rnd = mulberry32(771);
    const base = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      base[i * 3] = -3.0 + rnd() * 6.0;
      base[i * 3 + 1] = 0.35 + rnd() * 2.9;
      base[i * 3 + 2] = -1.9 + rnd() * 3.4;
    }
    const geo = own(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(base), 3));
    const mat = own(
      new THREE.PointsMaterial({
        color: 0xfff0d2,
        size: quality.tier === 'high' ? 0.03 : 0.036,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.55,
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
    setMechanism(angle: number, stepRad: number): void {
      gearSpin.rotation.x = angle;
      const frac = ((angle / stepRad) % 1 + 1) % 1;
      const bump = Math.sin(Math.PI * frac) ** 2 * 0.055;
      pawl.rotation.x = bump;
    },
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
      for (const item of owned) item.dispose();
      for (const item of trash) item.dispose();
      owned.length = 0;
      trash.length = 0;
    },
  };
}
