/** Procedural canvas textures for the File Cabinet: warm painted timber, dark
 * slate floor tiles, brass/steel brushed finishes and contact shadows. No
 * image assets.
 */
import * as THREE from 'three';
import { mulberry32 } from './rng';

export interface WoodOptions {
  readonly size?: number;
  readonly base: string;
  readonly light: string;
  readonly dark: string;
  readonly seed: number;
  readonly lineCount?: number;
  readonly knots?: number;
  /** 0..1 strength of the grain contrast. */
  readonly contrast?: number;
}

/** Draws a horizontal-grain timber surface on a square canvas. */
export function makeWoodCanvas(opts: WoodOptions): HTMLCanvasElement {
  const size = opts.size ?? 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const rnd = mulberry32(opts.seed);
  const contrast = opts.contrast ?? 1;

  // Base tone with gentle cross-grain bands.
  ctx.fillStyle = opts.base;
  ctx.fillRect(0, 0, size, size);
  const bandCount = 9;
  for (let i = 0; i < bandCount; i++) {
    const y = (i / bandCount) * size + (rnd() - 0.5) * 70;
    const h = 40 + rnd() * 120;
    const grad = ctx.createLinearGradient(0, y, 0, y + h);
    const warm = rnd() > 0.45;
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.5, warm ? hexAlpha(opts.light, 0.22 * contrast) : hexAlpha(opts.dark, 0.2 * contrast));
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, size, h);
  }

  // Long wandering grain lines, mostly running left to right.
  const lines = opts.lineCount ?? 240;
  for (let i = 0; i < lines; i++) {
    const y0 = rnd() * size;
    const amp = 4 + rnd() * 20;
    const waves = 1 + Math.floor(rnd() * 3);
    const phase = rnd() * Math.PI * 2;
    const dark = rnd() > 0.36;
    const alpha = (dark ? 0.05 + rnd() * 0.2 : 0.04 + rnd() * 0.12) * contrast;
    ctx.strokeStyle = hexAlpha(dark ? opts.dark : opts.light, alpha);
    ctx.lineWidth = 0.6 + rnd() * 2.2;
    ctx.beginPath();
    for (let x = -24; x <= size + 24; x += 20) {
      const t = x / size;
      const y = y0 + Math.sin(t * Math.PI * 2 * waves + phase) * amp + Math.sin(t * 19 + phase * 2) * 1.6;
      if (x === -24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Fine open pores — short dashes along the grain.
  const pores = Math.round(1400 * contrast);
  for (let i = 0; i < pores; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const len = 3 + rnd() * 16;
    ctx.strokeStyle = hexAlpha(opts.dark, 0.05 + rnd() * 0.1);
    ctx.lineWidth = 0.6 + rnd() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rnd() - 0.5) * 1.8);
    ctx.stroke();
  }

  // A few quiet knots.
  const knots = opts.knots ?? 1;
  for (let k = 0; k < knots; k++) {
    const cx = size * (0.14 + rnd() * 0.72);
    const cy = size * (0.16 + rnd() * 0.68);
    for (let r = 0; r < 8; r++) {
      const rx = 18 + r * (9 + rnd() * 5);
      const ry = 5 + r * (2.6 + rnd() * 1.8);
      ctx.strokeStyle = hexAlpha(opts.dark, 0.09 + rnd() * 0.08);
      ctx.lineWidth = 1 + rnd() * 1.2;
      ctx.beginPath();
      ctx.ellipse(cx + (rnd() - 0.5) * 8, cy + (rnd() - 0.5) * 4, rx, ry, -0.08 + rnd() * 0.16, 0, Math.PI * 2);
      ctx.stroke();
    }
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 34);
    grad.addColorStop(0, hexAlpha(opts.dark, 0.28));
    grad.addColorStop(1, hexAlpha(opts.dark, 0));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}

export function hexAlpha(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Round, soft contact shadow blob (used under the cabinet and drawer). */
export function makeContactCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const grad = ctx.createRadialGradient(128, 128, 4, 128, 128, 124);
  grad.addColorStop(0, 'rgba(6,5,4,0.78)');
  grad.addColorStop(0.45, 'rgba(6,5,4,0.4)');
  grad.addColorStop(0.8, 'rgba(6,5,4,0.1)');
  grad.addColorStop(1, 'rgba(6,5,4,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return canvas;
}

/** Warm cream paint with faint brush drag and tiny tooth marks. */
export function makePaintedCanvas(base: string, light: string, dark: string, seed: number): HTMLCanvasElement {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const rnd = mulberry32(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  // Soft broad brush passes.
  for (let i = 0; i < 26; i++) {
    const y = rnd() * size;
    const h = 14 + rnd() * 46;
    const grad = ctx.createLinearGradient(0, y, 0, y + h);
    const lightPass = rnd() > 0.45;
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.5, lightPass ? hexAlpha(light, 0.18) : hexAlpha(dark, 0.12));
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, size, h);
  }
  // Fine drag lines.
  for (let i = 0; i < 180; i++) {
    const y = rnd() * size;
    const x = rnd() * size;
    const len = 20 + rnd() * 120;
    ctx.strokeStyle = rnd() > 0.5 ? hexAlpha(light, 0.12 + rnd() * 0.1) : hexAlpha(dark, 0.06 + rnd() * 0.06);
    ctx.lineWidth = 0.6 + rnd() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rnd() - 0.5) * 2.2);
    ctx.stroke();
  }
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,252,240,0.06)' : 'rgba(60,50,40,0.04)';
    ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 2, 1 + rnd() * 1.5);
  }
  return canvas;
}

/** Dark slate floor tiles in a 2 x 2 seamless tile on a 1024 canvas. */
export function makeSlateCanvas(): HTMLCanvasElement {
  const size = 1024;
  const cell = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const rnd = mulberry32(8801);

  // Grout.
  ctx.fillStyle = '#16181a';
  ctx.fillRect(0, 0, size, size);

  const tones = ['#30343a', '#2a2f34', '#363b40', '#2d3338', '#3a3d3f', '#2b3036'];
  for (let ty = 0; ty < 2; ty++) {
    for (let tx = 0; tx < 2; tx++) {
      const inset = 5;
      const x = tx * cell + inset;
      const y = ty * cell + inset;
      const w = cell - inset * 2;
      const h = cell - inset * 2;
      const base = tones[(ty * 2 + tx) % tones.length] ?? '#30343a';
      ctx.save();
      roundRectPath(ctx, x, y, w, h, 4);
      ctx.clip();

      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, base);
      grad.addColorStop(0.55, '#262b30');
      grad.addColorStop(1, '#31363b');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);

      // Cloudy mineral mottling.
      for (let i = 0; i < 26; i++) {
        const cx = x + rnd() * w;
        const cy = y + rnd() * h;
        const r = 30 + rnd() * 130;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const warm = rnd() > 0.72;
        const tone = warm ? '128,110,92' : rnd() > 0.5 ? '168,178,186' : '12,14,16';
        g.addColorStop(0, `rgba(${tone},${0.035 + rnd() * 0.05})`);
        g.addColorStop(1, `rgba(${tone},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }

      // Slate cleaves: long, slightly wandering pale veins.
      for (let i = 0; i < 5; i++) {
        let px = x - 10 + rnd() * w * 0.5;
        let py = y + rnd() * h;
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let s = 0; s < 7; s++) {
          px += 24 + rnd() * 48;
          py += (rnd() - 0.45) * 36;
          ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(190, 198, 202, ${0.035 + rnd() * 0.055})`;
        ctx.lineWidth = 0.8 + rnd() * 1.6;
        ctx.stroke();
      }

      // Fine grain speckle.
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(200,205,210,0.045)' : 'rgba(0,0,0,0.07)';
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 1 + rnd() * 2, 1 + rnd() * 1.4);
      }

      // Soft bevel highlight along the top-left edge and shade bottom-right.
      const bevel = ctx.createLinearGradient(x, y, x + w, y + h);
      bevel.addColorStop(0, 'rgba(255,255,255,0.07)');
      bevel.addColorStop(0.08, 'rgba(255,255,255,0)');
      bevel.addColorStop(0.9, 'rgba(0,0,0,0)');
      bevel.addColorStop(1, 'rgba(0,0,0,0.22)');
      ctx.fillStyle = bevel;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
    }
  }

  // Grout grain.
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 3, 1 + rnd() * 2);
  }
  return canvas;
}

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/** Draw tracked text starting at x (left aligned). */
export function drawTrackedLeft(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking: number,
): number {
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  let cursor = x;
  for (const ch of text) {
    ctx.fillText(ch, cursor, y);
    cursor += ctx.measureText(ch).width + tracking;
  }
  ctx.textAlign = prevAlign;
  return cursor - tracking;
}

export function canvasTexture(
  canvas: HTMLCanvasElement,
  opts: { repeat?: [number, number]; anisotropy?: number; wrap?: boolean } = {},
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (opts.wrap !== false) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  if (opts.repeat) tex.repeat.set(opts.repeat[0], opts.repeat[1]);
  if (opts.anisotropy) tex.anisotropy = opts.anisotropy;
  tex.needsUpdate = true;
  return tex;
}
