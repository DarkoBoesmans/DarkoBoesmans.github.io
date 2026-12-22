// Fade-and-rise on scroll. CSS does the animation; this only adds `.is-revealed`.
import { whenInView } from './inview';
export function initReveal(reduceMotion: boolean): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  whenInView([...items], (el, i) => {
    el.style.setProperty('--reveal-delay', `${i * 80}ms`);
    el.classList.add('is-revealed');
  });
}
