/** The full catalogue index: ten editorial entries with plates, notes and links. */
import type { Project } from '../config/projects';
import { liveHref } from '../config/projects';
import { h } from './dom';
import { icon } from './icons';

export interface CatalogueHandlers {
  onPreview(index: number, trigger: HTMLElement): void;
}

export interface CatalogueView {
  readonly element: HTMLElement;
  setActive(index: number): void;
}

export function createCatalogue(projects: readonly Project[], handlers: CatalogueHandlers): CatalogueView {
  const entries: HTMLElement[] = [];
  const flags: HTMLElement[] = [];

  const grid = h('div', { class: 'catalogue__grid' });

  projects.forEach((project, i) => {
    const previewBtn = h(
      'button',
      { class: 'text-link', type: 'button', 'data-preview': i, 'aria-label': `Preview sheet for ${project.title}` },
      icon('book'),
      h('span', null, 'Preview sheet'),
    );
    previewBtn.addEventListener('click', () => handlers.onPreview(i, previewBtn));

    const flag = h('span', { class: 'entry__flag' }, 'On the cabinet');
    flag.hidden = true;
    flags.push(flag);

    const tags = h(
      'ul',
      { class: 'tags', 'aria-label': 'Built with' },
      ...project.stack.map((name) => h('li', { class: 'tag' }, name)),
    );

    const article = h(
      'article',
      { class: 'entry reveal', 'data-entry': i, 'aria-labelledby': `entry-title-${i}` },
      h(
        'header',
        { class: 'entry__meta' },
        h('span', { class: 'entry__no' }, project.number),
        h('span', { class: 'entry__kind' }, project.kind),
        flag,
        h('span', { class: 'entry__year' }, project.year),
      ),
      h(
        'figure',
        { class: 'entry__figure' },
        h(
          'div',
          { class: 'entry__frame' },
          h('img', {
            class: 'entry__img entry__img--main',
            src: project.images[0].src,
            alt: project.images[0].alt,
            width: 1200,
            height: 750,
            loading: 'lazy',
            decoding: 'async',
          }),
          h('img', {
            class: 'entry__img entry__img--alt',
            src: project.images[1].src,
            alt: '',
            'aria-hidden': 'true',
            width: 1200,
            height: 750,
            loading: 'lazy',
            decoding: 'async',
          }),
          h('span', { class: 'entry__plate mono', 'aria-hidden': 'true' }, `Plate ${project.number}`),
        ),
        h('figcaption', { class: 'entry__caption' }, project.images[0].caption),
      ),
      h(
        'div',
        { class: 'entry__body' },
        h(
          'div',
          { class: 'entry__heading' },
          h('h3', { class: 'entry__title', id: `entry-title-${i}` }, project.title),
          h('p', { class: 'entry__subtitle' }, project.subtitle),
        ),
        h('p', { class: 'entry__summary' }, project.summary),
        tags,
        h(
          'div',
          { class: 'entry__actions' },
          previewBtn,
          h(
            'a',
            {
              class: 'text-link text-link--strong',
              href: liveHref(project),
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': `Visit ${project.title} live site (opens in a new tab)`,
            },
            h('span', null, 'Visit site'),
            icon('arrowUpRight'),
          ),
        ),
      ),
    );
    entries.push(article);
    grid.appendChild(article);
  });

  const element = h(
    'section',
    { class: 'catalogue', id: 'catalogue', 'aria-labelledby': 'catalogue-title' },
    h(
      'div',
      { class: 'container' },
      h(
        'header',
        { class: 'section-head reveal' },
        h(
          'div',
          { class: 'section-head__lead' },
          h('p', { class: 'eyebrow' }, h('span', { class: 'eyebrow__line', 'aria-hidden': 'true' }), h('span', null, 'Index of works · 01—10')),
          h('h2', { class: 'section-head__title', id: 'catalogue-title' }, 'The catalogue, ', h('em', null, 'in full.'),),
        ),
        h(
          'p',
          { class: 'section-head__note' },
          'Ten entries, each a complete website. Open a preview sheet for plates and notes, or step straight through to the live work. Every site opens in a new tab; all ten brands are fictional portfolio demonstrations.',
        ),
      ),
      grid,
      h(
        'footer',
        { class: 'catalogue__foot reveal' },
        h('span', { class: 'mono' }, 'End of catalogue · MMXXVI'),
        h('a', { class: 'text-link text-link--up', href: '#desk' }, h('span', null, 'Return to the desk'), icon('arrowUpRight', 'icon--up')),
      ),
    ),
  );

  const setActive = (index: number): void => {
    entries.forEach((entry, i) => {
      const on = i === index;
      entry.classList.toggle('is-current', on);
      const flag = flags[i];
      if (flag) flag.hidden = !on;
    });
  };

  return { element, setActive };
}
