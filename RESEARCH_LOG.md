# Iganõmme · research log

Read before starting. Append one entry per session using **Date | Agent | Task | Sources Checked / Ruled Out | Next Steps**. Use ISO dates. Link the issue or PR and record gaps, including sources marked [vajab kontrolli Saagas]. Follow [AGENTS.md](AGENTS.md).

## 2026-12-27 | Codex | Initial backlog | User brief and existing site only | Claim one issue

All four proposed links and working dates below are **Jälg ja oletus** for this investigation. These are search targets. No primary pages were checked in this setup session.

### [Bridge 0](https://github.com/iganomme/iganomme.github.io/issues/1) · I1 esiisa → Ketu Kaupi

- **Ühendus** — I1 esiisa (u 2600 eKr) → Ketu Kaupi (1518–1539).
- **Kindlusaste** — Jälg ja oletus.
- **Allikad** — kasutaja uurimiskava ja `data.js` (u59, r5). Algallikad [vajab kontrolli Saagas].
- **Poolt** — I1 annab uurimissuuna isaliini võrdlemiseks. Kaupiga siduv tõend puudub.
- **Vastu ja lüngad** — Aastatuhandete pikkune lünk. Haplorühm üksi ei tõenda sugulust.
- **Kuidas edasi kontrollida** — Kas isaliini Y-DNA alamharu on teada? Kontrolli lubatud koondandmeid ja otsi viidatavaid käsitlusi I1 levikust Läänemaal. Erista haplorühma vanus, piirkondlik levik ja konkreetne põlvnemine. Kui alamharu pole teada, märgi see teadmata.

### [Bridge 1](https://github.com/iganomme/iganomme.github.io/issues/2) · Ketu Kaupi → Ketu Matz

- **Ühendus** — Ketu Kaupi (1518–1539) → Ketu Matz (1591).
- **Kindlusaste** — Jälg ja oletus.
- **Allikad** — kasutaja uurimiskava ja `data.js` (r5, r4). Algallikad [vajab kontrolli Saagas].
- **Poolt** — Ketu nimi kordub mõlema mehe nimekujus.
- **Vastu ja lüngad** — Liivi sõja ajal võis talu vahetada peremeest.
- **Kuidas edasi kontrollida** — Kontrolli Koluvere ja Kullamaa 1564–1586 Rootsi vakuraamatuid. Koosta aastate kaupa ülevaade taludest, nimekujudest ja naabritest. Märgi Liivi sõja aegsed lüngad ning erista talu järjepidevus sugulusest.

### [Bridge 2](https://github.com/iganomme/iganomme.github.io/issues/3) · Ketu Matz → Ketu Maddis

- **Ühendus** — Ketu Matz (1591) → Ketu Maddis (1686).
- **Kindlusaste** — Jälg ja oletus.
- **Allikad** — kasutaja uurimiskava ja `data.js` (r4, zm). Algallikad [vajab kontrolli Saagas].
- **Poolt** — Ketu nimi annab pidepunkti talude võrdlemiseks.
- **Vastu ja lüngad** — Põlvkonnad ja võimalik liikumine Ketust Mättole on tõendamata.
- **Kuidas edasi kontrollida** — Kontrolli 1637–1678 maarevisjone. Võrdle Ketu ja Mätto peremehi, isanimesid ning naabertalude järjestust. Otsi tõendeid võimaliku ümberasumise poolt ja vastu ning loetle puuduvad põlvkonnad.

### [Bridge 3](https://github.com/iganomme/iganomme.github.io/issues/4) · Ketu Maddis → Pükso Jaak

- **Ühendus** — Ketu Maddis (1686) → Pükso Jaak (u 1680–1765).
- **Kindlusaste** — Jälg ja oletus.
- **Allikad** — kasutaja uurimiskava ja `data.js` (zm, r3). Algallikad [vajab kontrolli Saagas].
- **Poolt** — Jaagu isikulehel on Maddis üks võimalik isa. Sõltumatu kinnitus puudub.
- **Vastu ja lüngad** — Katk, samanimelised isikud ja ebakindel sünniaeg raskendavad võrdlust.
- **Kuidas edasi kontrollida** — Võrdle 1712. aasta katkuloendust, 1725–1726 adramaarevisjoni ja Kullamaa ristimiskannete vadereid. Kas samad inimesed seovad Mätto või Ketu Übinaga? Kontrolli samanimelisi isikuid ja Jaagu vanuse hinnangut.

### Website UX backlog

- Populate the **Viimati leitud** changelog with dated, sourced findings.
- Extend existing confidence tags into consistent visual badges with readable text. See [Tõendusrada component #5](https://github.com/iganomme/iganomme.github.io/issues/5).
- Expand the existing interactive Leaflet map in `kohad.html` with verified Läänemaa places.
- Add checked plain-text excerpts alongside Saaga and Kivike links.

## Sessions

| Date | Agent | Task | Sources Checked / Ruled Out | Next Steps |
| --- | --- | --- | --- | --- |
| 2026-12-27 | Codex | Set up shared instructions and opened #1–#5 | Inspected main at `8e32919`, README, to-do, HTML shells, JS data and renderers, map and Pages run. No archival exclusions. | Review setup PR, then claim a bridge and record the precise search range. |
| 2026-12-27 | Gemini | Backlog triage, PR #7 audit & AGENTS.md alignment | Read `main` (`5fb77c1`), PR #7, issues #1–#5/#8, `data.js`, `uurimus.html`, `site.js`, `app.js`. Web check: `Rootsi et al. 2004` / `Pliss et al. 2015` (Estonia I1 = 14.8%); `Lappalainen et al. 2008` East/West split paywalled; Laks 2019 DSpace PDF (`bbf1d6ff`) unreadable by Gemini; `vakk.ut.ee` `1524-Kullamaa` confirms person/place names absent from VAKK corpus (`TLA.230.1.Bm23` [vajab kontrolli Saagas]). Found `uurimus.html#yt` & `data.js` (`site.dna`) already record `I-L121` (`L121/S62 +`, `Z2864/L509 +`) with `DF29`/`CTS12768`/`Z17954` untested, plus privacy check needed on undated 1920s–1930s profiles (`matc`, `rtmi`, `s65`, `s66`, `tn`, `to`). | Review/resolve PR #7 and this alignment PR; Codex continues daily research on #2 (`EAA.1.2.930` / `SRA 55410` / `SE/RA/5142` check) and #5 UI after queue clears; Claude takes deep Bridge 1–3 & Bridge 0 synthesis once Ain confirms setup (#8 reminder due on/after 2026-12-31). |
