/** Closing colophon on ink: about the catalogue, credits and contact links. */
import { SITE } from '../config/site';
import { h } from './dom';
import { icon, ornament } from './icons';

export function createColophon(): HTMLElement {
  const emailLink = h(
    'a',
    { class: 'contact-card__email', href: `mailto:${SITE.email}` },
    h('span', null, SITE.email),
    icon('arrowUpRight'),
  );

  return h(
    'footer',
    { class: 'colophon', id: 'colophon', 'aria-labelledby': 'colophon-title' },
    h(
      'div',
      { class: 'container' },
      h(
        'div',
        { class: 'colophon__top' },
        h('p', { class: 'eyebrow eyebrow--light' }, h('span', { class: 'eyebrow__line', 'aria-hidden': 'true' }), h('span', null, 'Colophon')),
        h(
          'div',
          { class: 'colophon__grid' },
          h(
            'div',
            { class: 'colophon__lead' },
            h('h2', { class: 'colophon__title', id: 'colophon-title' }, 'Ten sites, ', h('em', null, 'one cabinet,'), ' built by hand.'),
            h(
              'p',
              { class: 'colophon__copy' },
              'This catalogue gathers the interactive work of Sri Kusumo Fathoni Rais: ten complete, self-contained websites, each a fictional brand or place imagined end to end and built with real-time 3D, custom shaders and careful typography. None of them is a template, and every brand here is a portfolio demonstration.',
            ),
            h(
              'p',
              { class: 'colophon__copy' },
              'The File Cabinet is drawn live in your browser with Three.js — painted timber, brass, ten tabbed folders and their printed covers, all procedural. The catalogue is set in Fraunces, Instrument Sans and Geist Mono, and is hosted as a static site on GitHub Pages.',
            ),
          ),
          h(
            'aside',
            { class: 'contact-card', 'aria-label': 'Contact' },
            h('p', { class: 'contact-card__label mono' }, 'Correspondence'),
            emailLink,
            h(
              'p',
              { class: 'contact-card__hint' },
              'For commissions, collaborations, or a closer look at any of the builds.',
            ),
            h(
              'ul',
              { class: 'contact-card__links' },
              h(
                'li',
                null,
                h(
                  'a',
                  { href: SITE.github, target: '_blank', rel: 'noopener noreferrer' },
                  h('span', null, 'GitHub'),
                  h('span', { class: 'contact-card__value mono' }, '@komtufity'),
                  icon('arrowUpRight'),
                ),
              ),
              h(
                'li',
                null,
                h(
                  'a',
                  { href: '#catalogue' },
                  h('span', null, 'The catalogue'),
                  h('span', { class: 'contact-card__value mono' }, 'Ten entries'),
                  icon('arrowRight'),
                ),
              ),
            ),
          ),
        ),
      ),
      h(
        'div',
        { class: 'colophon__bottom' },
        h('span', { class: 'mono' }, '© 2026 Sri Kusumo Fathoni Rais'),
        ornament('ornament colophon__ornament'),
        h('span', { class: 'mono' }, 'First edition · MMXXVI'),
      ),
    ),
  );
}
