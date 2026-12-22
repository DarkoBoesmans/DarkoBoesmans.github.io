// Plakken: zet .is-pasted op [data-paste]. De animatie zelf zit in CSS (_poster.scss).
import { whenInView } from './inview';
// Hero-affiches worden geplakt zodra de loader klaar is (html.is-loaded), de rest wanneer ze in beeld komen.
const STAGGER = 55; // ms tussen twee affiches die samen binnenkomen: snel, één ploeg met een borstel

export function initPaste(reduceMotion: boolean): void {
  const all = [...document.querySelectorAll<HTMLElement>('[data-paste]')];
  const paste = (el: HTMLElement, i: number): void => {
    el.style.transitionDelay = `${i * STAGGER}ms`;
    el.classList.add('is-pasted');
    // Na het plakken weg met de vertraging, anders reageert ook de hover (omkrullen) pas later.
    window.setTimeout(() => el.style.removeProperty('transition-delay'), i * STAGGER + 900);
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    all.forEach((el) => el.classList.add('is-pasted'));
    return;
  }

  const root = document.documentElement;
  const hero = all.filter((el) => el.closest('[data-hero]'));
  const rest = all.filter((el) => !hero.includes(el));

  const pasteHero = (): void => hero.forEach(paste);
  if (root.classList.contains('is-loaded')) pasteHero();
  else {
    const watch = new MutationObserver(() => {
      if (!root.classList.contains('is-loaded')) return;
      watch.disconnect();
      pasteHero();
    });
    watch.observe(root, { attributes: true, attributeFilter: ['class'] });
  }

  whenInView(rest, paste);
}
