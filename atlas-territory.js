/* Maavaldused ja rahvastik ajas — unified map-first atlas controller.
   Combines official WFS manor/admin geometries (LAND_TERRITORY),
   Rahvusarhiivi Kinnistute register chronology (LAND_OWNERSHIP),
   archival observations & deceased person links (LAND_ATLAS),
   and Maa-amet TMS/WMS layers (kaart, foto, vreljeef, kk1940). */
(function(){
'use strict';

const $=id=>document.getElementById(id);
const D=window.LAND_TERRITORY, A=window.LAND_ATLAS;
const O=window.LAND_OWNERSHIP||{registry:{},histories:{}};
const registry=O.registry||{}, histories=O.histories||{};

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,caption)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(caption)+'</a>';

if(!D||!A){
 const al=$('t-alert');
 if(al){al.hidden=false;al.textContent='Kaardiandmed ei laaditud. Allikakirjed on eraldi lehel.';}
 return;
}

// DOM handles
const stage=$('at-stage');
const slider=$('t-slider'), ref=$('t-reference'), parcels=$('t-parcels'), markers=$('t-markers'), labels=$('t-labels');
const ownerColor=$('t-owner-color'), raster=$('t-raster'), opacityEl=$('t-opacity'), opacityOut=$('t-opacity-out');
const basemapEl=$('t-basemap'), search=$('t-search'), searchDrop=$('t-search-results');
const sheet=$('t-sheet'), sheetToggle=$('t-sheet-toggle'), sheetClose=$('t-sheet-close'), sheetBack=$('t-back'), sheetKicker=$('t-sheet-kicker');
const playBtn=$('t-play'), fsBtn=$('t-fs'), layersMenu=$('t-layers-menu');
const detailRoot=$('territory-detail');
const modeButtons=[...document.querySelectorAll('[data-mode]')];
const chapterButtons=[...document.querySelectorAll('[data-year]')];

// Preserve permanent overview DOM nodes alongside a dedicated detail wrapper
const overviewWrap=document.createElement('div');
overviewWrap.id='t-overview-wrap';
while(detailRoot.firstChild)overviewWrap.append(detailRoot.firstChild);
const detailWrap=document.createElement('div');
detailWrap.id='t-detail-wrap';
detailWrap.hidden=true;
detailRoot.append(overviewWrap,detailWrap);

// Source metadata
const service=D.source;
const catalog='https://geoportaal.maaruum.ee/index.php?fatlayerid=ma_aj_haldus1917_moisamaa&lang_id=1&page_id=912&plugin_act=getfatlayerid';
const memoir='https://digikogu.taltech.ee/en/Download/11ed9402-ece1-4d90-b8c6-382b1fa2bbc2#page=6';
const sources={
 sipa:['Rahvusarhiivi fondiloend EAA.1338 (fondi ajalookirjeldus)','https://www.eha.ee/fondiloend/frames/fond_prop.php?id=3104'],
 tolli:['Eesti mõisaportaal · Tolli mõis','https://www.mois.ee/laane/tolli.shtml'],
 koluvere:['Koluvere lossi ajalookäsitlus','https://www.koluvere.com/buxhoevedenid-koluveres.html'],
 meose:['Endel Ristheina lapsepõlve- ja noorusmälestused, lk 5–6',memoir],
 iga:['Endel Ristheina lapsepõlve- ja noorusmälestused, lk 5–6',memoir]
};
const regUrl=k=>registry[k]?'https://www.ra.ee/kinnistud/kinnistud/view?id='+registry[k][0]:'https://www.ra.ee/kinnistud/';
const regName=k=>registry[k]?registry[k][1]:k;

// Historical unit aliases (for browsing earlier records without conflating boundaries)
const groupAliases={
 'Kullamaa':['Kullamaa','Väike-Kullamaa'],
 'Koluvere':['Koluvere','Laukna'],
 'Kalju-Leila':['Kalju-Leila','Laukna']
};
// Fallback secondary-source timelines for estates not yet covered by Kinnistute register
const ownershipFallback={
 'Sipa':[
  {from:1617,to:1815,owner:'von Fersen',group:'Fersen',event:'1617 ost / omandamine; fondiloendi järgi Ferseni järglastel kuni 1816',source:'sipa'},
  {from:1816,to:1890,owner:'von Rosenthal',group:'Rosenthal',event:'1816 Gustav von Rosenthal, hiljem Heinrich',source:'sipa'},
  {from:1891,to:1918,owner:'Ernst von Wetter-Rosenthal',group:'Wetter-Rosenthal',event:'1891 kinge, 1919 võõrandamine',source:'sipa'}
 ],
 'Tolli':[{from:1917,to:1918,owner:'von Stackelberg',group:'Stackelberg',event:'Mõisaportaal: 20. saj algul Stackelbergid, 1919 võõrandamine',source:'tolli'}],
 'Koluvere':[{from:1797,to:1918,owner:'von Buxhoeveden',group:'Buxhoeveden',event:'1797 omandamine; 1919 võõrandamine lossi ajalookäsitluse järgi',source:'koluvere'}]
};
const parcelEvidence={
 meuse:{heading:'Grenzsteinide perekond',role:'Varasem ost perekonnamälestuste järgi',text:'Endel Risthein meenutab, et tema vanavanemad Joann ja Elisabeth Grenzstein ostsid Laukna Meose talu 1880. aastatel. Kaardi Meuse nimekuju samastus on tõenäoline. Mälestustes mainitud 40 ha ei võrdu kaardil jälgitud ühe maatüki pindalaga; 1930–1944 omanik pole kinnistamisaktiga kontrollitud.',source:'meose',people:[]},
 iganomme:{heading:'Monopite perekond',role:'Varasem ost perekonnamälestuste järgi',text:'Endel Ristheina mälestustes on tema ema Liisa Monop (1903–1945) sünnikoduks Iganõmme; vanemad ostsid talu Leevre mõisa maade jagamisel. Täpne ostuaeg, ostjate nimed ja hilisema A10 omanik vajavad kinnistusraamatu kontrolli.',source:'iga',people:[{id:'s61',name:'Liisa Monop (1903–1945)'}]}
};

const roleLabels={
 owner:'Omanik',pledge:'Pant',grant:'Läänistus / anne',partial:'Osaline maa',
 possession:'Eluaegne valdus',state:'Riigitehing',joint:'Ühiskinnistu',note:'Teade'
};
const roleClasses={owner:'owner',pledge:'pledge',state:'state',possession:'possession'};
const kindNames={owner:'Mõisa omand / valdus',claim:'Vaidlus või nõue',holding:'Talupidamine',parcel:'Krundiplaan',population:'Rahvastikukanne'};

// Event helpers for LAND_OWNERSHIP
const evYear=e=>Number(String(e.date).slice(0,4));
const dateLabel=e=>e.date.length===10?e.date.slice(8,10)+'.'+e.date.slice(5,7)+'.'+e.date.slice(0,4):String(e.date);
const historyFor=name=>histories[name]||null;
const registryAt=(name,y)=>{
 const h=historyFor(name);if(!h)return null;
 let last=null;for(const ev of h.events)if(evYear(ev)<=y)last=ev;return last;
};
const fallbackAt=(name,y)=>!historyFor(name)?(ownershipFallback[name]||[]).find(o=>y>=o.from&&y<=o.to)||null:null;

// Build documented 1919 reform set (Sipa + 7 Kinnistute register estates, excluding comparison-only Kullamaa/Goldenbeck)
const reform=new Set(['Sipa']);
for(const [name,h] of Object.entries(histories)){
 if(!h.comparison&&h.events.some(ev=>String(ev.date).startsWith('1919')&&ev.role==='state'))reform.add(name);
}
const distinctRegEvents=new Set(Object.values(histories).flatMap(h=>h.events.map(ev=>ev.source+'|'+ev.date+'|'+ev.subject))).size;

// Sorted timeline years from all three datasets
const famYears=(window.LAND_FAMILY?.stops||[]).map(q=>q.y);
const years=[...new Set(
 A.records.map(r=>r.year)
  .concat(Object.values(histories).flatMap(h=>h.events.map(evYear)))
  .concat([1617,1816,1891,1916,1917,1919,1922,1926,1936,1938,1959,1989,2026],famYears)
)].sort((a,b)=>a-b);
const populationYears=[...new Set(A.records.filter(r=>Boolean(r.population)).map(r=>r.year))].sort((a,b)=>a-b);
const playbackYears=[1456,1582,1686,1706,1712,1732,1782,1866,1917,1919,1922,1936,1959,1989,2026];

// Curated harmonious cartographic color palettes
const manorPalette=['#d5b988','#a7c6b5','#a9c0d8','#dfb0a1','#cad3a2','#c3bdd8','#b7cad8','#d5c5ab','#b5cdcb','#d0b7a8','#dfd19f','#b8c8a6','#d1b4bd','#b2bfc6'];
const ownerColorsMap={
 'Buxhoeveden':'#7ea7c9',
 'Mohrenschildt':'#9dc29b',
 'Mohrenschildt / Wetter-Rosenthal':'#89b99c',
 'Wetter-Rosenthal':'#89b99c',
 'Rosenthal':'#b2cb9f',
 'Stackelberg':'#d99f84',
 'Sivers':'#c98aa8',
 'Fersen':'#c9bd80',
 'Maydell':'#d9be7f',
 'Baranoff':'#8cbdb8',
 'Berg':'#c9a68b',
 'Lode':'#a6a0c9',
 'Orlov':'#d6aa95',
 'Toll':'#d99382',
 'Huene':'#88b5a6',
 'Lilienfeld':'#c4b27e',
 'Lieven':'#b5a5c9',
 'Treiden':'#9ab8cc',
 'Wrangel':'#8ca6c9',
 'Wrangell':'#8ca6c9',
 'Stenbock':'#b8b5d4',
 'Pohlmann':'#c7ad94',
 'Nasacken':'#9eb89b',
 'Grimm':'#cfb884',
 'Doni pank':'#a5b0ba',
 'Rudnitski-Sipaillo':'#d19a9a',
 'riik':'#5c8db8',
 'kirik':'#8f6ba8'
};
const fallbackOwnerPalette=['#8db5a0','#d4a37f','#93aecf','#d9c177','#b798bd','#7fb6b6','#b8c28c','#d9a09f','#8eaec9','#c4af96'];
const extraOwnerGroups=[...new Set(Object.values(histories).flatMap(h=>h.events.map(e=>e.group)).filter(Boolean))].sort();
function groupColor(g){
 if(!g)return '#d8d5cb';
 if(ownerColorsMap[g])return ownerColorsMap[g];
 const i=extraOwnerGroups.indexOf(g);
 return i<0?'#d8d5cb':fallbackOwnerPalette[i%fallbackOwnerPalette.length];
}

const focusNames=new Set(['Koluvere','Kalju-Leila','Maidla','Leevre','Käända','Sooniste','Luiste','Tolli','Teenuse','Sipa','Kullamaa','Kullamaa kirikumõis','Vaikna','Loodna','Märjamaa']);
const farmColors=['#ecc56d','#a7cc9b','#bfb0da','#9cc6d6','#e3aa98','#d5cf9c','#95c5b8','#d8b896','#d0b2cb','#adbfd9'];

// State
let map=null, base=null, cad=null, areasLayer=null, farmsLayer=null, obsLayer=null, labelLayer=null;
let selected=null, selectable=[], currentObs=[], vectorById=new Map();
let year=1917, mode='manor', highlightGroup=null, sheetOpen=true;
let failedBase=false, failedCad=false, loadingCad=false, currentBase='kaart', playTimer=null;

const manorFeatures=D.snapshots[1917];
const manorColors={}; manorFeatures.forEach((f,i)=>{manorColors[f.properties.name]=manorPalette[i%manorPalette.length];});

const isFarmYear=()=>year>=1930&&year<=1944;
const isReform=f=>year===1919&&reform.has(f.properties.name);
const parcelName=f=>f.properties.name+(f.properties.name!==f.properties.number?' '+f.properties.number:'');
const farmColor=f=>farmColors[D.parcels.indexOf(f)%farmColors.length]||'#e3c28d';

function ownerInfoAt(name){
 const reg=registryAt(name,year);
 if(reg)return {group:reg.group||'',label:reg.subject,role:roleLabels[reg.role]||reg.role,date:dateLabel(reg),isRegistry:true,ev:reg};
 const fb=fallbackAt(name,year);
 if(fb)return {group:fb.group||fb.owner,label:fb.owner,role:'Sekundaarallikas',date:String(fb.from),isRegistry:false,fb};
 return null;
}

function kindTitle(){
 if(mode==='population')return 'Rahvastiku teated';
 if(year===1917)return 'Mõisamaad ja kinnisturegister';
 if(year===1919)return 'Maareformi teated';
 if(isFarmYear())return 'Talukrundid 1930–1944';
 if(D.snapshots[year])return 'Halduspiirid · võrdlus';
 return 'Kinnistute ja allikate ajastu';
}

function recordMatchesMode(r){
 if(mode==='all')return true;
 if(mode==='manor')return r.kind==='owner'||r.kind==='claim';
 if(mode==='farm')return r.kind==='holding'||r.kind==='parcel'||r.kind==='claim';
 if(mode==='population')return Boolean(r.population);
 return true;
}
function obsColor(r){
 if(mode==='population'||r.kind==='population')return '#a62639';
 if(r.kind==='claim')return '#a35d2c';
 if(r.kind==='owner')return '#235789';
 return '#2d6a4f';
}
function obsShape(r){
 if(mode==='population'||r.kind==='population')return 'pill';
 if(r.kind==='owner')return 'square';
 if(r.kind==='claim')return 'diamond';
 return '';
}
function obsBadgeText(r){
 const p=r.population||'';
 if(!p)return r.kind==='owner'?'M':r.kind==='claim'?'!':'T';
 if(/tühja/i.test(p))return 'tühi';
 const m=/^(\d+)/.exec(p);
 if(m)return /surnud/i.test(p)?m[1]+'†':m[1];
 return 'R';
}
function obsShortSub(r){
 if(mode==='population'&&r.population)return r.population;
 return r.owner||r.actor||r.holder||r.population||r.area||r.holdings||r.group;
}
function relatedRecords(name){
 const groups=groupAliases[name]||[name];
 return A.records.filter(r=>groups.includes(r.group)).sort((a,b)=>a.year-b.year);
}

function areaStyle(f,rowMode){
 const p=f.properties;
 if(rowMode==='parcel')return {color:'#57442a',weight:1.75,fillColor:farmColor(f),fillOpacity:.70,opacity:.96};
 if(rowMode==='administrative')return {color:'#556870',weight:1.9,fillColor:'#b7c8d1',fillOpacity:.11,opacity:.85};
 if(rowMode==='reform'){
  const hit=isReform(f);
  return {color:hit?'#15598d':'#7b7d79',weight:hit?2.2:1.2,dashArray:hit?'':'4 4',fillColor:hit?'#6ea7d1':'#d8dad6',fillOpacity:hit?.56:.20,opacity:.92};
 }
 const useOwner=Boolean(ownerColor?.checked);
 const info=ownerInfoAt(p.name);
 const matchesHL=highlightGroup&&(info?.group===highlightGroup||(highlightGroup==='kirik'&&p.kind==='Kirikumõis'));
 const dimmed=highlightGroup&&!matchesHL;

 if(rowMode==='reference'){
  const hasInfo=useOwner&&year<=1917&&Boolean(info||p.kind==='Kirikumõis');
  const fc=hasInfo?(p.kind==='Kirikumõis'&&!info?'#8f6ba8':groupColor(info?.group)):(manorColors[p.name]||'#d5cfc3');
  return {
   color:matchesHL?'#992b31':'#4c5250',
   weight:matchesHL?2.6:1.7,
   dashArray:'5 4',
   fill:year>1917||hasInfo,
   fillColor:fc,
   fillOpacity:dimmed?.06:matchesHL?.58:hasInfo?.38:(year>1917?.12:.06),
   opacity:dimmed?.45:.86
  };
 }
 if(p.kind==='Kirikumõis')return {color:matchesHL?'#992b31':'#5e3478',weight:matchesHL?2.8:2.2,fillColor:'#9b76b5',fillOpacity:dimmed?.16:.68,opacity:.95};
 if(p.kind==='Riigimõis'||p.kind==='Kroonumõis')return {color:matchesHL?'#992b31':'#154f81',weight:matchesHL?2.8:2.2,fillColor:'#6ca1cc',fillOpacity:dimmed?.16:.68,opacity:.95};
 if(useOwner){
  const fc=info?groupColor(info.group):'#d8d5cb';
  return {
   color:matchesHL?'#992b31':info?'#3f4b46':'#8e918a',
   weight:matchesHL?2.7:info?1.9:1.15,
   fillColor:fc,
   fillOpacity:dimmed?.14:info?.64:.26,
   opacity:dimmed?.55:.95
  };
 }
 return {color:'#46544c',weight:1.8,fillColor:manorColors[p.name]||'#cfceaa',fillOpacity:.60,opacity:.95};
}

function activeRows(){
 let rows=[];
 if(year===1917||year===1919)rows=manorFeatures.map(f=>({f,mode:year===1917?'manor':'reform'}));
 else {
  const snapshot=D.snapshots[year];
  if(snapshot&&year!==1917)rows.push(...snapshot.map(f=>({f,mode:'administrative'})));
  if(ref.checked)rows.push(...manorFeatures.map(f=>({f,mode:'reference'})));
 }
 if(parcels.checked)rows.unshift(...D.parcels.map(f=>({f,mode:'parcel'})));
 return rows;
}
function rowTitle(row){return row.kind==='observation'?row.r.title:row.mode==='parcel'?parcelName(row.f):row.f.properties.name;}
function rowSub(row){
 if(row.kind==='observation'){
  const r=row.r;
  return r.year+' · '+(r.site?A.sites[r.site].name:'Asukoht täpsustamata')+' · '+obsShortSub(r);
 }
 const p=row.f.properties;
 if(row.mode==='parcel')return '1930–1944 · '+(parcelEvidence[p.id]?parcelEvidence[p.id].heading+' (varasem teade)':'omanik kontrollimata');
 if(row.mode==='administrative')return p.kind+' · halduspiir';
 if(row.mode==='reform')return isReform(row.f)?'Riigistamine dokumenteeritud':'Riigistamine siin kontrollimata';
 const info=ownerInfoAt(p.name);
 if(row.mode==='reference')return info?'1917 võrdlus · '+info.label+' ('+info.role+')':'1917 võrdluspiir';
 return info?info.label+' · '+info.role:(p.kind==='Kirikumõis'?'Kirikumõis':p.kind+' · teade puudub');
}

function stopPlay(){
 if(playTimer){clearInterval(playTimer);playTimer=null;}
 if(playBtn){playBtn.classList.remove('on');playBtn.setAttribute('aria-label','Esita ajajoon');}
}
function togglePlay(){
 if(playTimer){stopPlay();return;}
 const seq=mode==='population'?populationYears:playbackYears;
 const curIdx=seq.findIndex(y=>y>=year);
 let idx=curIdx<0||curIdx===seq.length-1?0:curIdx+1;
 playBtn.classList.add('on');playBtn.setAttribute('aria-label','Peata ajajoon');
 changeYear(seq[idx],seq[idx]===1936);
 playTimer=setInterval(()=>{
  idx++;
  if(idx>=seq.length){stopPlay();return;}
  changeYear(seq[idx],seq[idx]===1936);
 },2200);
}

function setSheetOpen(open){
 sheetOpen=Boolean(open);
 if(sheet)sheet.dataset.collapsed=String(!sheetOpen);
 if(sheetToggle)sheetToggle.setAttribute('aria-pressed',String(sheetOpen));
}

function updateSliderProgress(){
 const max=Number(slider.max)||1, val=Number(slider.value)||0;
 slider.style.setProperty('--val',(val/max*100).toFixed(2)+'%');
}

function updateControls(){
 $('t-year').textContent=year;
 $('t-year-kind').textContent=kindTitle();
 slider.setAttribute('aria-valuetext',year+' · '+kindTitle());
 updateSliderProgress();
 $('t-prev').disabled=Number(slider.value)===0;
 $('t-next').disabled=Number(slider.value)===years.length-1;
 ref.disabled=year===1917||year===1919;
 ownerColor.disabled=year>1917;
 raster.disabled=!parcels.checked||!map;
 opacityEl.disabled=!parcels.checked||!raster.checked||!map;
 if(opacityOut)opacityOut.textContent=opacityEl.value+'%';
 for(const b of chapterButtons)b.setAttribute('aria-pressed',String(Number(b.dataset.year)===year));
 for(const b of modeButtons)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));

 let noteTxt=year===1917?'Värv näitab viimast kinnisturegistri või allikateate osapoolt (ei tõenda katkematut omandit). Klõpsa mõisal, et avada kogu tehingukronoloogia.'
 :year===1919?'Sinine tähistab kaheksat mõisat, mille kohta on dokumenteeritud 1919. a riigistamine (1917 võrdluspiiridel).'
 :isFarmYear()?'1930–1944 katastrikaardi kohalt jälgitud 16 ligikaudset talukrunti. Klõpsa krundil või võrdle aerofotoga menüüst „Kihid“.'
 :D.snapshots[year]?'Ametlik haldusjaotus ('+year+'). Vallad ja külanõukogud ei ole omandipiirid; katkendjoon on 1917. a võrdluspiir.'
 :'Varasemad omandipiirid ei ole digiteeritud. 1917. a katkendjoon on üksnes võrdluseks; vali mõis või allikamärk.';
 if(mode==='population')noteTxt='Rahvastikuteated on eraldi mõõdikud (surmade arv, peremeeste arv, majapidamise isikud) ega ole omavahel summeeritavad.';
 if(highlightGroup)noteTxt='Esile tõstetud: '+highlightGroup+'. Klõpsa legendis uuesti, et filter eemaldada.';
 $('t-note').textContent=noteTxt;
}

function updateStats(){
 const el=$('t-overview-stats');if(!el)return;
 let items=[];
 if(mode==='population'){
  const rTolli=currentObs.find(r=>r.id==='tolli1712');
  const rUbina=currentObs.find(r=>r.id==='ubina1712');
  if(year===1712&&rTolli&&rUbina){
   items=[['213†','Tolli surmad'],['8','Übina peremeest'],['tühi','Mätto küla']];
  }else if(year===1782){
   items=[['3','Talu väljavõttes'],['5–6','Isikut peres*'],['1782','Hingeloend']];
  }else{
   items=[[String(currentObs.length),'Rahvastikukirjet'],[String(populationYears.length),'Allikaaastat'],[String(year),'Valitud aasta']];
  }
 }else if(isFarmYear()){
  items=[[String(D.parcels.length),'Talukrundi jälge'],[String(currentObs.length),'Allikakirjet'],['kk1940','Katastrikaart']];
 }else if(year===1919){
  items=[[String(reform.size),'Riigistatud mõisat'],[String(manorFeatures.length),'Võrdlusala'],['1919','Maaseadus']];
 }else if(year===1917){
  items=[[String(manorFeatures.length),'Mõisamaad'],[String(Object.keys(registry).length),'Kinnisturegistrit'],[String(distinctRegEvents),'Sündmust']];
 }else{
  const docCount=manorFeatures.filter(f=>Boolean(ownerInfoAt(f.properties.name))).length;
  items=[[String(docCount),'Dokumenteeritud mõisat'],[String(currentObs.length),'Aasta allikakirjet'],[String(year),'Valitud aasta']];
 }
 el.innerHTML=items.map(([v,lbl])=>'<div class="at-stat"><b>'+esc(v)+'</b><span>'+esc(lbl)+'</span></div>').join('');

 const popBar=$('t-pop-bar');
 if(popBar){
  if(mode==='population'){
   popBar.hidden=false;
   popBar.innerHTML=populationYears.map(py=>'<button type="button" data-pop-y="'+py+'" aria-pressed="'+String(py===year)+'">'+py+(py===1712?' · katk':'')+'</button>').join('');
   for(const b of popBar.querySelectorAll('button'))b.onclick=()=>{stopPlay();changeYear(Number(b.dataset.popY),false);fitObservationBounds();};
  }else popBar.hidden=true;
 }
}

function updateLegend(){
 const el=$('t-legend');if(!el)return;
 const parts=[];
 if(year===1919){
  parts.push('<span class="at-key"><i class="at-swatch" style="--swatch:#6ea7d1"></i>Riigistamine dokumenteeritud (8)</span>');
  parts.push('<span class="at-key"><i class="at-swatch dashed" style="--swatch:#d8dad6"></i>Kontrollimata</span>');
 }else if(isFarmYear()){
  parts.push('<span class="at-key"><i class="at-swatch" style="--swatch:#ecc56d"></i>1930–1944 talukrunt</span>');
  if(ref.checked)parts.push('<span class="at-key"><i class="at-swatch dashed" style="--swatch:transparent"></i>1917 võrdluspiir</span>');
 }else if(ownerColor.checked&&year<=1917){
  const seen=new Map();
  for(const f of manorFeatures){
   const info=ownerInfoAt(f.properties.name);
   if(info?.group)seen.set(info.group,(seen.get(info.group)||0)+1);
   else if(f.properties.kind==='Kirikumõis')seen.set('kirik',(seen.get('kirik')||0)+1);
  }
  const sorted=[...seen.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'et'));
  for(const [grp,cnt] of sorted.slice(0,10)){
   const lbl=grp==='kirik'?'Kirikumõis':grp==='riik'?'Riik / kroonu':grp;
   const active=highlightGroup===grp;
   parts.push('<button type="button" class="at-key" data-grp="'+esc(grp)+'" aria-pressed="'+String(active)+'"><i class="at-swatch" style="--swatch:'+groupColor(grp)+'"></i>'+esc(lbl)+' ('+cnt+')</button>');
  }
  if(year<1917&&ref.checked)parts.push('<span class="at-key"><i class="at-swatch dashed" style="--swatch:transparent"></i>1917 võrdluspiir</span>');
 }else{
  if(D.snapshots[year]&&year!==1917)parts.push('<span class="at-key"><i class="at-swatch" style="--swatch:#b7c8d1"></i>Haldusüksus</span>');
  if(ref.checked&&year!==1917)parts.push('<span class="at-key"><i class="at-swatch dashed" style="--swatch:transparent"></i>1917 võrdluspiir</span>');
 }
 if(markers.checked&&currentObs.length){
  if(currentObs.some(r=>Boolean(r.population)&&(mode==='population'||r.kind==='population')))parts.push('<span class="at-key"><i class="at-swatch pin" style="--swatch:#a62639"></i>Rahvastik</span>');
  if(mode!=='population'&&currentObs.some(r=>r.kind==='owner'))parts.push('<span class="at-key"><i class="at-swatch pin square" style="--swatch:#235789"></i>Omanik / tehing</span>');
  if(mode!=='population'&&currentObs.some(r=>r.kind==='holding'||r.kind==='parcel'))parts.push('<span class="at-key"><i class="at-swatch pin" style="--swatch:#2d6a4f"></i>Talu / krunt</span>');
  if(mode!=='population'&&currentObs.some(r=>r.kind==='claim'))parts.push('<span class="at-key"><i class="at-swatch pin diamond" style="--swatch:#a35d2c"></i>Vaidlus</span>');
 }
 el.innerHTML=parts.join('');
 for(const btn of el.querySelectorAll('button[data-grp]')){
  btn.onclick=()=>{
   const g=btn.dataset.grp;
   highlightGroup=highlightGroup===g?null:g;
   restylingAll();updateControls();updateLegend();
   if(highlightGroup&&map){
    const matches=manorFeatures.filter(f=>{
     const info=ownerInfoAt(f.properties.name);
     return info?.group===highlightGroup||(highlightGroup==='kirik'&&f.properties.kind==='Kirikumõis');
    });
    if(matches.length===1){const item=vectorById.get(matches[0].properties.id);if(item)map.fitBounds(item.layer.getBounds(),fitOpts(9));}
    else if(matches.length>1&&window.L?.featureGroup){
     const fg=L.featureGroup(matches.map(f=>vectorById.get(f.properties.id)?.layer).filter(Boolean));
     map.fitBounds(fg.getBounds(),fitOpts(8.5));
    }
   }
  };
 }
}

function updateOverviewList(){
 const list=$('territory-list'), title=$('t-list-title');
 if(!list)return;
 list.replaceChildren();

 if(year===1919){
  title.textContent='Dokumenteeritud riigistamised ('+reform.size+')';
  const rRows=selectable.filter(r=>r.mode==='reform'&&isReform(r.f)).sort((a,b)=>a.f.properties.name.localeCompare(b.f.properties.name,'et'));
  for(const row of rRows){
   const p=row.f.properties, b=document.createElement('button');
   b.type='button';b.className='at-list-item';b.dataset.id=p.id;
   b.innerHTML='<i class="at-swatch" style="--swatch:#6ea7d1"></i><span class="at-list-text"><b>'+esc(p.name)+'</b><small>Maaseaduse tehing 1919</small></span><span class="at-badge ref">1919</span>';
   b.onclick=()=>selectRow(row,true);
   list.append(b);
  }
  return;
 }

 if(isFarmYear()&&parcels.checked){
  title.textContent='Jälgitud talukrundid ('+D.parcels.length+')';
  for(const f of D.parcels){
   const row={f,mode:'parcel'}, p=f.properties, b=document.createElement('button');
   b.type='button';b.className='at-list-item';b.dataset.id=p.id;
   const ev=parcelEvidence[p.id];
   b.innerHTML='<i class="at-swatch" style="--swatch:'+farmColor(f)+'"></i><span class="at-list-text"><b>'+esc(parcelName(f))+'</b><small>'+esc(ev?ev.heading+' (varasem teade)':'1930–1944 kontuur')+'</small></span>';
   b.onclick=()=>selectRow(row,true);
   list.append(b);
  }
  return;
 }

 if(currentObs.length){
  title.textContent=year+' · allikakirjed ('+currentObs.length+')';
  for(const r of currentObs){
   const b=document.createElement('button');
   b.type='button';b.className='at-list-item';b.dataset.obs=r.id;b.dataset.kind='observation';
   const clr=obsColor(r), shp=obsShape(r)==='square'?' square':obsShape(r)==='diamond'?' diamond':'';
   const badge=r.population?'<span class="at-badge pop">'+esc(obsBadgeText(r))+'</span>':'';
   b.innerHTML='<i class="at-swatch pin'+shp+'" style="--swatch:'+clr+'"></i><span class="at-list-text"><b>'+esc(r.title)+'</b><small>'+esc(r.site?A.sites[r.site].name:'Asukoht täpsustamata')+' · '+esc(obsShortSub(r))+'</small></span>'+badge;
   b.onclick=()=>selectRow({kind:'observation',r,site:r.site},Boolean(r.site));
   list.append(b);
  }
  return;
 }

 title.textContent='Kinnisturegistriga mõisad';
 const docRows=selectable
  .filter(r=>r.mode!=='parcel'&&r.mode!=='administrative')
  .filter(r=>historyFor(r.f.properties.name)||fallbackAt(r.f.properties.name)||relatedRecords(r.f.properties.name).length)
  .sort((a,b)=>{
   const ha=historyFor(a.f.properties.name)?0:1, hb=historyFor(b.f.properties.name)?0:1;
   if(ha!==hb)return ha-hb;
   return a.f.properties.name.localeCompare(b.f.properties.name,'et');
  });
 for(const row of docRows){
  const p=row.f.properties, h=historyFor(p.name), info=ownerInfoAt(p.name), b=document.createElement('button');
  b.type='button';b.className='at-list-item';b.dataset.id=p.id;
  const st=areaStyle(row.f,row.mode);
  const badge=h?'<span class="at-badge">'+h.events.length+' sündm.</span>':relatedRecords(p.name).length?'<span class="at-badge">'+relatedRecords(p.name).length+' kirjet</span>':'';
  b.innerHTML='<i class="at-swatch'+(row.mode==='reference'?' dashed':'')+'" style="--swatch:'+esc(st.fillColor||'#ccc')+'"></i><span class="at-list-text"><b>'+esc(p.name)+'</b><small>'+esc(info?info.label:'Kinnisturegister / allikad')+'</small></span>'+badge;
  b.onclick=()=>selectRow(row,true);
  list.append(b);
 }
}

function peopleLinksHtml(people){
 if(!Array.isArray(people)||!people.length)return '';
 return '<div class="at-people" aria-label="Seotud isikulehed">'+people.map(p=>'<a href="inimene.html?id='+esc(p.id)+'">'+esc(p.name)+' →</a>').join('')+'</div>';
}
function confPill(label){
 const c=label==='Tõestatud'?' proven':label==='Tõenäoline'?' likely':'';
 return '<span class="at-conf-pill'+c+'">'+esc(label)+'</span>';
}
function dlHtml(rows){return '<dl class="at-dl">'+rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>';}

function renderDetail(row){
 if(!row){
  overviewWrap.hidden=false;
  detailWrap.hidden=true;
  sheetBack.hidden=true;
  sheetKicker.hidden=false;
  sheetKicker.textContent=year+' · ülevaade';
  return;
 }
 overviewWrap.hidden=true;
 detailWrap.hidden=false;
 sheetBack.hidden=false;
 sheetKicker.hidden=true;
 setSheetOpen(true);

 if(row.kind==='observation'){
  const r=row.r, s=A.sources[r.source];
  let html='<h3>'+esc(r.title)+'</h3>';
  html+='<div class="at-meta-row">'+confPill(r.confidence)+'<span class="at-role-pill">'+esc(kindNames[r.kind]||r.kind)+'</span></div>';
  if(r.population)html+='<div class="at-pop-banner"><strong>'+esc(r.population)+'</strong><span>'+esc(r.populationNote||'')+'</span></div>';
  const rows=[['Allika aasta',r.year],['Piirkond',r.group]];
  if(r.owner)rows.push(['Omanik / ostja',r.owner]);
  if(r.actor)rows.push([r.role||'Dokumendis nimetatud',r.actor]);
  if(r.holder)rows.push(['Peremees / loendis',r.holder]);
  if(r.area)rows.push(['Maaarvestus / pindala',r.area]);
  if(r.holdings)rows.push(['Talude arv',r.holdings]);
  rows.push(['Kaardimärk',r.site?A.sites[r.site].name:'Asukoht täpsustamata']);
  html+=dlHtml(rows)+peopleLinksHtml(r.people)+'<p>'+esc(r.text)+'</p>';
  html+='<div class="at-detail-actions">'+(map&&r.site?'<button type="button" id="t-focus">Suurenda kaardil</button>':'')+(s?link(s[1],'Allikas: '+s[0]):'')+'</div>';
  const others=A.records.filter(x=>x.group===r.group&&x.year!==r.year&&recordMatchesMode(x))
   .sort((a,b)=>Math.abs(a.year-r.year)-Math.abs(b.year-r.year)||a.year-b.year).slice(0,5).sort((a,b)=>a.year-b.year);
  if(others.length){
   html+='<h4>'+esc(r.group)+' · teised allikaaastad</h4><div class="at-hist-btns">'+others.map(x=>'<button type="button" data-jump-year="'+x.year+'" data-jump-rec="'+esc(x.id)+'"><b>'+x.year+'</b><span>'+esc(x.title)+'</span></button>').join('')+'</div>';
  }
  detailWrap.innerHTML=html;
  const fBtn=$('t-focus');if(fBtn)fBtn.onclick=()=>map.setView(A.sites[r.site].ne,r.kind==='parcel'?10:9);
  for(const jb of detailWrap.querySelectorAll('[data-jump-year]'))jb.onclick=()=>{stopPlay();changeYear(Number(jb.dataset.jumpYear),false,jb.dataset.jumpRec);};
  return;
 }

 const p=row.f.properties;
 let html='<h3>'+esc(rowTitle(row))+'</h3>';

 if(row.mode==='parcel'){
  const e=parcelEvidence[p.id];
  const rel=A.records.find(r=>r.id===p.related), src=A.sources[p.source];
  html+='<div class="at-meta-row">'+confPill('Tõenäoline')+'<span class="at-role-pill">1930–1944 talukrunt</span></div>';
  html+=dlHtml([['Krunditähis',p.number],['Geomeetria','Käsitsi jälgitud (ligikaudne)'],['Juriidiline omanik','Kontrollimata kinnistusaktist']].concat(e?[['Varasem perekond',e.heading]]:[]));
  if(e)html+='<p><b>'+esc(e.role)+'.</b> '+esc(e.text)+'</p>'+peopleLinksHtml(e.people)+'<p class="at-note-txt">'+link(sources[e.source][1],sources[e.source][0])+'</p>';
  if(p.note)html+='<p class="at-note-txt">'+esc(p.note)+'</p>';
  if(rel)html+='<p class="at-note-txt"><b>Eraldi allikakirje ('+rel.year+'):</b> '+esc(rel.text)+'</p>'+(!e?.people?.length?peopleLinksHtml(rel.people):'');
  html+='<div class="at-detail-actions">'+(map?'<button type="button" id="t-focus">Suurenda krundile</button>':'')+(src?link(src[1],src[0]):'')+link('https://geoportaal.maaruum.ee/est/Teenused/WMS-teenused-p65.html','kk1940 WMS')+'</div>';
  detailWrap.innerHTML=html;
  const fBtn=$('t-focus');if(fBtn)fBtn.onclick=()=>focusRow(row);
  return;
 }

 if(row.mode==='administrative'){
  html+='<div class="at-meta-row"><span class="at-role-pill">'+esc(p.kind)+' · '+year+'</span></div>';
  html+='<p>See on haldusüksus, mitte maaomanik. Riigi, omavalitsuse ega eraomandi pindala selle põhjal ei määrata.</p>';
  html+='<div class="at-detail-actions">'+(map?'<button type="button" id="t-focus">Suurenda alale</button>':'')+link(service+'?SERVICE=WFS&REQUEST=GetCapabilities','Ametlik halduspiiride WFS')+'</div>';
  detailWrap.innerHTML=html;
  const fBtn=$('t-focus');if(fBtn)fBtn.onclick=()=>focusRow(row);
  return;
 }

 // Manor / reform / reference detail view with full Kinnistute register vertical timeline
 const h=historyFor(p.name), info=ownerInfoAt(p.name);
 const rows=[['Liik',p.kind]];
 if(p.german)rows.push(['Saksa nimi',p.german]);
 if(p.parish)rows.push(['Kihelkond',p.parish]);
 if(row.mode==='reform')rows.push(['1919 maareform',isReform(row.f)?'Riigistamine dokumenteeritud':'Siin kontrollimata']);
 else if(info)rows.push(['Viimane teade ≤ '+year,info.label+' ('+info.role+', '+info.date+')']);
 else rows.push(['Omanik ≤ '+year,'Teade puudub']);
 if(h)rows.push(['Kinnisturegister',regName(h.source)+(h.comparison?' · võrdlusallikas':'')]);

 html+='<div class="at-meta-row">'+confPill(info?'Tõenäoline':'Jälg ja oletus')+(row.mode==='reference'?'<span class="at-role-pill">1917 võrdluspiir</span>':'')+'</div>';
 html+=dlHtml(rows);
 if(row.mode==='reference')html+='<p class="at-note-txt"><b>NB!</b> 1917. aasta võrdluspiir ei tõenda '+year+'. aasta omandi täpset ulatust.</p>';
 if(h?.comparison)html+='<p class="at-note-txt">Kullamaa/Goldenbecki polügooni juures on Väike-Kullamaa nr 36 võrdlusallikas, mitte automaatne sama kinnistu tõend.</p>';
 html+='<div class="at-detail-actions">'+(map?'<button type="button" id="t-focus">Suurenda mõisale</button>':'')+(h?link(regUrl(h.source),'Kinnistute register ↗'):link(catalog,'Mõisamaa piirikiht ↗'))+'</div>';

 if(h){
  const activeEv=registryAt(p.name,year);
  html+='<h4>Kinnisturegistri kronoloogia ('+h.events.length+')</h4><div class="at-timeline">';
  for(const ev of h.events){
   const isAct=activeEv&&activeEv.date===ev.date&&activeEv.subject===ev.subject;
   const rCls=roleClasses[ev.role]||'';
   html+='<button type="button" class="at-tl-ev'+(isAct?' active':'')+'" data-ev-y="'+evYear(ev)+'">'+
    '<div class="at-tl-top"><time>'+esc(dateLabel(ev))+'</time><span class="at-role-pill '+rCls+'">'+esc(roleLabels[ev.role]||ev.role)+'</span></div>'+
    '<b>'+esc(ev.subject)+'</b>'+
    '<p>'+esc(ev.detail)+'</p>'+
    '<div class="at-tl-meta">'+(ev.ref?'<span>'+esc(ev.ref)+'</span>':'')+'<span>'+esc(regName(ev.source))+'</span></div>'+
   '</button>';
  }
  html+='</div>';
 }else if(fallbackAt(p.name,year)){
  const fb=fallbackAt(p.name,year), s=sources[fb.source];
  html+='<h4>Teadaolev omanditeade</h4><p><b>Tõenäoline.</b> '+esc(fb.event)+'</p><p class="at-note-txt">'+link(s[1],s[0])+'</p>';
 }

 const recs=relatedRecords(p.name);
 if(recs.length){
  html+='<h4>Seotud allikakirjed ('+recs.length+')</h4>';
  for(const r of recs.slice().sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year)).slice(0,6).sort((a,b)=>a.year-b.year)){
   const s=A.sources[r.source];
   const alias=r.group!==p.name?' <span class="at-badge alias">'+esc(r.group)+' · varasem üksus</span>':'';
   html+='<div class="at-rec-card"><b>'+r.year+' · '+esc(r.title)+alias+'</b><small>'+esc(r.confidence)+' · '+esc(r.population||r.owner||r.actor||r.holder||kindNames[r.kind])+'</small><p>'+esc(r.text)+'</p>'+peopleLinksHtml(r.people)+(s?'<small>'+link(s[1],s[0])+'</small>':'')+'</div>';
  }
 }

 detailWrap.innerHTML=html;
 const fBtn=$('t-focus');if(fBtn)fBtn.onclick=()=>focusRow(row);
 for(const eb of detailWrap.querySelectorAll('[data-ev-y]')){
  eb.onclick=()=>{stopPlay();const targetY=Number(eb.dataset.evY);changeYear(targetY,false,null,true);};
 }
}

function setStatus(){
 const msg=[];
 if(!map)msg.push('Kaardi kuvamine ei õnnestunud. Ava nimekiri kaardi all.');
 else if(failedBase)msg.push('Taustakaart ei laaditud täielikult; vektorpiirid jäävad nähtavale.');
 if(parcels.checked&&raster.checked&&map&&map.getZoom()<9)msg.push('Katastrikaarti näeb lähemalt — vajuta „Iganõmme ja Laukna“.');
 if(loadingCad&&parcels.checked&&raster.checked&&map&&map.getZoom()>=9)msg.push('Laen 1930–1944 katastrikaarti…');
 else if(failedCad&&parcels.checked&&raster.checked)msg.push('Katastrikaardi pilt ei laaditud täielikult; pilootkontuurid jäävad nähtavale.');
 $('t-alert').hidden=!msg.length;$('t-alert').textContent=msg.join(' ');
}

function updateRaster(){
 if(!map)return;
 const show=parcels.checked&&raster.checked&&map.getZoom()>=9;
 if(show&&!map.hasLayer(cad)){failedCad=false;loadingCad=true;cad.addTo(map);}
 if(!show&&map.hasLayer(cad)){map.removeLayer(cad);failedCad=false;loadingCad=false;}
 setStatus();
}

function restylingAll(){
 for(const {layer,row} of vectorById.values()){
  const st=areaStyle(row.f,row.mode);
  const isSel=selected?.kind!=='observation'&&selected?.f?.properties.id===row.f.properties.id;
  layer.setStyle(isSel?{...st,weight:st.weight+1.7,color:'#992b31'}:st);
 }
}

function refreshSelection(){
 restylingAll();
 for(const button of $('territory-list').querySelectorAll('button')){
  const isSel=button.dataset.obs?selected?.kind==='observation'&&selected.r.id===button.dataset.obs:selected?.kind!=='observation'&&button.dataset.id===selected?.f?.properties.id;
  button.setAttribute('aria-current',String(isSel));
 }
}

function selectRow(row,zoom=false){
 selected=row;
 renderDetail(row);
 refreshSelection();
 renderObsMarkers();
 if(zoom)focusRow(row);
}

function focusRow(row){
 if(!map||!row)return;
 if(row.kind==='observation'){
  if(row.r.site){
   if(mode==='population'&&map.panTo)map.panTo(A.sites[row.r.site].ne);
   else map.setView(A.sites[row.r.site].ne,row.r.kind==='parcel'?10:9);
  }
  return;
 }
 const item=vectorById.get(row.f.properties.id);
 if(item)map.fitBounds(item.layer.getBounds(),fitOpts(row.mode==='parcel'?11:9));
}

function renderObsMarkers(){
 if(!map||!obsLayer||!window.L?.divIcon||!window.L?.marker)return;
 obsLayer.clearLayers();
 if(!markers.checked||!currentObs.length)return;
 const sited=currentObs.filter(r=>r.site&&A.sites[r.site]);
 for(const siteId of new Set(sited.map(r=>r.site))){
  const rs=sited.filter(r=>r.site===siteId);
  const primary=rs.find(r=>selected?.kind==='observation'&&selected.r.id===r.id)||rs[0];
  const isSel=selected?.kind==='observation'&&rs.some(r=>r.id===selected.r.id);
  const badge=rs.length>1?rs.length:obsBadgeText(primary);
  const shp=rs.length>1?'pill':obsShape(primary);
  const clr=obsColor(primary);
  const siteName=A.sites[siteId].name;
  const labelText=mode==='population'&&primary.population?siteName+': '+primary.population:rs.length>1?siteName+' · '+rs.length+' kirjet':primary.title;
  const html='<span class="at-obs-pin '+shp+(isSel?' chosen':'')+'" style="--pin:'+clr+'">'+esc(badge)+'</span>';
  const icon=L.divIcon({className:'at-obs-wrap',html,iconSize:[0,0],iconAnchor:[0,0],tooltipAnchor:[0,-18]});
  L.marker(A.sites[siteId].ne,{pane:'territoryMarkers',icon,keyboard:true,title:labelText,alt:labelText,riseOnHover:true})
   .bindTooltip(esc(labelText),{permanent:mode==='population',direction:'top',className:'at-obs-label',opacity:.95})
   .on('click',()=>selectRow({kind:'observation',r:primary,site:siteId},false))
   .addTo(obsLayer);
 }
}

function updateLabels(){
 if(!map||!labelLayer)return;
 labelLayer.clearLayers();if(!labels.checked)return;
 const z=map.getZoom();
 const occupied=[];
 const priority=[...selectable].sort((a,b)=>(a.mode==='parcel'?0:a.mode==='manor'||a.mode==='reform'?1:a.mode==='administrative'?2:3)-(b.mode==='parcel'?0:b.mode==='manor'||b.mode==='reform'?1:b.mode==='administrative'?2:3)||((b.f.properties.area||0)-(a.f.properties.area||0)));
 for(const row of priority){
  const p=row.f.properties, isParcel=row.mode==='parcel';
  if(isParcel&&z<9)continue;
  if(!isParcel&&parcels.checked&&z>=9.5&&(row.mode==='reference'||row.mode==='manor'))continue;
  if(!isParcel&&z<8&&!focusNames.has(p.name)&&row.mode!=='administrative')continue;
  if(row.mode==='reference'&&isFarmYear()&&z>=9&&!focusNames.has(p.name))continue;
  const pos=L.latLng(p.label[1],p.label[0]);
  if(!map.getBounds().contains(pos))continue;
  const xy=map.latLngToContainerPoint(pos);
  const info=(row.mode==='manor'||row.mode==='reference')?ownerInfoAt(p.name):null;
  const sub=isParcel&&parcelEvidence[p.id]?parcelEvidence[p.id].heading:isReform(row.f)&&row.mode==='reform'?'Riigistamine 1919':info?.label?info.label.replace(/\s*\(.+\)/,'').replace(/^von\s+/i,'').split(/\s+/).slice(-2).join(' '):null;
  const showSub=z>=6.5&&sub;
  const name=rowTitle(row);
  const w=Math.min(185,Math.max(name.length*6.3,showSub?sub.length*5.2:0)+12), h=showSub?31:19;
  const box=[xy.x-w/2,xy.y-h/2,xy.x+w/2,xy.y+h/2];
  if(occupied.some(b=>!(box[2]+4<b[0]||box[0]-4>b[2]||box[3]+4<b[1]||box[1]-4>b[3])))continue;
  occupied.push(box);
  L.tooltip({permanent:true,direction:'center',className:'at-zone-label'+(isParcel?' small':''),opacity:.94,interactive:false,pane:'territoryLabels'})
   .setLatLng(pos).setContent(esc(name)+(showSub?'<small>'+esc(sub)+'</small>':'')).addTo(labelLayer);
 }
}

function draw(preferredObsId=null,keepSelected=false){
 selectable=activeRows();
 currentObs=A.records.filter(r=>r.year===year&&recordMatchesMode(r));
 const old=selected;
 if(preferredObsId){
  const r=currentObs.find(x=>x.id===preferredObsId);
  selected=r?{kind:'observation',r,site:r.site}:null;
 }else if(keepSelected&&old){
  if(old.kind==='observation'){const r=currentObs.find(x=>x.id===old.r.id);selected=r?{kind:'observation',r,site:r.site}:null;}
  else selected=selectable.find(r=>r.f.properties.id===old.f.properties.id)||selectable.find(r=>r.f.properties.name===old.f.properties.name)||null;
 }else if(old?.kind!=='observation'&&old?.f){
  selected=selectable.find(r=>r.f.properties.id===old.f.properties.id)||selectable.find(r=>r.f.properties.name===old.f.properties.name)||null;
 }else{
  selected=null;
 }

 vectorById.clear();
 if(map){
  areasLayer.clearLayers();farmsLayer.clearLayers();
  const sorted=[...selectable].sort((a,b)=>(a.mode==='reference'?1:a.mode==='parcel'?2:0)-(b.mode==='reference'?1:b.mode==='parcel'?2:0));
  for(const row of sorted){
   const isParcel=row.mode==='parcel';
   const layer=L.geoJSON(row.f,{
    pane:isParcel?'territoryParcels':row.mode==='reference'?'territoryReference':'territoryAreas',
    coordsToLatLng:c=>L.latLng(c[1],c[0]),
    style:()=>areaStyle(row.f,row.mode)
   });
   layer.on('click',()=>selectRow(row,false));
   layer.on('mouseover',()=>{
    const st=areaStyle(row.f,row.mode);
    layer.setStyle({...st,weight:st.weight+1.2,fillOpacity:Math.min(.88,(st.fillOpacity||.3)+.14)});
   });
   layer.on('mouseout',()=>{
    const st=areaStyle(row.f,row.mode);
    const isSel=selected?.kind!=='observation'&&selected?.f?.properties.id===row.f.properties.id;
    layer.setStyle(isSel?{...st,weight:st.weight+1.7,color:'#992b31'}:st);
   });
   layer.bindTooltip(esc(rowTitle(row))+' · '+esc(rowSub(row)),{sticky:true,direction:'top',className:'at-hover-tip'});
   layer.addTo(isParcel?farmsLayer:areasLayer);
   vectorById.set(row.f.properties.id,{layer,row});
  }
 }
 updateControls();updateStats();updateLegend();updateOverviewList();renderDetail(selected);refreshSelection();renderObsMarkers();updateLabels();updateRaster();setStatus();window.LAND_FAMILY?.year?.(year);
}

function fitOpts(maxZoom,padTop=82,padBottom=152){
 const isDesktopWide=typeof window!=='undefined'&&window.innerWidth>820;
 const rightPad=sheetOpen&&isDesktopWide?396:40;
 return {paddingTopLeft:[44,padTop],paddingBottomRight:[rightPad,padBottom],maxZoom};
}
function fitObservationBounds(){
 if(!map)return;
 const pts=currentObs.filter(r=>r.site&&A.sites[r.site]).map(r=>A.sites[r.site].ne);
 if(pts.length>1)map.fitBounds(L.latLngBounds(pts),fitOpts(8.5,112,165));
 else if(pts.length===1)map.fitBounds(L.latLngBounds([pts[0],pts[0]]),fitOpts(8.5,112,165));
 else goRegion();
}
function zoomToFarms(){if(map)map.fitBounds([[6530470,509000],[6533200,511800]],fitOpts(10,76,148));}
function zoomToTolliFarms(){if(map)map.fitBounds([[6521800,517000],[6524600,518700]],fitOpts(10,76,148));}
function zoomToTolli(){if(map)map.fitBounds([[6518200,513200],[6524200,519600]],fitOpts(9,76,148));}
function goRegion(){if(map)map.fitBounds([[6515200,500200],[6538800,522800]],fitOpts(7,70,136));}

function changeYear(y,zoomFarms=false,preferredObsId=null,keepSelected=false){
 const target=years.indexOf(Number(y));if(target<0)return;
 const oldFarm=isFarmYear();year=years[target];slider.value=String(target);
 if(!oldFarm&&isFarmYear())parcels.checked=true;
 if(oldFarm&&!isFarmYear())parcels.checked=false;
 if(oldFarm&&!isFarmYear()&&mode==='farm')mode='manor';
 draw(preferredObsId,keepSelected);
 if(zoomFarms&&map)zoomToFarms();
 else if(map&&!preferredObsId&&!keepSelected&&((oldFarm&&!isFarmYear())||(mode==='population'&&!isFarmYear())||(map.getZoom()>8.5&&!isFarmYear()))){
  if(mode==='population'&&currentObs.some(r=>r.site))fitObservationBounds();
  else goRegion();
 }
}

function setMode(nextMode){
 stopPlay();
 mode=nextMode;
 highlightGroup=null;
 selected=null;
 if(mode==='population'){
  parcels.checked=false;
  const hasPop=A.records.some(r=>r.year===year&&Boolean(r.population));
  if(!hasPop){changeYear(1712,false);fitObservationBounds();return;}
  draw();fitObservationBounds();return;
 }
 if(mode==='farm'){
  parcels.checked=true;
  if(!isFarmYear()){changeYear(1936,true);return;}
  draw();zoomToFarms();return;
 }
 if(mode==='manor'){
  parcels.checked=false;
  if(isFarmYear()){changeYear(1917,false);goRegion();return;}
  draw();if(map&&map.getZoom()>8.5)goRegion();return;
 }
 draw();
}

// Search dropdown across archival records, farm parcels, and 1917 manors (incl. Kinnistute register subjects)
function updateSearch(){
 const q=search.value.trim().toLocaleLowerCase('et');
 if(!q){searchDrop.hidden=true;searchDrop.replaceChildren();return;}
 const hitObs=A.records.filter(r=>{
  const ppl=(r.people||[]).map(p=>p.name).join(' ');
  return (r.title+' '+r.group+' '+(r.owner||'')+' '+(r.holder||'')+' '+(r.actor||'')+' '+(r.population||'')+' '+ppl).toLocaleLowerCase('et').includes(q);
 }).slice(0,6);
 const hitParcels=D.parcels.filter(f=>{
  const ev=parcelEvidence[f.properties.id];
  const ppl=(ev?.people||[]).map(p=>p.name).join(' ');
  return (parcelName(f)+' '+(ev?.heading||'')+' '+ppl).toLocaleLowerCase('et').includes(q);
 });
 const hitManors=manorFeatures.filter(f=>{
  const p=f.properties, h=historyFor(p.name);
  const subs=h?h.events.map(ev=>ev.subject+' '+ev.detail).join(' '):'';
  return (p.name+' '+(p.german||'')+' '+subs).toLocaleLowerCase('et').includes(q);
 }).slice(0,8);

 searchDrop.replaceChildren();
 if(!hitObs.length&&!hitParcels.length&&!hitManors.length){
  searchDrop.innerHTML='<p class="at-drop-empty">Vastet ei leitud. Proovi nt Tolli, Iganõmme, Buxhoeveden või Mohrenschildt.</p>';
  searchDrop.hidden=false;return;
 }
 const addSec=(lbl,arr,renderFn)=>{
  if(!arr.length)return;
  const h=document.createElement('p');h.className='at-drop-sec';h.textContent=lbl;searchDrop.append(h);
  for(const item of arr)searchDrop.append(renderFn(item));
 };
 addSec('Talukrundid (1930–1944)',hitParcels,f=>{
  const b=document.createElement('button');b.type='button';b.className='at-drop-item';
  b.innerHTML='<i class="at-swatch" style="--swatch:'+farmColor(f)+'"></i><span><b>'+esc(parcelName(f))+'</b><small>1930–1944 talukrunt</small></span>';
  b.onclick=()=>{searchDrop.hidden=true;search.value='';mode='farm';parcels.checked=true;changeYear(1936,false);selectRow({f,mode:'parcel'},true);};
  return b;
 });
 addSec('Mõisamaad ja kinnisturegister',hitManors,f=>{
  const p=f.properties, h=historyFor(p.name), b=document.createElement('button');
  b.type='button';b.className='at-drop-item';
  b.innerHTML='<i class="at-swatch" style="--swatch:'+groupColor(ownerInfoAt(p.name)?.group)+'"></i><span><b>'+esc(p.name)+'</b><small>'+esc((p.german?p.german+' · ':'')+(h?h.events.length+' registrisündmust':p.kind))+'</small></span>';
  b.onclick=()=>{
   searchDrop.hidden=true;search.value='';
   if(year>1919)changeYear(1917,false);
   const targetRow=selectable.find(r=>r.f?.properties.id===p.id)||{f,mode:'manor'};
   selectRow(targetRow,true);
  };
  return b;
 });
 addSec('Allikakirjed',hitObs,r=>{
  const b=document.createElement('button');b.type='button';b.className='at-drop-item';
  b.innerHTML='<i class="at-swatch pin" style="--swatch:'+obsColor(r)+'"></i><span><b>'+esc(r.title)+'</b><small>'+r.year+' · '+esc(obsShortSub(r))+'</small></span>';
  b.onclick=()=>{searchDrop.hidden=true;search.value='';mode='all';changeYear(r.year,false,r.id);if(r.site)map?.setView(A.sites[r.site].ne,9);};
  return b;
 });
 searchDrop.hidden=false;
}

// Accessible full index below the map
function buildFullIndex(){
 const root=$('t-full-index');if(!root)return;
 const mkGroup=(heading,items)=>{
  const g=document.createElement('div');g.className='at-idx-group';
  const h=document.createElement('h4');h.textContent=heading;g.append(h);
  for(const [label,onClick] of items){
   const b=document.createElement('button');b.type='button';b.textContent=label;
   b.onclick=()=>{stage?.scrollIntoView({behavior:'smooth',block:'start'});onClick();};
   g.append(b);
  }
  return g;
 };
 const cols=document.createElement('div');cols.className='at-idx-cols';
 cols.append(
  mkGroup('Kinnisturegistriga mõisad (9)',Object.keys(histories).sort((a,b)=>a.localeCompare(b,'et')).map(nm=>[nm,()=>openManor(nm)])),
  mkGroup('1930–1944 talukrundid ('+D.parcels.length+')',D.parcels.map(f=>[parcelName(f),()=>{mode='farm';parcels.checked=true;changeYear(1936,false);selectRow({f,mode:'parcel'},true);}])),
  mkGroup('Kõik mõisamaad (41)',manorFeatures.slice().sort((a,b)=>a.properties.name.localeCompare(b.properties.name,'et')).map(f=>[f.properties.name,()=>openManor(f.properties.name)]))
 );
 root.replaceChildren(cols);
}
function openManor(name){
 stopPlay();
 const f=manorFeatures.find(x=>x.properties.name===name);if(!f)return;
 mode='manor';parcels.checked=false;
 if(year!==1917&&year!==1919)changeYear(1917,false);
 else draw();
 const row=selectable.find(r=>r.f?.properties.id===f.properties.id)||{f,mode:year===1919?'reform':'manor'};
 selectRow(row,true);
}

// Story card shortcuts
for(const card of document.querySelectorAll('[data-story]')){
 card.onclick=()=>{
  stopPlay();
  stage?.scrollIntoView({behavior:'smooth',block:'start'});
  const s=card.dataset.story;
  if(s==='tolli'){openManor('Tolli');}
  else if(s==='plague'){mode='population';parcels.checked=false;changeYear(1712,false);fitObservationBounds();selectRow({kind:'observation',r:A.records.find(r=>r.id==='tolli1712'),site:'tolli'},false);}
  else if(s==='reform'){mode='manor';parcels.checked=false;changeYear(1919,false);goRegion();selected=null;renderDetail(null);refreshSelection();}
  else if(s==='farms'){mode='farm';parcels.checked=true;changeYear(1936,true);const iga=D.parcels.find(f=>f.properties.id==='iganomme');if(iga)selectRow({f:iga,mode:'parcel'},true);}
 };
}

// Initialize Leaflet map (EPSG:3301)
slider.max=String(years.length-1);
slider.value=String(years.indexOf(year));

if(window.L)try{
 const CRS=L.extend({},L.CRS.Simple,{code:'EPSG:3301',projection:L.Projection.LonLat,transformation:new L.Transformation(1,-40500,-1,5993000),scale:z=>Math.pow(2,z)/4000,zoom:s=>Math.log(s*4000)/Math.LN2,infinite:true});
 const Tms=L.TileLayer.extend({getTileUrl(c){const ext=this._url==='foto'?'jpeg':'png';return 'https://tiles.maaamet.ee/tm/tms/1.0.0/'+this._url+'/'+c.z+'/'+c.x+'/'+(-c.y-1)+'.'+ext;}});
 map=L.map('territory-map',{crs:CRS,minZoom:6,maxZoom:12,zoomSnap:.5,zoomDelta:.5,zoomControl:false,maxBounds:[[6506000,490000],[6548000,533000]],maxBoundsViscosity:.85});
 L.control.zoom({position:'bottomleft'}).addTo(map);
 L.control.scale({metric:true,imperial:false,maxWidth:120,position:'bottomleft'}).addTo(map);
 map.createPane('survey');map.getPane('survey').style.zIndex=250;
 map.createPane('territoryAreas');map.getPane('territoryAreas').style.zIndex=400;
 map.createPane('territoryReference');map.getPane('territoryReference').style.zIndex=415;
 map.createPane('territoryParcels');map.getPane('territoryParcels').style.zIndex=435;
 map.createPane('territoryMarkers');map.getPane('territoryMarkers').style.zIndex=550;
 map.createPane('territoryLabels');map.getPane('territoryLabels').style.zIndex=610;map.getPane('territoryLabels').style.pointerEvents='none';

 base=new Tms(currentBase,{maxZoom:12,maxNativeZoom:12,attribution:'Maa- ja Ruumiamet'}).addTo(map);
 base.on('loading',()=>{failedBase=false;setStatus();});base.on('tileerror',()=>{failedBase=true;setStatus();});
 cad=L.tileLayer.wms('https://kaart.maaamet.ee/wms/ajalooline',{pane:'survey',layers:'kk1940',format:'image/jpeg',version:'1.1.1',tileSize:512,keepBuffer:0,minZoom:9,maxZoom:12,opacity:.88,attribution:'Katastrikaart 1930–1944 · Maa- ja Ruumiamet'});
 cad.on('loading',()=>{loadingCad=true;failedCad=false;setStatus();});
 cad.on('load',()=>{loadingCad=false;setStatus();});
 cad.on('tileerror',()=>{failedCad=true;loadingCad=false;setStatus();});

 areasLayer=L.layerGroup().addTo(map);farmsLayer=L.layerGroup().addTo(map);obsLayer=L.layerGroup().addTo(map);labelLayer=L.layerGroup().addTo(map);
 map.attributionControl.addAttribution('Rahvusarhiiv');
 goRegion();
 map.on('zoomend moveend',()=>{updateLabels();updateRaster();});
 basemapEl.addEventListener('change',()=>{
  const next=basemapEl.value;if(next===currentBase)return;
  currentBase=next;if(base)map.removeLayer(base);failedBase=false;
  base=new Tms(currentBase,{maxZoom:12,maxNativeZoom:12,attribution:'Maa- ja Ruumiamet'}).addTo(map);
  base.on('loading',()=>{failedBase=false;setStatus();});base.on('tileerror',()=>{failedBase=true;setStatus();});
  if(base.bringToBack)base.bringToBack();setStatus();
 });
}catch(e){console.error('Maavalduste kaart',e);map=null;}

// Events
slider.addEventListener('input',()=>{stopPlay();changeYear(years[Number(slider.value)]);});
$('t-prev').onclick=()=>{stopPlay();changeYear(years[Math.max(0,Number(slider.value)-1)]);};
$('t-next').onclick=()=>{stopPlay();changeYear(years[Math.min(years.length-1,Number(slider.value)+1)]);};
for(const b of chapterButtons)b.onclick=()=>{
 stopPlay();
 const y=Number(b.dataset.year);
 if(y===1936){mode='farm';parcels.checked=true;changeYear(y,true);}
 else if(y===1712||y===1782){mode='population';parcels.checked=false;changeYear(y,false);fitObservationBounds();}
 else{if(mode==='farm'||mode==='population')mode='manor';parcels.checked=false;changeYear(y,false);}
};
for(const b of modeButtons)b.onclick=()=>setMode(b.dataset.mode);
playBtn.onclick=togglePlay;
ownerColor.onchange=()=>{highlightGroup=null;restylingAll();updateControls();updateLegend();updateOverviewList();updateLabels();};
ref.onchange=()=>draw();
parcels.onchange=()=>draw();
markers.onchange=()=>{updateControls();updateLegend();renderObsMarkers();};
labels.onchange=updateLabels;
raster.onchange=()=>{updateControls();updateRaster();};
opacityEl.addEventListener('input',()=>{if(opacityOut)opacityOut.textContent=opacityEl.value+'%';if(cad?.setOpacity)cad.setOpacity(Number(opacityEl.value)/100);});
search.addEventListener('input',updateSearch);
search.addEventListener('focus',()=>{if(search.value.trim())updateSearch();});
document.addEventListener('click',e=>{
 if(searchDrop&&!searchDrop.hidden&&!e.target.closest?.('.at-search-wrap'))searchDrop.hidden=true;
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(searchDrop&&!searchDrop.hidden)searchDrop.hidden=true;
  else if(layersMenu?.open)layersMenu.open=false;
  else if(selected){selected=null;renderDetail(null);refreshSelection();renderObsMarkers();}
 }
});
sheetToggle.onclick=()=>setSheetOpen(!sheetOpen);
sheetClose.onclick=()=>setSheetOpen(false);
sheetBack.onclick=()=>{selected=null;renderDetail(null);refreshSelection();renderObsMarkers();};
$('t-reset').onclick=()=>{highlightGroup=null;restylingAll();updateControls();updateLegend();goRegion();};
if($('t-tolli'))$('t-tolli').onclick=()=>{zoomToTolli();};
if($('t-tolli-farms'))$('t-tolli-farms').onclick=()=>{mode='farm';parcels.checked=true;changeYear(1936,false);zoomToTolliFarms();};
$('t-farms').onclick=()=>{parcels.checked=true;draw();zoomToFarms();};
if(fsBtn)fsBtn.onclick=()=>{
 if(!document.fullscreenElement)stage?.requestFullscreen?.();
 else document.exitFullscreen?.();
};
if(typeof document.addEventListener==='function')document.addEventListener('fullscreenchange',()=>{setTimeout(()=>map?.invalidateSize?.(),180);});

if(!map){
 $('territory-map').textContent='Kaardi kuvamine ei õnnestunud. Kasuta nimekirja allpool.';
 $('t-reset').disabled=true;$('t-farms').disabled=true;if($('t-tolli-farms'))$('t-tolli-farms').disabled=true;basemapEl.disabled=true;
}

buildFullIndex();
draw();
window.LAND_FAMILY?.init?.({map,L:window.L,year,go:y=>{stopPlay();if(mode!=='manor')mode='manor';parcels.checked=false;changeYear(y,false);}});
})();
