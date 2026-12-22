# Plan: darkoboesmans.github.io (opkuis)
Level: Showcase · Start: revamp (bestaand Astro-project, geen CMS: bewuste afwijking van de webcraft-stack)

## Volgende stap
Darko: ronde v4.6 bekijken op http://localhost:4321/nl/ (live reload; loader zien = nieuw tabblad of privévenster). Daarna: share-afbeelding in de nieuwe stijl (10.7) en QA met een blinde `jury`-score (10.8).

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
- [ ] 9. `jury` voor/na-score (baseline op een build van `main`, vóór de redesign live gaat)
- [ ] 10. Redesign v4 "Wildplakken" (branch `redesign/v4`, concept in `docs/DESIGN.md`)
  - [x] 10.1 Concept B gekozen, DESIGN.md met regels en wat we breken
  - [x] 10.2 Muur, affiche, sticker, nieuwe hero met pas aan lanyard
  - [x] 10.3 Werk: project-affiches (Tjoepbiljart, YearWall, Bosfeesten, Garderobe, IVAGO), hoek oplichten op hover
  - [x] 10.4 Route: papieren haltes met punaises, horizontaal scrollen blijft
  - [x] 10.5 Over mij + obsessies + skills als stickervel
  - [x] 10.6 Contact met scheurstrookjes, footer, 404, juridische pagina's
  - [ ] 10.7 Loader als lijmstreep (klaar), punaise-cursor (klaar), share-afbeelding in nieuwe stijl (open)
  - [ ] 10.8 QA (impeccable, break-ui, Lighthouse, jury) en live

## Beslissingen
- 2026-12-22 Houtsneden (publiek domein) als tweede laag, spaarzaam: één per sectie en de footer.
- 2026-12-22 Webcraft-skill uitgebreid met references/polish-rules.md (uit Darko's reels).
- 2026-12-22 Rood is het enige accent; goud en groen zijn papiersoorten.
- 2026-12-22 Loader met taalkeuze; eerste bezoek wacht op de keuze.
- 2026-12-22 Alleen donker thema; licht thema en themaknop weg (Darko zag geen verschil).
- 2026-12-22 Hover alleen op klikbare kaarten en affiches; geen springende iconen of magneet-effect.
- 2026-12-21 Opkuisen, Astro blijft (eigen portfolio, enkel Darko bewerkt: een CMS levert niets op)
- 2026-12-21 Beschikbaarheid: "Onmiddellijk beschikbaar" (Darko)
- 2026-12-21 Redesign: concept B Wildplakken, Archivo Expanded i.p.v. Termina, Garderobe wel tonen, Cantus niet, 3D-pas aan lanyard blijft (Darko)
- 2026-12-21 Bosfeesten linkt naar de publieke site, niet naar de interne mediakit (Darko)
- 2026-12-21 Loader mag langer duren (±4 s) zodat de intro daarna niet hapert; de teller hapert met opzet (Darko)

## Open vragen voor Darko
- (geen)
