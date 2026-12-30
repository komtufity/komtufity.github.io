/**
 * Letterpress-style artwork printed onto each index card: a front plate with
 * catalogue number, title, tipped-in screenshot and caption; a quiet back with
 * the large numeral; and a small index tab. Everything is drawn on 2D canvas
 * once fonts and plate images are ready.
 */
import type { Project } from '../config/projects';
import { drawTracked, drawTrackedLeft, hexAlpha, roundRectPath } from './proceduralTextures';
import { mulberry32 } from './rng';

export const FRONT_W = 720;
export const FRONT_H = 860;
export const BACK_W = 480;
export const BACK_H = 572;
export const TAB_W = 256;
export const TAB_H = 80;

/** Printed plane geometry (world units) shared with deskCards.ts. */
export const CARD_PLANE = { width: 0.94, height: 1.12, centerY: 0.71 } as const;
/** Hole centre in the printed plane's local card coordinates. */
export const CARD_HOLE_Y = 0.235;

const PAPER_TOP = '#fbf6ea';
const PAPER_BOTTOM = '#f1e8d5';
const INK = '#1f1a14';

const SERIF = '"Fraunces Variable", "Iowan Old Style", Georgia, serif';
const SANS = '"Instrument Sans Variable", "Helvetica Neue", Arial, sans-serif';
const MONO = '"Geist Mono Variable", ui-monospace, "SFMono-Regular", monospace';

export async function loadCatalogueFonts(): Promise<void> {
  if (!('fonts' in document)) return;
  const samples = [
    '600 58px "Fraunces Variable"',
    'italic 500 28px "Fraunces Variable"',
    '700 180px "Fraunces Variable"',
    '500 21px "Instrument Sans Variable"',
    '600 13px "Geist Mono Variable"',
    '700 34px "Geist Mono Variable"',
  ];
  try {
    await Promise.all(samples.map((font) => document.fonts.load(font, 'Astrarium 01')));
    await document.fonts.ready;
  } catch {
    // System fallbacks still render a legible card; never block the scene on fonts.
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

function paperBase(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number, radius: number): void {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, PAPER_TOP);
  bg.addColorStop(1, PAPER_BOTTOM);
  roundRectPath(ctx, 0, 0, w, h, radius);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.save();
  roundRectPath(ctx, 0, 0, w, h, radius);
  ctx.clip();
  const rnd = mulberry32(seed);
  const flecks = Math.round((w * h) / 1550);
  for (let i = 0; i < flecks; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const a = 0.022 + rnd() * 0.045;
    ctx.fillStyle = rnd() > 0.42 ? `rgba(70, 50, 28, ${a})` : `rgba(255, 255, 250, ${a + 0.02})`;
    if (rnd() > 0.62) {
      ctx.fillRect(x, y, 1 + rnd() * 2.4, 1 + rnd() * 1.4);
    } else {
      ctx.beginPath();
      ctx.ellipse(x, y, 1 + rnd() * 2, 0.7 + rnd() * 1, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Very soft top-left light and bottom shade.
  const light = ctx.createRadialGradient(w * 0.2, h * 0.04, 10, w * 0.2, h * 0.04, w * 0.9);
  light.addColorStop(0, 'rgba(255,252,242,0.42)');
  light.addColorStop(1, 'rgba(255,252,242,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  const shade = ctx.createLinearGradient(0, h * 0.72, 0, h);
  shade.addColorStop(0, 'rgba(92,68,40,0)');
  shade.addColorStop(1, 'rgba(92,68,40,0.10)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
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

function punchHole(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number): void {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export interface CardFrontInput {
  readonly project: Project;
  readonly plate: HTMLImageElement;
  readonly index: number;
  readonly total: number;
}

/** Front face artwork (720 x 860) for one project card. */
export function drawCardFront(input: CardFrontInput): HTMLCanvasElement {
  const { project, plate, index, total } = input;
  const W = FRONT_W;
  const H = FRONT_H;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  paperBase(ctx, W, H, 1300 + index * 97, 30);
  const M = 44;
  const CW = W - M * 2;

  // Eyebrow row.
  ctx.fillStyle = hexAlpha(INK, 0.64);
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 12.5px ${MONO}`;
  drawTrackedLeft(ctx, 'S. K. F. RAIS  ·  CATALOGUE OF WORKS', M, 46, 1.55);
  const noText = `No. ${project.number} / ${String(total).padStart(2, '0')}`;
  ctx.font = `600 12.5px ${MONO}`;
  const noWidth = [...noText].reduce((sum, ch) => sum + ctx.measureText(ch).width + 1.55, 0) - 1.55;
  drawTrackedLeft(ctx, noText, W - M - noWidth, 46, 1.55);

  // Accent rule.
  ctx.fillStyle = project.accent;
  roundRectPath(ctx, M, 60, 66, 5, 2.5);
  ctx.fill();

  // Title.
  ctx.fillStyle = INK;
  const titleSize = fitFont(ctx, project.title, 'normal', 620, SERIF, 62, 42, CW);
  ctx.font = `normal 620 ${titleSize}px ${SERIF}`;
  ctx.fillText(project.title, M - 2, 124);

  // Subtitle (italic).
  ctx.fillStyle = hexAlpha(INK, 0.84);
  const subSize = fitFont(ctx, project.subtitle, 'italic', 480, SERIF, 28, 20, CW);
  ctx.font = `italic 480 ${subSize}px ${SERIF}`;
  ctx.fillText(project.subtitle, M, 162);

  // Hairline.
  ctx.fillStyle = hexAlpha(INK, 0.18);
  ctx.fillRect(M, 184, CW, 1.2);

  // Tipped-in plate: paper mount with a soft shadow, then the screenshot.
  const frame = { x: 40, y: 200, w: W - 80, h: 404 };
  ctx.save();
  ctx.shadowColor = 'rgba(28, 20, 12, 0.30)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 9;
  roundRectPath(ctx, frame.x, frame.y, frame.w, frame.h, 6);
  ctx.fillStyle = '#fdf9ef';
  ctx.fill();
  ctx.restore();
  roundRectPath(ctx, frame.x, frame.y, frame.w, frame.h, 6);
  ctx.strokeStyle = hexAlpha(INK, 0.16);
  ctx.lineWidth = 1.4;
  ctx.stroke();

  const img = { x: frame.x + 8, y: frame.y + 8, w: frame.w - 16, h: 388 };
  ctx.save();
  roundRectPath(ctx, img.x, img.y, img.w, img.h, 2.5);
  ctx.clip();
  drawCover(ctx, plate, img.x, img.y, img.w, img.h);
  // A whisper of gloss across the print.
  const gloss = ctx.createLinearGradient(img.x, img.y, img.x + img.w, img.y + img.h);
  gloss.addColorStop(0, 'rgba(255,255,255,0.10)');
  gloss.addColorStop(0.3, 'rgba(255,255,255,0)');
  gloss.addColorStop(1, 'rgba(0,0,0,0.08)');
  ctx.fillStyle = gloss;
  ctx.fillRect(img.x, img.y, img.w, img.h);
  ctx.restore();
  ctx.strokeStyle = hexAlpha(INK, 0.34);
  ctx.lineWidth = 1;
  ctx.strokeRect(img.x, img.y, img.w, img.h);

  // Kind + year.
  ctx.fillStyle = project.accent;
  ctx.fillRect(M, 626, 8, 8);
  ctx.fillStyle = hexAlpha(INK, 0.78);
  ctx.font = `600 12.5px ${MONO}`;
  drawTrackedLeft(ctx, project.kind.toUpperCase(), M + 18, 635, 1.35);
  ctx.fillStyle = hexAlpha(INK, 0.55);
  const yearText = project.year;
  const yearWidth = [...yearText].reduce((sum, ch) => sum + ctx.measureText(ch).width + 1.35, 0) - 1.35;
  drawTrackedLeft(ctx, yearText, W - M - yearWidth, 635, 1.35);

  // Summary — two lines at most.
  ctx.fillStyle = hexAlpha(INK, 0.9);
  ctx.font = `450 20.5px ${SANS}`;
  const lines = wrapLines(ctx, project.summary, CW, 2);
  lines.forEach((line, i) => ctx.fillText(line, M, 666 + i * 27.5));

  // Stack line.
  ctx.fillStyle = hexAlpha(INK, 0.56);
  ctx.font = `500 11.5px ${MONO}`;
  drawTrackedLeft(ctx, project.stack.join('  ·  ').toUpperCase(), M, 727, 1.25);

  // Footer flanking the hole.
  ctx.fillStyle = hexAlpha(INK, 0.42);
  ctx.font = `500 9.5px ${MONO}`;
  drawTrackedLeft(ctx, 'S. K. F. RAIS', M, 818, 1.6);
  const roman = 'MMXXVI';
  const romanWidth = [...roman].reduce((sum, ch) => sum + ctx.measureText(ch).width + 1.6, 0) - 1.6;
  drawTrackedLeft(ctx, roman, W - M - romanWidth, 818, 1.6);

  // Inset border.
  roundRectPath(ctx, 5, 5, W - 10, H - 10, 27);
  ctx.strokeStyle = hexAlpha(INK, 0.15);
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Punch the spindle hole through the print.
  const holeY = ((CARD_PLANE.height / 2 + CARD_PLANE.centerY - CARD_HOLE_Y) / CARD_PLANE.height) * H;
  punchHole(ctx, W / 2, holeY, 51);
  return canvas;
}

/** Back face artwork (480 x 572): a quiet numeral and catalogue mark. */
export function drawCardBack(input: { readonly project: Project; readonly index: number }): HTMLCanvasElement {
  const { project, index } = input;
  const W = BACK_W;
  const H = BACK_H;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  paperBase(ctx, W, H, 2600 + index * 53, 22);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = hexAlpha(INK, 0.58);
  ctx.font = `600 11px ${MONO}`;
  drawTracked(ctx, 'PORTFOLIO CATALOGUE', W / 2, 58, 2.2);

  // Thin ornament.
  ctx.strokeStyle = hexAlpha(INK, 0.25);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(96, 82);
  ctx.lineTo(216, 82);
  ctx.moveTo(264, 82);
  ctx.lineTo(384, 82);
  ctx.stroke();
  ctx.fillStyle = project.accent;
  ctx.beginPath();
  ctx.arc(W / 2, 82, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Big numeral.
  ctx.fillStyle = hexAlpha(INK, 0.9);
  ctx.font = `600 196px ${SERIF}`;
  ctx.fillText(project.number, W / 2, 292);

  ctx.fillStyle = project.accent;
  ctx.fillRect(W / 2 - 26, 322, 52, 4);

  ctx.fillStyle = hexAlpha(INK, 0.84);
  ctx.font = `italic 480 30px ${SERIF}`;
  ctx.fillText(project.title.length > 18 ? ellipsize(ctx, project.title, 380) : project.title, W / 2, 376);

  ctx.fillStyle = hexAlpha(INK, 0.52);
  ctx.font = `500 10.5px ${MONO}`;
  drawTracked(ctx, 'S. K. F. RAIS  ·  MMXXVI', W / 2, 492, 2.0);

  roundRectPath(ctx, 5, 5, W - 10, H - 10, 20);
  ctx.strokeStyle = hexAlpha(INK, 0.15);
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const holeY = ((CARD_PLANE.height / 2 + CARD_PLANE.centerY - CARD_HOLE_Y) / CARD_PLANE.height) * H;
  punchHole(ctx, W / 2, holeY, 34);
  return canvas;
}

/** Index tab label (256 x 80). */
export function drawTabLabel(project: Project): HTMLCanvasElement {
  const W = TAB_W;
  const H = TAB_H;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.fillStyle = '#f4eddd';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = project.accent;
  ctx.fillRect(0, 0, 18, H);
  ctx.fillStyle = hexAlpha(INK, 0.88);
  ctx.font = `700 34px ${MONO}`;
  ctx.textBaseline = 'middle';
  ctx.fillText(project.number, 40, H / 2 + 2);
  ctx.fillStyle = hexAlpha(INK, 0.55);
  ctx.font = `600 13px ${MONO}`;
  ctx.textBaseline = 'middle';
  drawTrackedLeft(ctx, 'INDEX', 104, H / 2 + 1, 2.4);
  ctx.fillStyle = hexAlpha(INK, 0.18);
  ctx.fillRect(0, H - 2, W, 2);
  return canvas;
}
