# Intake: darkoboesmans.github.io

Datum: 21 december 2026 · Start: bestaand project (0a) · Versie: `bc9806a` (Access pass, ronde 3)

## Wat het is

- Persoonlijk portfolio van Darko, live op https://darkoboesmans.github.io.
- **Astro 5 + TypeScript + SCSS (ITCSS + BEM)**, statisch, via GitHub Actions naar GitHub Pages.
- Geen CMS: alle tekst staat in `src/i18n/en.ts` en `src/i18n/nl.ts`, projecten in `src/data/media.ts`, juridische pagina's in `src/legal/<taal>/*.md`.
- 12 pagina's: taalpoort `/`, `/en/`, `/nl/`, 8 juridische pagina's, één `404.html` (ook voor de andere project-sites onder hetzelfde domein).
- **Afwijking van de webcraft-stack:** geen Next.js + Payload + Vercel. Voor een eigen portfolio dat alleen Darko bewerkt is dat logisch: de "klant kan alles zelf aanpassen"-belofte geldt hier niet.

## Huidige staat (slechtste eerst)

1. **De Garderobe-projectlink is kapot**: `garderobe/darko/` geeft "Niet gevonden"; `garderobe/` werkt wel.
2. **Een gedeelde link ziet er zwak uit**: share-afbeelding is de portretfoto (WebP, 960 × 900), `twitter:card` = `summary` (klein vierkantje), geen `og:image:width/height/alt`, geen `og:site_name`.
3. **Technische SEO is dun**: geen `sitemap.xml`, 404 zonder `noindex`, juridische pagina's hebben als description alleen hun titel.
4. **De hero heeft ±5 s nodig** (loader tot 2,4 s, daarna de zwaai) voor je naam leesbaar stil hangt; de brief zegt "wie, wat en contact in 3 seconden".
5. **Wat wel sterk is**: build 0 fouten, 0 console-fouten op alle 12 pagina's (desktop en telefoon), geen horizontaal scrollen, één `h1` per pagina, zichtbare focus overal, ~400 kB per bezoek, reduced motion netjes afgehandeld, hreflang en JSON-LD `Person` aanwezig.

## Fouten

| Ernst | Wat | Waar | Oorzaak |
|---|---|---|---|
| P1 | Garderobe-link toont 404 (cover en knop) | `src/data/media.ts:26` | URL `/garderobe/darko/` bestaat niet (meer) op de Garderobe-site |
| P1 | Share-preview: portret in plaats van 1200 × 630, kleine kaart op X/LinkedIn | `src/layouts/Base.astro:30-35` | Eén vaste `og:image` (WebP) voor alle pagina's, `twitter:card` = `summary` |
| P1 | "Available for new projects" in de hero zonder KBO-registratie | Hero-tegel, `src/i18n/*.ts` | Staat zelf al als open risico 1 in `docs/compliance.md`; jouw keuze |
| P2 | Geen sitemap | `public/` | Nooit toegevoegd (`@astrojs/sitemap` of eigen endpoint) |
| P2 | 404-pagina zonder `noindex`; taalwissel op 404 linkt naar `/en/404/` en `/nl/404/` (bestaan niet) | `src/pages/404.astro`, `src/components/Toggles.astro` | Toggle bouwt het pad uit de huidige URL |
| P2 | Juridische pagina's: description = titel ("Privacy policy") | `src/pages/[lang]/[page].astro` | Geen `description` in de Markdown-frontmatter |
| P2 | Naam pas na ±5 s leesbaar bij eerste bezoek | `src/scripts/loader.ts`, `_badge.scss:295` | Loader + intro-zwaai na elkaar |
| P3 | axe meldt lage contrast op werkpanelen die net uitfaden | `.c-work__panel` | Waarschijnlijk vals alarm (meting tijdens de crossfade); kort nakijken |
| P3 | 6 losse hexkleuren buiten de tokens | `_badge.scss:59,68`, `_stamps.scss:107,111` | Materiaalkleuren (metaal, stempels); bewust, maar kunnen naar tokens |

## Kansen

- **Bosfeesten** staat live op `/bosfeesten/`, maar het project in "Work" linkt nergens naartoe.
- **Share-afbeelding per taal** (1200 × 630, JPG) met badge en naam: maakt elke gedeelde link herkenbaar.
- **Lint en tests**: er is geen ESLint, Stylelint (BEM-patroon) of Playwright-test. Eén rooktest (alle pagina's laden, 0 console-fouten, juiste status) voorkomt dat een kapotte link zoals Garderobe nog eens live staat.
- `README.md` vermeldt nog "golden-ratio split" (`o-split`), maar die laag is verwijderd.

## Nog niet gemeten

- `jury`-baseline (blinde score) en Lighthouse: volgende stap, kost ongeveer 15 minuten.
- Live share-test (WhatsApp, LinkedIn Post Inspector): pas zinvol na de fix van de share-tags.

## Status 21 december 2026 (branch `opkuis/seo-loader`)

Gekozen: **opkuisen**. Opgelost: Garderobe-link, share-afbeelding per taal + volledige share-tags, "Onmiddellijk beschikbaar", sitemap, 404 `noindex` + taalwissel, descriptions voor juridische pagina's, share-tags op de taalpoort `/`, apple-touch-icon, JSON-LD (`WebSite` + `Person`). Loader wacht nu op echt laden + vloeiende frames en hapert met opzet. Na de fixes: 0 console-fouten en 0 kapotte interne links op alle pagina's.

## Voorstel

**Opkuisen** (stack blijft Astro op GitHub Pages). Aanbevolen: een verhuis naar Next.js + Payload levert voor een eigen portfolio niets op.

| Stap | Tijd |
|---|---|
| Garderobe-link + Bosfeesten-link | 10 min |
| Share-tags + 1200 × 630 share-afbeelding per taal | 1 uur |
| Sitemap, 404 `noindex` + taalwissel, descriptions juridische pagina's | 45 min |
| Rooktest (Playwright) + Stylelint | 1,5 uur |
| Intro korter (loader en zwaai overlappen) | 30 min, jouw keuze |
| `jury` voor en na | 30 min |

Totaal ongeveer een halve dag.
