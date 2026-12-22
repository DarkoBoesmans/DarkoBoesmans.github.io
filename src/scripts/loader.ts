// Loader: prints the pass while the page really loads, then stamps it and lifts away.
// Klaar = lettertypes, hero-beelden gedecodeerd, window load én een reeks vloeiende frames,
// zodat de intro-animatie daarna niet hapert. De teller zelf hapert wel, met opzet:
// sprongetjes en pauzes lezen als echt laden, een gladde lijn als nep.
const PRINT_MIN = 1300; // ms: minimaal zo lang printen, zodat je de pass kan lezen
const PRINT_MIN_QUICK = 700; // ms: bij een refresh ken je de pass al
const SAFETY_MAX = 8000; // ms: hangt er iets, dan gaat de loader toch weg (CSS-failsafe ligt erna)
const STAMP_HOLD = 380;
const EXIT = 520;
const KEY = 'db-loaded';
const LANG_KEY = 'db-lang';

const store = (key: string, value: string, area: Storage = localStorage): void => {
  try {
    area.setItem(key, value);
  } catch {
    // Opslag geblokkeerd: de keuze wordt gewoon niet onthouden.
  }
};

// Vloeiend = zoveel frames na elkaar onder de drempel; geeft op na SMOOTH_TIMEOUT (trage toestellen).
const SMOOTH_FRAMES = 10;
const SMOOTH_MAX_DELTA = 25; // ms
const SMOOTH_TIMEOUT = 900;

const random = (min: number, max: number): number => min + Math.random() * (max - min);

/** Wacht tot de browser een reeks frames zonder haperen tekent: dan is de main thread vrij. */
function smoothFrames(): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now();
    let last = start;
    let streak = 0;
    const frame = (now: number): void => {
      streak = now - last <= SMOOTH_MAX_DELTA ? streak + 1 : 0;
      last = now;
      if (streak >= SMOOTH_FRAMES || now - start > SMOOTH_TIMEOUT) resolve();
      else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}

const pageLoaded = (): Promise<unknown> =>
  document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true }));

export function initLoader(): void {
  const root = document.documentElement;
  const loader = document.querySelector<HTMLElement>('[data-loader]');
  const count = loader?.querySelector<HTMLElement>('[data-loader-count]');
  if (!root.classList.contains('is-loading') || !loader || !count) {
    // No loader this time (repeat visit, reduced motion): the pass still blows in on arrival.
    root.classList.add('is-loaded');
    return;
  }

  // Alles wat meteen beweegt: de hero (naamaffiche, portret) en de loader zelf.
  const images = [...document.querySelectorAll<HTMLImageElement>('[data-hero] img:not([loading="lazy"]), [data-loader] img')];
  const assets = [document.fonts.ready, ...images.map((img) => img.decode().catch(() => undefined)), pageLoaded()];
  // De laatste stap telt pas als de rest binnen is: dan meten we of de animatie vloeiend kan lopen.
  const tasks = [...assets, Promise.all(assets).then(smoothFrames)];
  let done = 0;
  tasks.forEach((task) => task.then(() => done++));

  const start = performance.now();
  const printMin = root.classList.contains('is-quick') ? PRINT_MIN_QUICK : PRINT_MIN;
  let shown = 0;
  let burstTo = 0;
  let pauseUntil = 0;
  let finished = false;
  // Eerste bezoek: de loader wacht op een taalkeuze. Refresh (.is-quick): de taal is al gekozen, dus door.
  let chosen = root.classList.contains('is-quick');
  const current = loader.querySelector<HTMLAnchorElement>('[data-loader-lang].is-current');

  const finish = (): void => {
    if (finished) return;
    finished = true;
    root.classList.remove('is-choosing');
    root.classList.add('is-granted');
    store(KEY, '1', sessionStorage);
    window.setTimeout(() => root.classList.add('is-loaded'), STAMP_HOLD);
    window.setTimeout(() => root.classList.remove('is-loading', 'is-granted', 'is-quick'), STAMP_HOLD + EXIT);
  };

  loader.querySelectorAll<HTMLAnchorElement>('[data-loader-lang]').forEach((link) =>
    link.addEventListener('click', (event) => {
      store(LANG_KEY, link.dataset.loaderLang ?? 'en');
      if (link === current) {
        // Zelfde taal: blijven, en verder zodra alles geladen is.
        event.preventDefault();
        chosen = true;
        link.classList.add('is-picked');
        if (shown >= 1) finish();
        return;
      }
      // Andere taal: daarheen, zonder daar de loader nog eens te tonen.
      store(KEY, '1', sessionStorage);
      event.preventDefault();
      window.location.href = link.href + window.location.hash;
    }),
  );

  const tick = (now: number): void => {
    const elapsed = now - start;
    // Plafond: nooit verder dan wat echt geladen is, en niet sneller dan de minimale printtijd.
    const ready = done === tasks.length || elapsed >= SAFETY_MAX;
    const ceiling = ready ? Math.min(1, elapsed / printMin) : Math.min(done / tasks.length, elapsed / printMin, 0.97);

    if (now >= pauseUntil) {
      if (shown >= burstTo - 0.002) {
        // Sprong klaar: even stilstaan, dan een nieuwe sprong van willekeurige grootte.
        // Zolang er nog iets laadt: kleine sprongen, soms een lange pauze. Daarna: grotere sprongen, korte pauzes.
        burstTo = Math.min(ceiling, shown + (ready ? random(0.1, 0.26) : random(0.04, 0.16)));
        const long = !ready && Math.random() < 0.1;
        pauseUntil = now + (long ? random(300, 520) : ready ? random(40, 130) : random(60, 200));
      } else {
        shown += (burstTo - shown) * 0.22;
        if (burstTo === 1 && shown > 0.995) shown = 1;
      }
    }

    count.textContent = String(Math.floor(shown * 100));
    loader.style.setProperty('--p', shown.toFixed(3));

    if (shown < 1) requestAnimationFrame(tick);
    else if (chosen) finish();
    else {
      root.classList.add('is-choosing');
      current?.focus({ preventScroll: true });
    }
  };

  requestAnimationFrame(tick);
}
