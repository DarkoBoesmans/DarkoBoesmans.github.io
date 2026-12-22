// Eigen cursor (alleen met muis): een punaise (rode stip met papieren rand) en, boven een link,
// een papieren sticker met een pijl die meesleept: ↗ weg van de site (nieuw tabblad, mail), ↑ of ↓ naar een
// sectie hoger of lager op deze pagina, → naar een andere pagina. De klassen op <html> sturen de CSS (_cursor.scss).
const arrow = (link: HTMLAnchorElement | HTMLButtonElement): string => {
  if (!(link instanceof HTMLAnchorElement)) return '→';
  const href = link.getAttribute('href') ?? '';
  if (link.target === '_blank' || href.startsWith('mailto:')) return '↗';
  const url = new URL(link.href, location.href);
  if (url.hash && url.pathname === location.pathname) {
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (url.hash === '#top' || !target) return '↑';
    return target.getBoundingClientRect().top < 0 ? '↑' : '↓';
  }
  return '→';
};

export function initPointer(reduceMotion: boolean): void {
  if (!matchMedia('(pointer: fine)').matches) return;

  const root = document.documentElement;
  const dot = document.querySelector<HTMLElement>('.c-cursor__dot');
  const tag = document.querySelector<HTMLElement>('.c-cursor__tag');
  if (!dot || !tag) return;

  root.classList.add('has-cursor');
  let x = -100;
  let y = -100;
  let tagX = -100;
  let tagY = -100;
  let running = false;

  // De sticker sleept mee; de lus stopt zodra hij stilstaat.
  const follow = (): void => {
    const ease = reduceMotion ? 1 : 0.22;
    tagX += (x - tagX) * ease;
    tagY += (y - tagY) * ease;
    // translate (niet transform): dan verschuiven scale en rotate in de CSS de positie niet mee.
    tag.style.translate = `${tagX.toFixed(1)}px ${tagY.toFixed(1)}px`;
    running = Math.abs(x - tagX) + Math.abs(y - tagY) > 0.3;
    if (running) requestAnimationFrame(follow);
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.translate = `${x}px ${y}px`;
      root.classList.add('cursor-on');

      const target = event.target as Element;
      const link = target.closest<HTMLAnchorElement | HTMLButtonElement>('a, button');
      // De pijlsticker alleen boven grote vlakken (affiches, screenshots): knoppen, snipes en lijstjes
      // hebben hun eigen hover, en daar zou de sticker het volgende item afdekken.
      root.classList.toggle('cursor-link', Boolean(link?.matches('.c-poster, .c-poster *, .c-work__version')));
      root.classList.toggle('cursor-text', Boolean(target.closest('input, textarea, select')));
      if (link) tag.textContent = arrow(link);
      if (!running) {
        running = true;
        requestAnimationFrame(follow);
      }
    },
    { passive: true },
  );

  document.addEventListener('mouseleave', () => root.classList.remove('cursor-on'));
  window.addEventListener('pointerdown', () => root.classList.add('cursor-down'));
  window.addEventListener('pointerup', () => root.classList.remove('cursor-down'));
}
