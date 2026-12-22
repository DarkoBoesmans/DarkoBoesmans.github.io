// Featured Work: the panel shows the last project whose cover has crossed the middle of the screen,
// so it only switches once the next cover is really in view (not while the current one is still half on screen).
// The index buttons scroll to their cover.
export function initWork(reduceMotion: boolean): void {
  const section = document.querySelector<HTMLElement>('.c-work');
  if (!section) return;

  const shots = [...section.querySelectorAll<HTMLElement>('.c-work__shot')];
  const panel = section.querySelector<HTMLElement>('[data-work-panel]');
  const captions = shots.map((shot) => shot.querySelector<HTMLElement>('.c-work__caption'));
  const markers = [...section.querySelectorAll<HTMLButtonElement>('.c-work__marker')];
  let active = -1;
  let swap = 0;

  // Kopie van het onderschrift, in de grote versie: grotere titel, penseelknop.
  const fill = (index: number): void => {
    const caption = captions[index];
    if (!panel || !caption) return;
    const copy = caption.cloneNode(true) as HTMLElement;
    copy.querySelector('.c-work__name')?.classList.add('c-work__name--large');
    copy.querySelector('.c-button')?.classList.replace('c-button--small', 'c-button--brush');
    panel.replaceChildren(...copy.childNodes);
  };

  const setActive = (index: number): void => {
    if (index === active) return;
    const first = active < 0;
    active = index;
    if (panel) {
      window.clearTimeout(swap);
      if (first || reduceMotion) fill(index);
      else {
        // Het oude affiche gaat weg, het nieuwe komt op dezelfde plek.
        panel.classList.remove('is-active');
        swap = window.setTimeout(() => {
          fill(index);
          panel.classList.add('is-active');
        }, 260);
      }
    }
    markers.forEach((marker, i) => {
      marker.classList.toggle('is-active', i === index);
      marker.setAttribute('aria-pressed', String(i === index));
    });
  };

  const pick = (): void => {
    const line = window.innerHeight * 0.5;
    let current = 0;
    shots.forEach((shot, i) => {
      if (shot.getBoundingClientRect().top <= line) current = i;
    });
    setActive(current);
  };

  markers.forEach((marker, i) =>
    marker.addEventListener('click', () => {
      const shot = shots[i];
      if (!shot) return;
      // Land with the cover's top just above the switch line, so its own panel shows.
      window.scrollTo({
        top: window.scrollY + shot.getBoundingClientRect().top - window.innerHeight * 0.3,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    }),
  );

  window.addEventListener('scroll', pick, { passive: true });
  pick();
}
