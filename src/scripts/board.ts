// Flyer in de hero: kantelt licht mee met de muis (max 5°), zoals papier dat loskomt van de muur.
// Alleen met een echte muis en zonder reduced motion. Eén rAF per beweging, geen eigen lus.
const MAX = 5; // graden

export function initBoard(reduceMotion: boolean): void {
  const board = document.querySelector<HTMLElement>('[data-board]');
  if (!board || reduceMotion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let frame = 0;
  board.addEventListener('pointermove', (event) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const r = board.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      board.style.setProperty('--ry', `${(x * MAX * 2).toFixed(2)}deg`);
      board.style.setProperty('--rx', `${(-y * MAX * 2).toFixed(2)}deg`);
    });
  });
  board.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    board.style.setProperty('--ry', '0deg');
    board.style.setProperty('--rx', '0deg');
  });
}
