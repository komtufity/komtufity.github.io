/** Sticky masthead: monogram, full name, section links and a contact link. */
import { SITE } from '../config/site';
import { h, svgHost } from './dom';
import { BRAND_MARK_SVG, icon } from './icons';

export function createHeader(): HTMLElement {
  const brand = h(
    'a',
    { class: 'brand', href: '#top', 'aria-label': `${SITE.name} — back to top` },
    svgHost(BRAND_MARK_SVG, 'brand__mark'),
    h(
      'span',
      { class: 'brand__text' },
      h('span', { class: 'brand__name' }, SITE.name),
      h('span', { class: 'brand__sub' }, `Portfolio catalogue · ${SITE.romanEdition}`),
    ),
  );

  const nav = h(
    'nav',
    { class: 'site-nav', 'aria-label': 'Primary' },
    h('a', { class: 'site-nav__link', href: '#desk' }, 'The File Cabinet'),
    h('a', { class: 'site-nav__link', href: '#catalogue' }, 'Catalogue'),
    h('a', { class: 'site-nav__link', href: '#colophon' }, 'Colophon'),
    h(
      'a',
      { class: 'site-nav__cta', href: `mailto:${SITE.email}` },
      h('span', { class: 'site-nav__cta-long' }, 'Say hello'),
      h('span', { class: 'site-nav__cta-short' }, 'Email'),
      icon('mail', 'site-nav__cta-icon'),
    ),
  );

  const header = h('header', { class: 'site-header' }, h('div', { class: 'container site-header__inner' }, brand, nav));
  return header;
}
