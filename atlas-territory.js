/* Polygon-first atlas with unified archival observations (manors, farms, population).
   EPSG:3301 data from official WFS; no invented historic parcel polygons or ownership interpolation. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const D=window.LAND_TERRITORY, A=window.LAND_ATLAS;
const slider=$('t-slider'), ref=$('t-reference'), parcels=$('t-parcels'), markers=$('t-markers'), labels=$('t-labels'), raster=$('t-raster'), opacityEl=$('t-opacity'), basemapEl=$('t-basemap'), search=$('t-search');
const modeButtons=[...document.querySelectorAll('[data-mode]')];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,caption)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(caption)+'</a>';
if(!D||!A){if($('t-alert')){$('t-alert').hidden=false;$('t-alert').textContent='Kaardiandmed ei laaditud. Allikakirjed on eraldi lehel.';}return;}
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
// Link earlier historical units to the nearest 1917 manor polygon for browsing without conflating boundaries.
const groupAliases={
 'Kullamaa':['Kullamaa','Väike-Kullamaa'],
 'Koluvere':['Koluvere','Laukna'],
 'Kalju-Leila':['Kalju-Leila','Laukna']
};
// Source-based time ranges, not inferred persistence across gaps.
const ownership={
 'Sipa':[
  {from:1617,to:1815,owner:'von Fersen',event:'1617 ost / omandamine; fondiloendi järgi Ferseni järglastel kuni 1816',source:'sipa'},
  {from:1816,to:1890,owner:'von Rosenthal',event:'1816 Gustav von Rosenthal, hiljem Heinrich',source:'sipa'},
  {from:1891,to:1918,owner:'Ernst von Wetter-Rosenthal',event:'1891 kinge, 1919 võõrandamine',source:'sipa'}
 ],
 'Tolli':[{from:1917,to:1918,owner:'von Stackelberg',event:'Mõisaportaal: 20. saj algul Stackelbergid, 1919 võõrandamine',source:'tolli'}],
 'Koluvere':[{from:1797,to:1918,owner:'von Buxhoeveden',event:'1797 omandamine; 1919 võõrandamine lossi ajalookäsitluse järgi',source:'koluvere'}]
};
const reform=new Set(['Sipa','Tolli','Koluvere']);
const parcelEvidence={
 meuse:{heading:'Grenzsteinide perekond',role:'Varasem ost perekonnamälestuste järgi',text:'Endel Risthein meenutab, et tema vanavanemad Joann ja Elisabeth Grenzstein ostsid Laukna Meose talu 1880. aastatel. Kaardi Meuse nimekuju samastus on tõenäoline. Mälestustes mainitud 40 ha ei võrdu kaardil jälgitud ühe maatüki pindalaga; 1930–1944 omanik pole kinnistamisaktiga kontrollitud.',source:'meose',people:[]},
 iganomme:{heading:'Monopite perekond',role:'Varasem ost perekonnamälestuste järgi',text:'Endel Ristheina mälestustes on tema ema Liisa Monop (1903–1945) sünnikoduks Iganõmme; vanemad ostsid talu Leevre mõisa maade jagamisel. Täpne ostuaeg, ostjate nimed ja hilisema A10 omanik vajavad kinnistusraamatu kontrolli.',source:'iga',people:[{id:'s61',name:'Liisa Monop (1903–1945)'}]}
};
const kindNames={owner:'Mõisa omand / valdus',claim:'Vaidlus või nõue',holding:'Talupidamine',parcel:'Krundiplaan',population:'Rahvastikukanne'};
const years=[...new Set(A.records.map(r=>r.year).concat([1617,1816,1891,1916,1917,1919,1922,1926,1936,1938,1959,1989,2026]))].sort((a,b)=>a-b);
const palette=['#d9b477','#9fc6b0','#a0bdd7','#e7a898','#cad49a','#bcb7d9','#b6cadd','#d6c3a4','#b9cecc','#d0b1a2','#e1cf94','#b4c6a0','#d3afb8','#adbdc5'];
const focusNames=new Set(['Koluvere','Kalju-Leila','Maidla','Leevre','Käända','Sooniste','Luiste','Tolli','Teenuse','Sipa','Kullamaa','Kullamaa kirikumõis','Vaikna','Loodna','Märjamaa']);
const farmColors=['#edc66d','#a9ce9d','#c2b2dc','#9fc9d8','#e5ad9b','#d9d4a0','#97c8bb','#d9bb9a','#d3b5ce','#b0c1db'];

let map=null, base=null, cad=null, areasLayer=null, farmsLayer=null, obsLayer=null, labelLayer=null;
let selected=null, selectable=[], currentObs=[], vectorById=new Map(), year=1917, mode='all';
let failedBase=false, failedCad=false, loadingCad=false, currentBase='kaart';

const manorFeatures=D.snapshots[1917];
const manorColors={}; manorFeatures.forEach((f,i)=>{manorColors[f.properties.name]=palette[i%palette.length];});
const isFarmYear=()=>year>=1930&&year<=1944;
const kindTitle=()=>mode==='population'?'Rahvastiku teated':year===1917?'Mõisamaad kuni 1917':year===1919?'Maareformi teated':isFarmYear()?'Talukrundid 1930–1944':year<1917?'Allikate ajastu':D.snapshots[year]?'Halduspiirid':'Allikate ajastu';
const getOwner=name=>(ownership[name]||[]).find(o=>year>=o.from&&year<=o.to);
const isReform=f=>year===1919&&reform.has(f.properties.name);
const observedOwner=name=>A.records.find(r=>r.group===name&&r.year===year&&r.kind==='owner');
const parcelName=f=>f.properties.name+(f.properties.name!==f.properties.number?' '+f.properties.number:'');
const farmColor=f=>farmColors[D.parcels.indexOf(f)%farmColors.length]||'#e3c28d';

function recordMatchesMode(r){
 if(mode==='all')return true;
 if(mode==='manor')return r.kind==='owner'||r.kind==='claim';
 if(mode==='farm')return r.kind==='holding'||r.kind==='parcel'||r.kind==='claim';
 if(mode==='population')return Boolean(r.population);
 return true;
}
function obsColor(r){
 if(mode==='population'||r.kind==='population')return '#9b2c2c';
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
function areaStyle(f,rowMode){
 const p=f.properties;
 if(rowMode==='parcel')return {color:'#5d4c32',weight:1.75,fillColor:farmColor(f),fillOpacity:.68,opacity:.94};
 if(rowMode==='administrative')return {color:'#58696f',weight:2,fillColor:'#bac7ce',fillOpacity:.12,opacity:.85};
 if(rowMode==='reference')return {color:'#4b5252',weight:2.05,dashArray:'6 5',fill:year>1917,fillColor:manorColors[p.name]||'#d4cec1',fillOpacity:.16,opacity:.9};
 if(rowMode==='reform')return {color:isReform(f)?'#15598d':'#777',weight:2,dashArray:'6 4',fillColor:isReform(f)?'#85b7d9':'#d7d9d5',fillOpacity:isReform(f)?.52:.24,opacity:.9};
 if(p.kind==='Kirikumõis')return {color:'#61377b',weight:2.6,fillColor:'#b18ec7',fillOpacity:.68,opacity:.95};
 if(p.kind==='Riigimõis'||p.kind==='Kroonumõis')return {color:'#154f81',weight:2.5,fillColor:'#90b8d5',fillOpacity:.68,opacity:.95};
 return {color:'#4e5e52',weight:2,fillColor:manorColors[p.name]||'#cfceaa',fillOpacity:.62,opacity:.95};
}
function activeRows(){
 let rows=[];
 if(year===1917||year===1919)rows=manorFeatures.map(f=>({f,mode:year===1917?'manor':'reform'}));
 else {
  const snapshot=D.snapshots[year];
  if(snapshot&&year!==1917) rows.push(...snapshot.map(f=>({f,mode:'administrative'})));
  // Never substitute later geometries as though they were contemporary.
  if(ref.checked) rows.push(...manorFeatures.map(f=>({f,mode:'reference'})));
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
 if(row.mode==='parcel')return '1930–1944 · '+(parcelEvidence[p.id]?parcelEvidence[p.id].heading+' (varasem teade)':'omanik teadmata');
 if(row.mode==='administrative')return p.kind+' · halduspiir';
 if(row.mode==='reference'){
  const event=observedOwner(p.name);
  return '1917 võrdluspiir'+(getOwner(p.name)?' · '+getOwner(p.name).owner:event?' · '+(event.owner||event.actor||event.ownerKey)+' ('+(event.role||'teade')+')':'');
 }
 if(row.mode==='reform')return isReform(row.f)?'Riigistamine dokumenteeritud':'Riigistamine siin kontrollimata';
 return getOwner(p.name)?.owner||(p.kind==='Kirikumõis'?'Kirikumõis':p.kind+' · omanik teadmata');
}
function note(){
 let text=year===1917?'Rahvusarhiivi mõisamaa kiht kuni 1917: värvitud alad on ajaloolised mõisamaad. Iga värv eristab maavaldust, mitte omaniku suguvõsa.'
 :year===1919?'1919. aasta maareform: sinine tähistab allikas dokumenteeritud mõisa riigistamist 1917 võrdluskujul; mitte kõigi selle ala kruntide riigiomandit.'
 :isFarmYear()?'1930–1944 katastrikaart: õhukese joonega on talude nähtavad, ligikaudselt jälgitud maatükid. 1917 katkendpiir on ajalooline võrdlus, mitte tolleaegne omandiõigus.'
 :D.snapshots[year]?'Valitud aasta ametlik haldusjaotus. Vallad ja külanõukogud ei ole omandipiirid. 1917. aasta piirid on üksnes võrdluseks.'
 :'Selle aasta ajalooline omandipiir ei ole digiteeritud. 1917. aasta katkendjoon on ainult võrdlus; vali mõis või allikamärk, et näha säilinud varasemaid teateid.';
 if(mode==='population')text+=' Rahvastikumärgid (surmad, peremehed, majapidamise isikud) on eri mõõdikud ega ole summeeritavad.';
 if(parcels.checked&&!isFarmYear())text+=' Talukrundid on 1930–1944 võrdluskiht, mitte valitud aasta piirid.';
 if(currentObs.length&&(!markers||!markers.checked))text+=' Allikamärgid on peidetud.';
 $('t-note').textContent=text;
 $('t-year').textContent=year;$('t-year-kind').textContent=kindTitle();slider.setAttribute('aria-valuetext',year+' · '+kindTitle());
 $('t-prev').disabled=slider.value==='0';$('t-next').disabled=Number(slider.value)===years.length-1;
 ref.disabled=year===1917||year===1919;
 raster.disabled=!parcels.checked||!map;
 if(opacityEl)opacityEl.disabled=!parcels.checked||!raster.checked||!map;
 document.querySelectorAll('[data-year]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.year)===year)));
 for(const b of modeButtons)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
}
function legend(){
 const key=(style,text,cl='')=>'<span class="t-key"><i class="t-swatch '+cl+'" style="--swatch:'+style+'"></i>'+esc(text)+'</span>';
 let html='';
 if(year===1917)html+=key('#b3c9b5','Mõisamaa (eri värvid)')+key('#b18ec7','Kirikumaa')+key('#e1e1dc','Kaardistamata maa','unknown');
 if(year===1919)html+=key('#85b7d9','Dokumenteeritud riigistamine')+key('#d7d9d5','Teadmata');
 if(year!==1917&&year!==1919&&D.snapshots[year])html+=key('#bac7ce','Haldusüksus');
 if(year!==1917&&year!==1919&&ref.checked)html+=key(year>1917?'#d8cdb6':'transparent','1917 võrdlusala (katkendpiir)','dashed');
 if(parcels.checked)html+=key('#edc66d','1930–1944 talukrunt (ligikaudne)');
 if(markers&&markers.checked&&currentObs.length){
  const hasOwner=currentObs.some(r=>r.kind==='owner'&&mode!=='population');
  const hasFarm=currentObs.some(r=>(r.kind==='holding'||r.kind==='parcel')&&mode!=='population');
  const hasPop=currentObs.some(r=>Boolean(r.population)&&(mode==='population'||r.kind==='population'));
  const hasClaim=currentObs.some(r=>r.kind==='claim'&&mode!=='population');
  if(hasOwner)html+=key('#235789','Mõisaomand / valdus (M)','pin square');
  if(hasFarm)html+=key('#2d6a4f','Talupidamine / krunt (T)','pin');
  if(hasPop)html+=key('#9b2c2c','Rahvastikukanne','pin');
  if(hasClaim)html+=key('#a35d2c','Vaidlus / nõue (!)', 'pin diamond');
 }
 if(!html)html=key('#dededb','Piir teadmata','unknown');
 $('t-legend').innerHTML=html;
}
function sourceLine(item){const s=sources[item.source];return link(s[1],s[0]);}
function relatedRecords(name){
 // Alias matching only helps discover records from earlier historical units; boundaries are never conflated.
 const groups=groupAliases[name]||[name];
 return A.records.filter(r=>groups.includes(r.group)).sort((a,b)=>a.year-b.year);
}
function peopleLinksHtml(people){
 if(!Array.isArray(people)||!people.length)return '';
 return '<div class="t-person-links" aria-label="Seotud isikulehed">'+people.map(p=>'<a href="inimene.html?id='+esc(p.id)+'">'+esc(p.name)+' →</a>').join('')+'</div>';
}
function dl(rows){return '<dl>'+rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>';}
function recordHtml(r,parentGroup){
 const s=A.sources[r.source];
 const aliasBadge=parentGroup&&r.group!==parentGroup?' <span class="t-badge alias">'+esc(r.group)+' · varasem üksus</span>':'';
 const popText=r.population?' · '+esc(r.population):'';
 return '<article><b>'+r.year+' · '+esc(r.title)+'</b>'+aliasBadge+'<small>'+esc(r.confidence)+' · '+esc(r.owner||r.actor||r.holder||kindNames[r.kind])+popText+'</small><p>'+esc(r.text)+'</p>'+peopleLinksHtml(r.people)+(s?'<small>'+link(s[1],s[0])+'</small>':'')+'</article>';
}
function details(row){
 const el=$('territory-detail');
 if(!row){
  el.innerHTML='<h3>Vali kaardil maa-ala või allikamärk</h3><p>Klõpsa kaardi värvitud pinnal, allikamärgil või vali nimekirjast. Omaniku- ja rahvastikuandmed näidatakse ainult allikaga.</p>';
  return;
 }
 if(row.kind==='observation'){
  const r=row.r, s=A.sources[r.source];
  let body='<h3>'+esc(r.title)+'</h3>';
  body+='<p class="t-small"><b>'+esc(r.confidence)+'</b>'+(r.basis?' · '+esc(r.basis):'')+' · '+esc(kindNames[r.kind]||r.kind)+'</p>';
  if(r.population)body+='<div class="t-pop-banner"><strong>'+esc(r.population)+'</strong><span>'+esc(r.populationNote||'')+'</span></div>';
  const rows=[['Allika aasta',r.year],['Piirkond',r.group]];
  if(r.owner)rows.push(['Omanik / ostja',r.owner]);
  if(r.actor)rows.push([r.role||'Dokumendis nimetatud',r.actor]);
  if(r.owner&&r.role)rows.push(['Roll',r.role]);
  if(r.holder)rows.push(['Peremees / loendis',r.holder]);
  if(r.area)rows.push(['Maaarvestus / pindala',r.area]);
  if(r.holdings)rows.push(['Talude arv',r.holdings]);
  rows.push(['Kaardimärk',r.site?A.sites[r.site].name:'Asukoht täpsustamata']);
  body+=dl(rows)+peopleLinksHtml(r.people)+'<p>'+esc(r.text)+'</p>';
  if(s)body+='<p>'+link(s[1],s[0])+'</p>';
  body+='<p class="t-small">'+(r.site?'Punkt on piirkondlik orientiir, mitte mõõdistatud kinnistu piir.':'Täpse asukoha puudumisel kaardimärki ei näidata.')+'</p>';
  const others=A.records.filter(x=>x.group===r.group&&x.year!==r.year&&recordMatchesMode(x))
   .sort((a,b)=>Math.abs(a.year-r.year)-Math.abs(b.year-r.year)||a.year-b.year).slice(0,5).sort((a,b)=>a.year-b.year);
  if(others.length){
   body+='<div class="t-evidence"><h4>'+esc(r.group)+' · teised allikaaastad</h4><div class="t-history-btns">'+others.map(x=>'<button type="button" data-jump-year="'+x.year+'" data-jump-rec="'+esc(x.id)+'"><b>'+x.year+'</b><span>'+esc(x.title)+'</span></button>').join('')+'</div></div>';
  }
  if(map&&r.site)body+='<button type="button" class="t-focus-btn" id="t-focus">Suurenda piirkonda</button>';
  el.innerHTML=body;
  const focus=$('t-focus');if(focus)focus.onclick=()=>map.setView(A.sites[r.site].ne,r.kind==='parcel'?10:9);
  for(const jb of el.querySelectorAll('[data-jump-year]'))jb.onclick=()=>{changeYear(Number(jb.dataset.jumpYear),false,jb.dataset.jumpRec);};
  return;
 }
 const p=row.f.properties;
 let body='<h3>'+esc(rowTitle(row))+'</h3>';
 const rows=[];
 if(row.mode==='parcel'){
  rows.push(['Kaardikiht','1930–1944'],['Krunditähis',p.number],['Geomeetria','Nähtava maatüki ligikaudne kontuur'],['Juriidiline omanik','Selle kaardiperioodi kohta kontrollimata']);
  const e=parcelEvidence[p.id];
  if(e)rows.push(['Varasem perekond',e.heading]);
  body+='<p class="t-small">Tõenäoline kontuur · käsitsi vektoriseeritud, mitte täppismõõdistus.</p>'+dl(rows);
  if(e)body+='<div class="t-evidence"><h4>'+esc(e.role)+'</h4><p><b>Tõenäoline</b> · '+esc(e.text)+'</p>'+peopleLinksHtml(e.people)+'<p>'+sourceLine(e)+'</p></div>';
  if(p.note)body+='<p>'+esc(p.note)+'</p>';
  const source=A.sources[p.source], related=A.records.find(r=>r.id===p.related);
  if(related)body+='<p class="t-small">Eraldi allikakirje ('+related.year+'): '+esc(related.text)+'</p>'+(!e?.people?.length?peopleLinksHtml(related.people):'');
  if(related&&source)body+='<p>'+link(source[1],source[0])+'</p>';
  body+='<p>'+link('https://geoportaal.maaruum.ee/est/Teenused/WMS-teenused-p65.html','Maa- ja Ruumiamet · kk1940 WMS')+'</p>';
 }else if(row.mode==='administrative'){
  body+='<p>'+esc(p.kind)+' · '+year+'</p><p>See on haldusüksus, mitte maaomanik. Riigi, omavalitsuse ega eraomandi pindala selle põhjal ei määrata.</p><p>'+link(service+'?SERVICE=WFS&REQUEST=GetCapabilities','Ametlik halduspiiride allikas')+'</p>';
 }else{
  rows.push(['Kaardikiht','Mõisamaa kuni 1917'],['Liik',p.kind]);
  if(p.german)rows.push(['Saksa nimi',p.german]);
  if(p.parish)rows.push(['Kihelkond kihis',p.parish]);
  const o=getOwner(p.name);
  const rec=relatedRecords(p.name);
  const observations=rec.filter(r=>r.year===year&&r.kind==='owner');
  if(row.mode==='reform')rows.push(['Maareform',isReform(row.f)?'Mõisa riigistamine':'Kontrollimata']);
  else if(o)rows.push(['Omanik / suguvõsa',o.owner]);
  else if(observations.length)rows.push(['Allikas nimetab',observations.map(r=>(r.role||'Roll')+': '+(r.owner||r.actor||'teadmata')).join('; ')]);
  else if(p.kind==='Kirikumõis'&&year===1917)rows.push(['Valduse liik','Kirikumõis (kiht)']);
  else rows.push(['Omanik valitud aastal','Teadmata']);
  body+=dl(rows);
  if(row.mode==='reference')body+='<p><b>Võrdluskontuur.</b> 1917 piir ei tõenda '+year+'. aasta omandi ulatust.</p>';
  if(row.mode==='reform'&&isReform(row.f)){const src=p.name==='Sipa'?'sipa':p.name==='Tolli'?'tolli':'koluvere';body+='<p><b>Tõenäoline</b> · 1919 riigistati mõis; millised üksikud maad riigile läksid, vajab eraldi kontrolli.</p><p>'+sourceLine({source:src})+'</p>';}
  if(o)body+='<p><b>Tõenäoline</b> · '+esc(o.event)+'</p><p>'+sourceLine(o)+'</p>';
  body+='<p class="t-small">'+link(catalog,'Rahvusarhiivi mõisamaa piirikiht')+' · ajaloolise aluskaardi täpsusega.</p>';
  if(rec.length){
   const current=rec.filter(r=>r.year===year), other=rec.filter(r=>r.year!==year).sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year)).slice(0,4).sort((a,b)=>a.year-b.year);
   body+='<div class="t-evidence"><h4>'+(current.length?'Valitud aasta teated':'Valitud aastal kirjet pole')+'</h4>'+current.map(r=>recordHtml(r,p.name)).join('')+'<h4>Teised dokumenteeritud aastad</h4>'+other.map(r=>recordHtml(r,p.name)).join('')+'</div>';
  }
 }
 if(map)body+='<button type="button" class="t-focus-btn" id="t-focus">Suurenda valitud maa-ala</button>';
 el.innerHTML=body;
 const focus=$('t-focus');if(focus)focus.onclick=()=>focusRow(row);
}
function setStatus(){
 const msg=[];
 if(!map)msg.push('Kaardi kuvamine ei õnnestunud. Vali nimekirjast või ava allikakirjed.');
 else if(failedBase)msg.push('Taustakaart ei laaditud täielikult; vektorpiirid jäävad nähtavale.');
 if(parcels.checked&&raster.checked&&map&&map.getZoom()<9)msg.push('Katastrikaarti näeb lähemalt. Vajuta „Iganõmme ja Laukna“.');
 if(loadingCad&&parcels.checked&&raster.checked&&map&&map.getZoom()>=9)msg.push('Laen 1930–1944 katastrikaarti…');
 else if(failedCad&&parcels.checked&&raster.checked)msg.push('Katastrikaardi pilti ei laaditud täielikult; pilootkontuurid jäävad nähtavale.');
 $('t-alert').hidden=!msg.length;$('t-alert').textContent=msg.join(' ');
}
function updateRaster(){
 if(!map)return;
 const show=parcels.checked&&raster.checked&&map.getZoom()>=9;
 if(show&&!map.hasLayer(cad)){failedCad=false;loadingCad=true;cad.addTo(map);}
 if(!show&&map.hasLayer(cad)){map.removeLayer(cad);failedCad=false;loadingCad=false;}
 setStatus();
}
function selectRow(row,zoom=false){
 selected=row;details(row);refreshSelection();renderObsMarkers();
 if(zoom)focusRow(row);
}
function focusRow(row){
 if(!map)return;
 if(row.kind==='observation'){
  if(row.r.site){
   if(mode==='population'&&map.panTo)map.panTo(A.sites[row.r.site].ne);
   else map.setView(A.sites[row.r.site].ne,row.r.kind==='parcel'?10:9);
  }
  return;
 }
 const item=vectorById.get(row.f.properties.id);
 if(item)map.fitBounds(item.layer.getBounds(),{padding:[50,50],maxZoom:row.mode==='parcel'?11:9});
}
function refreshSelection(){
 for(const {layer,row} of vectorById.values()){
  const st=areaStyle(row.f,row.mode);
  const isSel=selected?.kind!=='observation'&&selected?.f?.properties.id===row.f.properties.id;
  layer.setStyle(isSel?{...st,weight:st.weight+1.6,color:'#992b31'}:st);
 }
 for(const button of $('territory-list').querySelectorAll('button')){
  const isSel=button.dataset.obs?selected?.kind==='observation'&&selected.r.id===button.dataset.obs:selected?.kind!=='observation'&&button.dataset.id===selected?.f?.properties.id;
  button.setAttribute('aria-current',String(isSel));
 }
}
function renderObsMarkers(){
 if(!map||!obsLayer||!window.L?.divIcon||!window.L?.marker)return;
 obsLayer.clearLayers();
 if(!markers||!markers.checked||!currentObs.length)return;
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
  const html='<span class="t-obs-pin '+shp+(isSel?' chosen':'')+'" style="--pin:'+clr+'">'+esc(badge)+'</span>';
  const icon=L.divIcon({className:'t-obs-wrap',html,iconSize:[0,0],iconAnchor:[0,0],tooltipAnchor:[0,-18]});
  L.marker(A.sites[siteId].ne,{pane:'territoryMarkers',icon,keyboard:true,title:labelText,alt:labelText,riseOnHover:true})
   .bindTooltip(esc(labelText),{permanent:mode==='population',direction:'top',className:'t-obs-label',opacity:.95})
   .on('click',()=>selectRow({kind:'observation',r:primary,site:siteId},false))
   .addTo(obsLayer);
 }
}
function sortRows(rows){
 return [...rows].sort((a,b)=>{
  const rank=r=>{
   if(r.mode==='parcel')return 0;
   const nm=r.f.properties.name;
   if(r.mode==='reform'&&isReform(r.f))return 1;
   if(relatedRecords(nm).some(x=>x.year===year))return 2;
   if(getOwner(nm))return 3;
   if(focusNames.has(nm)||relatedRecords(nm).length)return 4;
   return 5;
  };
  const ra=rank(a), rb=rank(b);
  if(ra!==rb)return ra-rb;
  if(a.mode==='parcel'&&b.mode==='parcel')return D.parcels.indexOf(a.f)-D.parcels.indexOf(b.f);
  return rowTitle(a).localeCompare(rowTitle(b),'et');
 });
}
function updateList(){
 const q=search.value.trim().toLocaleLowerCase('et');
 const obsRows=currentObs.map(r=>({kind:'observation',r,site:r.site})).filter(row=>{
  if(!q)return true;
  const r=row.r;
  const ppl=(r.people||[]).map(p=>p.name).join(' ');
  return (r.title+' '+r.group+' '+(r.owner||'')+' '+(r.holder||'')+' '+(r.actor||'')+' '+(r.population||'')+' '+ppl).toLocaleLowerCase('et').includes(q);
 });
 const rows=sortRows(selectable.filter(row=>{
  if(!q)return true;
  const e=row.mode==='parcel'?parcelEvidence[row.f.properties.id]:null;
  const ppl=(e?.people||[]).map(p=>p.name).join(' ');
  return (rowTitle(row)+' '+rowSub(row)+' '+(row.f.properties.german||'')+' '+ppl).toLocaleLowerCase('et').includes(q);
 }));
 $('t-list-title').textContent=mode==='population'?'Rahvastik ja maavaldused':year===1917?'Mõisamaad':isFarmYear()?'Talukrundid ja võrdlusalad':year===1919?'Maareformi alad':'Piiride võrdlus';
 const cntParts=[rows.length+' ala'];
 if(obsRows.length)cntParts.unshift(obsRows.length+' allikakirjet');
 $('t-count').textContent=cntParts.join(' · ')+(q?' otsingus':'');
 const list=$('territory-list');list.replaceChildren();
 if(obsRows.length){
  const h=document.createElement('p');h.className='t-list-sec';h.textContent=year+' · allikakirjed';list.append(h);
  for(const row of obsRows){
   const r=row.r, button=document.createElement('button');
   button.type='button';button.dataset.obs=r.id;button.dataset.kind='observation';
   const clr=obsColor(r);
   const shp=obsShape(r)==='square'?' square':obsShape(r)==='diamond'?' diamond':'';
   const badge=r.population?'<span class="t-badge pop">'+esc(obsBadgeText(r))+'</span>':'';
   button.innerHTML='<i class="t-swatch pin'+shp+'" aria-hidden="true" style="--swatch:'+esc(clr)+'"></i><span class="t-list-body">'+esc(r.title)+'<small>'+esc(rowSub(row))+'</small></span>'+badge;
   button.addEventListener('click',()=>selectRow(row,Boolean(r.site)));
   list.append(button);
  }
  const h2=document.createElement('p');h2.className='t-list-sec';h2.textContent='Maavalduste alad';list.append(h2);
 }
 for(const row of rows){
  const button=document.createElement('button');button.type='button';button.dataset.id=row.f.properties.id;
  const st=areaStyle(row.f,row.mode);
  const recCnt=row.mode==='parcel'||row.mode==='administrative'?0:relatedRecords(row.f.properties.name).length;
  const badge=recCnt?'<span class="t-badge">'+recCnt+' kirjet</span>':'';
  button.innerHTML='<i class="t-swatch '+(row.mode==='reference'?'dashed':'')+'" aria-hidden="true" style="--swatch:'+esc(st.fillColor||'transparent')+'"></i><span class="t-list-body">'+esc(rowTitle(row))+'<small>'+esc(rowSub(row))+'</small></span>'+badge;
  button.addEventListener('click',()=>selectRow(row,true));list.append(button);
 }
 refreshSelection();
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
  const own=(row.mode==='manor'||row.mode==='reference')?getOwner(p.name):null;
  const event=row.mode==='reference'?observedOwner(p.name):null;
  const sub=isParcel&&parcelEvidence[p.id]?parcelEvidence[p.id].heading+' · varasem teade':isReform(row.f)&&row.mode==='reform'?'Riigistamine 1919':own?.owner||(event&&event.ownerKey?event.ownerKey+' · allikateade':null);
  const showSub=z>=6.5&&sub;
  const name=rowTitle(row);const w=Math.min(195,Math.max(name.length*6,showSub?sub.length*5:0)+10),h=showSub?32:17;
  const box=[xy.x-w/2,xy.y-h/2,xy.x+w/2,xy.y+h/2];
  if(occupied.some(b=>!(box[2]+3<b[0]||box[0]-3>b[2]||box[3]+3<b[1]||box[1]-3>b[3])))continue;
  occupied.push(box);
  L.tooltip({permanent:true,direction:'center',className:'t-zone-label'+(isParcel?' small':''),opacity:.94,interactive:false,pane:'territoryLabels'})
    .setLatLng(pos).setContent(esc(name)+(showSub?'<br><small>'+esc(sub)+'</small>':'')).addTo(labelLayer);
 }
}
function draw(preferredObsId=null){
 selectable=activeRows();
 currentObs=A.records.filter(r=>r.year===year&&recordMatchesMode(r));
 const old=selected;
 if(preferredObsId){
  const r=currentObs.find(x=>x.id===preferredObsId);
  selected=r?{kind:'observation',r,site:r.site}:null;
 }else if(old?.kind==='observation'){
  const r=currentObs.find(x=>x.id===old.r.id);
  selected=r?{kind:'observation',r,site:r.site}:null;
 }else{
  selected=selectable.find(r=>r.f.properties.id===old?.f?.properties.id)||selectable.find(r=>r.f.properties.name===old?.f?.properties.name)||null;
 }
 vectorById.clear();
 if(map){
  areasLayer.clearLayers();farmsLayer.clearLayers();
  // Draw broad boundaries first, parcel outlines above; reference borders remain visible above parcels.
  const sorted=[...selectable].sort((a,b)=>(a.mode==='reference'?1:a.mode==='parcel'?2:0)-(b.mode==='reference'?1:b.mode==='parcel'?2:0));
  for(const row of sorted){
   const isParcel=row.mode==='parcel';
   const layer=L.geoJSON(row.f,{pane:isParcel?'territoryParcels':row.mode==='reference'?'territoryReference':'territoryAreas',coordsToLatLng:c=>L.latLng(c[1],c[0]),style:()=>areaStyle(row.f,row.mode)});
   layer.on('click',()=>selectRow(row));
   layer.bindTooltip(esc(rowTitle(row))+' · '+esc(rowSub(row)),{sticky:true,direction:'top'});
   layer.addTo(isParcel?farmsLayer:areasLayer);vectorById.set(row.f.properties.id,{layer,row});
  }
 }
 note();legend();updateList();details(selected);renderObsMarkers();updateLabels();updateRaster();setStatus();
}
function fitObservationBounds(){
 if(!map)return;
 const pts=currentObs.filter(r=>r.site&&A.sites[r.site]).map(r=>A.sites[r.site].ne);
 if(pts.length>1)map.fitBounds(L.latLngBounds(pts),{padding:[55,55],maxZoom:8.5});
 else if(pts.length===1)map.setView(pts[0],8.5);
 else goRegion();
}
function changeYear(y,zoomFarms=false,preferredObsId=null){
 const target=years.indexOf(Number(y));if(target<0)return;
 const oldFarm=isFarmYear();year=years[target];slider.value=target;
 if(!oldFarm&&isFarmYear())parcels.checked=true;
 if(oldFarm&&!isFarmYear())parcels.checked=false;
 search.value='';
 draw(preferredObsId);
 if(zoomFarms&&map)zoomToFarms();
 else if(map&&!preferredObsId&&((oldFarm&&!isFarmYear())||(mode==='population'&&!isFarmYear())||(map.getZoom()>8.5&&!isFarmYear()))){
  if(mode==='population'&&currentObs.some(r=>r.site))fitObservationBounds();
  else goRegion();
 }
}
function setMode(nextMode){
 mode=nextMode;
 search.value='';
 if(mode==='population'){
  parcels.checked=false;
  const hasPopNow=A.records.some(r=>r.year===year&&Boolean(r.population));
  if(!hasPopNow){changeYear(1712,false);fitObservationBounds();return;}
  draw();fitObservationBounds();return;
 }
 if(mode==='farm'){
  const hasFarmNow=isFarmYear()||A.records.some(r=>r.year===year&&recordMatchesMode(r));
  if(!hasFarmNow){changeYear(1936,true);return;}
  draw();if(isFarmYear())zoomToFarms();return;
 }
 if(mode==='manor'){
  if(!isFarmYear())parcels.checked=false;
  if(isFarmYear()){changeYear(1917,false);goRegion();return;}
  draw();if(map&&map.getZoom()>8.5)goRegion();return;
 }
 draw();
}
function zoomToFarms(){if(map)map.fitBounds([[6530470,509000],[6533200,511800]],{padding:[18,18],maxZoom:10});}
function goRegion(){if(map)map.fitBounds([[6515200,500200],[6538800,522800]],{padding:[14,14],maxZoom:7});}
slider.max=String(years.length-1);slider.value=String(years.indexOf(year));
if(window.L)try{
 const CRS=L.extend({},L.CRS.Simple,{code:'EPSG:3301',projection:L.Projection.LonLat,transformation:new L.Transformation(1,-40500,-1,5993000),scale:z=>Math.pow(2,z)/4000,zoom:s=>Math.log(s*4000)/Math.LN2,infinite:true});
 const Tms=L.TileLayer.extend({getTileUrl(c){const ext=this._url==='foto'?'jpeg':'png';return 'https://tiles.maaamet.ee/tm/tms/1.0.0/'+this._url+'/'+c.z+'/'+c.x+'/'+(-c.y-1)+'.'+ext;}});
 map=L.map('territory-map',{crs:CRS,minZoom:6,maxZoom:12,zoomSnap:.5,zoomDelta:.5,zoomControl:true,maxBounds:[[6506000,490000],[6548000,533000]],maxBoundsViscosity:.85});
 map.createPane('survey');map.getPane('survey').style.zIndex=250;
 map.createPane('territoryAreas');map.getPane('territoryAreas').style.zIndex=400;
 map.createPane('territoryReference');map.getPane('territoryReference').style.zIndex=415;
 map.createPane('territoryParcels');map.getPane('territoryParcels').style.zIndex=435;
 map.createPane('territoryMarkers');map.getPane('territoryMarkers').style.zIndex=550;
 map.createPane('territoryLabels');map.getPane('territoryLabels').style.zIndex=610;map.getPane('territoryLabels').style.pointerEvents='none';
 base=new Tms(currentBase,{maxZoom:12,maxNativeZoom:12,attribution:'Maa- ja Ruumiamet'}).addTo(map);
 base.on('loading',()=>{failedBase=false;setStatus();});base.on('tileerror',()=>{failedBase=true;setStatus();});
 cad=L.tileLayer.wms('https://kaart.maaamet.ee/wms/ajalooline',{pane:'survey',layers:'kk1940',format:'image/jpeg',version:'1.1.1',tileSize:512,keepBuffer:0,minZoom:9,maxZoom:12,opacity:.90,attribution:'Katastrikaart 1930–1944 · Maa- ja Ruumiamet'});
 cad.on('loading',()=>{loadingCad=true;failedCad=false;setStatus();});
 cad.on('load',()=>{loadingCad=false;setStatus();});
 cad.on('tileerror',()=>{failedCad=true;loadingCad=false;setStatus();});
 areasLayer=L.layerGroup().addTo(map);farmsLayer=L.layerGroup().addTo(map);obsLayer=L.layerGroup().addTo(map);labelLayer=L.layerGroup().addTo(map);
 L.control.scale({metric:true,imperial:false,maxWidth:120}).addTo(map);
 map.attributionControl.addAttribution('Ajaloolised halduspiirid: Rahvusarhiiv');
 goRegion();map.on('zoomend moveend',()=>{updateLabels();updateRaster();});
 if(basemapEl)basemapEl.addEventListener('change',()=>{
  const next=basemapEl.value;if(next===currentBase)return;
  currentBase=next;if(base)map.removeLayer(base);failedBase=false;
  base=new Tms(currentBase,{maxZoom:12,maxNativeZoom:12,attribution:'Maa- ja Ruumiamet'}).addTo(map);
  base.on('loading',()=>{failedBase=false;setStatus();});base.on('tileerror',()=>{failedBase=true;setStatus();});
  if(base.bringToBack)base.bringToBack();
  setStatus();
 });
}catch(e){console.error('Maavalduste kaart',e);map=null;}
slider.addEventListener('input',()=>changeYear(years[Number(slider.value)]));
$('t-prev').onclick=()=>changeYear(years[Math.max(0,Number(slider.value)-1)]);
$('t-next').onclick=()=>changeYear(years[Math.min(years.length-1,Number(slider.value)+1)]);
for(const b of document.querySelectorAll('[data-year]'))b.onclick=()=>changeYear(Number(b.dataset.year),Number(b.dataset.year)===1936);
for(const b of modeButtons)b.onclick=()=>setMode(b.dataset.mode);
ref.onchange=()=>draw();parcels.onchange=()=>draw();
if(markers)markers.onchange=()=>{note();legend();renderObsMarkers();};
labels.onchange=updateLabels;raster.onchange=()=>{note();updateRaster();};
if(opacityEl)opacityEl.addEventListener('input',()=>{if(cad&&cad.setOpacity)cad.setOpacity(Number(opacityEl.value)/100);});
search.addEventListener('input',updateList);
$('t-reset').onclick=goRegion;$('t-farms').onclick=()=>{parcels.checked=true;draw();zoomToFarms();};
if(!map){$('territory-map').textContent='Kaardi kuvamine ei õnnestunud.';$('t-reset').disabled=true;$('t-farms').disabled=true;if(basemapEl)basemapEl.disabled=true;}
draw();
})();
