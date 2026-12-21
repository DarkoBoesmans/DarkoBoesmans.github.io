// Rendert de share-afbeeldingen (public/images/og-en.jpg, og-nl.jpg) uit tools/og/og.html
// en het apple-touch-icon (public/apple-touch-icon.png, 180 × 180) uit public/favicon.svg.
// Gebruik: bun tools/og/render.mjs   (eenmalig: bunx playwright install chromium)
// Eigen Chromium? Zet CHROMIUM_PATH.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const template = pathToFileURL(fileURLToPath(new URL('og.html', import.meta.url))).href;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const lang of ['en', 'nl']) {
  await page.goto(`${template}?lang=${lang}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.querySelector('img')?.complete);
  const path = fileURLToPath(new URL(`../../public/images/og-${lang}.jpg`, import.meta.url));
  await page.screenshot({ path, type: 'jpeg', quality: 86 });
  console.log('✓', path);
}
// apple-touch-icon: het DB-logo op crème, met marge (iOS rondt de hoeken zelf af).
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
const svg = readFileSync(new URL('../../public/favicon.svg', import.meta.url), 'utf8').replace(/^<\?xml[^>]*>/, '');
await icon.setContent(`<body style="margin:0;display:grid;place-items:center;width:180px;height:180px;background:#f4f1ea"><div style="width:132px;height:132px">${svg}</div></body>`);
const iconPath = fileURLToPath(new URL('../../public/apple-touch-icon.png', import.meta.url));
await icon.screenshot({ path: iconPath });
console.log('✓', iconPath);

await browser.close();
