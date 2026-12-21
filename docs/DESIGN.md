# Design: Wildplakken (v4)

Vorige richtingen (Rams × Mondriaan, Hybrid, Access pass) staan in de git-geschiedenis van dit bestand.

## Brief

- **Wie:** Darko Boesmans, design engineer en front-end developer, België. Chiro, Bosfeesten, cafégames, posters.
- **Voor wie:** recruiters en kleine klanten die in een minuut beslissen.
- **Doel:** aangenomen of geboekt worden. Wie, wat en contact binnen 3 seconden.
- **Toon:** niet te serieus, wel to the point. Darko heeft ADHD en schrijft kort.
- **Darko wil:** grote hero, secties van 100/75/50vh, animate on scroll, grote extended letters (outlined), textuur, interacties, een eerlijke loader, eigen cursor, bento, en de 3D-pas aan een lanyard.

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
Screenshot:  Het hero-affiche (DARKO BOESMANS, outlined, loopt van het papier af) met de pas aan de lanyard eroverheen
             aan een nagel, en de rode sticker "Onmiddellijk beschikbaar".
```

## Regels van het wildplakken (en wat we breken)

Een fuifaffiche werkt omdat het een paar harde regels volgt. We kennen ze, houden de meeste, en breken er bewust een paar. Breken mag nooit ten koste gaan van leesbaarheid, focus of klikbaarheid.

| Regel | Houden | Breken |
|---|---|---|
| **Formaten.** Affiches zijn A-formaten (verhouding 1 : √2). | Elk affiche is A0, A1, A2, A3 of A4, staand of liggend. | Het hero-affiche loopt van het scherm af: groter dan de muur. |
| **Lezen in 3 seconden.** Wie, wat, wanneer; hoogstens 3 niveaus; naam enorm. | Elk affiche heeft één kop, één regel info, één detail. | De kop mag van het papier aflopen (afloop, *bleed*), zolang de naam leesbaar blijft. |
| **De plakband.** Een plakploeg plakt op één lijn, rand aan rand, vaak 3× hetzelfde naast elkaar. | Er is een strak muurraster (betonnen voegen = 12 kolommen). Affiches starten op een voeg. | Affiches overlappen elkaar, staan tot 3° scheef, een sticker of plakband gaat over twee affiches heen. Geen strakke bento. |
| **Nieuw over oud.** Wat er al hing, verdwijnt onder het nieuwe. | De Route (over mij) is een stapel lagen: 1999 onderaan, nu bovenaan. | Je scheurt oude lagen terug bij het scrollen: het verleden komt boven in plaats van te verdwijnen. |
| **Drukwerk.** 2 à 3 steunkleuren, rasterfoto, overdruk, soms verschoven (*misregistratie*). | Inkt: zwart, Chiro-groen, goud, affiche-rood. Foto's als raster in één inktkleur. | Eén kleur mag 1 à 2 px verschuiven op hover, als drukfout. |
| **Scheurstrookjes.** Onderaan een "te koop"-affiche hangen strookjes met een nummer. | Contact is een affiche met strookjes: mail, LinkedIn, GitHub. | Je trekt er echt een af (klik = kopieer, strookje valt). |

## Systeem

**Inkt en ondergrond**

| Rol | Waarde | Gebruik |
|---|---|---|
| `wall` | `#24221f` | Betonmuur (donker thema, standaard) |
| `wall-day` | `#b9b4aa` | Gekalkte muur (licht thema) |
| `paper` | `#efece4` | Affichepapier, net niet wit |
| `ink` | `#151311` | Tekst en lijnen |
| `green` | `#235347` | Chiro-groen: contact |
| `gold` | `#d99b43` | Goud: werk |
| `red` | `#d9412b` | Affiche-rood: stickers, één accent per scherm |

Kleur behoudt de functie uit vorige versies: goud = werk, groen = contact. Contrast: inkt op papier 16:1, papier op groen 8:1, inkt op goud 7,7:1, papier op rood 4,6:1 (alleen grote tekst).

**Type:** Archivo Variable (OFL, zelf gehost). Display: breedte 125 %, gewicht 800 à 900, hoofdletters, tracking −0,02 em, regelafstand 0,86, outlined met `-webkit-text-stroke` voor de tweede regel. Tekst: Archivo 100 %, 400, 17 px, regelafstand 1,55. JetBrains Mono alleen voor echte drukgegevens (formaat, jaar, editie), nooit als decoratieve label boven elke kop.

**Raster:** 12 kolommen = de voegen van de betonplaten, zichtbaar als subtiele lijnen in de muurtextuur. Marge `clamp(16px, 3vw, 40px)`.

**Ritme (vh):** hero 100vh, werk 100vh per groot affiche + 75vh voor de kleine samen, route 100vh vastgepind, skills 50vh, contact 75vh, footer 50vh.

**Vorm:** papier heeft geen afgeronde hoeken; de pas heeft 18 px (plastic hoes). Scheurranden met `clip-path`.

**Textuur:** SVG-ruis (feTurbulence) voor beton en papiervezel, een lichte glansstreep op vers papier, plakband als halftransparant papier.

**Beweging:** één curve `cubic-bezier(0.22, 1, 0.36, 1)`. Plakken 700 ms, hover 180 ms. GSAP + Lenis op één klok. Reduced motion: geen Lenis, geen plakanimatie, alle affiches hangen meteen plat.

**Idle:** de lanyard zwaait traag, losse hoeken van affiches bewegen licht in de wind. Off-screen gepauzeerd.

**Cursor:** de native cursor blijft. Een volger (borstel-rondje) toont één woord op project-affiches: "Bekijk", op strookjes "Scheur".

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
