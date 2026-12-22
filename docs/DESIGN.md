# Design: Wildplakken (v4)

Vorige richtingen (Rams × Mondriaan, Hybrid, Access pass) staan in de git-geschiedenis van dit bestand.

## Brief

- **Wie:** Darko Boesmans, design engineer en front-end developer, België. Chiro, Bosfeesten, cafégames, posters.
- **Voor wie:** recruiters en kleine klanten die in een minuut beslissen.
- **Doel:** aangenomen of geboekt worden. Wie, wat en contact binnen 3 seconden.
- **Toon:** niet te serieus, wel to the point. Darko heeft ADHD en schrijft kort.
- **Darko wil:** grote hero, secties van 100/75/50vh, animate on scroll, grote extended letters (outlined), textuur, interacties, een eerlijke loader, eigen cursor, bento, en een 3D-element (de lanyard-pas is op 21-12 vervangen door een flyer).

## Concepten

| | Idee | Anker | O | F | Fe | P |
|---|---|---|---|---|---|---|
| A | Café Boesmans: emaille reclamebord, projecten als bierkaartjes | Tjoepbiljart, Cantus, Chiro-cafés | 4 | 4 | 4 | 2 |
| **B** | **Wildplakken: de site is een muur vol fuifaffiches** | Chiro-fuiven, Bosfeesten-drukwerk, YearWall-posters | 5 | 5 | 4 | 2 |
| C | Memory card: PS2-menu met save slots | Tjoepbiljart-PS2-look | 3 | 4 | 4 | 3 |

**Gekozen: B** (Darko, 21 dec 2026). Uit A geleend: niets in de structuur. De contactsectie wordt een affiche met scheurstrookjes, wat beter bij B past dan een bierkaartje.

## Concept card

```
Idea:        Darko's portfolio is een muur waar affiches op geplakt worden: elk project, elk jaar, elke skill is een affiche.
Metaphor:    Wildplakken: de plakploeg met emmer en borstel, nieuwe affiches over oude, scheuren, plakband, stickers.
Signature:   Het plakken: elk affiche komt half gekruld binnen en wordt met één borstelstreek plat gestreken (clip-path
             + natte glans die opdroogt), gestuurd door scroll. Onder elk project-affiche zit een oudere laag die je
             ziet als je de hoek oplicht (hover).
Emotion:     Dorpsplein op vrijdagavond: luid, warm, een beetje rommelig, maar je leest in één blik wie, wat en wanneer.
Motion verb: Plakken: binnen met een krul, plat met een veeg, nooit stuiteren. Hover = hoek oplichten.
Screenshot:  De volgeplakte zuil: naamaffiche en flyer "Hier kan jouw project hangen" op de gulden snede, de projectaffiches eronder, de snipes erover
             aan een nagel, en de rode sticker "Onmiddellijk beschikbaar".
```

## Regels van het wildplakken (en wat we breken)

Een fuifaffiche werkt omdat het een paar harde regels volgt. We kennen ze, houden de meeste, en breken er bewust een paar. Breken mag nooit ten koste gaan van leesbaarheid, focus of klikbaarheid.

| Regel | Houden | Breken |
|---|---|---|
| **Formaten.** Affiches zijn A-formaten (verhouding 1 : √2). | Elk affiche is A0, A1, A2, A3 of A4, staand of liggend. | De hero is een muur van rand tot rand vol, zonder balken: de navigatie en de onderrand zijn snipes (geplakte strookjes) en de projectaffiches lopen onder de schermrand door. |
| **Lezen in 3 seconden.** Wie, wat, wanneer; hoogstens 3 niveaus; naam enorm. | Elk affiche heeft één kop, één regel info, één detail. | De kop mag van het papier aflopen (afloop, *bleed*), zolang de naam leesbaar blijft. |
| **De plakband.** Een plakploeg plakt op één lijn, rand aan rand, vaak 3× hetzelfde naast elkaar. | Er is een strak muurraster (betonnen voegen = 12 kolommen). Affiches starten op een voeg. | Affiches overlappen elkaar, staan tot 3° scheef, een sticker of plakband gaat over twee affiches heen. Geen strakke bento. |
| **Nieuw over oud.** Wat er al hing, verdwijnt onder het nieuwe. | De Route (over mij) is een stapel lagen: 1999 onderaan, nu bovenaan. | Je scheurt oude lagen terug bij het scrollen: het verleden komt boven in plaats van te verdwijnen. |
| **Drukwerk.** 2 à 3 steunkleuren, rasterfoto, overdruk, soms verschoven (*misregistratie*). | Inkt: zwart, Chiro-groen, goud, affiche-rood. Foto's als raster in één inktkleur. | Eén kleur mag 1 à 2 px verschuiven op hover, als drukfout. |
| **Scheurstrookjes.** Onderaan een "te koop"-affiche hangen strookjes met een nummer. | Contact is een affiche met strookjes: mail, LinkedIn, GitHub. | Je trekt er echt een af (klik = kopieer, strookje valt). |

## Systeem

**Inkt en ondergrond**

| Rol | Waarde | Gebruik |
|---|---|---|
| `wall` | `#1f1d1a` | Betonmuur (enige thema sinds v4.5) |
| `paper` | `#efece4` | Affichepapier, net niet wit |
| `ink` | `#151311` | Tekst en lijnen |
| `green` | `#235347` | Chiro-groen: contact |
| `gold` | `#d99b43` | Goud: werk |
| `red` | `#d9412b` | Affiche-rood: stickers, één accent per scherm |

Rood is het enige accent: cursor, hover, leesbalk, de route-lijn, de beschikbaarheidssticker. Goud en groen zijn papiersoorten voor affiches, nooit een accent in de interface. Contrast: inkt op papier 16:1, papier op groen 8:1, inkt op goud 7,7:1, papier op rood 4,6:1 (alleen grote tekst).

**Type:** Archivo Variable (OFL, zelf gehost). Display: breedte 125 %, gewicht 800 à 900, hoofdletters, tracking −0,02 em, regelafstand 0,86, outlined met `-webkit-text-stroke` voor de tweede regel. Tekst: Archivo 100 %, 400, 17 px, regelafstand 1,55. JetBrains Mono alleen voor echte drukgegevens (formaat, jaar, editie), nooit als decoratieve label boven elke kop.

**Raster:** 12 kolommen = de voegen van de betonplaten, zichtbaar als subtiele lijnen in de muurtextuur. Marge `clamp(16px, 3vw, 40px)`.

**Hero (v4.3, na feedback Darko 21-12):** één muur van 100vh, geen kap en geen band ("fugazi").
- Bovenaan snipes: monogram-sticker, Werk / Over mij / Contact, taal. Hover: strookje trekt recht en wordt rood.
- Gulden snede: links 38,2 % het naamaffiche (BOESMANS uitgespaard, rasterfoto), rechts 61,8 % de flyer "Hier kan jouw project hangen" met feiten, de knop "Onmiddellijk beschikbaar" (mailto) en vier liggende scheurstrookjes met icoon (Mail, LinkedIn, GitHub, Contact).
- Onderaan elk project als Swiss-affiche met duotoonfoto (`public/images/posters`). Hover: vel schuift 24 % omhoog boven de snipe, toont uitleg, hoek krult om.
- Menu na het scrollen: strook inkt met gescheurde onderrand, monogram-sticker, naam uitgespaard, links als snipes. Taal is overal een snipe.
- Uitgespaarde letters (alleen omtrek) als vast tweede register: laatste regel van elk projectaffiche, middelste regel van de flyer, BOESMANS, de oude lagen.
- "Mijn pad" blijft horizontaal scrollen.
- Over mij (v4.4): op dezelfde muur. Titel in papierkleur met uitgespaarde tweede regel; rood citaat (61,8 %) en "Wat mij drijft" (38,2 %) als affiches; stempelkaart als affiche met geponste gaatjes; "Naast het werk" als twee volle inktaffiches; voetnoot als snipe.
- Brede snipe onderaan: "Scroll ↓ Darko Boesmans Editie 2026", om en om uitgespaard en rood.
- Loader: groot A-affiche dat geplakt wordt, teller in rode drukgang, stempel "Geplakt".
- Texturen gebakken (`tools/textures`), naadloos (elke vorm ook op de 8 buurtegels) en op twee schalen, zodat er geen herhaling zichtbaar is. Fonts en texturen voorgeladen, CSS als apart bestand. Plakken 440 ms, 55 ms tussen vellen.

**De hele site (v4.5, na feedback Darko 22-12):**
- Eén thema: donker. Licht thema en themaknop weg (geen zichtbaar verschil).
- Hover alleen waar je kunt klikken: affiches en kaarten mogen een effect hebben (rechttrekken, licht optillen); iconen springen niet meer, geen magneet-effect.
- Uit de container: oneven werk-affiches lopen tot de linker schermrand, de naam onderaan contact en de 404 lopen over de volle schermbreedte.
- Mijn pad: haltes zijn papieren affiches (om de zoveel rood of goud), bolletjes zijn rode punaises, de getekende lijn is rood.
- Werk: covers als affiches met plakband, "Bekijk" als rode snipe, techniek als dubbel omkaderde stempels.
- Contact: groen affiche (61,8 %) met uitgespaarde titel, bestelbon op papier (38,2 %) met het formulier; daaronder DARKO / BOESMANS uitgespaard van rand tot rand.
- Knoppen: snipes (papier, scheurrand, rood op hover); de borstelknop blijft voor de hoofdactie.
- Footer: strook inkt met gescheurde bovenrand.
- Juridische pagina's: titel op de muur, tekst op één lang affiche. 404: reusachtige uitgespaarde 404 met een affiche erover in twee talen.

**Ronde v4.6 (na feedback Darko 22-12, middag):**
- Geen AI-patronen meer in koppen: geen klein label boven een grote titel, geen tweede woord in omtrek bij elke sectie, geen woord in een aparte kleur, geen mono-zinnetje onder elke titel. Elke sectie opent anders:
  - Werk: één woord uitgespaard van schermrand tot schermrand (`scripts/fit.ts`), de uitleg als strookje erover.
  - Mijn pad: een lange papieren strook over de volle breedte, de uitleg als post-it.
  - Over mij: de titel staat rechtop langs de linkerrand, buiten de container.
  - Stempelkaart: de titel is zelf een rode stempel op de kaart.
- Mijn pad: grote momenten (geboren, naar Informatica, Devine, WDD, Expertum, nu) zijn affiches met een groot jaartal; de rest zijn gele post-its. De Chiro-strook loopt echt van 2017 tot 2026, met de jaartallen vast op de uiteinden.
- Muur zonder voegen (geen verticale strepen) en zonder blend-modes (sneller scrollen).
- Cursor groter: punaise 22 px, sticker 68 px in rood.
- Loader met taalkeuze (Nederlands / English). Het allereerste bezoek wacht op de keuze; daarna gaat hij vanzelf verder.
- Footer: DARKO / BOESMANS vult precies de schermbreedte, volledig in beeld.

**Ronde v4.11 (22-12, jurypunten live-score 7.3):**
- Werk: elk project staat één keer in de HTML; het meelopende paneel op desktop wordt gevuld vanuit het onderschrift (scripts/work.ts). Geen verborgen tekst meer onder "minder beweging", geen dubbele zinnen.
- Naamaffiche in de hero zonder fade: meteen zichtbaar (mobiele LCP 3,1 s → 2,0 s).
- Kruisingsband na de hero raakt alleen nog de onderrand, niet meer de projectaffiches.
- Pijlsticker bij de cursor alleen boven affiches en screenshots.
- Juridisch: titel schaalt op het langste woord (--chars); cookietabel stapelt op de gsm; footerpijl blijft bij het laatste woord.
- SEO: NL-titel "Design engineer en front-end developer uit België". Share-afbeeldingen (og-nl-v5.jpg, og-en-v5.jpg): opbouw van de oude toegangspas (links alle info, rechts het naamaffiche met rode sticker) in de wildplakstijl. Nieuwe bestandsnaam bij elke wijziging, zodat apps hun cache niet hergebruiken.

**Ronde v4.10 (22-12, late avond):**
- Binnenkomen bij scrollen: fade met een klein stapje omhoog (AOS fade-up), pas nadat de foto's erin gedecodeerd zijn. Geen clip-path van boven naar onder meer: dat leek op een traag ladende foto. Paginawissel ook als fade.
- Loader ook bij een refresh (.is-quick): zelfde ticket, echte laadstatus, kortere printtijd, geen taalvraag.
- Telefoon: menubalk onderaan, binnen bereik van de duim; gescheurde rand bovenaan.
- Projecten: per project vraag, aanpak, resultaat; "Type / Rol" en "Mail / Rol / Waar" zijn gewone zinnen.
- Bosfeesten-affiche: titel bovenaan, vrij van de band.

**Ronde v4.9 (feedback Darko 22-12, avond, plus jury):**
- Pijlen overal volgens één regel: ↗ weg van de site (ook mail), → andere pagina, ↑/↓ naar een sectie hoger of lager. De cursor rekent die richting zelf uit.
- Naam naast het logo op twee regels (menu, footer); logo en naam hebben samen één hover. Menulinks echt gecentreerd (grid 1fr auto 1fr). Telefoon: alleen de andere taal als knopje in het menu.
- Route: rode plusjes in plaats van punaises (de cursor is de enige punaise); een open halte ligt boven de Chiro-strook.
- Alle screenshots in duotoon, kleur bij hover. Geen decoratieve nummering of gespatieerde labels meer.
- Omkrullen van affiches: één geregistreerde --peel voor hoek en omslag; plakvertraging wordt na het plakken gewist.
- Verschijnen bij scrollen op 80 % van de schermhoogte; wat al voorbij is, verschijnt meteen (inview.ts).
- Paginawissel: het nieuwe vel wordt over het oude geplakt (cross-document view transition, _pageswap.scss).
- Grote naam boven de footer is weg. Chiro-affiche linkt naar chiropopov.be.

**Ronde v4.8 (feedback Darko 22-12, namiddag):**
- Houtsneden uit het publieke domein (Jost Amman, Ständebuch 1568; Albrecht Dürer, Rhinocerus 1515) als tweede laag naast het wildplakken. Ze zijn zwart-wit gebakken tot inktmaskers (`tools/woodcuts/make.py`, lossless webp, 20 tot 47 KB) en worden in CSS in elke kleur gedrukt (`.c-woodcut`, mask-image). Spaarzaam gebruikt: één prent per sectie op een oud affiche, met titel en jaartal eronder, en één grote in de footer.
- Footer: wie ik ben, drie kolommen links (op deze site, elders, juridisch) en rechts de drukkerij van Amman in papierkleur, onderaan afgesneden door de rand.
- Oude affiches met alleen een los woord ("Design", "Kort*", "Game", "Hello") zijn weg: ze zeiden niets.
- Stroken: geen verticale afsnijding meer; woorden die werkgevers aanspreken (toegankelijk, snel, responsive), geen ADHD.
- Geselecteerde tekst: rood met papieren letters.
- Dit portfolio toont zijn vier eerdere versies (screenshots uit de git-geschiedenis, `public/images/versions/`).
- Kleine tekst op rood gebruikt `--red-deep` (#bf3620) voor het contrast; het grote rood blijft #d9412b.

**Ronde v4.7 (feedback Darko 22-12, avond):**
- Muur: één vaste laag achter de hele pagina (`.c-backdrop`), geen naden tussen secties. Ze schuift aan 18 % van de scrollsnelheid mee (parallax), zodat de affiches los voor de muur hangen.
- Kruisingen (`Crossing.astro`): twee brede stroken in hoofdletters, om en om vol en uitgespaard, schuin over elke overgang tussen secties. Ze schuiven elk een andere kant op terwijl je scrolt.
- Oude affiches (`Scrap.astro`): gescheurd en verbleekt, half buiten beeld achter Over mij, Werk en Contact. Zo blijft de drukte van de hero doorlopen.
- Contact: de rode sticker "Onmiddellijk beschikbaar" ook hier; "Bouwen?" vult de volle breedte van het affiche.
- Punaise in schuin zicht (`Pin.astro`) met kop, kraag en naald. De punt van de naald is het klikpunt. Ook op de tijdlijn.
- Loader wacht altijd op een taalkeuze (één keer per sessie).

**Ritme (vh):** hero 100vh, werk 100vh per groot affiche + 75vh voor de kleine samen, route 100vh vastgepind, skills 50vh, contact 75vh, footer 50vh.

**Vorm:** papier heeft geen afgeronde hoeken; alleen stickers zijn rond. Scheurranden met `clip-path`.

**Textuur:** SVG-ruis (feTurbulence) voor beton en papiervezel, een lichte glansstreep op vers papier, plakband als halftransparant papier.

**Beweging:** één curve `cubic-bezier(0.22, 1, 0.36, 1)`. Plakken 700 ms, hover 180 ms. GSAP + Lenis op één klok. Reduced motion: geen Lenis, geen plakanimatie, alle affiches hangen meteen plat.

**Idle:** stil in rust (bewuste keuze); de flyer kantelt mee met de muis, de affiches reageren op hover.

**Cursor (v4.7):** een punaise in schuin zicht (48 px, naaldpunt = klikpunt) volgt de muis; een rode sticker (68 px) sleept erachter en toont een pijl op links (↗ extern of mail, ↓ naar een sectie, → intern). In tekstvelden de gewone cursor.

**Loader:** eerste bezoek per sessie. Een leeg affiche wordt met lijm ingestreken; de lijmstreep loopt mee met het echte laden (lettertypes, hero-beelden, load, vloeiende frames) en hapert. Klaar = het hero-affiche wordt in één veeg geplakt (handoff, geen harde cut).

## Compositie

```
HERO 100vh (muur)                         WERK (muur, geen strakke bento)
┌──────────────────────────────────┐      ┌───────────A1───────┐ ┌──A2──┐
│ DB          Werk Over Contact NL │      │ TJOEPBILJART       │ │YEAR- │ ← overlapt 40px
│ ┌──oud──┐┌──────A0 (bleed)──────┐│      │ screenshot raster  │ │WALL  │
│ │       ││ DARKO                ││      └────────────────────┘ └──────┘
│ │       ││ BOESMANS (outline)  ⊙││ pas     ┌─A3─┐  ┌──A2 liggend──┐ ┌A4┐
│ └───────┘│ rol      raster-foto ││ aan     │BOS │  │ GARDEROBE    │ │..│
│          └──────────────────────┘│ nagel   └────┘  └──────────────┘ └──┘
│                  ( sticker )     │
└──────────────────────────────────┘
ROUTE 100vh vastgepind: lagen scheuren   SKILLS 50vh: stickervel
CONTACT 75vh: affiche met scheurstrookjes   FOOTER 50vh: naam over de volle breedte, outlined
404: lege muur met lijmresten en een gescheurd hoekje: "Hier hing iets."
```

## Genericness-test

- Een generiek "brutalist poster"-portfolio zou zwart-wit Helvetica op een raster zetten. Hier komen formaten, plakband, strookjes en lagen uit het echte wildplakken, en de inkt uit Darko's eigen huisstijl.
- Een generieke "bento" zou gelijke kaarten in een strak raster zetten. Hier is het raster de muur, en de affiches breken het met overlap en scheefstand.
- Veranderd na de test: mono-labels boven elke kop geschrapt (AI-tell), crème + serif vermeden (papier is koel, type is extended grotesk).
