/* Rahvusarhiivi Kinnistute registri loetud kokkuvõtted, 30.12.2026.
   Kuupäev = registris näidatud kinnistuskuupäev, kui pole teisiti märgitud.
   Üks sündmus ei tõenda kogu võrdluspolügooni omandit. Algaktid kontrollimata. */
(function(){
'use strict';
const registry={
 leevre:[16860,'Leevre nr 147'],
 maidla:[16665,'Maidla (Kullamaa) nr 289'],
 tolli:[16576,'Tolli nr 210'],
 koluvere:[16868,'Koluvere nr 155'],
 suur:[16740,'Suur-Kullamaa nr 35'],
 vaike:[16741,'Väike-Kullamaa nr 36'],
 church:[7779,'Kullamaa kirikumõis nr 336'],
 loodna:[16567,'Loodna nr 204'],
 joint:[16961,'Luiste–Loodna–Kääsla nr 359']
};
const e=(date,role,subject,group,detail,ref='',source='')=>({date,role,subject,group,detail,ref,source});
const reform=(source,detail='')=>e('1919-10-25','state','Eesti Vabariik','riik','Maaseaduse tehing; kinnistati '+(source==='church'?'13.03.1926':'06.02.1926')+'. '+detail,source==='joint'?'EAA.2840.1.1132':'',source);
const leevre=[
 e('1594-05-18','partial','Ivan Romanof','Romanof','Sigismundi läänikiri kinnitas valdused, sh 1 adramaa Leevre külast; mitte kogu hilisem mõis.'),
 e('1610-08-12','partial','Cassarie (Kassjan) Baranoff','Baranoff','Karl IX andis Koluvere linnuselääni külast 2 adramaad pärisomandiks.','EAA.854.2.2323'),
 e('1686-02-13','state','Rootsi riik','riik','Reduktsioon; Friedrich Johann Baranoff jäi tertsiaalrentnikuks ja andis allrendile. 1688 inventaarium.','EAA.1.2.842'),
 e('1768-02-27','owner','Detloff Friedrich von Baranoff','Baranoff','Margaretha Juliana von Baranoff loovutas mõisa võõraspojale; registris ka varasemad pandid.','EAA.854.2.2239'),
 e('1793-03-18','owner','Carl Reinhold von Baranoff','Baranoff','Isa loovutus 27.02.1793, kinnistus 18.03.1793.','EAA.2840.1.312'),
 e('1797-03-02','pledge','Daniel von Dannenstern','Dannenstern','Carl Baranoff pantis mõisa; hiljem omandas pandiõiguse Gregor von Pohlmann.','EAA.2840.1.312'),
 e('1851-05-25','pledge','Gregor Gustav Fabian Karl von Pohlmann','Pohlmann','13.05.1851 pärimisleping, päritud pandivaldus.','EAA.2840.1.1120'),
 e('1863-09-02','pledge','von Rennenkampff','Rennenkampff','Pandileping; sisu ja isikunimede lahter erinevad täpses eesnimes.','EAA.2840.1.1120'),
 e('1866-07-19','owner','Julius krahv Stenbock','Stenbock','Ost avalikul müügil.'),
 e('1881-06-22','owner','Vera krahvinna Stenbock','Stenbock','Testamendijärgne pärimine.'),
 e('1882-08-11','owner','von Mohrenschildt','Mohrenschildt','Ostu-müügileping. Kirje sisus Hermann, subjektiväljal Alfred Hermann; täpne eesnimi vajab algakti.'),
 reform('leevre')
];
const maidla=[
 e('1626-02-21','owner','Georg (Jürgen) Maydell','Maydell','Gustav Adolfi kinnitus 1614 läänistusele; register nimetab ka 1594 külaannetust.','EAA.3.1.452; EAA.2069.2.974'),
 e('1637-02-20','owner','Jürgen Maydell','Maydell','Testament: Jürgen päris Kullamaa Maidla; Hageri Maidla läks teisele pärijale.','EAA.858.2.2154'),
 e('1665-03-08','pledge','Matthias Poorten','Poorten','Üheksa-aastane pandileping; registris viide Brieflade nr 736.'),
 e('1684-02-14','note','Maydelli pärijad','Maydell','Pärijate jagamisleping ja mõisa tagasinõue; varasemad pandiõigused vajavad eraldi kontrolli.','EAA.2069.1.460; EAA.858.1.7260'),
 e('1724-02-20','owner','Hans Ernst Maydell','Maydell','Restitutsioonikomisjoni otsus; redutseeritud mõis varem Maydellide rendil.','EAA.3.1.452'),
 e('1801-03-29','owner','Georg Gustav Tönnis von Maydell','Maydell','Pärandvara jagamine.','EAA.860.1.1110'),
 e('1801-04-06','owner','Friedrich Wilhelm krahv Buxhoeveden','Buxhoeveden','Ost Maidla ja Pajumõisa.','EAA.2840.1.9508'),
 e('1853-07-30','owner','Konstantin krahv Buxhoeveden','Buxhoeveden','Pärijate kokkulepe Maidla ja Pajumõisa kohta.','EAA.2840.1.9562'),
 e('1877-03-17','owner','Nadine ja Ellinor Buxhoeveden','Buxhoeveden','15.10.1876 pärimisleping; koos Maidla, Pajumõisa, Kalju, Leila ja Kasnõmmega.','EAA.2840.1.9509'),
 e('1907-05-18','owner','Nikolai Laurson','Laurson','16.05.1907 ostu-müügileping.','EAA.2840.1.727'),
 e('1912-01-13','owner','Doni Põllupank','Doni pank','20.02.1910 avalik müük; kohtu määrus 23.09.1911.','EAA.2840.1.732'),
 e('1912-06-22','owner','Mihail Rudnitski-Sipaillo','Rudnitski-Sipaillo','18.06.1912 müük. Müümata jäi 26 talu (1286 tessatiini 1136 ruutsülda); see arv ei anna nende piiride ega omanike nimesid.','EAA.2840.1.732'),
 reform('maidla')
];
const tolli=[
 e('1456-08-01','partial','Hans, Engelbrecht, Friedrich ja Evert Lieven','Lieven','Hoesedenide müük Lievenitele; Übina, Parientall, Noites, Teenuse jt külad. Vt Brieflade I.1 nr 229.'),
 e('1500-07-25','note','Anne ja Hildegard Fahrensbach','Fahrensbach','Pärandi jagamise teade; 1512–1536 Helmhold Schwarthoffi valduse ja Viira–Teenuse heinamaa piiritüli kirjeldus.'),
 e('1536-09-08','owner','Wolmar Treyden','Treyden','Helmold Swarthoffi müük; Brieflade I.1 nr 1079–1080.'),
 e('1563-10-24','state','Rootsi riik','riik','Registri sisus 1563 konfiskeerimine, 1570 läänistamine Sten Flemingile ja Olof Angermannile; täpne tehingu päev ei ole konfiskeerimise päevana kinnitatud.'),
 e('1578-06-08','grant','Moritz Wrangel','Wrangel','Läänistus palgavõla katteks.'),
 e('1582-06-08','pledge','Moritz Wrangell','Wrangel','Riik pantis 24 adramaad 2559 taalri eest. Registri kokkuvõttes 1585. aasta 22 adramaad (Übina 10, Urevere 7, Teenuse 5) ja 1591 vakuraamatu teade; eri arvestusi ei samastata.'),
 e('1590-08-15','owner','Johann Treyden','Treyden','Tagastamisakt; hiljem õde Alheit Treyden.'),
 e('1615-03-06','note','Reinhold ja Jürgen Lieven','Lieven','1614 testamendiga Alheit Treydenilt Reinholdile, seejärel tema vanemale pojale Jürgenile; üleandmiste täpsed kuupäevad vajavad algakti.'),
 e('1660-06-14','owner','Christian von Toll','Toll','Jürgen Lieveni pärandvara jagamine; nn vana mõis 13 adramaad.'),
 e('1680-06-08','owner','Carl Gustav von Toll','Toll','Christian von Tolli pärandvara jagamine. Registris 09.02.1688 reduktsioonist vabastamine (Brieflade nr 922).','EAA.854.2.2323'),
 e('1699-07-03','partial','Peter Anton Güldenstubbe','Güldenstubbe','1718 kirje järgi sai Güldenstubbe 1699 valdusse mõisakoha, vesiveski ja Übina Kuitzikase nimega 1 adramaa võla katteks; ei tõenda hilisema Kutsika veerandadramaa samasust.','EAA.854.2.2323'),
 e('1706-09-19','owner','Hermann von Lagerstierna','Lagerstierna','Carl Gustav von Tolli müük 5000 riigitaalri eest.','EAA.2062.2.56'),
 e('1718-03-06','owner','Peter Anton Güldenstubbe','Güldenstubbe','Hermann Lagerstierna lesk Martha Beata von Stackelberg loovutas mõisa.','EAA.854.2.2323'),
 e('1719-01-08','pledge','Carl Johann von Huene','Huene','Güldenstubbe pant; 1721 ostulepingu kokkuvõttes.','EAA.854.2.2323'),
 e('1721-01-23','owner','Carl Johann von Huene','Huene','Omandas päriseks; eraldi 1719 pandilepingust.','EAA.854.2.2323'),
 e('1731-02-05','owner','Carl Friedrich von Huene','Huene','Loovutus vennapojale.','EAA.863.1.631'),
 e('1733-01-22','owner','Carl Gustav von Lilienfeld','Lilienfeld','Tolli mõisa vahetus Adila vastu; registris 1733, mitte 1732.'),
 e('1745-01-25','owner','Magnus Christopher Lilienfeld','Lilienfeld','Pärandvara jagamine.','EAA.860.1.1064'),
 e('1775-03-12','owner','Hermann Johann von Benckendorff','Benckendorff','Ost Magnus Christopher Lilienfeldilt.','EAA.858.1.1486'),
 e('1778-03-07','owner','Joachim Friedrich von Rosen','Rosen','Ost Benckendorffilt.','EAA.858.1.1495'),
 e('1778-03-14','owner','Otto Christian Engelbrecht von Stackelberg','Stackelberg','Vahetus Roseniga, vastu Pudivere mõis Simuna kihelkonnas.','EAA.858.1.1495'),
 e('1802-12-09','owner','Gottschalck Wilhelm von Stackelberg','Stackelberg','Pärandvara jagamine, lepingu päev veebruaris teadmata.','EAA.2840.1.9400'),
 e('1817-07-04','owner','Arendt Friedrich von Stackelberg','Stackelberg','Pärandvara jagamine.','EAA.2840.1.9457'),
 e('1849-11-03','owner','Karl Friedrich Heinrich von Stackelberg','Stackelberg','24.03.1849 pärandvara jagamine.','EAA.1457.1.188'),
 e('1901-03-02','possession','Marie Julie Natalie von Sivers','Sivers','20.11.1900 kohtumäärus; eluaegse valduse õigus testamendi alusel, mitte pärisomandi tõend.','EAA.2840.1.721'),
 reform('tolli')
];
const koluvere=[
 e('1496','note','Saare-Lääne piiskopid','kirik','Registri 1646 kirje viitab 1496 kuuluvusele; pole selle aasta piiriplaan.','EAA.854.2.2323'),
 e('1637-08-05','grant','Friedrich Löwen','Löwen','Linnuselääni donatsioon, 1646 kinnituse kokkuvõte.','EAA.854.2.2323'),
 e('1646-06-11','owner','Friedrich ja Agneta Löwen','Löwen','Kuninganna Kristiina pärusõiguse kinnitus.','EAA.854.2.2323'),
 e('1724-02-20','owner','Friedrich von Löwen','Löwen','Restitutsioonikomisjon; varasem reduktsioon ja rent.','EAA.3.1.452; EAA.1.2.842'),
 e('1771-03-19','owner','Grigori vürst Orlov','Orlov','Ost Friedrich von Löwenilt koos Suur- ja Väike-Kullamaa ning Reopä mõisatega.','EAA.2840.1.9388'),
 e('1796-12-30','grant','Friedrich Wilhelm krahv Buxhoeveden','Buxhoeveden','Paul I ukaas; kroonupalati käsk 02.01.1797, kinnistus 15.04.1798.','EAA.2840.1.9388'),
 e('1832-09-01','owner','Alexander krahv Buxhoeveden','Buxhoeveden','Ülemmaakohtu otsus testamendi alusel.'),
 e('1853-07-30','owner','Nikolai krahv Buxhoeveden','Buxhoeveden','03.06.1853 pärijate kokkulepe; koos Reopä, Suur- ja Väike-Kullamaa ning Vaiknaga.','EAA.2840.1.9562'),
 e('1889-11-30','owner','Elisabeth ja Leon Buxhoeveden','Buxhoeveden','Pärimisleping.','EAA.2840.1.1122'),
 reform('koluvere')
];
const suur=[
 e('1771-03-19','owner','Grigori vürst Orlov','Orlov','Ost von Löwenilt Suur- ja Väike-Kullamaa ning Reopä.','EAA.2840.1.9388'),
 e('1796-12-30','grant','Friedrich Wilhelm krahv Buxhoeveden','Buxhoeveden','Paul I ukaas; kinnistus 15.04.1798.','EAA.2840.1.9388'),
 e('1853-07-30','owner','Nikolai krahv Buxhoeveden','Buxhoeveden','Pärijate kokkulepe 03.06.1853.','EAA.2840.1.9562'),
 e('1889-11-30','owner','Elisabeth ja Leon Buxhoeveden','Buxhoeveden','Pärimisleping.'),
 e('1909-09-28','owner','Clemens Zvõzevitš','Zvõzevitš','22.09.1909 ost Buxhoevedenidelt.','EAA.2840.1.729'),
 e('1912-08-04','owner','Doni Agraarpank','Doni pank','Omandas 07.04.1912 oksjonil; kohtu määrus 10.05.1912.','EAA.2840.1.732'),
 e('1912-12-14','note','Registriosa suleti','Doni pank','Uus mõisamaade registriosa nr 1594; hilisem omanik ja maareform vajavad selle registriosa kontrolli.')
];
const vaike=[
 e('1680-07-14','owner','von Gruenewaldt','Gruenewaldt','Pärandvara jagamine; 10 adramaad Väike-Kullamaal.','EAA.854.7.31'),
 e('1732-03-07','pledge','Berend Johann von Zindt','Zindt','Pandi- ja rendileping Gruenewaldti pärijatega.','EAA.854.2.2224'),
 e('1771-03-19','owner','Grigori Orlov','Orlov','Ost koos Suur-Kullamaaga.','EAA.2840.1.9388'),
 e('1796-12-30','grant','Friedrich Wilhelm krahv Buxhoeveden','Buxhoeveden','Paul I ukaas; kinnistus 15.04.1798.','EAA.2840.1.9388'),
 e('1853-07-30','owner','Nikolai krahv Buxhoeveden','Buxhoeveden','03.06.1853 pärijate kokkulepe.','EAA.2840.1.9562'),
 e('1889-11-30','owner','Elisabeth ja Leon Buxhoeveden','Buxhoeveden','Pärimisleping.'),
 reform('vaike'),
 e('1933-03-18','note','Liideti Koluvere nr 155 külge','','Registriosa lõpetati; see ei ole uue piirijoone plaan.')
];
const loodna=[
 e('1505-05-12','owner','Otto von Üxküll','Üxküll','Herman Lode müüs Loodna koos 20 adramaaga; loetletud ka Ludes, Viera jt kohad.','EAA.863.1.29'),
 e('1513-03-07','pledge','Claus von Ungern','Ungern','Otto Üxkülli pant.','EAA.854.2.145'),
 e('1596-01-25','owner','Ernst von Berg','Berg','Maia von Gilseni loovutus.','EAA.863.1.29'),
 e('1620-04-16','owner','Otto von Berg','Berg','Pärandi jagamine: Otto sai Loodna, Ernst Päri.','EAA.2069.2.1094'),
 e('1645-08-29','owner','Otto von Berg','Berg','Loodna ja Kääsla eraldati Luistest; kirje loetleb külasid. Piiride kuju teadmata.','EAA.858.1.8072'),
 e('1650-03-17','owner','Christina von Boye','Boye','Testament; mõis enamasti panditud Wolmar Wrangellile.','EAA.858.2.2025'),
 e('1659-05-29','owner','Dorothea ja Gustav von Lode','Lode','Pärandvara jagamine ja kaasavara.','EAA.852.1.2025'),
 e('1688-02-11','owner','Gustav von Lode','Lode','Vabastati reduktsioonist.','EAA.854.7.718'),
 e('1702-02-03','note','Gustav von Lode 16 võlausaldajat','','Meeskohtu otsus; 1715. aastaks oli Jakob Johann von Berg suure osa ostnud või rentinud. Kirjes hilisem ekslik kuupäev jäetud kasutamata.'),
 e('1740-03-20','owner','Reinhold Wilhelm von Berg','Berg','Pärandvara jagamine.','EAA.860.1.533'),
 e('1801-02-28','owner','Wilhelm Friedrich Pilar von Pilchau','Pilar von Pilchau','Ost von Bergi pärijatelt.','EAA.858.1.2273'),
 e('1836-03-13','pledge','Katharina von Granfeldt','Granfeldt','Kolmeks aastaks pant Pilar von Pilchau pärijatelt.','EAA.2840.1.9449'),
 e('1843-03-27','pledge','Gregor von Pohlmann','Pohlmann','10.03.1843 pant, hiljem 02.04.1843 kinnistatud pärusomandina.','EAA.2840.1.9449'),
 e('1843-04-02','owner','Gregor von Pohlmann','Pohlmann','Pärusomandi kinnistus; sama kirje.','EAA.2840.1.9449'),
 e('1858-07-18','owner','Gregor von Nasacken','Nasacken','08.03.1858 Loodna ja Kääsla ost.','EAA.2486.1.1321'),
 e('1882-11-16','owner','Gregor von Nasacken','Nasacken','Roman loobus osast ja Gregor sai ainuomanikuks.','EAA.2840.1.9449'),
 e('1887-06-12','partial','Karl Ferdinand Johann von Mohrenschildt','Mohrenschildt','Ostis talukoha Soinitz Urge (45 tessatiini) liitmiseks Loodnaga; ei ole kogu mõisa ostu tõend.','EAA.2486.1.1321')
];
const joined=[
 e('1900-05-19','owner','von Mohrenschildti pärijad','Mohrenschildt','08.02.1899 kohtumäärus; Loodna, Luiste ja Kääsla pärimine.','EAA.2840.1.720','loodna'),
 e('1905-12-02','owner','von Mohrenschildti pärijad','Mohrenschildt','12.09.1905 ema mõttelise osa pärimine.','EAA.2840.1.725','loodna'),
 e('1911-04-22','owner','August Grimm','Grimm','10.03.1911 kolme mõisa ost.','EAA.2840.1.731','loodna'),
 e('1912-06-28','owner','Walter Karl Nikolai von Mohrenschildt','Mohrenschildt','22.06.1912 kolme mõisa ost.','EAA.2840.1.732','loodna'),
 e('1913-11-07','owner','Ferdinand von Mohrenschildt ja Margaretha von Wetter-Rosenthal','Mohrenschildt / Wetter-Rosenthal','06.06.1913 pärimisleping võrdses osas, kolm mõisa.','EAA.2840.1.733','loodna'),
 e('1914-03-14','joint','Ferdinand von Mohrenschildt ja Margaretha von Wetter-Rosenthal','Mohrenschildt / Wetter-Rosenthal','Kolm kinnistut liideti nr 359 alla; registris ka hilisem teade Kääsla eraldumisest. Eraldi kruntide omandipiirid teadmata.','','joint'),
 reform('joint','Ühise kinnistu nr 359 tehing, mitte kõigi varem müüdud talude võõrandamise tõend.')
];
const histories={
 'Leevre':{source:'leevre',events:leevre},
 'Maidla':{source:'maidla',events:maidla},
 'Tolli':{source:'tolli',events:tolli},
 'Koluvere':{source:'koluvere',events:koluvere},
 'Suur-Kullamaa':{source:'suur',events:suur},
 'Kullamaa kirikumõis':{source:'church',events:[reform('church')]},
 'Loodna':{source:'loodna',events:[...loodna,...joined]},
 'Luiste':{source:'joint',events:joined},
 // Official manor register says Goldenbeck formed from Suur- and Väike-Kullamaa;
 // neither prior estate is automatically identical to the WFS Goldenbeck geometry.
 'Kullamaa':{source:'vaike',comparison:true,events:vaike}
};
for(const history of Object.values(histories))history.events=history.events.map(x=>({...x,source:x.source||history.source})).sort((a,b)=>a.date.localeCompare(b.date));
window.LAND_OWNERSHIP={registry,histories};
})();
