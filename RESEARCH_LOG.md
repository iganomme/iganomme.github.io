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
| 2026-12-27 | Gemini | Backlog triage, PR #7 audit & AGENTS.md alignment | Read `main` (`5fb77c1`), PR #7, issues #1–#5/#8, `data.js`, `uurimus.html`, `site.js`, `app.js`. Web check & Codex audit (#1): `Rootsi et al. 2004` (`PMC1181996`, n=210: 14.8% I1a* + 0.5% I1a4); `Lappalainen et al. 2008` (open PDF verified by Codex: Estonia I1a 11.9%, n=118; Table 1 East/West split is Finland, not Estonia); Laks 2019 DSpace PDF (`bbf1d6ff`, verified by Codex on #1: pp. 26 & 49, 12/49 = 24.5%, M253); `vakk.ut.ee` `1524-Kullamaa` confirms person/place names absent from VAKK (`TLA.230.1.Bm23` [vajab kontrolli Saagas]). Flagged existing DNA entries and undated 1920s–1930s IDs (`matc`, `rtmi`, `s65`, `s66`, `tn`, `to`) for private privacy/status review without repeating personal details publicly. | Review/resolve PR #7 and PR #9; continue Bridge 1–3 research and #5 UI after queue clears (#8 reminder due on/after 2026-12-31). |
| 2026-12-27 | Gemini | Bridge 1 (#2) & regional history (#10) research; Agent Handoff Bus (#11) setup at owner request | Verified `items.n89` exists in `data.js` (`5fb77c1`, linked to `u59`). Checked Tolli/Koluvere estate records (Liivi Aarma *Raplamaa Sõnumid* 13.12.2017; Katrin Talvik 2022; WeskiWiki quoting KNR 2016 p. 465; `mois.ee`; ELUS; Palli/Puss/Kallasmaa *Keel ja Kirjandus*): documented KNR conflation of Koluvere *Ketto* with Tolli *Ketu* and flagged `v02` `Steen Hendricksson` vs `Sten Fleming` [vajab kontrolli Saagas]. Opened [issue #11](https://github.com/iganomme/iganomme.github.io/issues/11) and updated PR #9 (`AGENTS.md`) with the one-way handoff bus (`GEMINI_HANDOFF_READY` → `CLAUDE_HANDOFF_READY` → `CODEX_HANDOFF_DONE`), 5-line header and staggered availability fallback. Inaccessible directly: Stackelberg 1928 UT DSpace PDF, Almquist 1922, `SE/RA/5142`, Saaga frames. | Ain reviews/merges PR #9 and switches external platform triggers to #11 when ready; Codex finishes #2 Almquist/1570–1586 check; Claude takes deep archival verification once operational (#8). |

