// Entry point: starts every behaviour once. Each init* lives in its own file.
import { initBoard } from './board';
import { initContact } from './contact';
import { initFit } from './fit';
import { initLang } from './lang';
import { initLoader } from './loader';
import { initPaste } from './paste';
import { initPointer } from './pointer';
import { initReveal } from './reveal';
import { initRoute } from './route';
import { initScroll } from './scroll';
import { initWork } from './work';

// Tells the CSS failsafe that scripts are running.
document.documentElement.classList.add('js-ready');

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

initFit();
initLoader();
initLang();
initScroll(reduceMotion);
initReveal(reduceMotion);
initPaste(reduceMotion);
initWork(reduceMotion);
initRoute(reduceMotion);
initBoard(reduceMotion);
initContact();
initPointer(reduceMotion);
