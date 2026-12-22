// Route timeline.
// 1. Dots: click/tap toggles the extra line of a stop (hover and focus show it via CSS on desktop).
// 2. Desktop: while the visitor scrolls down through the (tall) section, the sticky track slides sideways
//    and the line draws. The section's height is set so the scroll distance matches the track, with at
//    least 1.5 screens of scrolling so the ride never feels rushed on wide monitors.
//    Phones and reduced motion keep the vertical list from the CSS.
export function initRoute(reduceMotion: boolean): void {
  const section = document.querySelector<HTMLElement>('[data-route]');
  const track = section?.querySelector<HTMLElement>('[data-route-track]');
  const path = section?.querySelector<SVGPathElement>('[data-route-path]');
  const lane = section?.querySelector<HTMLElement>('[data-route-lane]');
  const laneText = lane?.querySelector<HTMLElement>('[data-route-lane-text]');
  if (!section || !track) return;

  section.querySelectorAll<HTMLButtonElement>('[data-route-dot]').forEach((dot) =>
    dot.addEventListener('click', () => {
      const open = dot.getAttribute('aria-expanded') !== 'true';
      dot.setAttribute('aria-expanded', String(open));
      dot.parentElement?.classList.toggle('is-open', open);
    }),
  );

  if (reduceMotion) return;

  // Keyboard: a dot that gets focus while the track is sideways scrolls into view first.
  section.addEventListener('focusin', (event) => {
    const stop = (event.target as HTMLElement).closest<HTMLElement>('li');
    if (!stop || !section.classList.contains('is-horizontal')) return;
    const distance = Math.max(1, track.scrollWidth - window.innerWidth);
    const progress = Math.min(1, Math.max(0, (stop.offsetLeft - window.innerWidth / 3) / distance));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (section.offsetHeight - window.innerHeight), behavior: 'instant' });
  });

  const wide = matchMedia('(min-width: 900px)');
  let queued = false;

  const update = (): void => {
    queued = false;
    if (!section.classList.contains('is-horizontal')) return;
    const scrollable = section.offsetHeight - window.innerHeight;
    const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / scrollable));
    const distance = Math.max(0, track.scrollWidth - window.innerWidth);
    const shift = -progress * distance;
    track.style.translate = `${shift.toFixed(1)}px 0`;
    if (path) path.style.strokeDashoffset = String(1 - progress);

    // Chiro-strook: de jaartallen staan vast op begin (2017) en einde (2026); de zin schuift binnen de
    // strook mee zodra het begin links uit beeld gaat, zodat je hem altijd kan lezen.
    if (lane && laneText?.firstElementChild) {
      const inner = laneText.firstElementChild as HTMLElement;
      const start = lane.offsetLeft + laneText.offsetLeft + shift; // linkerrand van de zin op het scherm
      const room = Math.max(0, laneText.clientWidth - inner.offsetWidth);
      inner.style.translate = `${Math.max(0, Math.min(room, 40 - start)).toFixed(1)}px 0`;
    }
  };

  const setup = (): void => {
    section.classList.toggle('is-horizontal', wide.matches);
    if (!wide.matches) {
      section.style.height = '';
      track.style.translate = '';
      return;
    }
    // Sideways distance (at least 1.5 screens) + one screen of sticky time = the height to scroll through.
    const distance = Math.max(track.scrollWidth - window.innerWidth, window.innerHeight * 1.5);
    section.style.height = `${distance + window.innerHeight}px`;
    update();
  };

  const queue = (): void => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', setup);
  setup();
}
