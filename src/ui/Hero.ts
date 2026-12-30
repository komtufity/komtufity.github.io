/**
 * Hero + File Cabinet stage shell. Owns the masthead copy, the active-project
 * panel, the numbered rail, keyboard controls and the static fallback plate.
 * The 3D cabinet mounts into `deskHost`; this module never imports Three.js.
 */
import type { Project } from '../config/projects';
import { liveHref, wrapIndex } from '../config/projects';
import { h, pulseClass } from './dom';
import { icon } from './icons';

export type DeskState = 'loading' | 'live' | 'fallback';

export interface HeroHandlers {
  onSelect(index: number): void;
  onStep(delta: number): void;
  onPreview(trigger: HTMLElement): void;
  onOpenCurrent(): void;
}

export interface HeroView {
  readonly element: HTMLElement;
  readonly deskHost: HTMLElement;
  readonly deskViewport: HTMLElement;
  setActive(index: number): void;
  setDeskState(state: DeskState, fallbackNote?: string): void;
}

const FALLBACK_NOTES: Record<string, string> = {
  software:
    'Hardware acceleration is switched off in this browser, so the cabinet is shown as a printed plate. Every tab, preview and link still works.',
  unavailable:
    'WebGL 2 is not available on this device, so the cabinet is shown as a printed plate. Every tab, preview and link still works.',
  'init-failed':
    'The 3D cabinet could not start on this device, so it is shown as a printed plate. Every tab, preview and link still works.',
  'assets-failed':
    'The cabinet artwork could not be prepared in time, so it is shown as a printed plate. Every tab, preview and link still works.',
  'context-lost':
    'The graphics context was lost, so the cabinet has switched to its printed plate. Every tab, preview and link still works.',
};

export function createHeroView(projects: readonly Project[], handlers: HeroHandlers): HeroView {
  const count = projects.length;
  const first = projects[0];
  if (!first) throw new Error('The catalogue needs at least one project.');

  // ---- Intro column -------------------------------------------------------
  const intro = h(
    'div',
    { class: 'hero__intro' },
    h(
      'p',
      { class: 'eyebrow' },
      h('span', { class: 'eyebrow__line', 'aria-hidden': 'true' }),
      h('span', null, 'Selected works · 2026 · Interactive & 3D'),
    ),
    h(
      'h1',
      { class: 'hero__title', id: 'hero-title' },
      'A catalogue of ',
      h('em', null, 'ten living'),
      ' websites.',
    ),
    h(
      'p',
      { class: 'hero__lede' },
      'Ten self-contained portfolio pieces — observatories, watches, lamps, reefs and meadows. Pull open a drawer, take a folder, and step inside.',
    ),
  );

  // ---- Active project panel ----------------------------------------------
  const currentNo = h('span', { class: 'current__no' }, '01');
  const currentKind = h('span', { class: 'current__kind' }, first.kind);
  const currentTitle = h('h2', { class: 'current__title', 'data-current-title': true }, first.title);
  const currentSubtitle = h('p', { class: 'current__subtitle' }, first.subtitle);
  const currentSummary = h('p', { class: 'current__summary' }, first.summary);
  const currentTags = h('ul', { class: 'tags', 'aria-label': 'Built with' });
  const liveLink = h(
    'a',
    {
      class: 'btn btn--primary',
      'data-live-link': true,
      href: liveHref(first),
      target: '_blank',
      rel: 'noopener noreferrer',
    },
    h('span', null, 'Visit live site'),
    icon('arrowUpRight'),
  );
  const previewBtn = h(
    'button',
    { class: 'btn btn--ghost', type: 'button', 'data-preview-btn': true },
    icon('book'),
    h('span', null, 'Preview sheet'),
  );
  previewBtn.addEventListener('click', () => handlers.onPreview(previewBtn));

  const current = h(
    'div',
    { class: 'current', 'data-current': true },
    h('div', { class: 'current__meta' }, h('span', { class: 'current__index' }, currentNo, h('span', { class: 'current__of' }, ` / ${String(count).padStart(2, '0')}`)), currentKind),
    currentTitle,
    currentSubtitle,
    currentSummary,
    currentTags,
    h('div', { class: 'current__actions' }, liveLink, previewBtn),
  );

  // ---- File Cabinet stage shell ------------------------------------------
  const tabs: HTMLButtonElement[] = [];
  const rail = h('div', { class: 'desk__rail', role: 'group', 'aria-label': 'Choose a project by number' });
  projects.forEach((project, i) => {
    const tab = h(
      'button',
      {
        class: 'desk__tab',
        type: 'button',
        'data-tab': i,
        'aria-label': `Show ${project.number}: ${project.title}`,
        'aria-pressed': 'false',
      },
      h('span', null, project.number),
    );
    tab.addEventListener('click', () => handlers.onSelect(i));
    tabs.push(tab);
    rail.appendChild(tab);
  });

  const prevBtn = h(
    'button',
    { class: 'desk__arrow', type: 'button', 'data-prev': true, 'aria-label': 'Turn to the previous project' },
    icon('arrowLeft'),
  );
  prevBtn.addEventListener('click', () => handlers.onStep(-1));
  const nextBtn = h(
    'button',
    { class: 'desk__arrow', type: 'button', 'data-next': true, 'aria-label': 'Turn to the next project' },
    icon('arrowRight'),
  );
  nextBtn.addEventListener('click', () => handlers.onStep(1));

  const badgeText = h('span', { 'data-badge-text': true }, 'Setting the cabinet');
  const badge = h('p', { class: 'desk__badge', 'data-badge': true }, h('span', { class: 'desk__dot', 'aria-hidden': 'true' }), badgeText);

  const loading = h(
    'div',
    { class: 'desk__loading', 'data-loading': true, 'aria-hidden': 'true' },
    h('span', { class: 'desk__spinner' }),
    h('span', null, 'Setting the type & filing the folders…'),
  );

  const fallbackImg = h('img', {
    class: 'fallback__img',
    'data-fallback-img': true,
    alt: first.images[0].alt,
    width: 1200,
    height: 750,
    decoding: 'async',
    src: first.images[0].src,
  });
  const fallbackNo = h('span', { class: 'fallback__no', 'data-fallback-no': true }, `No. ${first.number}`);
  const fallbackTitle = h('h3', { class: 'fallback__title', 'data-fallback-title': true }, first.title);
  const fallbackSub = h('p', { class: 'fallback__sub', 'data-fallback-sub': true }, first.subtitle);
  const fallbackNote = h(
    'p',
    { class: 'fallback__note', 'data-fallback-note': true },
    FALLBACK_NOTES.unavailable,
  );
  const fallback = h(
    'div',
    { class: 'desk__fallback', 'data-fallback': true, hidden: true },
    h(
      'figure',
      { class: 'fallback__card' },
      h('div', { class: 'fallback__plate' }, fallbackImg),
      h(
        'figcaption',
        { class: 'fallback__meta' },
        h('div', { class: 'fallback__meta-top' }, fallbackNo, h('span', { class: 'fallback__edition' }, 'Printed plate')),
        fallbackTitle,
        fallbackSub,
      ),
    ),
    fallbackNote,
  );

  const deskHost = h('div', { class: 'desk__host', 'data-host': true });
  const deskViewport = h(
    'div',
    {
      class: 'desk__viewport',
      'data-viewport': true,
      tabindex: 0,
      role: 'group',
      'aria-roledescription': 'file cabinet',
      'aria-label':
        'The File Cabinet: ten numbered folders in an open drawer, one for each project. Drag, click a folder, or use the left and right arrow keys to browse. Press Enter to open the selected folder.',
    },
    deskHost,
    loading,
    fallback,
    h('div', { class: 'desk__grain', 'aria-hidden': 'true' }),
  );

  deskViewport.addEventListener('pointerdown', () => {
    deskViewport.focus({ preventScroll: true });
  });
  deskViewport.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlers.onStep(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handlers.onStep(1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      handlers.onSelect(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      handlers.onSelect(count - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handlers.onOpenCurrent();
    }
  });

  const desk = h(
    'section',
    { class: 'desk', id: 'desk', 'aria-labelledby': 'desk-title', 'data-stage': 'loading' },
    h(
      'div',
      { class: 'desk__head' },
      h('div', { class: 'desk__heading' }, h('span', { class: 'desk__plate mono' }, 'Plate I'), h('h2', { class: 'desk__title', id: 'desk-title' }, 'The File Cabinet')),
      badge,
    ),
    h(
      'figure',
      { class: 'desk__frame' },
      deskViewport,
      h(
        'figcaption',
        { class: 'desk__caption' },
        h('span', null, h('b', null, 'Drag'), ' across the folders to browse'),
        h('span', { class: 'desk__caption-sep', 'aria-hidden': 'true' }, '·'),
        h('span', null, h('b', null, 'Click'), ' the lifted folder to visit its site'),
      ),
    ),
    h('div', { class: 'desk__controls' }, prevBtn, rail, nextBtn),
  );

  const liveRegion = h('p', { class: 'sr-only', role: 'status', 'aria-live': 'polite', 'data-live-region': true });

  const element = h('section', { class: 'hero', id: 'top', 'aria-labelledby': 'hero-title' }, h('div', { class: 'container hero__grid' }, intro, desk, current), liveRegion);

  const setActive = (index: number): void => {
    const i = wrapIndex(index, count);
    const project = projects[i];
    if (!project) return;
    currentNo.textContent = project.number;
    currentKind.textContent = project.kind;
    currentTitle.textContent = project.title;
    currentSubtitle.textContent = project.subtitle;
    currentSummary.textContent = project.summary;
    currentTags.replaceChildren(
      ...project.stack.map((name) => h('li', { class: 'tag' }, name)),
    );
    liveLink.setAttribute('href', liveHref(project));
    liveLink.setAttribute('aria-label', `Visit ${project.title} live site (opens in a new tab)`);
    tabs.forEach((tab, j) => tab.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
    fallbackImg.src = project.images[0].src;
    fallbackImg.alt = project.images[0].alt;
    fallbackNo.textContent = `No. ${project.number}`;
    fallbackTitle.textContent = project.title;
    fallbackSub.textContent = project.subtitle;
    liveRegion.textContent = `Showing ${project.number} of ${String(count).padStart(2, '0')}: ${project.title}. ${project.kind}.`;
    pulseClass(current, 'is-swapping');
  };

  const setDeskState = (state: DeskState, fallbackNoteText?: string): void => {
    desk.dataset.stage = state;
    if (state === 'loading') {
      badgeText.textContent = 'Setting the cabinet';
      loading.hidden = false;
      fallback.hidden = true;
    } else if (state === 'live') {
      badgeText.textContent = 'Live 3D';
      loading.hidden = true;
      fallback.hidden = true;
    } else {
      badgeText.textContent = 'Printed plate';
      loading.hidden = true;
      fallback.hidden = false;
      if (fallbackNoteText) fallbackNote.textContent = fallbackNoteText;
    }
  };

  return { element, deskHost, deskViewport, setActive, setDeskState };
}

export function fallbackNoteFor(reason: string): string {
  return FALLBACK_NOTES[reason] ?? FALLBACK_NOTES['init-failed'] ?? 'The 3D cabinet is unavailable, so it is shown as a printed plate.';
}
