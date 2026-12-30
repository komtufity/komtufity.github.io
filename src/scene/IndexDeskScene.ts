/**
 * IndexDeskScene — the single WebGL renderer and animation loop behind the hub's
 * hero. It owns the revolving card wheel, pointer drag/inertia, raycast picking,
 * camera framing, adaptive quality, reduced-motion behaviour, resize handling
 * and full GPU disposal. DOM UI never imports this module; it talks through
 * typed callbacks supplied by the app composition root.
 */
import * as THREE from 'three';
import type { Project } from '../config/projects';
import { wrapIndex } from '../config/projects';
import type { QualitySettings } from '../core/quality';
import { probeHardwareWebGL2, type GpuFailureReason } from '../core/gpu';
import { createCards, type CardRig, type CardsBuild } from './deskCards';
import { AXIS_Y, buildDeskWorld, type DeskWorld } from './deskWorld';
import { clamp } from './rng';

const CAMERA_FOV = 34;
const CAMERA_TARGET = new THREE.Vector3(0.02, 1.62, 0.03);
const FIT_HEIGHT = 4.44;
const FIT_WIDTH = 4.25;
const SPRING_STIFFNESS = 46;
const SPRING_DAMPING = 12.4;

export interface DeskSceneCallbacks {
  /** A different card came forward (drag, click on another card, or snap). */
  onSelect(index: number): void;
  /** The reader clicked the front card to open its live site. */
  onActivate(index: number): void;
  /** The WebGL context was lost after a live start. */
  onFailure(reason: 'context-lost'): void;
}

export interface MountDeskOptions {
  readonly container: HTMLElement;
  readonly projects: readonly Project[];
  readonly initialIndex: number;
  readonly quality: QualitySettings;
  readonly reducedMotion: boolean;
  readonly callbacks: DeskSceneCallbacks;
}

export type MountDeskResult =
  | { readonly ok: true; readonly scene: IndexDeskScene }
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
  wheelPosition: number;
  activeIndex: number;
  context: 'webgl2';
}

/** Lose a context that was probed but never handed to a renderer. */
function releaseProbedContext(gl: WebGL2RenderingContext): void {
  try {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    // ignore
  }
}

/** Shortest signed distance from card slot `from` to wheel position `p`, in card units. */
function wrapDelta(from: number, p: number, count: number): number {
  const raw = (from - p) % count;
  const shifted = raw > count / 2 ? raw - count : raw < -count / 2 ? raw + count : raw;
  return shifted;
}

export async function mountIndexDesk(options: MountDeskOptions): Promise<MountDeskResult> {
  const probe = probeHardwareWebGL2();
  if (!probe.ok) {
    return { ok: false, reason: probe.reason, renderer: probe.renderer };
  }

  let cards: CardsBuild;
  try {
    cards = await createCards(options.projects, options.quality, options.quality.maxAnisotropy);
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
    cards.dispose();
    releaseProbedContext(probe.context);
    return {
      ok: false,
      reason: 'init-failed',
      renderer: err instanceof Error ? err.message : probe.renderer,
    };
  }

  try {
    const scene = new IndexDeskScene(probe.canvas, renderer, probe.renderer, cards, options);
    return { ok: true, scene };
  } catch (err) {
    cards.dispose();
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

export class IndexDeskScene {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly rendererString: string;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly world: DeskWorld;
  private readonly cards: CardsBuild;
  private readonly options: MountDeskOptions;
  private readonly count: number;
  private readonly hitList: THREE.Object3D[];
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();

  private readonly resizeObserver: ResizeObserver;
  private readonly intersectionObserver: IntersectionObserver;
  private readonly stats: SceneStats;
  private readonly statsHost: Record<string, unknown>;

  private activeIndex: number;
  private P: number;
  private targetP: number;
  private velocity = 0;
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
  private dragStartTargetP = 0;
  private dragMoved = false;
  private downTime = 0;
  private lastMoveTime = 0;
  private lastMoveP = 0;
  private flickVelocity = 0;
  private hoverIndex = -1;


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
    cards: CardsBuild,
    options: MountDeskOptions,
  ) {
    this.canvas = canvas;
    this.renderer = renderer;
    this.rendererString = rendererString;
    this.cards = cards;
    this.options = options;
    this.container = options.container;
    this.count = options.projects.length;
    this.reducedMotion = options.reducedMotion;
    this.activeIndex = wrapIndex(options.initialIndex, Math.max(1, this.count));
    this.P = this.activeIndex;
    this.targetP = this.activeIndex;

    // Renderer configuration — one renderer, one loop.
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = options.quality.shadows;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.debug.checkShaderErrors = true;
    this.renderer.setClearColor(0xe7dac4, 1);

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
    this.world = buildDeskWorld(this.scene, this.renderer, options.quality);
    this.cards.wheelGroup.position.set(0, AXIS_Y, 0);
    this.scene.add(this.cards.wheelGroup);
    this.hitList = this.cards.cards.flatMap((card) => [...card.hitMeshes]);

    // Initial card state: the active card is already lifted out.
    const activeRig = this.cards.cards[this.activeIndex];
    if (activeRig) activeRig.lift = 1;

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
      wheelPosition: this.P,
      activeIndex: this.activeIndex,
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
    if (idx === this.activeIndex && Math.abs(this.targetP - Math.round(this.targetP)) < 1e-6) {
      const nearest = wrapIndex(Math.round(this.targetP), this.count);
      if (nearest === idx) return;
    }
    this.activeIndex = idx;
    const base = Math.round(this.targetP);
    const baseIndex = wrapIndex(base, this.count);
    let delta = idx - baseIndex;
    if (delta > this.count / 2) delta -= this.count;
    if (delta < -this.count / 2) delta += this.count;
    const nextTarget = base + delta;
    this.targetP = nextTarget;
    this.velocity = 0;
    if (immediate || this.reducedMotion) {
      this.P = nextTarget;
      this.velocity = 0;
    }
    this.dirty = true;
    if (this.reducedMotion) {
      this.snapLifts();
      this.renderOnce();
    }
  }

  setReducedMotion(reduced: boolean): void {
    if (this.reducedMotion === reduced) return;
    this.reducedMotion = reduced;
    if (reduced && !this.dragging) {
      this.P = this.targetP;
      this.velocity = 0;
      this.snapLifts();
      this.pointerX = 0;
      this.pointerY = 0;
      this.pointerTargetX = 0;
      this.pointerTargetY = 0;
    }
    this.dirty = true;
    this.renderOnce();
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
    this.scene.remove(this.cards.wheelGroup);
    this.cards.dispose();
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
      CAMERA_TARGET.x + 0.72 + this.pointerX * 0.24,
      CAMERA_TARGET.y + 0.76 + this.pointerY * 0.11,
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

  private snapLifts(): void {
    const count = Math.max(1, this.count);
    for (const card of this.cards.cards) {
      const desired = card.index === this.activeIndex && Math.abs(wrapDelta(card.index, this.P, count)) < 0.32 ? 1 : 0;
      card.lift = desired;
      this.applyCardTransform(card, 0);
    }
  }

  private applyCardTransform(card: CardRig, bob: number): void {
    const lift = card.lift;
    const restX = card.slot.position.x;
    // Presentation: the selected card slides along the spindle to centre and is
    // drawn right out toward the reader, clearing every other card on the wheel.
    card.pivot.position.x = -restX * lift;
    card.pivot.position.y = lift * 0.085 + bob;
    card.pivot.position.z = lift * 1.42;
    card.pivot.rotation.x = lift * 0.03 - lift * this.pointerY * 0.02;
    card.pivot.rotation.y = -lift * this.pointerX * 0.05;
    const scale = 1 + lift * 0.07;
    card.pivot.scale.setScalar(scale);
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

    // Wheel spring (or direct follow while dragging).
    if (this.reducedMotion) {
      this.P = this.targetP;
      this.velocity = 0;
    } else if (!this.dragging) {
      // Sub-step the spring for stability at low frame rates.
      const steps = Math.max(1, Math.ceil(delta / 0.02));
      const h = delta / steps;
      for (let i = 0; i < steps; i++) {
        const accel = (this.targetP - this.P) * SPRING_STIFFNESS - this.velocity * SPRING_DAMPING;
        this.velocity += accel * h;
        this.P += this.velocity * h;
      }
      if (Math.abs(this.targetP - this.P) < 0.0006 && Math.abs(this.velocity) < 0.002) {
        this.P = this.targetP;
        this.velocity = 0;
      }
    } else {
      this.P = this.targetP;
      this.velocity = 0;
    }

    const count = Math.max(1, this.count);
    const step = this.cards.step;
    this.cards.wheelGroup.rotation.x = this.P * step;
    this.world.setMechanism(this.P * step, step);
    this.world.update(this.elapsed, !this.reducedMotion);

    // Lift the active card when it is close to the front; ease the others home.
    let liftsMoving = false;
    for (const card of this.cards.cards) {
      const atFront = Math.abs(wrapDelta(card.index, this.P, count)) < 0.32;
      const desired = card.index === this.activeIndex && atFront ? 1 : 0;
      if (this.reducedMotion) {
        card.lift = desired;
      } else {
        const prev = card.lift;
        const lambda = desired > prev ? 5.6 : 8.6;
        card.lift = prev + (desired - prev) * (1 - Math.exp(-lambda * delta));
        if (Math.abs(desired - card.lift) < 0.002) card.lift = desired;
        if (card.lift !== desired) liftsMoving = true;
      }
      const bob = this.reducedMotion ? 0 : Math.sin(this.elapsed * 0.9) * 0.012 * card.lift;
      this.applyCardTransform(card, bob);
    }

    const springSettled = Math.abs(this.targetP - this.P) < 0.0006 && Math.abs(this.velocity) < 0.002;
    if (this.reducedMotion && !this.dirty && springSettled && !liftsMoving && !this.dragging) {
      // On-demand rendering: nothing changed under reduced motion.
      return;
    }

    this.positionCamera();
    this.renderer.render(this.scene, this.camera);
    this.dirty = false;

    this.stats.frames += 1;
    this.stats.triangles = this.renderer.info.render.triangles;
    this.stats.calls = this.renderer.info.render.calls;
    this.stats.textures = this.renderer.info.memory.textures;
    this.stats.geometries = this.renderer.info.memory.geometries;
    this.stats.wheelPosition = Math.round(this.P * 1000) / 1000;
    this.stats.activeIndex = this.activeIndex;
  }

  /** Render exactly one frame (used by reduced-motion state changes). */
  private renderOnce(): void {
    if (this.disposed) return;
    this.positionCamera();
    this.renderer.render(this.scene, this.camera);
    this.dirty = false;
    this.stats.frames += 1;
    this.stats.triangles = this.renderer.info.render.triangles;
    this.stats.calls = this.renderer.info.render.calls;
    this.stats.textures = this.renderer.info.memory.textures;
    this.stats.geometries = this.renderer.info.memory.geometries;
    this.stats.wheelPosition = Math.round(this.P * 1000) / 1000;
    this.stats.activeIndex = this.activeIndex;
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

  private pickCard(clientX: number, clientY: number): number {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return -1;
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitList, false);
    const first = hits[0];
    if (!first) return -1;
    const idx = first.object.userData.cardIndex;
    return typeof idx === 'number' ? idx : -1;
  }

  private updateCursor(): void {
    if (this.dragging) {
      this.canvas.style.cursor = 'grabbing';
      return;
    }
    if (this.hoverIndex === this.activeIndex && this.hoverIndex >= 0) {
      this.canvas.style.cursor = 'pointer';
    } else {
      this.canvas.style.cursor = 'grab';
    }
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
    this.dragStartTargetP = this.targetP;
    this.downTime = event.timeStamp;
    this.lastMoveTime = event.timeStamp;
    this.lastMoveP = this.targetP;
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
        const next = this.dragStartTargetP - dx / pixelsPerStep;
        const dt = Math.max(0.008, (event.timeStamp - this.lastMoveTime) / 1000);
        const instantaneous = (next - this.lastMoveP) / dt;
        this.flickVelocity = this.flickVelocity * 0.65 + instantaneous * 0.35;
        this.lastMoveTime = event.timeStamp;
        this.lastMoveP = next;
        this.targetP = next;
        this.P = next;
        this.velocity = 0;
        const nearest = wrapIndex(Math.round(next), Math.max(1, this.count));
        if (nearest !== this.activeIndex) {
          this.activeIndex = nearest;
          this.options.callbacks.onSelect(nearest);
        }
        this.dirty = true;
        if (this.reducedMotion) this.renderOnce();
      }
      return;
    }

    // Hover detection only when not dragging; cheap raycast on move.
    const hit = this.pickCard(event.clientX, event.clientY);
    if (hit !== this.hoverIndex) {
      this.hoverIndex = hit;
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
      this.hoverIndex = -1;
      this.updateCursor();
      return;
    }

    if (!wasMoved && duration < 700) {
      // A click: select the card under the cursor, or open the front card.
      const hit = this.pickCard(event.clientX, event.clientY);
      if (hit >= 0) {
        const atFront = Math.abs(wrapDelta(hit, this.P, Math.max(1, this.count))) < 0.5;
        if (hit === this.activeIndex && atFront) {
          this.options.callbacks.onActivate(hit);
        } else {
          this.activeIndex = hit;
          this.setActive(hit, false);
          this.options.callbacks.onSelect(hit);
        }
      }
      this.dragMoved = false;
      this.updateCursor();
      return;
    }

    this.dragMoved = false;
    // Snap with a little flick inertia.
    const predicted = this.P + clamp(this.flickVelocity * 0.095, -1.4, 1.4);
    const snapped = Math.round(predicted);
    this.flickVelocity = 0;
    this.targetP = snapped;
    const nearest = wrapIndex(snapped, Math.max(1, this.count));
    if (nearest !== this.activeIndex) {
      this.activeIndex = nearest;
      this.options.callbacks.onSelect(nearest);
    }
    this.dirty = true;
    this.updateCursor();
  }

  private handlePointerLeave(): void {
    if (this.dragging) return;
    this.hoverIndex = -1;
    this.pointerTargetX = 0;
    this.pointerTargetY = 0;
    this.updateCursor();
  }
}

