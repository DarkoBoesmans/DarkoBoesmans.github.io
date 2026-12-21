# Plan: darkoboesmans.github.io (opkuis)
Level: Showcase · Start: revamp (bestaand Astro-project, geen CMS: bewuste afwijking van de webcraft-stack)

## Volgende stap
Darko: de live homepagina delen in WhatsApp en checken in de LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/).

## Fases
- [x] 0. Intake (`docs/intake.md`)
- [x] 1. Garderobe-link → `/garderobe/`
- [x] 2. Share-preview: `og-en.jpg` / `og-nl.jpg` (1200 × 630), `summary_large_image`, alt, site_name, ook op de taalpoort
- [x] 3. "Onmiddellijk beschikbaar" / "Immediately available"
- [x] 4. SEO: sitemap + robots, 404 `noindex` en taalwissel, descriptions, JSON-LD, apple-touch-icon
- [x] 5. Loader: wacht op lettertypes, hero-beelden, load en vloeiende frames; teller hapert
- [ ] 6. Na deploy: share-test (WhatsApp, LinkedIn Post Inspector), sitemap indienen in Search Console
- [x] 7. Bosfeesten-project linkt naar de publieke site `bosfeesten.chiropopov.be` (de mediakit op `/bosfeesten/` is intern)
- [ ] 8. Rooktest (Playwright: alle pagina's, status, 0 console-fouten) + Stylelint met BEM-patroon
- [ ] 9. `jury` voor/na-score

## Beslissingen
- 2026-12-21 Opkuisen, Astro blijft (eigen portfolio, enkel Darko bewerkt: een CMS levert niets op)
- 2026-12-21 Beschikbaarheid: "Onmiddellijk beschikbaar" (Darko)
- 2026-12-21 Bosfeesten linkt naar de publieke site, niet naar de interne mediakit (Darko)
- 2026-12-21 Loader mag langer duren (±4 s) zodat de intro daarna niet hapert; de teller hapert met opzet (Darko)

## Open vragen voor Darko
- (geen)
