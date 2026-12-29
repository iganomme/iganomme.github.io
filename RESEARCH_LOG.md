# Iganõmme · research log

PR changelog for repository edits. Ongoing research notes, source checks and handoffs live in GitHub Issues (#1–#5, #10, #12). Append one concise row here only in PRs that modify repository files, using **Date | Agent | Task | Sources Checked / Ruled Out | Next Steps** (ISO dates, no living-person or private DNA details). Follow [AGENTS.md](AGENTS.md).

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
| 2026-12-27 | Gemini | Simplify multi-agent workflow into pull-based GitHub Issue queue | Audited main (`5fb77c1`), issues #1–#11, PRs #6/#7/#9 and `to-do`. Migrated remaining `to-do` items to #12, added status/area labels, retired Handoff Bus (#11) and Dec 31 reminder (#8), closed superseded PRs #7 and #9 (verified findings preserved on #1/#2). No primary archival sources checked. | Merge this PR, disable any external PR #6 watcher, then verify #2 (`needs-verify`) or build #5 (`web`, `ready`). |
| 2026-12-27 | builder-web | Build 6-field Tõendusrada UI component and confidence badges (#5) | Reused verified entries from `data.js` (`u59`, `r5`, `r4`, `zm`, `r3`) and `RESEARCH_LOG.md` without migrating stored `conf` values or inspecting living/undated profiles; unresolved bridge frames remain marked `[vajab kontrolli Saagas]`. | Review PR for #5 at desktop and mobile widths, then verify Saaga frames tracked in #1–#4. |
| 2026-12-27 | Gemini | Curate `lood.html` and reclassify 121 misclassified `Lugu` items | Rebased cleanly onto `main` after PR #14. Audited all 140 `kind: "Lugu"` entries in `data.js`: moved 60 to `Kirikuraamat või loend`, 34 to `Veeb või nimekiri`, 17 to `Selgitus`, and 10 to `Foto`; grouped the 19 readable stories into `pärimus` (7), `inimesed` (6), and `kohad` (6) with person links in `site.js`, keeping `window.DATA.trails` intact. Added `kind: "Lugu"` guardrail to `AGENTS.md`. No new archival claims added. | Continue Bridge 1–3 research (#2–#4) and follow-up `data.js` accuracy fixes. |
| 2026-12-27 | Codex | Improve interactive map usability (#16, #17) with journey, atlas and evidence views | Checked existing map data, profile ratings, trails and search logic. No location or archival verification. | Test desktop and mobile map interactions and tile loading, then verify locations separately. |
| 2026-12-27 | Gemini | Redesign interactive map UI and mobile layout (`kohad.html`, `map.js`, `style.css`) | Reused existing `TM` coordinates (byte-for-byte unchanged), profile ratings and `data.js` trails; verified desktop (1440×900) and mobile (390×844) in live browser. No new archival claims or location changes. | Review and merge PR; continue separate archival verification of historical farm locations (#1–#4, #10). |
| 2026-12-28 | Codex | Publish bounded regional evidence on Uurimus (#2) | Brieflade I.1 nr 229, 1079–1080 (printed pages); EAA.1.2.C-I-39 leht 1; EAA.2072.4.124 leht 1 and ERA.T-3.24.200 leht 1 (map images); EKI and WeskiWiki context; museum item AM N 43627 inaccessible. | Compare linked map sheets and original charters; 1565 EAA.1.2.930:59–60 and 1591 frames [vajab kontrolli Saagas]. No kinship or mill location established. |
| 2026-12-28 | Gemini | Redesign `kohad.html` with minimal year-slider map (`900–1940`), smooth coastline transitions, manual-only basemap, and decluttered editorial sections (`kohad.html`, `map.js`, `style.css`) | Reused existing `TM` data (line 1 byte-for-byte unchanged) and `data.js` without editing archival records or adding claims; verified in live browser across desktop (`1440×900`, light & dark) and mobile (`390×844`). | Monitor live Pages deployment; continue separate archival verification of farm locations and bridges (#1–#4, #10). |
| 2026-12-28 | Codex | Täiendada Uurimust kahe Hupeli kirjeldatud Kullamaa piirkonna allikaga (#10) | Hupel I (1774), lk 383, BSB bsb10782589; III (1782), lk 532–534, BSB bsb10782591 (loetud digipiltidelt). I köite OCR Goldenbeck ei andnud vastet. | Kontrollida III köite adramaade arvud ja võrrelda revisjonide algallikatega; uusi põlvnemisseoseid ei lisatud. |
| 2026-12-28 | Codex | Lisa kaardi juurde taluplaane ja kohapärimuse allikaid (#10) | ERA.T-3.15.2097 leht 1 ja ERA.T-3.24.156 leht 1, digipildid 1–2 (Iganõmme nr 10, 31,22 ha; tabel sõltumatult loetud); EAA.2486.1.3142 lehed 59 ja 58 (ainult kataloog); ERA II 251, 132/3 (22) ja RKM II 95, 69 (59) (Koopa täistekstid); rahvaroivad.ee ja Koluvere lossi fotogalerii. | Kontrollida Laukna alamlehed Saagas, pärimuse käsikirjad Kivikes ning piltide taaskasutusõigused; Luiste ja Sipa Saueaugu eristatud; ei muuda kaardikoordinaate ega põlvnemist. |
| 2026-12-28 | Codex | Kontrollida ja lisada kaks ajaloolist talu kaarti (#10) | ERA.T-3.15.3294 leht 1 (Tormasoo nr 5, 34,017 ha); ERA.T-3.1.553 leht 1 (Sipa Saue-augu nr 32, mitte 31); mõlemad loetud digipildilt. | Otsida Sipa Saueaugu nr 32 eraldi taluplaane ja kinnistusraamatut; Luiste nr 12 eristatud. Ülejäänud #10 kaardid kontrollida eraldi; koordinaate ega põlvnemist ei muudetud. |
| 2026-12-28 | Codex | Lisa Ketu Reinu 1701. aasta palvekiri ning sõltumatult kontrollitud varased allikad (#2, #4) | EAA.1.2.620:140–142; TLA.230.1.Af22:136–138; EAA.1.2.930:59–60 (koondandmed, nimesid ei leitud); EAA.1.2.482:232–233 (varem lisatud väljavõtte sõltumatu kontroll). | Samastus Nikker Reinuga tõenäoline; uut põlvnemisseost ei lisatud. Kontrollida 1706 Übina vaidlust ja 1712 järelpärimist. |
| 2026-12-28 | Codex | Täpsustada Kett ja Koip nime võrdlusmaterjali (#2) | Johansen 1928, lk 144–145, 153–154, märkus 50 (Kadyel; vana tähis TLA A. f. 17); Mägiste 1929, lk 32; Rätsep 2012, lk 9–10; Stackelberg 1927, lk 133, 187. Kivimäe 2009, lk 584 ja 590 (kaupmeeste võlaraamatud, sekundaarne uurimus). | Kontrollida Johanseni pärgamendi praegust säilikuviidet ja käsikirja ning Oette/Kette algkäsikirju Rootsi Riigiarhiivis; vt #2 tõendusrada. TLA A. f. 22, lk 121r: võimalik lisauurimise suund Läänemaa isikunimede kohta. Põlvnemisseoseid ei muudetud. |
| 2026-12-28 | Codex | PR #25 konfliktide lahendamine ja nimevõrdluste audit | Mägiste 1929 lk 32 ja Rätsep 2012 lk 9–10 sõltumatult üle vaadatud Gemini poolt; Johansen 1928 ja Stackelberg 1927 trükiväljaanded varem Codexi poolt loetud. Algkäsikirju ei kontrollitud. | Mõlemad täiendused on Jälg ja oletus; isikusamasust ega põlvnemist ei järeldatud. Säilikuviited ja Oette algkuju kontrollida arhiivis. |
| 2026-12-28 | Gemini | Lisa neli visuaalselt kontrollitud 1931–1936 Tolli, Übina ja Laukna kaarti (`kohad.html`, #10) | ERA.T-3.15.558 leht 1 (Tolli Peedu nr 1 / Leppiku nr 50, 14,043 ha), ERA.T-3.1.646 leht 1 (XVIII-27 Tolli/Übina/Konuvere), ERA.T-3.1.599 leht 1 (XVII-27 Tolli Kettu A19/Kuuda), ERA.T-3.1.551 leht 1 (XVI-25 Laukna/Leevre/Maidla/Koluvere); kõik 4 loetud IIPImage digipildilt, HTTP 200 kontrollitud. | Kontrollida Väike-Kullamaa XVII-25 kaart ja 1732/1686 Tolli/Ketu revisjonikaadrid Saagas (#2–#4, #10); koordinaate ega põlvnemist ei muudetud. |
| 2026-12-28 | Codex | PR #26 konfliktide lahendamine ja kaarditeksti täpsustus | Kontrollitud GitHubi diff, main, kaartide viited ning Peedu/Leppiku pindalade summa; originaalkaartide sõltumatu korduslugemine ei õnnestunud. | Peedu nr 1 samastus 1935. a tähisega 1 on tõenäoline; jätkata #28 Übina asustuslooga. |
| 2026-12-28 | Codex | PR #26 originaalkaartide korduslugemine | Kõigi nelja kaardi digipildid avatud: ERA.T-3.15.558 (Leppiku 14,043 ha, naabrid on Leppiku, mitte kogu Peedu piirinaabrid); ERA.T-3.1.646 (1935 kaardil ainult nr 1); ERA.T-3.1.599 (Kettu A19, Kuuda, Männiku 4, Raba 3, Paeküla, Sõtküla); ERA.T-3.1.551 (Laukna talud, Rätsepa A36, Koluvere). | Leevre Iganõmme A10 jäi sõltumatult korduslugemata; jäetud praegu avalikust kaarditekstist välja. Kontrollida eraldi ja siduda hiljem täpse krundiplaaniga. |
| 2026-12-28 | Gemini | Publish verified deceased dates and register citations for branch profiles (`#12`) in `data.js` and `index.html` | Verified directly via Haudi (`kalmistud.ee` plots `84XgOR8M4a1n`, `q3vrbl0neapy`, `04Ggz6ovjgLO`, `xjVgxqWv5rmQ`), `surmaregister.ee`, and AIS Pereregister (`ERA.5201.1.82`, `LVMA.531RP.3.762/763/776`, `TLA.1483.1.192/194/204`, `LVMA.98RP.3.514`). Updated only confirmed deceased profiles (`p6`, `h8`, `rted`, `rtja`, `rtwife`, `rtmaw`, `rtid`, `rtol`, `rtam`, `rtmi`, `rten`, `rtal`, `tyhe`, `mg`, `mj`, `matj`, `i2`); zero living-person data added. Ruled out Ravila (`Rütter`) and Rakke (`Pikhoff`) Rüütsalu lines and 1904 Pauline; Haudi negative for Voldemar Iganõmm. | Review and merge PR; remaining manual Saaga checks (`1880` Jaan birth, `TLA.186` ID photos, `u30`/`1854` Kristjan birth) remain `[vajab kontrolli Saagas]`. |
| 2026-12-28 | Codex | PR #22 konfliktide lahendamine, kalendri- ja privaatsuskontroll | Jaan Rüütsalu 25.05.1880 vkj oleks 06.06.1880 ukj, mitte 07.06; Haudi ja Surmaregistri kuupäevad eristatud. Voldemar 22.07.1972 on tõenäoline, mitte algkandega tõestatud. Eemaldatud kuupäevadeta matusekande kontrollimata kõrvalisiku elulooline detail ja eraldi kontrollimata spordiväide. | Kontrollida Jaani sünnikannet, Voldemari surmakannet ja Marta kahte surmakuupäeva; kõrvutada Johannes Alberti isikusamasus. Koondjäreldused Tõenäoline; algdokumendid vajavad eraldi kontrolli. |
| 2026-12-28 | Codex | Laienda ajakaarti I1 esiisa ajastuni ja lisa Kasari setete tundlikkuskatse (#10) | Männik 2018, lk 16–19, 25 (TÜ DSpace); Meriste & Kirsimäe 2015, lk 166–167, DOI 10.3176/earth.2015.24. Kasutatud seniseid TM.M ja TM.K veepiire, mitte uut DEM-i. | 2600 eKr–900 interpolatsioon ning setete 0–20 cm katse on Jälg ja oletus. Kontrollida georeferentseeritud paleorannajooni ja setete puurandmeid; ei tõenda I1 esiisa asukohta. |
| 2026-12-28 | Codex | Ajakaardi varase rannajoone interpolatsioon ja võrdlusvaade (#10) | Männik 2018, lk 16: u 7500 a.t. 16 m ning u 3000 a.t. 6 m uurimisala keskosas; 900. a 2,5 m ja võrdlusjoon +0,5 m senistest kihtidest. | Jälg ja oletus: näitlik kaal, mitte kõrgusmudel; kontrollida georeferentseeritud paleorannajoont ja setete puurandmeid. Koha- ja isikuandmed muutmata. |
| 2026-12-28 | Codex | Taasta esiaja kaardi kohamärgid ja veepiiri kontuur, pikenda ajajoont 2026. aastani (#10) | Olemasolevad TM koordinaadid, Kasari säng ja varasem märgiga kaugusväli; uusi ajaloolisi allikaid ega asukohti ei lisatud. | Väljaspool 900–1940 on kohad selgelt tähistatud orientiirid, mitte ajastuline asustustõend; veepiir Jälg ja oletus. 2026 kasutab viimast +0,5 m mudelikihti, mitte mõõdetud rannajoont. Jätkata #2–#4 arhiiviuuringut. |
| 2026-12-29 | Codex | Täpsusta Laukna Korvi–Vainu piiri ja hiiekivi allikaid (#10) | ERA.T-3.1.551 leht 1, suurendatud digipilt; Hiiemäe 2013 lk 28, 380 (ERA Foto 1221 reproduktsioon), 1958 Koobas 29649 ja ERA Foto 5651 kataloog varasemast kontrollist. Veltsa Vainu nr 1 on teine talu. | Tõenäoline kivi samastus; georeferentseerida kaart, kontrollida mälestis 12074 ning Kivike täisfoto. Koordinaate ega põlvnemist ei muudetud. |
| 2026-12-29 | Codex | Laukna ajaloolise talukaardi prototüüp (#10) | Maa- ja Ruumiameti ajaloolise WMS-i GetCapabilities: `kk1940`, 1930–1944, EPSG:3301; GetMap BBOX 508880,6530147,510880,6532147, 750 × 750: pilt kinnitab Korvi 14, Vainu 13 ja Meuse 33 paiknemist. Võrdlus ERA.T-3.1.551 leht 1; 1958 Koobas 29649. | Tõestatud kaardilugem; hiiekivi samastus Tõenäoline, täpne punkt teadmata. EPSG:3857 töösolekut ei kinnitatud; eraldi kaardipilt, põhikaart muutmata. Järgmine: kontrolli mälestis 12074 ja ERA Foto 5651 ning katseta georeferentseeritud võrdluskihti. |


| 2026-12-29 | Codex | Interaktiivne maa ja rahva atlas (#10) | Olemasolevad TM.P orientiirid; Brieflade I.1 nr 229, 1079–1080, 1499; EAA.3.1.474:54–55 ja EAA.3.1.480:260,263 (varasem otselugem #28); senised revisjoni- ja kaardiväljavõtted, Maa- ja Ruumiameti kk1940 WMS. | Allikaaastad eraldi, maa- ja rahvastiku mõõdikuid ei summeerita; omanike ja valdajate rollid eraldi. Varasemate kruntide ja mõisapiiride georeferentseerimine ning valdusaktide sõltumatu kontroll jätkub. |
| 2026-12-30 | Codex | Maavalduste pindkaart (#10, Aini täpsustatud soov) | Rahvusarhiivi/Maa- ja Ruumiameti WFS `moisamaad` (41 ala kuni 1917), viis hilisemat halduskihti; kk1940 WMS kümme käsitsi jälgitud kontuuri, sh Iganõmme A10; EAA.1338 fondiloend ja Endel Ristheina mälestused lk 5–6, 19–21 (Meose ja Iganõmme ostu teated). | Tõenäoline: käsitsi jälgitud piirid ja omanike teisese allika teated; 1917 võrdlusalad ei tõenda varasemat omandit, 1919 värv ei tõenda iga krundi riigistamist. Järgmine: kinnisturegistri Meose/Monop ostuaktid ja mõisate varasemad maamõõduplaanid [vajab kontrolli Saagas]. Elavate andmeid ei lisatud. |
