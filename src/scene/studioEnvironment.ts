/**
 * A tiny procedural light tent baked into a PMREM environment map. Warm softbox
 * above/front-left, a long overhead strip, a cool window on the right and a
 * small hot kicker for brass glints. No downloaded HDRIs.
 */
import * as THREE from 'three';

export interface StudioEnvironment {
  readonly texture: THREE.Texture;
  dispose(): void;
}

export function createStudioEnvironment(renderer: THREE.WebGLRenderer, size: number): StudioEnvironment {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileCubemapShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2a2119);

  const disposables: Array<{ dispose(): void }> = [];
  const panel = (
    color: number,
    intensity: number,
    position: [number, number, number],
    width: number,
    height: number,
    lookAt: [number, number, number] = [0, 1.4, 0],
  ): void => {
    const geo = new THREE.PlaneGeometry(width, height);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    envScene.add(mesh);
    disposables.push(geo, mat);
  };

  // Warm key softbox, front-left.
  panel(0xfff0d6, 4.6, [-5.6, 4.2, 4.6], 5.4, 4.2);
  // Long overhead strip.
  panel(0xfff8ec, 7.5, [0.2, 7.6, 1.2], 8.5, 1.5, [0, 0, 1]);
  // Cool fill window on the right.
  panel(0xc8dcff, 2.0, [6.4, 2.4, 2.4], 3.0, 4.6);
  // Small hot kicker for sharp highlights on brass.
  panel(0xffffff, 16.0, [-2.6, 2.7, 6.6], 1.6, 0.45);
  // Warm floor bounce.
  panel(0xffc98c, 0.9, [0, -4.2, 0.5], 12, 10, [0, 0, 0.5]);
  // A darker flag on the far right gives the metal contrast.
  panel(0x0f0c09, 1.0, [4.2, 3.6, -3.5], 4.5, 5.0);

  const target = pmrem.fromScene(envScene, 0.035, 0.1, 100, { size });
  pmrem.dispose();
  for (const item of disposables) item.dispose();

  return {
    texture: target.texture,
    dispose: () => target.dispose(),
  };
}
