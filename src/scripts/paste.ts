// Plakken: zet .is-pasted op [data-paste]. De animatie zelf zit in CSS (_poster.scss).
import { whenInView } from './inview';
// Hero-affiches worden geplakt zodra de loader klaar is (html.is-loaded), de rest wanneer ze in beeld komen.
const STAGGER = 70; // ms tussen twee affiches die samen binnenkomen
const MAX_WAIT = 1200; // ms: langer wachten op een foto doen we niet

export function initPaste(reduceMotion: boolean): void {
  const all = [...document.querySelectorAll<HTMLElement>('[data-paste]')];
  // Pas infaden als de foto's erin klaar zijn: anders zie je ze van boven naar onder binnenkomen.
  // Hangt een foto (trage verbinding), dan na MAX_WAIT toch.
  const ready = (el: HTMLElement): Promise<unknown> => {
    const imgs = [...el.querySelectorAll('img'), ...(el instanceof HTMLImageElement ? [el] : [])];
    const decoded = Promise.all(imgs.map((img) => img.decode().catch(() => undefined)));
    return Promise.race([decoded, new Promise((r) => window.setTimeout(r, MAX_WAIT))]);
  };

  const paste = (el: HTMLElement, i: number): void => {
    void ready(el).then(() => {
      el.style.transitionDelay = `${i * STAGGER}ms`;
      el.classList.add('is-pasted');
      // Daarna weg met de vertraging, anders reageert ook de hover (omkrullen) pas later.
      window.setTimeout(() => el.style.removeProperty('transition-delay'), i * STAGGER + 900);
    });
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
