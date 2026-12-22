// Scroll-linked chrome, on one rAF-throttled scroll listener:
// the nav slides in after the hero, the red progress bar fills, [data-parallax] layers drift,
// and the wall (.c-backdrop) moves slower than the page (WALL_SPEED), so the posters float in front of it.
const WALL_SPEED = 0.18;
// data-parallax="0.1" = moves 10% of its distance from the screen centre (negative = the other way).
export function initScroll(reduceMotion: boolean): void {
  const nav = document.querySelector<HTMLElement>('.c-nav:not(.c-nav--always)');
  const bar = document.querySelector<HTMLElement>('.c-progress');
  const hero = document.getElementById('top');
  const layers = reduceMotion ? [] : [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  const wall = document.querySelector<HTMLElement>('[data-backdrop]');
  // Stroken die opzij schuiven terwijl je scrolt (components/Crossing.astro).
  const drifts = reduceMotion ? [] : [...document.querySelectorAll<HTMLElement>('[data-drift]')];
  const wallSpeed = reduceMotion ? 0 : WALL_SPEED;

  // De muur moet lang genoeg zijn voor de hele trage rit: één scherm + het deel dat hij meeschuift.
  const sizeWall = (): void => {
    if (!wall) return;
    const travel = (document.documentElement.scrollHeight - window.innerHeight) * wallSpeed;
    wall.style.setProperty('--backdrop-h', `calc(100lvh + ${Math.ceil(travel) + 2}px)`);
  };
  let navShown: boolean | null = null;
  let queued = false;

  const update = (): void => {
    queued = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    if (wall && wallSpeed) wall.style.translate = `0 ${(-y * wallSpeed).toFixed(1)}px`;

    if (nav) {
      const show = y > (hero ? hero.offsetHeight - 80 : 72);
      if (show !== navShown) {
        navShown = show;
        nav.classList.toggle('is-visible', show);
        nav.inert = !show;
      }
    }

    if (bar) {
      const max = document.documentElement.scrollHeight - vh;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }

    for (const el of drifts) {
      const box = el.getBoundingClientRect();
      if (box.bottom < -vh || box.top > vh * 2) continue;
      el.style.translate = `${((box.top + box.height / 2 - vh / 2) * Number(el.dataset.drift)).toFixed(1)}px 0`;
    }

    for (const el of layers) {
      const box = el.getBoundingClientRect();
      if (box.bottom < -vh || box.top > vh * 2) continue; // far off screen: skip
      const speed = Number(el.dataset.parallax) || 0.1;
      const previous = Number(el.dataset.offset) || 0; // the rect already includes the last offset
      const offset = (box.top - previous + box.height / 2 - vh / 2) * speed;
      el.dataset.offset = offset.toFixed(1);
      el.style.translate = `0 ${el.dataset.offset}px`;
    }
  };

  const queue = (): void => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  new ResizeObserver(sizeWall).observe(document.body);
  sizeWall();
  update();
}
