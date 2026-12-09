# Rick Daluca — Herontwerp 2027

> Van visitekaartje naar boekingsmachine.
> Dit document bevat de analyse, de strategie en de specificaties. De uitwerking in code staat in `/app`, `/components` en `/content`.

---

## 0. Analyse van de huidige site (nieuw.rickdaluca.nl, december 2026)

**Wat er staat:** een WordPress 7.2-site met twee pagina's: Home en Contact. Plus een niet-verwijderde `/voorbeeld-pagina/` die in het menu staat. Lettertypen zijn Poppins en Inter, accentkleur `#DCA54A`, achtergrond bijna zwart (`#0E0D06`).

**Homepage-opbouw:** fullscreen hero met foto → "ALLROUND DJ & PRODUCER" met een opsomming → "ABOUT ME" → "DJ & PRODUCER" → een Instagram-feed met 19 posts als grootste blok van de pagina.

### Bevindingen

| # | Probleem | Impact |
|---|----------|--------|
| 1 | **Geen boekingsflow.** De enige conversieroute is een e-mailadres in lopende tekst. | Kritiek: elke aanvraag kost de bezoeker moeite. |
| 2 | Op de contactpagina staat het e-mailadres als `djrickdaluca@gmail..com` (dubbele punt). | Kritiek: mails komen niet aan. |
| 3 | De SoundCloud-link wijst naar `souncloud.com` (typfout). | Een kapotte link en verlies van vertrouwen. |
| 4 | `/voorbeeld-pagina/` (standaardpagina van WordPress) staat live en in de navigatie. | Wekt een onprofessionele indruk; SEO-ruis. |
| 5 | Geen dienstpagina's (bruiloft, bedrijfsfeest, verjaardag). | Je bent onvindbaar op zoekwoorden met koopintentie, zoals "DJ bruiloft Amersfoort". |
| 6 | Geen meta-description, geen schema.org, twee H1's op Contact, logo zonder alt-tekst. | Zwakke SERP-weergave, geen rich results. |
| 7 | De Instagram-feed hotlinkt 19 afbeeldingen van een CDN van Meta, inclusief `.heic`. | Trage LCP, layout shift, AVG-risico (verzoeken naar Meta zonder toestemming). |
| 8 | Geen social proof: geen reviews, geen aantallen, geen logo's van locaties. | Een bruidspaar boekt geen onbekende DJ zonder bewijs. |
| 9 | Geen prijsindicatie of pakketten. | Bezoekers haken af of sturen aanvragen die niet passen. |
| 10 | Gmail-adres als zakelijk contact. | Komt minder premium over dan `boekingen@rickdaluca.nl`. |
| 11 | Het nieuwe aanbod (eigen DJ-show met licht en geluid tot ~100 personen) staat alleen op Instagram. | Het belangrijkste verkoopargument ontbreekt op de site. |
| 12 | Muziek (Mixcloud, YouTube "Echoes of Ibiza") staat alleen achter externe iconen. | Het sterkste bewijs van kwaliteit wordt niet op de site zelf getoond. |

**Conclusie:** de huidige site is een digitaal visitekaartje voor iemand die Rick al kent. Het herontwerp richt zich op de koper die hem **nog niet kent**: bruidsparen, eventmanagers en organisatoren van een verjaardag.

### Doelgroepen (op volgorde van omzetwaarde)

1. **Bruidsparen** (25–38 jaar): zoeken 6–18 maanden vooruit, vergelijken 3–5 DJ's, beslissen op vertrouwen, persoonlijk contact en prijs.
2. **Zakelijk** (HR, office managers, eventbureaus): kerstborrels, personeelsfeesten. Willen snelheid, een duidelijke offerte en betrouwbaarheid.
3. **Particulier** (verjaardag, jubileum, tuinfeest): impulsiever, prijsgevoelig, mobiel.
4. **Clubs, horeca en promotors**: willen een sound, mixes en een presskit.

---

## 1. Sitemap

```
/                                 Home (conversie-hub)
├── /bruiloft-dj                  Dienst: bruiloften       ★ hoogste waarde
├── /bedrijfsfeest-dj             Dienst: bedrijfsfeesten, kerstborrels
├── /feest-dj                     Dienst: verjaardagen, jubilea, privéfeesten
├── /club-en-events               Dienst: clubs, horeca, festivals (+ presskit)
├── /pakketten                    DJ-show, licht en geluid, prijsindicaties
├── /muziek                       Mixes, sets, producties (Mixcloud/YouTube)
├── /over-rick                    Verhaal, DJ Sunry → Rick Daluca
├── /reviews                      Alle reviews (Google + direct)
├── /veelgestelde-vragen          FAQ (FAQPage-schema)
├── /boeken                       Multi-step aanvraagformulier  ★ conversiedoel
│   └── /boeken/bedankt           Bevestiging + volgende stappen
├── /presskit                     Bio, foto's, logo, rider (download)
├── /privacy
└── /algemene-voorwaarden
```

**Weg:** `/contact` gaat via een 301 naar `/boeken`, `/voorbeeld-pagina` krijgt een 410.
**Later (fase 2):** `/regio/[stad]`-pagina's (Amersfoort, Utrecht, Apeldoorn …) zodra er per stad echte referenties zijn. Geen dunne doorway-pagina's.

---

## 2. Navigatiestructuur

**Principe:** een koper denkt in "voor welk feest", niet in "welke pagina's heb je". De navigatie volgt daarom de intentie van de bezoeker.

### Desktop (sticky, 64 px, wordt transparant → glas bij scrollen)

```
[RICK DALUCA]    Boeken voor ▾    Pakketten    Muziek    Over    Reviews        [Beschikbaarheid checken →]
                 ├ Bruiloft
                 ├ Bedrijfsfeest
                 ├ Verjaardag & privé
                 └ Club & events
```

- "Boeken voor" opent een mega-menu met 4 kaarten (icoon, titel, één zin) in plaats van een kale dropdown.
- De primaire CTA staat altijd rechtsboven, in goud. Het enige gevulde element in de header.
- `⌘K` / `/` opent een command palette (zoeken in FAQ, pagina's, mixes): een patroon uit Linear en Vercel dat power users verrast.

### Mobiel

- Header van 56 px: logo + een gouden "Boeken"-knop (dus geen hamburger als enige ingang).
- Menu = fullscreen sheet met grote tap-targets (≥ 48 px), feesttypen bovenaan, socials onderaan.
- **Sticky bottom-bar** (verschijnt na de hero): `[WhatsApp]  [Beschikbaarheid checken]`, binnen duimbereik.

### Footer

4 kolommen: Diensten · Rick · Info (FAQ, presskit, voorwaarden) · Contact (WhatsApp, mail, socials), plus een grote, rustige afsluitende CTA erboven.

---

## 3. Homepage-wireframe

```
┌───────────────────────────────────────────────────────────────┐
│ NAV  logo · Boeken voor ▾ · Pakketten · Muziek · Over  [CTA]  │
├───────────────────────────────────────────────────────────────┤
│ 01 HERO (100svh, video-loop, donkere gradient)                │
│   ● Beschikbaar voor 2027 — nog 9 zaterdagen vrij  (pill)     │
│   H1  De dansvloer vol.                                       │
│       Van eerste dans tot laatste plaat.                      │
│   sub  Allround DJ & producer voor bruiloften, bedrijfs-      │
│        feesten en events. Inclusief licht en geluid.          │
│   [Check beschikbaarheid →]  [▶ Luister een set]              │
│   ★★★★★ 5,0 · Bruiloften · Bedrijfsfeesten · Clubs            │
├───────────────────────────────────────────────────────────────┤
│ 02 SOCIAL PROOF STRIP  — logo-marquee van locaties/clubs      │
├───────────────────────────────────────────────────────────────┤
│ 03 KIES JE FEEST (bento-grid, 4 kaarten, hover-glow in goud)  │
│   [ Bruiloft  (groot) ] [ Bedrijfsfeest ]                     │
│   [                   ] [ Verjaardag ] [ Club & events ]      │
├───────────────────────────────────────────────────────────────┤
│ 04 WAAROM RICK — 3 kolommen, grote cijfers                    │
│   "Leest de zaal"  ·  "Eigen show, licht & geluid"  ·         │
│   "Producer sinds z'n tiende"                                 │
├───────────────────────────────────────────────────────────────┤
│ 05 HOE HET WERKT — 4 stappen, horizontale tijdlijn            │
│   Aanvraag → Kennismaking → Muziek op maat → Het feest        │
├───────────────────────────────────────────────────────────────┤
│ 06 PAKKETTEN — 3 tiers, middelste uitgelicht                  │
│   DJ · DJ + Show (populair) · Op maat                         │
├───────────────────────────────────────────────────────────────┤
│ 07 HOOR HET ZELF — sticky audio-player + 3 mix-kaarten        │
│   Echoes of Ibiza · Latin House · Oebiedoebie                 │
├───────────────────────────────────────────────────────────────┤
│ 08 REVIEWS — grote quote + carrousel, Google-score            │
├───────────────────────────────────────────────────────────────┤
│ 09 OVER RICK — split: portret | verhaal (DJ Sunry → nu)       │
├───────────────────────────────────────────────────────────────┤
│ 10 FAQ — accordion, 6 vragen                                  │
├───────────────────────────────────────────────────────────────┤
│ 11 FINAL CTA — "Jouw datum nog vrij?" + datumkiezer inline    │
├───────────────────────────────────────────────────────────────┤
│ FOOTER                                                        │
└───────────────────────────────────────────────────────────────┘
```

**Patronen die we vervangen:**

| Verouderd | Nieuw |
|-----------|-------|
| Fullscreen foto met een enorme naam | Een propositie als H1, de naam staat al in het logo |
| Rij met social-iconen in de hero | Socials in de footer; in de hero één CTA en één muziek-CTA |
| Instagram-feed met 19 posts | 6 gecureerde, zelfgehoste beelden (AVIF) + link "Volg op Instagram" |
| "Mail mij gerust" in de tekst | Multi-step formulier, WhatsApp en een datumcheck |
| ABOUT ME in caps, in het Engels | Een Nederlands verhaal met storytelling, lager op de pagina |
| Opsommingen in een gecentreerde kaart | Bento-grid en feature-kolommen met hiërarchie |
| Externe links naar Mixcloud | Een ingebouwde player (lazy, pas na een klik) |

---

## 4. Teksten per sectie (Home)

> Tone of voice: zelfverzekerd, warm, direct. Je-vorm. Korte zinnen. Geen uitroeptekens in de koppen. Nederlands; muzieknamen blijven Engels.

**01 Hero**
- Pill: `Nu te boeken voor 2027`
- H1: **De dansvloer vol. Van eerste dans tot laatste plaat.**
- Sub: Allround DJ & producer voor bruiloften, bedrijfsfeesten en events. Ik lees de zaal, stem elke set af op jouw publiek en neem desgewenst mijn eigen licht en geluid mee.
- CTA primair: `Check beschikbaarheid`
- CTA secundair: `Luister een set`
- Trust-regel: `Bruiloften · Bedrijfsfeesten · Clubs & festivals · Eigen DJ-show tot ±100 gasten`

**02 Proof strip**
- Label: `Gedraaid bij o.a.`
- Logo's (na toestemming): Obstacle Run Amersfoort · Café l'Apart · Oebiedoebie · Hotshot Coverband (samenwerking)

**03 Kies je feest**
- H2: **Elk feest vraagt om een andere avond.**
- Intro: Een bruiloft is geen bedrijfsborrel, en een verjaardag geen clubnacht. Kies je gelegenheid en zie hoe ik het aanpak.
- Bruiloft: *Van ceremonie tot afterparty.* Muziek op maat, een persoonlijk kennismakingsgesprek en een knallende afsluiting.
- Bedrijfsfeest: *Borrel tot dansvloer.* Van lounge bij binnenkomst tot volle dansvloer. Strak geregeld, op factuur.
- Verjaardag & privé: *Je eigen feest, compleet geregeld.* DJ, licht en geluid voor tot ±100 gasten, in één boeking.
- Club & events: *Tech, Latin & Afro House.* Energieke sets voor clubs, kroegen en festivals.

**04 Waarom Rick**
- H2: **Geen playlist. Een avond die klopt.**
- 1 — *Leest de zaal.* Ik draai niet mijn lijstje af, ik kijk wie er staat. Guilty pleasures, 90's, de nieuwste hits of een stevige clubbanger: ik schakel op het juiste moment.
- 2 — *Eigen show, licht & geluid.* Compleet pakket voor feesten tot ongeveer 100 personen. Groter? Dan schaal ik op met extra licht, geluid en effecten.
- 3 — *Producer sinds mijn tiende.* Ik maak beats sinds ik tien was, toen nog als DJ Sunry. Eigen edits en remixes zorgen voor momenten die je nergens anders hoort.

**05 Hoe het werkt**
- H2: **Van aanvraag tot afterparty, in vier stappen.**
1. *Aanvraag:* vul je datum en type feest in. Binnen 24 uur heb je reactie.
2. *Kennismaking:* we bellen of spreken af. Ik wil weten wie jullie zijn en waar jullie op dansen.
3. *Muziek op maat:* je deelt je must-plays en do-not-plays via een gedeelde lijst.
4. *Het feest:* ik bouw op, test en zorg dat alles klopt. Jij hoeft alleen te genieten.

**06 Pakketten**
- H2: **Helder geprijsd. Geen verrassingen.**
- *DJ:* Ik draai op jouw locatie met de aanwezige installatie. Vanaf € — op aanvraag.
- *DJ + Show* (meest gekozen): DJ, geluid en lichtshow voor tot ±100 gasten. Op- en afbouw inbegrepen.
- *Op maat:* groter evenement, extra licht, rook, LED, of een combinatie met een live band.
- Onder de kaarten: `Elk pakket: persoonlijk voorgesprek · muziekwensenlijst · reiskosten binnen 50 km inbegrepen`
> ⚠ Rick vult de prijzen zelf in. "Vanaf"-prijzen verhogen de conversie aantoonbaar, omdat ze ongeschikte aanvragen filteren.

**07 Hoor het zelf**
- H2: **Hoor wat je krijgt.**
- Intro: Mijn specialiteit: Tech House, Latin House en Moombahton. Maar op een bruiloft draai ik net zo makkelijk Hazes als Calvin Harris.
- Mixes: *Echoes of Ibiza 1* — club, tech, latin & afro house · *Latin House Heat* · *Oebiedoebie live*

**08 Reviews**
- H2: **Wat anderen zeggen.**
- Alleen echte reviews (Google Business-profiel of schriftelijk met toestemming). Nooit verzonnen.

**09 Over Rick**
- H2: **Begonnen als DJ Sunry. Nooit meer gestopt.**
- Tekst: Op mijn tiende maakte ik mijn eerste beats onder de naam DJ Sunry. Jaren later is die liefde voor muziek alleen maar gegroeid. Tegenwoordig sta ik als Rick Daluca achter de draaitafels: op bruiloften, bedrijfsfeesten, in clubs en op festivals. Daarnaast produceer ik nog altijd: EDM, Moombahton, Tech en Latin House. Die tracks en edits neem ik mee in mijn sets, voor een vibe die je nergens anders hoort.
- Link: `Lees mijn verhaal →`

**10 FAQ**
1. *Hoe ver van tevoren moet ik boeken?* Voor bruiloften in het hoogseizoen (mei–sept) adviseer ik 9–12 maanden. Voor andere feesten is 4–8 weken vaak genoeg; vraag gerust last-minute na.
2. *Neem je zelf geluid en licht mee?* Ja. Mijn eigen DJ-show is geschikt voor feesten tot ongeveer 100 personen. Voor grotere zalen schaal ik op.
3. *Kunnen we zelf nummers aanvragen?* Zeker. Je krijgt een gedeelde lijst voor must-plays en do-not-plays. Tijdens het feest kunnen gasten ook verzoekjes doen.
4. *Draai je ook combinaties met een band?* Ja, ik werk regelmatig samen met live acts zoals Hotshot Coverband en sluit de avond dan af.
5. *Wat kost een DJ?* Dat hangt af van duur, locatie en pakket. Bekijk de pakketten voor een indicatie of vraag direct een offerte aan.
6. *In welke regio draai je?* Door heel Nederland. Binnen 50 km zijn reiskosten inbegrepen.

**11 Final CTA**
- H2: **Is jouw datum nog vrij?**
- Sub: Check het in 30 seconden. Geen verplichtingen, binnen 24 uur een persoonlijk antwoord.
- Inline: `[datum] [type feest ▾] [Check →]`, gaat door naar /boeken met vooringevulde velden.

---

## 5. Design system

### 5.1 Kleuren

Afgeleid van het logo (gemeten goud `#CCB06A`) en zwart. Gebaseerd op OKLCH. Goud is **schaars**: alleen voor CTA's, accenten en focus. Zo blijft het premium.

| Token | Hex | Gebruik | Contrast op `ink-950` |
|-------|-----|---------|-----------------------|
| `ink-950` | `#0A0A09` | Achtergrond | — |
| `ink-900` | `#111110` | Secties, kaarten | — |
| `ink-800` | `#1A1918` | Verhoogde kaart | — |
| `ink-700` | `#262523` | Randen (hover) | — |
| `ink-600` | `#3A3835` | Randen | — |
| `ink-400` | `#8A867E` | Tertiaire tekst (≥ 18 px) | 5,5 : 1 ✓ AA |
| `ink-300` | `#B4AFA6` | Secundaire tekst | 9,1 : 1 ✓ AAA |
| `ink-50` | `#F5F2EA` | Primaire tekst (warm wit) | 17,7 : 1 ✓ AAA |
| `gold-200` | `#EADBB0` | Gradient-highlight | — |
| `gold-300` | `#DCC58B` | Hover op goud | — |
| `gold-400` | `#CCB06A` | **Merkgoud (logo)**, primaire CTA | 9,4 : 1 ✓ AAA |
| `gold-500` | `#B39552` | Pressed | — |
| `gold-600` | `#8C733D` | Goud op licht | — |
| Tekst op goud | `#0A0A09` | Label in de CTA | 9,4 : 1 ✓ AAA |
| `success` | `#4ADE80` | Beschikbaar-pill | — |
| `danger` | `#F87171` | Formulierfouten | — |

Gradient (spaarzaam, alleen voor koppen en het CTA-randlicht): `linear-gradient(135deg, #EADBB0 0%, #CCB06A 45%, #8C733D 100%)`.

### 5.2 Typografie

- **Display:** *Jost* (geometrisch, dun, sluit aan bij het logo), gewicht 300–500, tracking −0,03 em op grote koppen.
- **Body/UI:** *Inter*, gewicht 400–600, met `font-feature-settings: "cv11","ss01"`.
- **Mono (labels, cijfers):** *JetBrains Mono*, uppercase, tracking +0,12 em, voor eyebrows zoals `01 — HOE HET WERKT`.

Fluid type scale (clamp, viewport 360 → 1440):

| Token | Grootte | Regelhoogte | Gebruik |
|-------|---------|-------------|---------|
| `display-2xl` | clamp(3rem, 8vw, 7.5rem) | 0,95 | Hero-H1 |
| `display-xl` | clamp(2.5rem, 5.5vw, 5rem) | 1,0 | Sectie-H2 groot |
| `display-lg` | clamp(2rem, 4vw, 3.5rem) | 1,05 | Sectie-H2 |
| `heading` | clamp(1.375rem, 2vw, 1.75rem) | 1,2 | Kaart-H3 |
| `lead` | clamp(1.125rem, 1.4vw, 1.375rem) | 1,5 | Intro's |
| `body` | 1rem (16 px) | 1,65 | Lopende tekst |
| `small` | 0,875rem | 1,5 | Meta |
| `eyebrow` | 0,75rem mono | 1 | Labels |

Maximale tekstbreedte is 65ch. Nooit tekst onder de 14 px.

### 5.3 Spacing & layout

- Basis **4 px**, schaal: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Sectie-padding: `py-24 md:py-32 lg:py-40` (96 / 128 / 160 px). Veel witruimte.
- Container: max 1280 px, gutters 20 px (mobiel) / 32 px (tablet) / 48 px (desktop).
- Grid: 4 kolommen (mobiel), 8 (tablet), 12 (desktop), gap 16–24 px.
- Radius: `sm 8` · `md 12` · `lg 16` · `xl 24` · `full`. Kaarten 16–24, knoppen full (pill).
- Elevatie: geen schaduwen op donker, maar **randen + binnenlicht**: `border: 1px solid rgb(255 255 255 / .08)` + `inset 0 1px 0 rgb(255 255 255 / .06)`.

### 5.4 Componenten

| Component | Varianten | Specificatie |
|-----------|-----------|--------------|
| **Button** | `primary` (goud), `secondary` (glas), `ghost`, `link` · sm 36 / md 44 / lg 52 px | Pill-vorm, pijl-icoon schuift 2 px op hover, focus-ring van 2 px in goud met een offset van 2 px |
| **Badge/Pill** | `status` (pulserende stip), `outline`, `gold` | Mono 12 px |
| **Card** | `default`, `bento`, `feature`, `pricing` | Een radiale goudgloed volgt de cursor (CSS-variabelen, geen JS-framework) |
| **Section header** | eyebrow + H2 + lead | Links uitgelijnd; gecentreerd alleen bij de final CTA |
| **Nav** | desktop, mega-menu, mobiele sheet, bottom-bar | Wordt glas bij scrollen (`backdrop-blur-xl`, `bg-ink-950/70`) |
| **Accordion** | FAQ | Radix, met een animatie op de hoogte |
| **Form** | Input, Select, Date, Textarea, Stepper | 48 px hoog, het label staat altijd zichtbaar (geen placeholder-als-label) |
| **Marquee** | logo-strip | Pauzeert bij hover en bij `prefers-reduced-motion` |
| **Audio card** | mix-kaart | Facade-patroon: iframe pas na klik (spaart ~600 kB) |
| **Stat** | groot cijfer + label | Telt op wanneer het in beeld komt |
| **Testimonial** | groot / compact | Naam, gelegenheid, datum, bron |

### 5.5 Motion

- Duur: `fast 150ms` · `base 250ms` · `slow 500ms` · `reveal 800ms`.
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) voor alles.
- Patronen: fade + 16 px omhoog bij reveal (gestaffeld, 60 ms), cursor-glow op kaarten, magnetische hover op de primaire CTA, een hero-headline die per woord onthult.
- **`prefers-reduced-motion`:** alle beweging gaat naar opacity-only of uit. Video wordt een poster.
- Alleen `transform`/`opacity` animeren, nooit layout-eigenschappen.

---

## 6. Mobiele optimalisatie

1. **Mobile-first gebouwd:** elke breakpoint is een toevoeging, niet een uitzondering.
2. **Duimzone:** de primaire CTA staat in de sticky bottom-bar (verschijnt na 60 % scroll van de hero), WhatsApp ernaast.
3. **Hero:** `100svh` (niet `vh`, zodat de adresbalk niet verspringt), video alleen bij `saveData=false` en een brede viewport, anders een AVIF-poster van ~60 kB.
4. **Tap-targets ≥ 48×48 px**, minimaal 8 px tussenruimte.
5. **Formulier:** één vraag per scherm, `inputmode` en `autocomplete` correct, native date picker, bevestigen zonder scrollen.
6. **Bento-grid** wordt op mobiel een horizontale snap-carousel met zichtbare "peek" (85 % kaartbreedte).
7. **Prestatiebudget (mobiel, 4G):** LCP < 1,8 s · INP < 150 ms · CLS < 0,05 · JS < 90 kB gz op Home.
8. **Fonts:** `next/font` met subset `latin`, `display: swap`, maximaal 2 families preload.
9. **Afbeeldingen:** `next/image`, AVIF/WebP, `sizes` per breakpoint, blur-placeholder.
10. **Safe areas:** `env(safe-area-inset-bottom)` voor de bottom-bar op iPhone.

---

## 7. SEO-structuur

### Zoekwoordclusters

| Pagina | Primair zoekwoord | Secundair |
|--------|-------------------|-----------|
| `/` | allround DJ | DJ boeken, feest DJ, DJ met licht en geluid |
| `/bruiloft-dj` | DJ bruiloft | trouw DJ, bruiloft DJ boeken, DJ huwelijk prijs |
| `/bedrijfsfeest-dj` | DJ bedrijfsfeest | DJ kerstborrel, DJ personeelsfeest |
| `/feest-dj` | DJ verjaardag | DJ huren feest, DJ met geluidsset |
| `/club-en-events` | tech house DJ | latin house DJ, moombahton DJ |
| `/pakketten` | DJ huren prijs | wat kost een DJ |
| `/veelgestelde-vragen` | long-tail vragen | — |

Regiozoekwoorden (Amersfoort, Utrecht, Gelderland) komen in de titles en content zodra Rick zijn werkgebied bevestigt.

### Technisch

- **Metadata-API** van Next.js per route: unieke `title` (≤ 60 tekens) + `description` (≤ 155), canonical, OG-image die per pagina wordt gegenereerd met `next/og`.
- **Schema.org (JSON-LD):** `Person` + `LocalBusiness`/`EntertainmentBusiness` op Home, `Service` per dienstpagina, `FAQPage`, `AggregateRating` (alleen met echte reviews), `BreadcrumbList`, `MusicRecording`/`MusicPlaylist` op /muziek.
- **Kopstructuur:** precies één H1 per pagina, logische H2/H3.
- `sitemap.ts` + `robots.ts` automatisch.
- **301-redirects** van `/contact` naar `/boeken`, 410 voor `/voorbeeld-pagina`.
- **Google Business Profile** aanmaken of claimen en reviews actief vragen (de grootste lokale SEO-hefboom).
- Interne links: elke dienstpagina verwijst naar Pakketten, Reviews en Boeken. De blog/cases (fase 2) verwijzen naar de dienstpagina's.
- Content-hubs fase 2: "Bruiloft playlist: 50 nummers die altijd werken", "Openingsdans-ideeën 2027", "Checklist DJ boeken". Die trekken bruidsparen in de oriëntatiefase aan.

### Titles (voorbeelden)

- Home: `Rick Daluca — Allround DJ voor bruiloft, bedrijfsfeest & events`
- Bruiloft: `Bruiloft DJ boeken | Muziek op maat — Rick Daluca`
- Bedrijfsfeest: `DJ voor bedrijfsfeest & kerstborrel — Rick Daluca`

---

## 8. Conversie-optimalisaties

1. **Eén primaire actie** op de hele site: *Check beschikbaarheid*. Consistente tekst, kleur en positie.
2. **Multi-step formulier** (`/boeken`): stap 1 datum + type (laagdrempelig, micro-commitment) → stap 2 locatie + aantal gasten → stap 3 naam + contact. Voortgangsbalk. Gemiddeld 2–3× hogere completion dan één lang formulier.
3. **Inline datumcheck** in de hero en de final CTA: neemt de waarde mee naar het formulier (query params).
4. **WhatsApp als tweede kanaal:** veel bruidsparen sturen liever een appje dan een mail.
5. **Schaarste, eerlijk:** "Nog X zaterdagen vrij in 2027". Alleen tonen als het klopt (handmatig of via een agenda-koppeling).
6. **Reactiebelofte:** "Binnen 24 uur persoonlijk antwoord" bij elke CTA. Dat verlaagt de drempel.
7. **Prijsindicatie** met "vanaf": filtert, wekt vertrouwen en scheelt mailverkeer.
8. **Social proof op beslismomenten:** een review direct onder de pakketten en naast het formulier.
9. **Muziek als bewijs:** de ingebouwde player zorgt dat bezoekers langer blijven, wat het vertrouwen vergroot.
10. **Exit-preventie zonder pop-ups:** geen modals. In plaats daarvan de sticky bar en een final CTA-sectie.
11. **Bedankpagina met vervolgstappen:** agenda-link voor het kennismakingsgesprek, mixes en Instagram, plus conversie-event voor analytics.
12. **Meten:** Plausible/Vercel Analytics (cookieloos, AVG-vriendelijk), events `cta_click`, `form_step_n`, `form_submit`, `whatsapp_click`, `mix_play`. Daarna A/B-testen van de hero-H1.
13. **Professioneel domeinmailadres** (`boekingen@rickdaluca.nl`) in plaats van Gmail.

---

## 9. Aanbevolen tech-stack

| Laag | Keuze | Waarom |
|------|-------|--------|
| Framework | **Next.js 16 (App Router, RSC)** | Statisch waar het kan, server actions voor formulieren, uitstekende SEO |
| Styling | **Tailwind CSS v4** (`@theme`-tokens) | Design tokens als CSS-variabelen, geen runtime |
| Componenten | **shadcn/ui** (Radix-primitives) | Toegankelijk, eigen code, geen lock-in |
| Animatie | **Motion** (`motion/react`) + CSS | Gestaffelde reveals; respecteert reduced-motion |
| Iconen | **lucide-react** | Tree-shakeable, consistent |
| Fonts | `next/font/google` (Jost, Inter, JetBrains Mono) | Zelfgehost, zonder CLS |
| Formulieren | **react-hook-form + zod** + server action | Validatie client én server |
| E-mail | **Resend** + React Email | Bevestiging aan klant en notificatie aan Rick |
| Content | Lokale TypeScript-content (`/content`), later **Sanity** of **Payload CMS** | Rick kan zelf reviews, mixes en beschikbaarheid bijwerken |
| Hosting | **Vercel** (regio `fra1`/`ams`) | Edge, image optimization, previews |
| Analytics | **Vercel Analytics + Speed Insights** of Plausible | Cookieloos, dus geen cookiebanner nodig |
| Spam | **Cloudflare Turnstile** + honeypot | Onzichtbaar, AVG-vriendelijk |
| Agenda (fase 2) | Cal.com-embed voor kennismakingsgesprekken | Minder mailverkeer |

---

## 10. Uitwerking in code

Zie de projectbestanden. Structuur:

```
app/
  layout.tsx            fonts, metadata, JSON-LD, nav, footer, bottom-bar
  page.tsx              homepage (alle secties)
  [service]/page.tsx    4 dienstpagina's uit één template (SSG)
  boeken/page.tsx       multi-step formulier
  boeken/actions.ts     server action (zod)
  sitemap.ts, robots.ts
components/
  ui/                   shadcn-componenten (button, badge, accordion, input …)
  site/                 nav, footer, mobile-cta
  sections/             hero, services-bento, why, process, pricing, music, about, faq, final-cta
content/site.ts         alle teksten en data, op één plek
```

### Wat Rick nog moet aanleveren

- [ ] Prijzen (of "vanaf"-prijzen) per pakket
- [ ] 3–10 echte reviews met toestemming (naam + gelegenheid)
- [ ] Foto's en video in hoge resolutie (hero-loop van 8–12 s zonder geluid, portret, sfeerbeelden)
- [ ] Logo als SVG
- [ ] Werkgebied/regio en reiskostenbeleid
- [ ] Telefoonnummer voor WhatsApp
- [ ] KvK-nummer (footer + schema)
- [ ] Toestemming om locatienamen als referentie te tonen
