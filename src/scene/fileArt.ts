/**
 * Printed matter for the File Cabinet, drawn on 2D canvas once fonts and plate
 * images are ready: the landscape cover sheet pasted on each folder, the small
 * typed sticker on each folder tab, and the label cards slotted into the brass
 * holders on the drawer fronts.
 */
import type { Project } from '../config/projects';
import { drawTrackedLeft, hexAlpha, roundRectPath } from './proceduralTextures';
import { mulberry32 } from './rng';

export const COVER_ART_W = 1440;
export const COVER_ART_H = 732;
export const TAB_ART_W = 608;
export const TAB_ART_H = 156;

const PAPER_TOP = '#fcf8ee';
const PAPER_BOTTOM = '#f2ead9';
const INK = '#1f1a14';
const OXBLOOD = '#8b2b20';

const SERIF = '"Fraunces Variable", "Iowan Old Style", Georgia, serif';
const SANS = '"Instrument Sans Variable", "Helvetica Neue", Arial, sans-serif';
const MONO = '"Geist Mono Variable", ui-monospace, "SFMono-Regular", monospace';

export async function loadCatalogueFonts(): Promise<void> {
  if (!('fonts' in document)) return;
  const samples = [
    '620 86px "Fraunces Variable"',
    'italic 480 36px "Fraunces Variable"',
    '620 46px "Fraunces Variable"',
    '700 34px "Geist Mono Variable"',
    '600 17px "Geist Mono Variable"',
    '450 25px "Instrument Sans Variable"',
  ];
  try {
    await Promise.all(samples.map((font) => document.fonts.load(font, 'Astrarium 01')));
    await document.fonts.ready;
  } catch {
    // System fallbacks still render legible labels; never block the scene on fonts.
  }
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load plate image: ${src}`));
    img.src = src;
  });
}

function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  style: string,
  weight: number,
  family: string,
  startPx: number,
  minPx: number,
  maxWidth: number,
): number {
  let size = startPx;
  while (size > minPx) {
    ctx.font = `${style} ${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 1;
  }
  return size;
}

function ellipsize(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out.trimEnd()}…`;
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  let i = 0;
  while (i < words.length) {
    const word = words[i] ?? '';
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      i += 1;
      continue;
    }
    if (current) {
      lines.push(current);
      current = '';
      if (lines.length === maxLines - 1) {
        lines.push(ellipsize(ctx, words.slice(i).join(' '), maxWidth));
        return lines;
      }
      continue;
    }
    lines.push(ellipsize(ctx, word, maxWidth));
    i += 1;
    if (lines.length === maxLines) return lines;
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number): void {
  const iw = img.naturalWidth || 1200;
  const ih = img.naturalHeight || 750;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function trackedWidth(ctx: CanvasRenderingContext2D, text: string, tracking: number): number {
  return [...text].reduce((sum, ch) => sum + ctx.measureText(ch).width + tracking, 0) - tracking;
}

/** Cream stock with paper tooth. */
function creamSheet(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number, flecks = 900): void {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, PAPER_TOP);
  bg.addColorStop(1, PAPER_BOTTOM);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  const rnd = mulberry32(seed);
  for (let i = 0; i < flecks; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const a = 0.02 + rnd() * 0.04;
    ctx.fillStyle = rnd() > 0.42 ? `rgba(70, 50, 28, ${a})` : `rgba(255, 255, 250, ${a + 0.02})`;
    if (rnd() > 0.62) ctx.fillRect(x, y, 1 + rnd() * 2.4, 1 + rnd() * 1.4);
    else {
      ctx.beginPath();
      ctx.ellipse(x, y, 1 + rnd() * 2, 0.7 + rnd() * 1, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const light = ctx.createRadialGradient(w * 0.2, h * 0.04, 10, w * 0.2, h * 0.04, w * 0.85);
  light.addColorStop(0, 'rgba(255, 252, 242, 0.36)');
  light.addColorStop(1, 'rgba(255, 252, 242, 0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  const shade = ctx.createLinearGradient(0, h * 0.78, 0, h);
  shade.addColorStop(0, 'rgba(92, 68, 40, 0)');
  shade.addColorStop(1, 'rgba(92, 68, 40, 0.08)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
}

export interface FolderCoverInput {
  readonly project: Project;
  readonly plate: HTMLImageElement;
  readonly index: number;
  readonly total: number;
}

/**
 * Landscape cover sheet (1440 x 732) pasted on the front of a folder: title,
 * subtitle, summary and stack on the left; tipped-in screenshot and caption
 * on the right.
 */
export function drawFolderCover(input: FolderCoverInput): HTMLCanvasElement {
  const { project, plate, index, total } = input;
  const W = COVER_ART_W;
  const H = COVER_ART_H;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  creamSheet(ctx, W, H, 1300 + index * 97, 1400);

  // Stationery rule inset from the sheet edge.
  ctx.strokeStyle = hexAlpha(INK, 0.16);
  ctx.lineWidth = 2;
  roundRectPath(ctx, 20, 20, W - 40, H - 40, 10);
  ctx.stroke();

  const M = 64;
  const leftW = 576;
  ctx.textBaseline = 'alphabetic';

  // Eyebrow row.
  ctx.fillStyle = hexAlpha(INK, 0.64);
  ctx.font = `600 17px ${MONO}`;
  drawTrackedLeft(ctx, 'S. K. F. RAIS  ·  FILE OF WORKS', M, 86, 2.1);
  const noText = `No. ${project.number} / ${String(total).padStart(2, '0')}`;
  ctx.fillStyle = OXBLOOD;
  const noW = trackedWidth(ctx, noText, 2.1);
  drawTrackedLeft(ctx, noText, W - M - noW, 86, 2.1);

  // Accent rule.
  ctx.fillStyle = project.accent;
  roundRectPath(ctx, M, 101, 86, 7, 3.5);
  ctx.fill();

  // Title + subtitle (left column).
  ctx.fillStyle = INK;
  const titleSize = fitFont(ctx, project.title, 'normal', 620, SERIF, 92, 58, leftW);
  ctx.font = `normal 620 ${titleSize}px ${SERIF}`;
  ctx.fillText(project.title, M - 3, 208);

  ctx.fillStyle = hexAlpha(INK, 0.82);
  const subSize = fitFont(ctx, project.subtitle, 'italic', 480, SERIF, 36, 24, leftW);
  ctx.font = `italic 480 ${subSize}px ${SERIF}`;
  ctx.fillText(project.subtitle, M, 258);

  ctx.fillStyle = hexAlpha(INK, 0.18);
  ctx.fillRect(M, 286, leftW, 2);

  // Summary.
  ctx.fillStyle = hexAlpha(INK, 0.9);
  ctx.font = `450 25px ${SANS}`;
  const lines = wrapLines(ctx, project.summary, leftW, 5);
  lines.forEach((line, i) => ctx.fillText(line, M, 330 + i * 36));

  // Kind, year and stack.
  ctx.fillStyle = project.accent;
  ctx.fillRect(M, 530, 10, 10);
  ctx.fillStyle = hexAlpha(INK, 0.78);
  ctx.font = `600 16px ${MONO}`;
  drawTrackedLeft(ctx, project.kind.toUpperCase(), M + 22, 540, 1.7);
  ctx.fillStyle = hexAlpha(INK, 0.55);
  const yearW = trackedWidth(ctx, project.year, 1.7);
  drawTrackedLeft(ctx, project.year, M + leftW - yearW, 540, 1.7);

  ctx.fillStyle = hexAlpha(INK, 0.2);
  ctx.fillRect(M, 562, leftW, 1.5);

  ctx.fillStyle = hexAlpha(INK, 0.6);
  ctx.font = `500 15px ${MONO}`;
  drawTrackedLeft(ctx, project.stack.join('  ·  ').toUpperCase(), M, 594, 1.5);

  // Tipped-in plate (right column).
  const frame = { x: 676, y: 126, w: 700, h: 448 };
  ctx.save();
  ctx.shadowColor = 'rgba(28, 20, 12, 0.30)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  roundRectPath(ctx, frame.x, frame.y, frame.w, frame.h, 6);
  ctx.fillStyle = '#fdf9ef';
  ctx.fill();
  ctx.restore();
  roundRectPath(ctx, frame.x, frame.y, frame.w, frame.h, 6);
  ctx.strokeStyle = hexAlpha(INK, 0.16);
  ctx.lineWidth = 2;
  ctx.stroke();

  const img = { x: frame.x + 9, y: frame.y + 9, w: frame.w - 18, h: frame.h - 18 };
  ctx.save();
  roundRectPath(ctx, img.x, img.y, img.w, img.h, 3);
  ctx.clip();
  drawCover(ctx, plate, img.x, img.y, img.w, img.h);
  const gloss = ctx.createLinearGradient(img.x, img.y, img.x + img.w, img.y + img.h);
  gloss.addColorStop(0, 'rgba(255,255,255,0.10)');
  gloss.addColorStop(0.3, 'rgba(255,255,255,0)');
  gloss.addColorStop(1, 'rgba(0,0,0,0.08)');
  ctx.fillStyle = gloss;
  ctx.fillRect(img.x, img.y, img.w, img.h);
  ctx.restore();
  ctx.strokeStyle = hexAlpha(INK, 0.34);
  ctx.lineWidth = 1.4;
  ctx.strokeRect(img.x, img.y, img.w, img.h);

  // Caption under the plate.
  ctx.fillStyle = hexAlpha(INK, 0.68);
  const capSize = fitFont(ctx, project.images[0].caption, 'italic', 480, SERIF, 29, 20, frame.w);
  ctx.font = `italic 480 ${capSize}px ${SERIF}`;
  const captionLines = wrapLines(ctx, project.images[0].caption, frame.w, 2);
  captionLines.forEach((line, i) => ctx.fillText(line, frame.x + 2, 630 + i * 36));

  // Footer.
  ctx.fillStyle = hexAlpha(INK, 0.42);
  ctx.font = `600 13px ${MONO}`;
  drawTrackedLeft(ctx, 'S. K. F. RAIS  ·  THE FILE CABINET', M, 690, 2.0);
  const roman = 'MMXXVI';
  const romanW = trackedWidth(ctx, roman, 2.0);
  drawTrackedLeft(ctx, roman, W - M - romanW, 690, 2.0);

  return canvas;
}

/** Typed sticker on a folder tab (608 x 156): number, rule, title. */
export function drawFolderTab(input: { readonly project: Project }): HTMLCanvasElement {
  const { project } = input;
  const W = TAB_ART_W;
  const H = TAB_ART_H;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  creamSheet(ctx, W, H, 7100 + parseInt(project.number, 10) * 37, 140);
  ctx.strokeStyle = hexAlpha(INK, 0.3);
  ctx.lineWidth = 3;
  roundRectPath(ctx, 5, 5, W - 10, H - 10, 10);
  ctx.stroke();

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = OXBLOOD;
  ctx.font = `700 42px ${MONO}`;
  ctx.fillText(project.number, 22, 100);
  const numW = ctx.measureText(project.number).width;
  const ruleX = 22 + numW + 16;
  ctx.fillStyle = hexAlpha(INK, 0.28);
  ctx.fillRect(ruleX, 34, 2.6, 88);

  ctx.fillStyle = INK;
  const startX = ruleX + 16;
  const size = fitFont(ctx, project.title, 'normal', 620, SERIF, 62, 28, W - 22 - startX);
  ctx.font = `normal 620 ${size}px ${SERIF}`;
  ctx.fillText(project.title, startX, 102);

  return canvas;
}

/** Cream label card (768 x 132) for the brass holders on drawer fronts. */
export function drawLabelCard(input: { readonly small: string; readonly main: string; readonly seed?: number }): HTMLCanvasElement {
  const { small, main } = input;
  const W = 768;
  const H = 132;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  creamSheet(ctx, W, H, 5200 + (input.seed ?? 1) * 53, 120);
  ctx.strokeStyle = hexAlpha(INK, 0.32);
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, W - 12, H - 12);

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = hexAlpha(INK, 0.58);
  ctx.font = `600 21px ${MONO}`;
  drawTrackedLeft(ctx, small.toUpperCase(), 30, 42, 2.4);

  ctx.fillStyle = INK;
  const size = fitFont(ctx, main, 'normal', 620, SERIF, 56, 30, W - 60);
  ctx.font = `normal 620 ${size}px ${SERIF}`;
  ctx.fillText(main, 28, 103);

  return canvas;
}
