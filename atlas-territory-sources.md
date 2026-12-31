# Maavalduste kaardi lähteandmed

## Ajaloolised suuremad maavaldused

- Maa- ja Ruumiamet, Rahvusarhiivi ajalooline haldusjaotus. WFS: https://teenus-ogc-ms.geoportaal.ee/ows/ajalooline-haldusjaotus?SERVICE=WFS&REQUEST=GetCapabilities
- Päringu parameetrid: WFS 1.0.0, GetFeature, SRSNAME=EPSG:3301, BBOX=500000,6515000,523000,6539000, OUTPUTFORMAT=application/json, TYPENAME üks järgmistest.
- Väljavõte: 30.12.2026 (kasutaja ajavöönd).
- Mõisamaa: `moisamaad`, 41 polügoonobjekti. Halduskihid: `vallad_1922` (13), `vallad_1938` (7), `kylanoukogud_1959` (10), `kylanoukogud_1989` (6), `omavalitsused_2026` (2).
- Piiride andmete õigused: ajaloolised haldusüksused Rahvusarhiiv, hilisemad Maa- ja Ruumiamet. [Kataloog](https://geoportaal.maaruum.ee/index.php?fatlayerid=ma_aj_haldus1917_moisamaa&lang_id=1&page_id=912&plugin_act=getfatlayerid) ja [teenuste kirjeldus](https://geoportaal.maaruum.ee/est/Teenused/WMS-teenused-p65.html).
- Töötlemine: geomeetria lõigatud uuringualast oluliselt suuremasse välisraami (486000,6501000,537000,6553000), koordinaadid ümardatud meetrini, 2026 geomeetria lihtsustatud 15 m; just 1917. a digikiht ei tõenda varasemate aastate omandipiire. Haldusüksus ei ole maaomanik. Mõisamaa ei võrdu mõisniku kogu kinnistusraamatu maaga (varem välja ostetud talud jms).
- Värvus on kaardistusvalik ühe mõisa eristamiseks teisest, mitte automaatne suguvõsa või riigi omandi tõend. Kirikumõisa eristab lilla toon. 1919 sinine on ainult dokumenteeritud mõisa riigistamise teade 1917 võrdlusala peal; võõrandatud maatükkide polügoone pole.

## Talukruntide piloot: 1930–1944

Allikas: Maa- ja Ruumiamet, `https://kaart.maaamet.ee/wms/ajalooline`, `kk1940`; WMS 1.1.1, SERVICE=WMS, REQUEST=GetMap, LAYERS=kk1940, STYLES=, SRS=EPSG:3301, FORMAT=image/png. Loetud pildid:
- BBOX=508400,6529400,511800,6532800; WIDTH=1700, HEIGHT=1700 (Laukna ülevaade, 2 m/piksel).
- BBOX=509200,6530700,510600,6531400; WIDTH=1400, HEIGHT=700 (Korvi, Vainu, Meuse, Vanakubja, Hansujaani, 1 m/piksel).
- BBOX=510400,6532000,511700,6533900; WIDTH=1300, HEIGHT=1900 (Iganõmme A10 ja A5, 1 m/piksel).
- BBOX=516200,6521000,519600,6524400; WIDTH=1700, HEIGHT=1700 (Tolli ja Übina ülevaade, 2 m/piksel).
- BBOX=517200,6521600,518700,6523200; WIDTH=1500, HEIGHT=1600 (Übina talurivi: Allika 6, Putko 5, Uustalu 4, Madise 3, Peedu/nr 1, 1 m/piksel).
- BBOX=516200,6523600,517800,6525200; WIDTH=1600, HEIGHT=1600 (Ketu / Kettu A19, 1 m/piksel).
- Kuueteistkümne nähtava maatüki kontuuri: Laukna/Iganõmme (10): Korvi 14, Vainu 13, Meuse 33, Vanakubja A57, Hansujaani A56, Lõpe A63, Rihke-saun 24, Lopsusaun 23, Iganõmme A10 ja A5; Tolli/Übina (6): Allika 6, Putko / Pukso 5 (`kk1940` kirjapilt „Putko 5“, 1935 XVIII-27 „Pukso nr 5“), Uustalu 4, Madise 3, Peedu 1 (vastab 1931. a plaanile ERA.T-3.15.558 ja 1935 XVIII-27) ning Ketu / Kettu A19 (lehepiiril „Ketti A19“ / „Kettu A19“, lääne pool eraldi numbrita „Ketto“ riba).
- **Vahele jäetud:** **Nõmme (Nõmme-Huugi)** ei ole loetud `kk1940` lehtedel (`BBOX=513700,6531200,515300,6532800` ja `513000,6530500,514800,6532300`), kus on selgelt näha `Huugi A39`, `Huuginoor A40`, `Urge A42`, `Palli küla`, `Uuesauna`, `Kaasiku A49` ja `A41`, kuid mitte Nõmme talu silti.
- Käsitsi jälgitud nähtavatest joonte ristumistest; maanteeserva jm osas ligikaudne. Ei väida kõigi lahustükkide täispiiri, täpset aastat, hektareid ega kinnistu omanikku. `Tõenäoline` kontuur; kaardil nimetatud talu või number on otse loetav. Ei väida, et 1930. aastate krunt kattub 18. sajandi samanimelise taluga. Ükski jälgitud polügoon ei ole punktidest/voronoist tuletatud. Polygonide omavahelist ülekatet kontrollitud. Hilisema krundi kattuvus 1917 võrdlusalaga ei tõenda ajaloolist kuuluvust.
- Arhiiviplaani lisakontrolli sihid: ERA.T-3.1.551 leht 1 (Laukna), ERA.T-3.24.156 leht 1 (Leevre Iganõmme nr 10), ERA.T-3.1.646 leht 1 (XVIII-27 Tolli/Übina), ERA.T-3.15.558 leht 1 (Peedu nr 1) ja ERA.T-3.1.599 leht 1 (XVII-27 Kettu A19). Algplaanil 1921 nr 10 pindala 31,22 ha senise lugemi järgi; WMS A10 jälje pindala erinevus ei tõenda maavahetust. Algplaani georefereerimine ja kinnistamisakt [vajab kontrolli Saagas].

## Nime ja omaniku andmed

- EAA.1338 Sipa mõisa [fondiloend](https://www.eha.ee/fondiloend/frames/fond_prop.php?id=3104): 1617 Fersen, 1816 Rosenthal, 1891 Ernst von Wetter-Rosenthal, 1919 riigistamine. `Tõenäoline`, fondi ajalookirjeldus, mitte omandi algakt.
- [Tolli mõis](https://www.mois.ee/laane/tolli.shtml): 20. saj algul Stackelbergid, 1919 võõrandamine. `Tõenäoline`, omandi algakt kontrollimata.
- [Koluvere lossi ajalookäsitlus](https://www.koluvere.com/buxhoevedenid-koluveres.html): Buxhoevedenid kuni 1919, varasem 1797 omandamine senises atlase allikas. `Tõenäoline`, omandi algakt kontrollimata.
- [Endel Ristheina lapsepõlve- ja noorusmälestusi, lk 5–6](https://digikogu.taltech.ee/en/Download/11ed9402-ece1-4d90-b8c6-382b1fa2bbc2#page=6), otseloetud tekst. Meose ostu 1880. aastatel seostab autor oma Grenzsteinidest vanavanematega; Liisa Monopi vanemad ostsid Iganõmme Leevre mõisa maade jagamisel. Liisa sündis 1903; mälestus ei nimeta ostu täpset kuupäeva. Lk 19–21: Meose pere ja Iganõmme elukoha kirjeldus. `Tõenäoline`, avaldatud perekonnamälestused, mitte juriidiline omandiakt.
- **Tõendusrada**: Meose → WMS Meuse 33; Iganõmme nr 10 → WMS A10. **Kindlusaste**: Tõenäoline. **Allikad:** WMS aknad, nimetatud arhiiviplaani senine lugem, mälestused lk 5–6 ja 19–21. **Poolt:** samas piirkonnas sobiv talu nimi, Iganõmme ja nr 10/A10 nime- ja numbrivaste. **Vastu/lüngad:** Meose/Meuse kirjaviis, ajastud ja jagamised, kogu maa pindala ning kinnistamisaktid pole kontrollitud. **Edasi:** kinnisturegistri täpne nimeline otsing (Monop/Grenzstein), nr 10 ost/eraldusplaan; [vajab kontrolli Saagas]. Mõlemad võimalikud seosed on tähistatud, aga omanikku WMS perioodil ei oletata.
- Elavaid ega teadmata elustaatusega isikuid ei kaardistata.

## Kinnistute registri kronoloogia (30.12.2026)

Rahvusarhiivi [Kinnistute registri](https://www.ra.ee/kinnistud/) otseloetud tehingukokkuvõtted; tehingute algakte ei ole siin iseseisvalt loetud, seega ajalooline järeldus on **Tõenäoline**. Täpne viide iga sündmuse juures `atlas-ownership.js`. Registri viited on otsingusihid, mitte väide, et säilik või leht on Saagas loetud.

| Registriosa | Kontrollitud kirje | Näited |
|---|---|---|
| Leevre 147 | [16860](https://www.ra.ee/kinnistud/kinnistud/view?id=16860) | 1594 1 adramaa, 1610 2 adramaad, 1686 Rootsi reduktsioon, 1793 Baranoffi loovutus, pandivaldused, 1866 Stenbock, 1882 Mohrenschildt (eesnimede lahtrid erinevad), 1919 riigistamine. |
| Maidla 289 (Kullamaa) | [16665](https://www.ra.ee/kinnistud/kinnistud/view?id=16665) | Maydellid, Buxhoevedenid, Laurson, Doni pank, 1912 Rudnitski-Sipaillo; 26 müümata talu, 1919 riigistamine. |
| Tolli 210 | [16576](https://www.ra.ee/kinnistud/kinnistud/view?id=16576) | 1456 Lievenid; 1582 Wrangelli pant; 1699 Kuitzikase osaline valdus; 1706 Lagerstierna, 06.03.1718 Güldenstubbe, 1719 Huene pant ja 1721 ost; 1733 Adila vahetus, Stackelbergid, 1901 Siversi eluaegne valdusõigus (mitte pärisomand), 1919 riigistamine. |
| Koluvere 155 | [16868](https://www.ra.ee/kinnistud/kinnistud/view?id=16868) | 1496 piiskoppide kohta hilisem teade; 1637 Löwen, 1771 Orlov, 30.12.1796 Buxhoevedeni annetus (kinnistus 1798), 1853/1889 pärimised, 1919 riigistamine. |
| Suur-Kullamaa 35 | [16740](https://www.ra.ee/kinnistud/kinnistud/view?id=16740) | Orlov, Buxhoevedenid, 1909 Zvõzevitš, 1912 Doni Agraarpank; 14.12.1912 registriosa sulgemine ja uus nr 1594, mida ei kontrollitud. |
| Väike-Kullamaa 36 | [16741](https://www.ra.ee/kinnistud/kinnistud/view?id=16741) | Gruenewaldt, Zindti pant, Orlov, Buxhoevedenid, 1919 riigistamine, 1933 liitmine Koluverega. Kullamaa/Goldenbeck polügooni **seotud võrdlusallikas**, mitte sama kinnistu: [Eesti ala mõisate register](https://www.ra.ee/apps/andmed/index.php/request/mois?page=17) eristab Goldenbecki liitmisel tekkinud mõisana. |
| Kullamaa kirikumõis 336 | [7779](https://www.ra.ee/kinnistud/kinnistud/view?id=7779) | 25.10.1919 maaseaduse tehing, kinnistati 13.03.1926. |
| Loodna 204 | [16567](https://www.ra.ee/kinnistud/kinnistud/view?id=16567) | 1505 Lode → Üxküll, 1645 eraldamine Luistest, von Berg, Pilar von Pilchau, Nasacken, 1887 Soinitz Urge (45 tessatiini) liitmisost, von Mohrenschildti pärimised. |
| Luiste–Loodna–Kääsla 359 | [16961](https://www.ra.ee/kinnistud/kinnistud/view?id=16961) | kolm kinnistut ühendati 1914, sulgedes nr 77, 158, 204; 1919 maaseaduse tehing kinnistati 06.02.1926. Kääsla hilisemad eraldus- ja omandiküsimused vajavad nr 4604 algregistri kontrolli. |

- 101 eristatavat sündmust (108 kuvatavat rida, sest ühise kinnistu sündmused korduvad Loodna ja Luiste all). Täpne kuupäev on registri kinnistuskuupäev või sisus nimetatud tehingu kuupäev, mitte automaatselt jõustumise kuupäev. Aasta viimane või varasem registriteade ei tõenda katkematut omandit. 1917 võrdlusalaks ei konstrueerita varasemat pärispiiri.
- 1919 reformikiht: 7 geograafilist ala, mille kohta loeti vastav registritehing (Koluvere, Leevre, Maidla, Tolli, Kullamaa kirikumõis, Loodna ja Luiste; viimased kaks üks ühine kinnistu), pluss varasem Sipa fondiloendi teade. Väike-Kullamaa nr 36 ei värvi Kullamaa/Goldenbecki polügooni. Suur-Kullamaa uue nr 1594 tehingud kontrollimata.
- Omandi/valdusteate värv on kasutaja valik; sama osapool/suguvõsa saab püsiva tooni, paleti värvid võivad korduda. Värv on **viimase teate** orientiir, mitte täielik omandisnapshot. Eraldi on pant, läänistus, osaline maa, valdusõigus, pärisomand ja muud märked. 1930–1944 talukontuurid jäävad muutmata.
- Talude otsing: registri üldotsing `Iganõmme` andis ainult Kostivere/Jõelähtme Taga-Piganeeme seose (nr 340), `Meose` ainult Tartu kinnistu (nr 205). Kumbki ei ole Leevre/Laukna talu. `Leevre` andis ka kaks Rehe mõisamaade viidet (nr 275 ja 1249), mitte Iganõmme. Need on indeksi negatiivsed tulemused, mitte tõend talu puudumise kohta. Leevre Iganõmme nr 10 ja Laukna Meuse nr 33 juriidilised ostuaktid [vajab kontrolli Saagas].
- **Tõendusrada:** 1699 Kuitzikas (Tolli nr 210, 1718 tehingu registrikokkuvõte, EAA.854.2.2323) → 1701–1702 Kutsika veerandadramaa vaidlus (EAA.1.2.681:262–266, varasem #28). Kindlusaste: koha võimalik seos Tõenäoline, täpne maatüki samasus Jälg ja oletus. Poolt: mõlemad Übina, ajaliselt lähestikku ning Tolli mõisa valdusega seotud. Vastu/lüngad: 1699 kogu adramaa vs 1701 veerandadramaa, registrikokkuvõte ei nimeta Poll Ewerdti; sugulus ega sama kontuur tõendamata. Edasi: EAA.854.2.2323 1718 algakt ja 03.07.1699 dokumendi täpne leidmine, võrdlus #28 allikatega [vajab kontrolli Saagas].
