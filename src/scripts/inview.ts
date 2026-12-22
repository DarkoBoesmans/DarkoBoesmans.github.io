// Gedeeld door reveal.ts en paste.ts: roept `show` aan zodra een element een vijfde boven de onderrand
// van het scherm komt (niet al aan de rand, daar zie je de animatie nauwelijks; niet pas in het midden,
// dan staat het scherm half leeg). Wat onderaan de pagina staat en die lijn nooit haalt, komt mee zodra
// je de bodem bereikt. Alles wat al boven je ligt (terugkeren, link naar een sectie) verschijnt meteen.
const LINE = '0px 0px -20% 0px';

export function whenInView(items: HTMLElement[], show: (el: HTMLElement, i: number) => void): void {
  const left = new Set(items);
  const done = (el: HTMLElement, i: number): void => {
    if (!left.delete(el)) return;
    observer.unobserve(el);
    show(el, i);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => done(entry.target as HTMLElement, i));
    },
    { rootMargin: LINE },
  );
  items.forEach((el) => observer.observe(el));

  const atBottom = (): void => {
    if (!left.size) {
      window.removeEventListener('scroll', atBottom);
      return;
    }
    if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 4) return;
    [...left].forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight) done(el, i);
    });
  };
  window.addEventListener('scroll', atBottom, { passive: true });

  const passed = (): void => {
    [...left].forEach((el, i) => {
      if (el.getBoundingClientRect().bottom < window.innerHeight * 0.8) done(el, i);
    });
  };
  passed();
  window.addEventListener('pageshow', passed);
  window.addEventListener('hashchange', () => requestAnimationFrame(passed));
}
