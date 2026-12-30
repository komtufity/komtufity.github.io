/**
 * Composition root for the portfolio catalogue. Owns the selected project,
 * wires the UI modules to the File Cabinet scene through typed callbacks, and
 * manages the scene's lifecycle (mount once, dispose on page hide).
 */
import { PROJECTS, liveHref, wrapIndex } from '../config/projects';
import type { Project } from '../config/projects';
import { detectQuality } from '../core/quality';
import { mountFileCabinet, type FileCabinetScene, type MountCabinetResult } from '../scene/CabinetScene';
import { createCatalogue } from '../ui/Catalogue';
import { createColophon } from '../ui/Colophon';
import { h } from '../ui/dom';
import { createHeader } from '../ui/Header';
import { createHeroView, fallbackNoteFor, type HeroView } from '../ui/Hero';
import { createPreviewDialog } from '../ui/PreviewDialog';

export interface AppHandle {
  dispose(): void;
}

export function createApp(root: HTMLElement): AppHandle {
  root.classList.add('site');
  root.dataset.stage = 'loading';
  root.dataset.active = '0';
  root.dataset.project = PROJECTS[0]?.id ?? '';

  let active = 0;
  let scene: FileCabinetScene | null = null;
  let disposed = false;
  let mountToken = 0;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionQuery.matches;
  root.dataset.reducedMotion = String(reducedMotion);

  // ---- Build the page shell ------------------------------------------------
  const hero: HeroView = createHeroView(PROJECTS, {
    onSelect: (index) => select(index),
    onStep: (delta) => step(delta),
    onPreview: (trigger) => openPreview(active, trigger),
    onOpenCurrent: () => openLive(active),
  });

  const catalogue = createCatalogue(PROJECTS, {
    onPreview: (index, trigger) => openPreview(index, trigger),
  });

  const dialog = createPreviewDialog(PROJECTS, {
    onNavigate: (index) => select(index),
  });

  const header = createHeader();
  const colophon = createColophon();

  const skipLink = h('a', { class: 'skip-link', href: '#catalogue' }, 'Skip to the catalogue');
  const main = h('main', { id: 'main' }, hero.element, catalogue.element);
  const page = h('div', { class: 'page', id: 'page' }, header, main, colophon);

  root.replaceChildren(skipLink, page, dialog.element);

  // ---- State transitions ---------------------------------------------------
  function openLive(index: number): void {
    const project = PROJECTS[wrapIndex(index, PROJECTS.length)];
    if (!project) return;
    const url = liveHref(project);
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function select(index: number, immediate = false): void {
    const project: Project | undefined = PROJECTS[wrapIndex(index, PROJECTS.length)];
    if (!project) return;
    const nextIndex = wrapIndex(index, PROJECTS.length);
    active = nextIndex;
    root.dataset.active = String(nextIndex);
    root.dataset.project = project.id;
    hero.setActive(nextIndex);
    catalogue.setActive(nextIndex);
    scene?.setActive(nextIndex, immediate);
  }

  function step(delta: number): void {
    select(active + delta);
  }

  function openPreview(index: number, trigger?: HTMLElement | null): void {
    select(index);
    const opener = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    dialog.open(index, opener);
  }

  // ---- File Cabinet scene lifecycle --------------------------------------
  function showFallback(reason: string): void {
    root.dataset.stage = 'fallback';
    root.dataset.renderer = 'fallback';
    hero.setDeskState('fallback', fallbackNoteFor(reason));
  }

  function disposeScene(): void {
    if (!scene) return;
    scene.dispose();
    scene = null;
  }

  async function mountDesk(): Promise<void> {
    if (disposed) return;
    mountToken += 1;
    const token = mountToken;
    const quality = detectQuality();
    root.dataset.quality = quality.tier;
    hero.setDeskState('loading');

    let result: MountCabinetResult;
    try {
      result = await mountFileCabinet({
        container: hero.deskHost,
        projects: PROJECTS,
        initialIndex: active,
        quality,
        reducedMotion,
        callbacks: {
          onSelect: (index) => select(index),
          onActivate: (index) => openLive(index),
          onFailure: (reason) => {
            if (disposed || token !== mountToken) return;
            disposeScene();
            showFallback(reason);
          },
        },
      });
    } catch (err) {
      result = {
        ok: false,
        reason: 'init-failed',
        renderer: err instanceof Error ? err.message : 'unknown',
      };
    }

    if (disposed || token !== mountToken) {
      if (result.ok) result.scene.dispose();
      return;
    }

    if (!result.ok) {
      showFallback(result.reason);
      return;
    }

    scene = result.scene;
    scene.setReducedMotion(reducedMotion);
    scene.setActive(active, true);
    root.dataset.stage = 'live';
    root.dataset.renderer = scene.getRendererName();
    hero.setDeskState('live');
  }

  // ---- Reveal-on-scroll (progressive enhancement) --------------------------
  let revealObserver: IntersectionObserver | null = null;

  function setupReveal(): void {
    if (reducedMotion) return;
    if (!('IntersectionObserver' in window)) return;
    root.classList.add('has-reveal');
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          revealObserver?.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
    root.querySelectorAll('.reveal').forEach((el) => revealObserver?.observe(el));
  }

  // ---- Motion preference ---------------------------------------------------
  const onMotionChange = (event: MediaQueryListEvent): void => {
    reducedMotion = event.matches;
    root.dataset.reducedMotion = String(reducedMotion);
    scene?.setReducedMotion(reducedMotion);
    if (reducedMotion) {
      root.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
      root.classList.remove('has-reveal');
    }
  };
  motionQuery.addEventListener('change', onMotionChange);

  const onPageHide = (event: PageTransitionEvent): void => {
    if (event.persisted) return;
    disposeScene();
    dialog.close();
  };
  window.addEventListener('pagehide', onPageHide);

  // ---- Initial paint and scene mount ---------------------------------------
  hero.setActive(active);
  catalogue.setActive(active);
  setupReveal();
  void mountDesk();

  return {
    dispose(): void {
      if (disposed) return;
      disposed = true;
      mountToken += 1;
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('pagehide', onPageHide);
      revealObserver?.disconnect();
      revealObserver = null;
      disposeScene();
      dialog.close();
    },
  };
}
