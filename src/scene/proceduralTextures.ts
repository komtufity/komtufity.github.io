/**
 * Procedural canvas textures for the Index Desk: oak, walnut, the warm studio
 * wall, the brass maker's plate and printed catalogue slips. No image assets.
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

/** Warm paper-studio wall with a soft window glow at upper left. */
export function makeWallCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const base = ctx.createLinearGradient(0, 0, 0, 640);
  base.addColorStop(0, '#f2e8d5');
  base.addColorStop(0.55, '#e9dcc6');
  base.addColorStop(1, '#dccbb0');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 640);

  const glow = ctx.createRadialGradient(280, 160, 20, 280, 160, 560);
  glow.addColorStop(0, 'rgba(255,248,232,0.72)');
  glow.addColorStop(0.5, 'rgba(255,244,222,0.24)');
  glow.addColorStop(1, 'rgba(255,244,222,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 640);

  const shade = ctx.createLinearGradient(620, 0, 1024, 640);
  shade.addColorStop(0, 'rgba(92,70,46,0)');
  shade.addColorStop(1, 'rgba(92,70,46,0.22)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1024, 640);

  // Paper tooth.
  const rnd = mulberry32(4412);
  for (let i = 0; i < 5000; i++) {
    const x = rnd() * 1024;
    const y = rnd() * 640;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,250,238,0.05)' : 'rgba(70,50,30,0.045)';
    ctx.fillRect(x, y, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  return canvas;
}

/** Round, soft contact shadow blob (used under the plinth and props). */
export function makeContactCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const grad = ctx.createRadialGradient(128, 128, 4, 128, 128, 124);
  grad.addColorStop(0, 'rgba(24,14,6,0.72)');
  grad.addColorStop(0.45, 'rgba(24,14,6,0.34)');
  grad.addColorStop(0.8, 'rgba(24,14,6,0.08)');
  grad.addColorStop(1, 'rgba(24,14,6,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return canvas;
}

/** Engraved brass maker's plate for the plinth front. */
export function makeMakerPlateCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 152;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const bg = ctx.createLinearGradient(0, 0, 1024, 152);
  bg.addColorStop(0, '#d9b46e');
  bg.addColorStop(0.35, '#b58a48');
  bg.addColorStop(0.62, '#caa15f');
  bg.addColorStop(1, '#8a652f');
  ctx.fillStyle = bg;
  roundRectPath(ctx, 2, 2, 1020, 148, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(55,36,14,0.55)';
  ctx.lineWidth = 3;
  ctx.stroke();
  roundRectPath(ctx, 14, 14, 996, 124, 7);
  ctx.strokeStyle = 'rgba(55,36,14,0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = 'rgba(38,24,10,0.82)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 40px "Geist Mono Variable", ui-monospace, monospace';
  drawTracked(ctx, 'S. K. F. RAIS  ·  INDEX OF WORKS  ·  MMXXVI', 512, 79, 5.5);

  // Corner screws.
  for (const x of [38, 986]) {
    const g = ctx.createRadialGradient(x - 3, 74, 1, x, 78, 13);
    g.addColorStop(0, '#f4dca4');
    g.addColorStop(0.7, '#a67c42');
    g.addColorStop(1, '#5e431f');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, 78, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,25,10,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 7, 74);
    ctx.lineTo(x + 7, 82);
    ctx.stroke();
  }
  return canvas;
}

/** Printed catalogue slip used on the little stack on the desk. */
export function makeSlipCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.fillStyle = '#f8f1e3';
  ctx.fillRect(0, 0, 720, 480);
  const rnd = mulberry32(9901);
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(70,50,30,0.04)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(rnd() * 720, rnd() * 480, 2 + rnd() * 3, 2 + rnd() * 3);
  }
  ctx.strokeStyle = 'rgba(30,24,18,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 668, 428);
  ctx.fillStyle = '#8b2b20';
  ctx.font = '700 24px "Geist Mono Variable", ui-monospace, monospace';
  ctx.textBaseline = 'alphabetic';
  drawTrackedLeft(ctx, 'CATALOGUE SLIP', 56, 84, 4);
  ctx.fillStyle = 'rgba(30,24,18,0.88)';
  ctx.font = '600 46px "Fraunces Variable", Georgia, serif';
  ctx.fillText('Index of works', 54, 152);
  ctx.fillStyle = 'rgba(30,24,18,0.5)';
  ctx.font = '500 20px "Geist Mono Variable", ui-monospace, monospace';
  drawTrackedLeft(ctx, 'AUTHOR', 56, 206, 2.4);
  drawTrackedLeft(ctx, 'SUBJECT', 56, 284, 2.4);
  drawTrackedLeft(ctx, 'LOCATION', 56, 362, 2.4);
  drawTrackedLeft(ctx, 'RETURN BY', 420, 362, 2.4);
  ctx.strokeStyle = 'rgba(30,24,18,0.28)';
  ctx.lineWidth = 1.5;
  for (const y of [224, 302, 380, 418]) {
    ctx.beginPath();
    ctx.moveTo(56, y);
    ctx.lineTo(664, y);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(30,24,18,0.82)';
  ctx.font = 'italic 500 30px "Fraunces Variable", Georgia, serif';
  ctx.fillText('S. K. F. Rais — ten interactive websites', 56, 270);
  ctx.font = 'italic 500 26px "Fraunces Variable", Georgia, serif';
  ctx.fillText('The Index Desk', 420, 402);
  // Oxblood "indexed" stamp.
  ctx.save();
  ctx.translate(566, 196);
  ctx.rotate(-0.16);
  ctx.strokeStyle = 'rgba(139,43,32,0.78)';
  ctx.lineWidth = 5;
  roundRectPath(ctx, -108, -32, 216, 64, 6);
  ctx.stroke();
  ctx.fillStyle = 'rgba(139,43,32,0.82)';
  ctx.font = '700 27px "Geist Mono Variable", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawTracked(ctx, 'INDEXED', 0, 1, 4);
  ctx.restore();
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

/** Draw tracked (letter-spaced) text centred on x. */
export function drawTracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  tracking: number,
): void {
  const widths = [...text].map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((sum, w) => sum + w, 0) + tracking * Math.max(0, text.length - 1);
  let x = cx - total / 2;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  let i = 0;
  for (const ch of text) {
    ctx.fillText(ch, x, y);
    x += (widths[i] ?? 0) + tracking;
    i += 1;
  }
  ctx.textAlign = prevAlign;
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
