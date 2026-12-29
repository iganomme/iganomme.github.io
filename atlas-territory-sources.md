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
- Kümme nähtava maatüki kontuuri: Korvi 14, Vainu 13, Meuse 33, Vanakubja A57, Hansujaani A56, Lõpe A63, Rihke-saun 24, Lopsusaun 23, Iganõmme A10 ja A5. Käsitsi jälgitud nähtavatest joonte ristumistest; maanteeserva jm osas ligikaudne. Ei väida kõigi lahustükkide täispiiri, täpset aastat, hektareid ega kinnistu omanikku. `Tõenäoline` kontuur; kaardil nimetatud talu või number on otse loetav. Ükski jälgitud polügoon ei ole punktidest/voronoist tuletatud. Polygonide omavahelist ülekatet kontrollitud. Hilisema krundi kattuvus 1917 võrdlusalaga ei tõenda ajaloolist kuuluvust.
- Arhiiviplaani lisakontrolli sihid: ERA.T-3.1.551 leht 1 (Laukna) ja ERA.T-3.24.156 leht 1 (Leevre Iganõmme nr 10). Algplaanil 1921 nr 10 pindala 31,22 ha senise lugemi järgi; WMS A10 jälje pindala erinevus ei tõenda maavahetust. Algplaani georefereerimine ja kinnistamisakt [vajab kontrolli Saagas].

## Nime ja omaniku andmed

- EAA.1338 Sipa mõisa [fondiloend](https://www.eha.ee/fondiloend/frames/fond_prop.php?id=3104): 1617 Fersen, 1816 Rosenthal, 1891 Ernst von Wetter-Rosenthal, 1919 riigistamine. `Tõenäoline`, fondi ajalookirjeldus, mitte omandi algakt.
- [Tolli mõis](https://www.mois.ee/laane/tolli.shtml): 20. saj algul Stackelbergid, 1919 võõrandamine. `Tõenäoline`, omandi algakt kontrollimata.
- [Koluvere lossi ajalookäsitlus](https://www.koluvere.com/buxhoevedenid-koluveres.html): Buxhoevedenid kuni 1919, varasem 1797 omandamine senises atlase allikas. `Tõenäoline`, omandi algakt kontrollimata.
- [Endel Ristheina lapsepõlve- ja noorusmälestusi, lk 5–6](https://digikogu.taltech.ee/en/Download/11ed9402-ece1-4d90-b8c6-382b1fa2bbc2#page=6), otseloetud tekst. Meose ostu 1880. aastatel seostab autor oma Grenzsteinidest vanavanematega; Liisa Monopi vanemad ostsid Iganõmme Leevre mõisa maade jagamisel. Liisa sündis 1903; mälestus ei nimeta ostu täpset kuupäeva. Lk 19–21: Meose pere ja Iganõmme elukoha kirjeldus. `Tõenäoline`, avaldatud perekonnamälestused, mitte juriidiline omandiakt.
- **Tõendusrada**: Meose → WMS Meuse 33; Iganõmme nr 10 → WMS A10. **Kindlusaste**: Tõenäoline. **Allikad:** WMS aknad, nimetatud arhiiviplaani senine lugem, mälestused lk 5–6 ja 19–21. **Poolt:** samas piirkonnas sobiv talu nimi, Iganõmme ja nr 10/A10 nime- ja numbrivaste. **Vastu/lüngad:** Meose/Meuse kirjaviis, ajastud ja jagamised, kogu maa pindala ning kinnistamisaktid pole kontrollitud. **Edasi:** kinnisturegistri täpne nimeline otsing (Monop/Grenzstein), nr 10 ost/eraldusplaan; [vajab kontrolli Saagas]. Mõlemad võimalikud seosed on tähistatud, aga omanikku WMS perioodil ei oletata.
- Elavaid ega teadmata elustaatusega isikuid ei kaardistata.
