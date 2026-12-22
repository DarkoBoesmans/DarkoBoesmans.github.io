// Tekst die precies de volle breedte van zijn vak vult ([data-fit]), zoals letters die van rand tot rand
// op een affiche gedrukt zijn. Meet de natuurlijke breedte bij 100px en schaalt de lettergrootte daarop.
// Zonder JS valt het terug op de vw-grootte uit de CSS.
export function initFit(): void {
  const items = [...document.querySelectorAll<HTMLElement>('[data-fit]')];
  if (!items.length) return;

  const fit = (el: HTMLElement): void => {
    const parent = el.parentElement;
    if (!parent) return;
    const style = getComputedStyle(parent);
    const box = parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    el.style.fontSize = '100px';
    const natural = el.scrollWidth;
    if (natural > 0 && box > 0) el.style.fontSize = `${((box / natural) * 100).toFixed(2)}px`;
  };

  const all = (): void => items.forEach(fit);
  let width = window.innerWidth;
  document.fonts.ready.then(all);
  window.addEventListener('resize', () => {
    if (window.innerWidth === width) return; // telefoon: de adresbalk verandert alleen de hoogte
    width = window.innerWidth;
    requestAnimationFrame(all);
  });
}
