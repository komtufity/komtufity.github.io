/** Native <dialog> preview sheet: three plates, notes, highlights and live link. */
import type { Project } from '../config/projects';
import { liveHref, wrapIndex } from '../config/projects';
import { h } from './dom';
import { icon } from './icons';

export interface PreviewDialogHandlers {
  /** The reader stepped to another entry from inside the sheet. */
  onNavigate(index: number): void;
}

export interface PreviewDialogView {
  readonly element: HTMLDialogElement;
  open(index: number, trigger?: HTMLElement | null): void;
  close(): void;
  isOpen(): boolean;
}

export function createPreviewDialog(projects: readonly Project[], handlers: PreviewDialogHandlers): PreviewDialogView {
  const count = projects.length;
  let current = 0;
  let plate = 0;
  let opener: HTMLElement | null = null;

  const closeBtn = h(
    'button',
    { class: 'sheet__close', type: 'button', 'aria-label': 'Close preview sheet', 'data-sheet-close': true },
    icon('close'),
  );

  const mainImg = h('img', { class: 'sheet__main-img', 'data-sheet-main': true, alt: '', width: 1200, height: 750, decoding: 'async' });
  const caption = h('figcaption', { class: 'sheet__caption', 'data-sheet-caption': true });
  const kind = h('p', { class: 'sheet__kind mono', 'data-sheet-kind': true });
  const title = h('h2', { class: 'sheet__title', 'data-sheet-title': true, id: 'sheet-title' });
  const subtitle = h('p', { class: 'sheet__subtitle', 'data-sheet-subtitle': true });
  const description = h('p', { class: 'sheet__desc', 'data-sheet-desc': true });
  const highlights = h('ul', { class: 'sheet__list', 'data-sheet-highlights': true });
  const tags = h('ul', { class: 'tags', 'data-sheet-tags': true });
  const liveLink = h(
    'a',
    { class: 'btn btn--primary', 'data-sheet-live': true, target: '_blank', rel: 'noopener noreferrer' },
    h('span', null, 'Visit live site'),
    icon('arrowUpRight'),
  );
  const kickerNo = h('span', { 'data-sheet-no': true });
  const countLabel = h('span', { class: 'sheet__count mono', 'data-sheet-count': true, 'aria-hidden': 'true' });
  const liveRegion = h('p', { class: 'sr-only', role: 'status', 'aria-live': 'polite', 'data-sheet-live-region': true });

  const thumbButtons: HTMLButtonElement[] = [];
  const thumbImgs: HTMLImageElement[] = [];
  const thumbs = h('div', { class: 'sheet__thumbs', role: 'group', 'aria-label': 'Plates for this entry' });
  for (let i = 0; i < 3; i++) {
    const img = h('img', { alt: '', width: 1200, height: 750, decoding: 'async' });
    const btn = h('button', { class: 'sheet__thumb', type: 'button', 'aria-pressed': 'false' }, img);
    btn.addEventListener('click', () => {
      plate = i;
      render();
    });
    thumbButtons.push(btn);
    thumbImgs.push(img);
    thumbs.appendChild(btn);
  }

  const prevBtn = h('button', { class: 'sheet__nav', type: 'button', 'data-sheet-prev': true }, icon('arrowLeft'), h('span', null, 'Previous entry'));
  const nextBtn = h('button', { class: 'sheet__nav', type: 'button', 'data-sheet-next': true }, h('span', null, 'Next entry'), icon('arrowRight'));

  const dialog = h(
    'dialog',
    { class: 'sheet', id: 'preview-sheet', 'aria-labelledby': 'sheet-title', 'data-sheet': true },
    h(
      'div',
      { class: 'sheet__inner' },
      h(
        'header',
        { class: 'sheet__top' },
        h('p', { class: 'sheet__kicker mono' }, 'Catalogue entry ', kickerNo),
        closeBtn,
      ),
      h(
        'div',
        { class: 'sheet__grid' },
        h(
          'div',
          { class: 'sheet__gallery' },
          h('figure', { class: 'sheet__figure' }, h('div', { class: 'sheet__main' }, mainImg), caption),
          thumbs,
        ),
        h(
          'div',
          { class: 'sheet__info' },
          kind,
          title,
          subtitle,
          description,
          h('h3', { class: 'sheet__label mono' }, 'What to look for'),
          highlights,
          h('h3', { class: 'sheet__label mono' }, 'Built with'),
          tags,
          h(
            'div',
            { class: 'sheet__actions' },
            liveLink,
            h('p', { class: 'sheet__note' }, 'Opens in a new tab. A fictional brand, built as a portfolio demonstration.'),
          ),
        ),
      ),
      h('footer', { class: 'sheet__foot' }, prevBtn, countLabel, nextBtn),
      liveRegion,
    ),
  );

  const render = (): void => {
    const project = projects[current];
    if (!project) return;
    const img = project.images[plate] ?? project.images[0];
    mainImg.src = img.src;
    mainImg.alt = img.alt;
    caption.textContent = img.caption;
    kickerNo.textContent = `No. ${project.number} / ${String(count).padStart(2, '0')}`;
    kind.textContent = `${project.kind} · ${project.year}`;
    title.textContent = project.title;
    subtitle.textContent = project.subtitle;
    description.textContent = project.description;
    highlights.replaceChildren(...project.highlights.map((line) => h('li', null, line)));
    tags.replaceChildren(...project.stack.map((name) => h('li', { class: 'tag' }, name)));
    liveLink.setAttribute('href', liveHref(project));
    liveLink.setAttribute('aria-label', `Visit ${project.title} live site (opens in a new tab)`);
    thumbButtons.forEach((btn, i) => {
      const item = project.images[i];
      const thumbImg = thumbImgs[i];
      if (!item || !thumbImg) return;
      thumbImg.src = item.src;
      thumbImg.alt = '';
      btn.setAttribute('aria-pressed', i === plate ? 'true' : 'false');
      btn.setAttribute('aria-label', `Show plate ${i + 1}: ${item.caption}`);
    });
    countLabel.textContent = `${project.number} / ${String(count).padStart(2, '0')}`;
    liveRegion.textContent = `Entry ${project.number} of ${String(count).padStart(2, '0')}: ${project.title}, ${project.subtitle}.`;
  };

  const close = (): void => {
    if (dialog.open) dialog.close();
  };

  const open = (index: number, trigger?: HTMLElement | null): void => {
    current = wrapIndex(index, count);
    plate = 0;
    opener = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    render();
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('sheet-open');
    closeBtn.focus({ preventScroll: true });
  };

  closeBtn.addEventListener('click', close);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('sheet-open');
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    opener = null;
  });

  const step = (delta: number): void => {
    const next = wrapIndex(current + delta, count);
    handlers.onNavigate(next);
    current = next;
    plate = 0;
    render();
    // Keep keyboard focus on the control the reader just used.
    (delta > 0 ? nextBtn : prevBtn).focus({ preventScroll: true });
  };
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));

  return {
    element: dialog,
    open,
    close,
    isOpen: () => dialog.open,
  };
}
