// Bakt de textuur van papier en muur één keer naar webp, zodat de browser niets hoeft te berekenen
// (SVG-ruis wordt bij elke repaint opnieuw gerasterd en maakt animaties traag).
// Draaien: CHROMIUM_PATH=... node tools/textures/render.mjs
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';

const out = new URL('../../public/images/textures/', import.meta.url);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage();

const draw = async (name, size, fn) => {
  const data = await page.evaluate(
    ([size, src]) => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d');
      // Naadloos tegelen: wat over de rand loopt, komt aan de overkant terug.
      g.wrap = (draw) => {
        for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
          g.save();
          g.translate(dx, dy);
          draw();
          g.restore();
        }
      };
      new Function('g', 'size', src)(g, size);
      return c.toDataURL("image/webp", 0.62);
    },
    [size, `(${fn})(g, size)`],
  );
  writeFileSync(new URL(name, out), Buffer.from(data.split(',')[1], 'base64'));
  console.log(name);
};

// Papierkorrel: kleine tegel met korrel en vezels, transparant, werkt op elke inktkleur.
await draw('grain.webp', 200, (g, s) => {
  const img = g.createImageData(s, s);
  for (let i = 0; i < img.data.length; i += 4) {
    const dark = Math.random() < 0.5;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = dark ? 0 : 255;
    img.data[i + 3] = Math.random() * (dark ? 30 : 18);
  }
  g.putImageData(img, 0, 0);
  // vezels
  for (let i = 0; i < 320; i++) {
    g.strokeStyle = `rgba(0,0,0,${Math.random() * 0.06})`;
    g.lineWidth = 0.6;
    g.beginPath();
    const x = Math.random() * s, y = Math.random() * s, a = Math.random() * Math.PI, l = 4 + Math.random() * 14;
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
});

// Lijmkreukels en bubbels: grote, zachte tegel (comprimeert goed, geen korrel).
await draw('wrinkles.webp', 720, (g, s) => {
  // lijmkreukels: lange zachte plooien, schaduw met een lichte rand ernaast
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * s, y = Math.random() * s;
    const a = (Math.random() - 0.5) * 1.2 + (Math.random() < 0.5 ? 0 : Math.PI / 2);
    const l = 60 + Math.random() * 260;
    const w = 1 + Math.random() * 3;
    for (const [dx, col] of [[0, `rgba(0,0,0,${0.05 + Math.random() * 0.08})`], [w * 0.9, `rgba(255,255,255,${0.08 + Math.random() * 0.1})`]]) {
      const ox = Math.cos(a + Math.PI / 2) * dx, oy = Math.sin(a + Math.PI / 2) * dx;
      const jx = (Math.random() - 0.5) * 30, jy = (Math.random() - 0.5) * 30;
      g.wrap(() => {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(x + ox, y + oy);
        g.quadraticCurveTo(x + ox + Math.cos(a) * l * 0.5 + jx, y + oy + Math.sin(a) * l * 0.5 + jy, x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l);
        g.stroke();
      });
    }
  }
  // lijmbubbels
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * s, y = Math.random() * s, r = 3 + Math.random() * 12;
    const grd = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.16)');
    grd.addColorStop(0.7, 'rgba(255,255,255,0.02)');
    grd.addColorStop(1, 'rgba(0,0,0,0.08)');
    g.wrap(() => {
      g.fillStyle = grd;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    });
  }
});

// Muur: donker beton met grove korrel en vlekken (opaak).
await draw('wall.webp', 420, (g, s) => {
  // Transparant: de muurkleur komt uit CSS, zodat twee schalen over elkaar liggen zonder blend-modes.
  // Alleen kleine vlekjes: grote vlekken zie je herhalen. De grote variatie zit in _wall.scss (in %).
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * s, y = Math.random() * s, r = 4 + Math.random() * 26;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    const c = Math.random() < 0.5 ? '0,0,0' : '255,255,255';
    grd.addColorStop(0, `rgba(${c},${Math.random() * 0.12})`);
    grd.addColorStop(1, `rgba(${c},0)`);
    g.wrap(() => {
      g.fillStyle = grd;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    });
  }
  // De korrel komt van grain.webp (in _wall.scss), dus hier alleen de vlekjes: klein bestand.
});

await browser.close();
