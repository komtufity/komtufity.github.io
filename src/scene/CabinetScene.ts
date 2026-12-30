/**
 * FileCabinetScene — the single WebGL renderer and animation loop behind the
 * hub's hero. The cabinet's bottom drawer hangs open with ten tabbed folders
 * standing in it; the active folder lifts out and presents itself, while the
 * others stay filed. This module owns the folder animation, pointer drag /
 * inertia, raycast picking, camera framing, reduced-motion on-demand rendering,
 * resize handling, context-loss fallback and full GPU disposal. DOM UI never
 * imports this module; it talks through typed callbacks supplied by the app
 * composition root.
 */
import * as THREE from 'three';
import type { Project } from '../config/projects';
import { wrapIndex } from '../config/projects';
import type { QualitySettings } from '../core/quality';
import { probeHardwareWebGL2, type GpuFailureReason } from '../core/gpu';
import { createFolders, type FoldersBuild, type FolderRig } from './cabinetFolders';
import { buildCabinetWorld, type CabinetWorld } from './cabinetWorld';
import { FOLDER, FOLDER_PRESENT } from './cabinetLayout';
import { clamp } from './rng';

const CAMERA_FOV = 34;
const CAMERA_TARGET = new THREE.Vector3(0.02, 2.26, 0.25);
const FIT_HEIGHT = 5.95;
const FIT_WIDTH = 4.9;
const CAMERA_OFFSET = { x: 0.58, y: 1.45 } as const;

export interface CabinetCallbacks {
  /** A different folder was chosen (drag, flick, or click on a filed folder's tab). */
  onSelect(index: number): void;
  /** The reader clicked the lifted folder or the open drawer front to visit the live site. */
  onActivate(index: number): void;
  /** The WebGL context was lost after a live start. */
  onFailure(reason: 'context-lost'): void;
}

export interface MountCabinetOptions {
  readonly container: HTMLElement;
  readonly projects: readonly Project[];
  readonly initialIndex: number;
  readonly quality: QualitySettings;
  readonly reducedMotion: boolean;
  readonly callbacks: CabinetCallbacks;
}

export type MountCabinetResult =
  | { readonly ok: true; readonly scene: FileCabinetScene }
  | { readonly ok: false; readonly reason: GpuFailureReason | 'init-failed' | 'assets-failed'; readonly renderer: string };

interface SceneStats {
  frames: number;
  fps: number;
  triangles: number;
  calls: number;
  textures: number;
  geometries: number;
  pixels: [number, number];
  dpr: number;
  activeIndex: number;
  /** The bottom drawer is pulled out (always 1; kept for the verification contract). */
  open: number;
  /** Presentation of the active folder, 0..1. */
  lift: number;
  /** True when every folder is at rest. */
  settled: boolean;
  context: 'webgl2';
}

type PickTarget = { readonly kind: 'folder'; readonly index: number } | { readonly kind: 'drawer' };

/** Lose a context that was probed but never handed to a renderer. */
function releaseProbedContext(gl: WebGL2RenderingContext): void {
  try {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    // ignore
  }
}

function smoothstep(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export async function mountFileCabinet(options: MountCabinetOptions): Promise<MountCabinetResult> {
  const probe = probeHardwareWebGL2();
  if (!probe.ok) {
    return { ok: false, reason: probe.reason, renderer: probe.renderer };
  }

  let folders: FoldersBuild;
  try {
    folders = await createFolders(options.projects, options.quality);
  } catch {
    releaseProbedContext(probe.context);
    return { ok: false, reason: 'assets-failed', renderer: probe.renderer };
  }

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: probe.canvas,
      context: probe.context,
      antialias: options.quality.antialias,
      alpha: false,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: true,
    });
  } catch (err) {
    folders.dispose();
    releaseProbedContext(probe.context);
    return {
      ok: false,
      reason: 'init-failed',
      renderer: err instanceof Error ? err.message : probe.renderer,
    };
  }

  try {
    const scene = new FileCabinetScene(probe.canvas, renderer, probe.renderer, folders, options);
    return { ok: true, scene };
  } catch (err) {
    folders.dispose();
    try {
      renderer.dispose();
    } catch {
      // ignore
    }
    releaseProbedContext(probe.context);
    return {
      ok: false,
      reason: 'init-failed',
      renderer: err instanceof Error ? err.message : probe.renderer,
    };
  }
}

export class FileCabinetScene {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly rendererString: string;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly world: CabinetWorld;
  private readonly folders: FoldersBuild;
  private readonly pickTargets: readonly THREE.Object3D[];
  private readonly options: MountCabinetOptions;
  private readonly count: number;
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();

  private readonly resizeObserver: ResizeObserver;
  private readonly intersectionObserver: IntersectionObserver;
  private readonly stats: SceneStats;
  private readonly statsHost: Record<string, unknown>;

  private activeIndex: number;
  private elapsed = 0;
  private pointerX = 0;
  private pointerY = 0;
  private pointerTargetX = 0;
  private pointerTargetY = 0;
  private baseDistance = 8.5;

  private dragging = false;
  private pointerId: number | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragStartPosition = 0;
  private dragPosition = 0;
  private dragMoved = false;
  private downTime = 0;
  private lastMoveTime = 0;
  private lastMovePosition = 0;
  private flickVelocity = 0;
  private hovering = false;

  private reducedMotion: boolean;
  private inView = true;
  private running = false;
  private dirty = true;
  private disposed = false;
  private lastTime = 0;
  private fpsAccum = 0;
  private fpsFrames = 0;

  private readonly frame = (timeMs: number): void => this.tick(timeMs);
  private readonly onVisibility = (): void => this.handleVisibility();
  private readonly onContextLost = (event: Event): void => this.handleContextLost(event);
  private readonly onPointerDown = (event: PointerEvent): void => this.handlePointerDown(event);
  private readonly onPointerMove = (event: PointerEvent): void => this.handlePointerMove(event);
  private readonly onPointerUp = (event: PointerEvent): void => this.handlePointerUp(event);
  private readonly onPointerLeave = (): void => this.handlePointerLeave();

  constructor(
    canvas: HTMLCanvasElement,
    renderer: THREE.WebGLRenderer,
    rendererString: string,
    folders: FoldersBuild,
    options: MountCabinetOptions,
  ) {
    this.canvas = canvas;
    this.renderer = renderer;
    this.rendererString = rendererString;
    this.folders = folders;
    this.options = options;
    this.container = options.container;
    this.count = options.projects.length;
    this.reducedMotion = options.reducedMotion;
    this.activeIndex = wrapIndex(options.initialIndex, Math.max(1, this.count));

    // Renderer configuration — one renderer, one loop.
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = options.quality.shadows;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.debug.checkShaderErrors = true;
    this.renderer.setClearColor(0x1b1816, 1);

    this.canvas.className = 'desk__canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.display = 'block';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.touchAction = 'pan-y';
    this.canvas.style.cursor = 'grab';
    this.container.appendChild(this.canvas);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 60);
    this.world = buildCabinetWorld(this.scene, this.renderer, options.quality);
    this.scene.add(this.folders.group);
    this.pickTargets = [...this.folders.allHits, ...this.world.openDrawerHits];

    // The active folder is already lifted out and presented.
    this.snapFolders();

    // Debug stats (used by the local verification script; read-only).
    this.stats = {
      frames: 0,
      fps: 0,
      triangles: 0,
      calls: 0,
      textures: 0,
      geometries: 0,
      pixels: [0, 0],
      dpr: 1,
      activeIndex: this.activeIndex,
      open: 1,
      lift: 1,
      settled: true,
      context: 'webgl2',
    };
    this.statsHost = window as unknown as Record<string, unknown>;
    this.statsHost.__hubSceneStats = this.stats;
    this.statsHost.__hubRenderer = this.rendererString;

    // Sizing.
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.container);
    this.resize();

    // Visibility.
    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target !== this.container) continue;
          this.inView = entry.isIntersecting;
          if (this.inView) {
            this.dirty = true;
            this.resume();
          } else {
            this.pause();
          }
        }
      },
      { threshold: 0.02 },
    );
    this.intersectionObserver.observe(this.container);
    document.addEventListener('visibilitychange', this.onVisibility);

    canvas.addEventListener('webglcontextlost', this.onContextLost, false);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointercancel', this.onPointerUp);
    canvas.addEventListener('pointerleave', this.onPointerLeave);

    // Kick off the loop.
    this.renderer.setAnimationLoop(this.frame);
    this.running = true;
    this.lastTime = 0;
  }

  // ---------------------------------------------------------------- Public API

  getRendererName(): string {
    return this.rendererString;
  }

  setActive(index: number, immediate = false): void {
    if (this.disposed || this.count === 0) return;
    const idx = wrapIndex(index, this.count);
    if (this.dragging) {
      // Selection came from our own drag callback; do not fight the finger.
      this.activeIndex = idx;
      return;
    }
    if (idx === this.activeIndex && !immediate) return;
    this.activeIndex = idx;
    this.dirty = true;
    if (immediate || this.reducedMotion) {
      this.snapFolders();
      this.renderOnce();
    }
  }

  setReducedMotion(reduced: boolean): void {
    if (this.reducedMotion === reduced) return;
    this.reducedMotion = reduced;
    if (reduced && !this.dragging) {
      this.pointerX = 0;
      this.pointerY = 0;
      this.pointerTargetX = 0;
      this.pointerTargetY = 0;
      this.snapFolders();
      this.renderOnce();
    }
    this.dirty = true;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.pause();
    this.resizeObserver.disconnect();
    this.intersectionObserver.disconnect();
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost, false);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerUp);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.scene.remove(this.folders.group);
    this.folders.dispose();
    this.world.dispose();
    this.renderer.setAnimationLoop(null);
    try {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    } catch {
      // ignore
    }
    if (this.canvas.parentElement === this.container) this.container.removeChild(this.canvas);
    if (this.statsHost.__hubSceneStats === this.stats) delete this.statsHost.__hubSceneStats;
    if (this.statsHost.__hubRenderer === this.rendererString) delete this.statsHost.__hubRenderer;
  }

  // ------------------------------------------------------------------- Layout

  private resize(): void {
    if (this.disposed) return;
    const width = Math.max(1, Math.floor(this.container.clientWidth));
    const height = Math.max(1, Math.floor(this.container.clientHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, this.options.quality.maxPixelRatio);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    const aspect = width / height;
    this.camera.aspect = aspect;
    const halfFov = THREE.MathUtils.degToRad(CAMERA_FOV) / 2;
    const distV = FIT_HEIGHT / 2 / Math.tan(halfFov);
    const distW = FIT_WIDTH / 2 / (Math.tan(halfFov) * aspect);
    this.baseDistance = Math.max(distV, distW);
    this.camera.updateProjectionMatrix();
    this.stats.dpr = dpr;
    this.stats.pixels = [width, height];
    this.dirty = true;
    if (this.reducedMotion) this.renderOnce();
  }

  private positionCamera(): void {
    const dist = this.baseDistance;
    this.camera.position.set(
      CAMERA_TARGET.x + CAMERA_OFFSET.x + this.pointerX * 0.26,
      CAMERA_TARGET.y + CAMERA_OFFSET.y + this.pointerY * 0.11,
      CAMERA_TARGET.z + dist,
    );
    this.camera.lookAt(CAMERA_TARGET);
  }

  // -------------------------------------------------------------- Loop control

  private shouldRun(): boolean {
    return !this.disposed && this.inView && !document.hidden;
  }

  private resume(): void {
    if (this.disposed || this.running || !this.shouldRun()) return;
    this.running = true;
    this.lastTime = 0;
    this.renderer.setAnimationLoop(this.frame);
  }

  private pause(): void {
    if (!this.running) return;
    this.running = false;
    this.renderer.setAnimationLoop(null);
  }

  private handleVisibility(): void {
    if (document.hidden) this.pause();
    else {
      this.dirty = true;
      this.resume();
    }
  }

  private handleContextLost(event: Event): void {
    event.preventDefault();
    if (this.disposed) return;
    this.pause();
    this.options.callbacks.onFailure('context-lost');
  }

  // ---------------------------------------------------------------- Frame loop

  /** Snap every folder to its target state (initial paint, reduced motion). */
  private snapFolders(): void {
    for (const folder of this.folders.folders) {
      folder.lift = folder.index === this.activeIndex ? 1 : 0;
      this.applyFolder(folder, 0);
    }
  }

  /**
   * Pose a folder from its `lift`: 0 = filed at its slot in the drawer,
   * 1 = lifted out and presented in front. The folder rises above the drawer
   * front before travelling forward, with a small arc over the other tabs.
   */
  private applyFolder(folder: FolderRig, bob: number): void {
    const p = clamp(folder.lift, 0, 1);
    const rise = smoothstep(clamp(p / 0.55, 0, 1));
    const travel = smoothstep(clamp((p - 0.28) / 0.72, 0, 1));
    const dockY = FOLDER.originY;
    const x = FOLDER_PRESENT.x * travel;
    const y = dockY + (FOLDER_PRESENT.y - dockY) * rise + Math.sin(Math.PI * travel) * 0.12 + bob;
    const z = folder.z + (FOLDER_PRESENT.z - folder.z) * travel;
    const scale = 1 + (FOLDER_PRESENT.scale - 1) * travel;

    folder.group.position.set(x, y, z);
    folder.group.rotation.set(
      FOLDER_PRESENT.tiltX * travel - this.pointerY * 0.016 * travel,
      FOLDER_PRESENT.turnY * travel - this.pointerX * 0.05 * travel,
      0,
    );
    folder.group.scale.setScalar(scale);

    // The tall stepped tab relaxes to a standard tab as the folder is lifted,
    // and slides to a consistent spot along the top edge clear of drawer labels.
    const extra = folder.extra * (1 - travel);
    const tabX = folder.tabX + (FOLDER_PRESENT.tabX - folder.tabX) * travel;
    folder.tab.position.x = tabX;
    folder.tabLabel.position.x = tabX;
    folder.tab.scale.y = (FOLDER.tabH + extra) / FOLDER.tabH;
    folder.tab.position.y = FOLDER.tabY + extra / 2;
    folder.tabLabel.position.y =
      FOLDER.tabY + FOLDER.tabH / 2 - 0.012 - FOLDER.labelH / 2 + extra;
  }

  private computeSettled(): boolean {
    for (const folder of this.folders.folders) {
      const isActive = folder.index === this.activeIndex;
      if (isActive) {
        if (folder.lift < 0.997) return false;
      } else if (folder.lift > 0.003) {
        return false;
      }
    }
    return true;
  }

  private tick(timeMs: number): void {
    if (this.disposed) return;
    const rawDelta = this.lastTime === 0 ? 0 : (timeMs - this.lastTime) / 1000;
    this.lastTime = timeMs;
    const delta = clamp(rawDelta, 0, 0.05);

    // FPS meter.
    if (rawDelta > 0) {
      this.fpsAccum += rawDelta;
      this.fpsFrames += 1;
      if (this.fpsAccum >= 0.5) {
        this.stats.fps = Math.round(this.fpsFrames / this.fpsAccum);
        this.fpsAccum = 0;
        this.fpsFrames = 0;
      }
    }

    // Pointer smoothing (parallax only; frozen under reduced motion).
    if (this.reducedMotion) {
      this.pointerX = 0;
      this.pointerY = 0;
    } else {
      const pointerLambda = 1 - Math.exp(-4.2 * delta);
      this.pointerX += (this.pointerTargetX - this.pointerX) * pointerLambda;
      this.pointerY += (this.pointerTargetY - this.pointerY) * pointerLambda;
    }
    this.elapsed += this.reducedMotion ? 0 : delta;

    // Folders: the chosen folder rises out of the drawer and presents itself;
    // the previous one slides back down into its slot.
    let settled = true;
    for (const folder of this.folders.folders) {
      const isActive = folder.index === this.activeIndex;
      if (this.reducedMotion) {
        folder.lift = isActive ? 1 : 0;
      } else {
        const desired = isActive ? 1 : 0;
        const lambda = desired > folder.lift ? 5.2 : 7.4;
        folder.lift += (desired - folder.lift) * (1 - Math.exp(-lambda * delta));
        if (Math.abs(desired - folder.lift) < 0.004) folder.lift = desired;
      }
      const travel = smoothstep(clamp((folder.lift - 0.28) / 0.72, 0, 1));
      const bob = this.reducedMotion ? 0 : Math.sin(this.elapsed * 0.9) * 0.011 * travel;
      this.applyFolder(folder, bob);

      if (isActive) {
        if (folder.lift < 0.997) settled = false;
      } else if (folder.lift > 0.003) {
        settled = false;
      }
    }

    this.world.update(this.elapsed, !this.reducedMotion);
    this.stats.settled = settled;

    if (this.reducedMotion && !this.dirty && settled && !this.dragging) {
      // On-demand rendering: nothing changed under reduced motion.
      return;
    }

    this.positionCamera();
    this.renderer.render(this.scene, this.camera);
    this.dirty = false;
    this.recordStats();
  }

  private recordStats(): void {
    const active = this.folders.folders[this.activeIndex];
    this.stats.frames += 1;
    this.stats.triangles = this.renderer.info.render.triangles;
    this.stats.calls = this.renderer.info.render.calls;
    this.stats.textures = this.renderer.info.memory.textures;
    this.stats.geometries = this.renderer.info.memory.geometries;
    this.stats.activeIndex = this.activeIndex;
    this.stats.open = 1;
    this.stats.lift = active ? Math.round(active.lift * 1000) / 1000 : 0;
    this.stats.settled = this.computeSettled();
  }

  /** Render exactly one frame (used by reduced-motion state changes). */
  private renderOnce(): void {
    if (this.disposed) return;
    this.positionCamera();
    this.renderer.render(this.scene, this.camera);
    this.dirty = false;
    this.recordStats();
  }

  // ------------------------------------------------------------------ Pointer

  private localPoint(event: PointerEvent): { x: number; y: number; width: number; height: number } {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      width: Math.max(1, rect.width),
      height: Math.max(1, rect.height),
    };
  }

  private pickTarget(clientX: number, clientY: number): PickTarget | null {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return null;
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickTargets as THREE.Object3D[], false);
    const first = hits[0];
    if (!first) return null;
    if (first.object.userData.openDrawer === true) return { kind: 'drawer' };
    const idx = first.object.userData.cardIndex;
    return typeof idx === 'number' ? { kind: 'folder', index: idx } : null;
  }

  private updateCursor(): void {
    if (this.dragging) {
      this.canvas.style.cursor = 'grabbing';
      return;
    }
    this.canvas.style.cursor = this.hovering ? 'pointer' : 'grab';
  }

  private handlePointerDown(event: PointerEvent): void {
    if (this.disposed) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (this.pointerId !== null) return;
    this.pointerId = event.pointerId;
    try {
      this.canvas.setPointerCapture(event.pointerId);
    } catch {
      // ignore
    }
    this.dragging = true;
    this.dragMoved = false;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.dragStartPosition = this.activeIndex;
    this.dragPosition = this.activeIndex;
    this.downTime = event.timeStamp;
    this.lastMoveTime = event.timeStamp;
    this.lastMovePosition = this.dragPosition;
    this.flickVelocity = 0;
    this.canvas.style.cursor = 'grabbing';
  }

  private handlePointerMove(event: PointerEvent): void {
    if (this.disposed) return;
    const local = this.localPoint(event);
    this.pointerTargetX = clamp((local.x / local.width) * 2 - 1, -1, 1);
    this.pointerTargetY = clamp((local.y / local.height) * 2 - 1, -1, 1);

    if (this.dragging && event.pointerId === this.pointerId) {
      const dx = event.clientX - this.dragStartX;
      const dy = event.clientY - this.dragStartY;
      if (!this.dragMoved && Math.hypot(dx, dy) > 5) this.dragMoved = true;
      if (this.dragMoved) {
        const pixelsPerStep = Math.max(96, Math.min(local.width, 720) * 0.27);
        const next = this.dragStartPosition - dx / pixelsPerStep;
        const dt = Math.max(0.008, (event.timeStamp - this.lastMoveTime) / 1000);
        const instantaneous = (next - this.lastMovePosition) / dt;
        this.flickVelocity = this.flickVelocity * 0.65 + instantaneous * 0.35;
        this.lastMoveTime = event.timeStamp;
        this.lastMovePosition = next;
        this.dragPosition = next;
        const nearest = wrapIndex(Math.round(next), Math.max(1, this.count));
        if (nearest !== this.activeIndex) {
          this.activeIndex = nearest;
          this.options.callbacks.onSelect(nearest);
        }
        this.dirty = true;
      }
      return;
    }

    // Hover detection only when not dragging; cheap raycast on move.
    const next = this.pickTarget(event.clientX, event.clientY) !== null;
    if (next !== this.hovering) {
      this.hovering = next;
      this.updateCursor();
    }
  }

  private handlePointerUp(event: PointerEvent): void {
    if (this.disposed) return;
    if (!this.dragging || event.pointerId !== this.pointerId) return;
    const wasMoved = this.dragMoved;
    const duration = event.timeStamp - this.downTime;
    this.dragging = false;
    this.pointerId = null;
    try {
      this.canvas.releasePointerCapture(event.pointerId);
    } catch {
      // ignore
    }

    if (event.type === 'pointercancel') {
      this.dragMoved = false;
      this.hovering = false;
      this.updateCursor();
      return;
    }

    if (!wasMoved && duration < 700) {
      // A click: pick a filed folder to lift it, or open the live site when the
      // lifted folder or the open drawer front was clicked.
      const hit = this.pickTarget(event.clientX, event.clientY);
      if (hit) {
        if (hit.kind === 'drawer' || hit.index === this.activeIndex) {
          this.options.callbacks.onActivate(this.activeIndex);
        } else {
          this.activeIndex = hit.index;
          this.dirty = true;
          if (this.reducedMotion) {
            this.snapFolders();
            this.renderOnce();
          }
          this.options.callbacks.onSelect(hit.index);
        }
      }
      this.dragMoved = false;
      this.updateCursor();
      return;
    }

    this.dragMoved = false;
    // Settle on the nearest folder, with a little flick inertia.
    const predicted = this.dragPosition + clamp(this.flickVelocity * 0.095, -1.4, 1.4);
    const snapped = Math.round(predicted);
    this.flickVelocity = 0;
    const nearest = wrapIndex(snapped, Math.max(1, this.count));
    if (nearest !== this.activeIndex) {
      this.activeIndex = nearest;
      if (this.reducedMotion) {
        this.snapFolders();
        this.renderOnce();
      }
      this.options.callbacks.onSelect(nearest);
    }
    this.dirty = true;
    this.updateCursor();
  }

  private handlePointerLeave(): void {
    if (this.dragging) return;
    this.hovering = false;
    this.pointerTargetX = 0;
    this.pointerTargetY = 0;
    this.updateCursor();
  }
}
