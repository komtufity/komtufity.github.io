/** Inline, first-party SVG icons (stroke-based, currentColor). */
import { svgHost } from './dom';

const wrap = (paths: string): string =>
  `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false">${paths}</svg>`;

const ICONS = {
  arrowRight: wrap('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>'),
  arrowLeft: wrap('<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>'),
  arrowUpRight: wrap('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'),
  close: wrap('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>'),
  mail: wrap('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7.2 12 13l8.5-5.8"/>'),
  chevronLeft: wrap('<path d="M14.5 6 8.5 12l6 6"/>'),
  chevronRight: wrap('<path d="M9.5 6l6 6-6 6"/>'),
  book: wrap('<path d="M4 5.5c2.6-.8 5.3-.8 8 .7 2.7-1.5 5.4-1.5 8-.7V18c-2.6-.7-5.3-.6-8 .9-2.7-1.5-5.4-1.6-8-.9Z"/><path d="M12 6.2V19"/>'),
} as const;

export type IconName = keyof typeof ICONS;

export function icon(name: IconName, className = ''): HTMLSpanElement {
  return svgHost(ICONS[name], className ? `icon ${className}` : 'icon');
}

export const BRAND_MARK_SVG = `<svg viewBox="0 0 36 36" width="100%" height="100%" fill="none" aria-hidden="true" focusable="false">
  <rect x="9.5" y="6" width="21" height="25" rx="2.6" fill="#f7f0e2" stroke="#1f1a14" stroke-width="1.4"/>
  <rect x="5.5" y="8.5" width="21" height="25" rx="2.6" fill="#efe5d2" stroke="#1f1a14" stroke-width="1.4" transform="rotate(-9 16 21)"/>
  <circle cx="20" cy="25" r="2.2" fill="#8b2b20"/>
  <path d="M14 12.5h12M14 16h8" stroke="#1f1a14" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;

export const ORNAMENT_SVG = `<svg viewBox="0 0 120 14" width="120" height="14" fill="none" aria-hidden="true" focusable="false">
  <path d="M2 7h42M76 7h42" stroke="currentColor" stroke-width="1.1"/>
  <path d="M60 1.5 65.5 7 60 12.5 54.5 7Z" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="60" cy="7" r="1.8" fill="currentColor"/>
</svg>`;

export function ornament(className = 'ornament'): HTMLSpanElement {
  return svgHost(ORNAMENT_SVG, className);
}
