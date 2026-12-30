/* Polygon-first atlas. EPSG:3301 data from official WFS; no invented historic parcel polygons. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const D=window.LAND_TERRITORY, A=window.LAND_ATLAS, O=window.LAND_OWNERSHIP;
const slider=$('t-slider'), ref=$('t-reference'), parcels=$('t-parcels'), labels=$('t-labels'), raster=$('t-raster'), search=$('t-search'), ownerColors=$('t-owner-colors');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,caption)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(caption)+'</a>';
if(!D||!A||!O){$('t-alert').hidden=false;$('t-alert').textContent='Kaardiandmed ei laaditud. Allikakirjed on eraldi lehel.';return;}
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
const yr=e=>Number(e.date.slice(0,4));
const roles={owner:'Omandamise teade',possession:'Valdusõigus',pledge:'Pandivaldus',grant:'Läänistus / annetus',partial:'Osa maast',state:'Riigi omandamise teade',joint:'Ühise kinnistu teade',note:'Muu teade'};
const histories=O.histories;
const historyFor=name=>histories[name];
const registeredReforms=new Set(Object.entries(histories).filter(([,h])=>!h.comparison&&h.events.some(e=>yr(e)===1919&&e.role==='state')).map(([name])=>name));
const reform=new Set(['Sipa',...registeredReforms]);
function registryAt(name,y){
 const h=historyFor(name);
 // Related but not spatially identified Väike-Kullamaa records do not color Goldenbeck.
 if(!h||h.comparison||y>1919)return null;
 return h.events.filter(e=>yr(e)<=y&&e.role!=='note').at(-1)||null;
}
function roleTitle(e){return roles[e.role]||'Teade';}
function registryLink(e){
 const src=O.registry[e.source];
 return link('https://www.ra.ee/kinnistud/kinnistud/view?id='+src[0],'Kinnistute register · '+src[1]);
}
function shortReport(e){return (e.group||e.subject)+' · '+yr(e);}
const exactLabel=e=>yr(e)===year?'Aasta viimane teade':'Varasem registriteade';
const dateLabel=e=>e.date.length===10?e.date.slice(8,10)+'.'+e.date.slice(5,7)+'.'+e.date.slice(0,4):e.date;

const parcelEvidence={
 meuse:{heading:'Grenzsteinide perekond',role:'Varasem ost perekonnamälestuste järgi',text:'Endel Risthein meenutab, et tema vanavanemad Joann ja Elisabeth Grenzstein ostsid Laukna Meose talu 1880. aastatel. Kaardi Meuse nimekuju samastus on tõenäoline. Mälestustes mainitud 40 ha ei võrdu kaardil jälgitud ühe maatüki pindalaga; 1930–1944 omanik pole kinnistamisaktiga kontrollitud.',source:'meose'},
 iganomme:{heading:'Monopite perekond',role:'Varasem ost perekonnamälestuste järgi',text:'Endel Ristheina mälestustes on tema ema Liisa Monop (1903–1945) sünnikoduks Iganõmme; vanemad ostsid talu Leevre mõisa maade jagamisel. Täpne ostuaeg, ostjate nimed ja hilisema A10 omanik vajavad kinnistusraamatu kontrolli.',source:'iga'}
};
const years=[...new Set(A.records.map(r=>r.year).concat(Object.values(histories).flatMap(h=>h.events.map(yr)),[1617,1816,1891,1916,1917,1919,1922,1926,1936,1938,1959,1989,2026]))].sort((a,b)=>a-b);
const palette=['#d9b477','#9fc6b0','#a0bdd7','#e7a898','#cad49a','#bcb7d9','#b6cadd','#d6c3a4','#b9cecc','#d0b1a2','#e1cf94','#b4c6a0','#d3afb8','#adbdc5'];
const focusNames=new Set(['Koluvere','Kalju-Leila','Maidla','Leevre','Käända','Sooniste','Luiste','Tolli','Teenuse','Sipa','Kullamaa','Kullamaa kirikumõis','Vaikna','Loodna','Märjamaa']);
let map=null, base=null, cad=null, areasLayer=null, farmsLayer=null, labelLayer=null, selected=null, selectable=[], vectorById=new Map(), year=1917, failedBase=false, failedCad=false;
const manorFeatures=D.snapshots[1917];
const manorColors={}; manorFeatures.forEach((f,i)=>{manorColors[f.properties.name]=palette[i%palette.length];});
const kindTitle=()=>year===1917?'Mõisamaad kuni 1917':year===1919?'Maareformi teated':isFarmYear()?'Talukrundid 1930–1944':year<1917?'Allikate ajastu':D.snapshots[year]?'Halduspiirid':'Allikate ajastu';
const isFarmYear=()=>year>=1930&&year<=1944;
const getOwner=name=>!historyFor(name)?(ownership[name]||[]).find(o=>year>=o.from&&year<=o.to):null;
const ownerPalette=['#a6c8ad','#d7a47f','#a8b7e3','#e5c773','#bd9cbc','#84c7c7','#c5cc9d','#e1b5b1','#9cbde2','#c6b8a2','#f0c995','#a8c9de','#c5acd6','#b0d5a5','#d6b49b'];
const knownGroups=[...new Set(Object.values(histories).flatMap(h=>h.events.map(e=>e.group)).filter(Boolean).concat(['von Fersen','von Rosenthal','Ernst von Wetter-Rosenthal']))].sort();
function groupColor(group){
 if(group==='riik')return '#85b7d9';
 if(group==='kirik')return '#b18ec7';
 // Stable color for a particular reported family/party across dates, not unique across all families.
 const i=knownGroups.indexOf(group);return i<0?'#d7d9d5':ownerPalette[i%ownerPalette.length];
}
function ownerTint(name){const e=registryAt(name,year),o=getOwner(name);return groupColor(e?.group||o?.owner);}

const isReform=f=>year===1919&&reform.has(f.properties.name);
const observedOwner=name=>A.records.find(r=>r.group===name&&r.year===year&&r.kind==='owner');
const parcelName=f=>f.properties.name+(f.properties.name!==f.properties.number?' '+f.properties.number:'');
const farmColors=['#edc66d','#a9ce9d','#c2b2dc','#9fc9d8','#e5ad9b','#d9d4a0','#97c8bb','#d9bb9a','#d3b5ce','#b0c1db'];
const farmColor=f=>farmColors[D.parcels.indexOf(f)%farmColors.length]||'#e3c28d';
function areaStyle(f,mode){
 const p=f.properties;
 if(mode==='parcel')return {color:'#5d4c32',weight:1.75,fillColor:farmColor(f),fillOpacity:.68,opacity:.94};
 if(mode==='administrative')return {color:'#58696f',weight:2,fillColor:'#bac7ce',fillOpacity:.12,opacity:.85};
 if(mode==='reference'){
  const observed=ownerColors.checked&&year<1917&&(registryAt(p.name,year)||getOwner(p.name));
  return {color:'#4b5252',weight:2.05,dashArray:'6 5',fill:year>1917||!!observed,fillColor:observed?ownerTint(p.name):manorColors[p.name]||'#d4cec1',fillOpacity:observed?.34:.16,opacity:.9};
 }
 if(mode==='reform')return {color:isReform(f)?'#15598d':'#777',weight:2,dashArray:'6 4',fillColor:isReform(f)?'#85b7d9':'#d7d9d5',fillOpacity:isReform(f)?.52:.24,opacity:.9};
 if(p.kind==='Kirikumõis')return {color:'#61377b',weight:2.6,fillColor:'#b18ec7',fillOpacity:.68,opacity:.95};
 if(p.kind==='Riigimõis'||p.kind==='Kroonumõis')return {color:'#154f81',weight:2.5,fillColor:'#90b8d5',fillOpacity:.68,opacity:.95};
 return {color:'#4e5e52',weight:2,fillColor:ownerColors.checked?ownerTint(p.name):manorColors[p.name]||'#cfceaa',fillOpacity:.62,opacity:.95};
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
function rowTitle(row){return row.mode==='parcel'?parcelName(row.f):row.f.properties.name;}
function rowSub(row){
 const p=row.f.properties;
 if(row.mode==='parcel')return '1930–1944 · '+(parcelEvidence[p.id]?parcelEvidence[p.id].heading+' (varasem teade)':'omanik teadmata');
 if(row.mode==='administrative')return p.kind+' · halduspiir';
 if(row.mode==='reference'){const event=observedOwner(p.name),r=registryAt(p.name,year);return '1917 võrdluspiir'+(r?' · '+shortReport(r)+' ('+roleTitle(r)+')':getOwner(p.name)?' · '+getOwner(p.name).owner:event?' · '+(event.owner||event.actor||event.ownerKey)+' ('+(event.role||'teade')+')':'');}
 if(row.mode==='reform')return isReform(row.f)?'Riigistamine dokumenteeritud':'Riigistamine siin kontrollimata';
 const r=registryAt(p.name,year);
 return r?shortReport(r)+' · '+roleTitle(r):getOwner(p.name)?.owner|| (p.kind==='Kirikumõis'?'Kirikumõis':p.kind+' · omanik teadmata');
}
function note(){
 const text=year===1917?'Rahvusarhiivi mõisamaa kiht kuni 1917: värvitud alad on ajaloolised mõisamaad. Iga värv eristab maavaldust, mitte omaniku suguvõsa.'
 :year===1919?'1919. aasta maareform: sinine tähistab allikas dokumenteeritud mõisa riigistamist 1917 võrdluskujul; mitte kõigi selle ala kruntide riigiomandit.'
 :isFarmYear()?'1930–1944 katastrikaart: õhukese joonega on talude nähtavad, ligikaudselt jälgitud maatükid. 1917 katkendpiir on ajalooline võrdlus, mitte tolleaegne omandiõigus.'
 :D.snapshots[year]?'Valitud aasta ametlik haldusjaotus. Vallad ja külanõukogud ei ole omandipiirid. 1917. aasta piirid on üksnes võrdluseks.'
 :'Selle aasta ajalooline omandipiir ei ole digiteeritud. 1917. aasta katkendjoon on ainult võrdlus; vali mõis, et näha säilinud varasemaid teateid.';
 $('t-note').textContent=text+(ownerColors.checked&&year<=1917?' Toon näitab viimast teadaolevat omandamise või valduse teadet, mitte tõendatud seisu igal aastal; sama toon võib korduda.':'')+(parcels.checked&&!isFarmYear()?' Talukrundid on 1930–1944 võrdluskiht, mitte valitud aasta piirid.':'');
 $('t-year').textContent=year;$('t-year-kind').textContent=kindTitle();slider.setAttribute('aria-valuetext',year+' · '+kindTitle());
 $('t-prev').disabled=slider.value==='0';$('t-next').disabled=Number(slider.value)===years.length-1;
 ref.disabled=year===1917||year===1919;
 raster.disabled=!parcels.checked||!map;
 ownerColors.disabled=year>1917;
 document.querySelectorAll('[data-year]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.year)===year)));
}
function legend(){
 const key=(style,text,cl='')=>'<span class="t-key"><i class="t-swatch '+cl+'" style="--swatch:'+style+'"></i>'+esc(text)+'</span>';
 let html='';
 if(year===1917)html+=key(ownerColors.checked?'#a6c8ad':'#b3c9b5',ownerColors.checked?'Omandi- või valduseteade (eri värvid)':'Mõisamaa (eri värvid)')+key('#b18ec7','Kirikumaa')+key('#e1e1dc','Kaardistamata maa','unknown')+(ownerColors.checked?key('#d7d9d5','Teade puudub'):'' );
 if(year<1917&&ref.checked&&ownerColors.checked)html+=key('#a6c8ad','1917 võrdlusalal viimase varasema teate toon');
 if(year===1919)html+=key('#85b7d9','Dokumenteeritud riigistamine')+key('#d7d9d5','Teadmata');
 if(year!==1917&&year!==1919&&D.snapshots[year])html+=key('#bac7ce','Haldusüksus');
 if(year!==1917&&year!==1919&&ref.checked)html+=key(year>1917?'#d8cdb6':'transparent','1917 võrdlusala (katkendpiir)','dashed');
 if(ownerColors.checked&&year<=1917&&(year===1917||ref.checked)){
  const groups=new Map();
  for(const f of manorFeatures){
   const name=f.properties.name,r=registryAt(name,year),o=getOwner(name);
   const group=r?.group||o?.owner;
   if(group)groups.set(group,groupColor(group));
  }
  for(const [group,color] of [...groups].sort((a,b)=>a[0].localeCompare(b[0],'et')))html+=key(color,group==='riik'?'Riik (registriteade)':group==='kirik'?'Kirik (registriteade)':group+' (teade)');
 }
 if(parcels.checked)html+=key('#edc66d','1930–1944 talukrunt (ligikaudne)');
 if(!html)html=key('#dededb','Piir teadmata','unknown');
 $('t-legend').innerHTML=html;
}
function sourceLine(item){const s=sources[item.source];return link(s[1],s[0]);}
function relatedRecords(name){
 // An estate-name match is only a way to browse existing observations, not a spatial join.
 return A.records.filter(r=>r.group===name).sort((a,b)=>a.year-b.year);
}
function details(row){
 const el=$('territory-detail');
 if(!row){el.innerHTML='<h3>Vali maa-ala</h3><p>Klõpsa kaardi värvitud pinnal või vali nimekirjast. Omanikuandmed näidatakse ainult allikaga.</p>';return;}
 const p=row.f.properties;
 let body='<h3>'+esc(rowTitle(row))+'</h3>';
 const rows=[];
 if(row.mode==='parcel'){
  rows.push(['Kaardikiht','1930–1944'],['Krunditähis',p.number],['Geomeetria','Nähtava maatüki ligikaudne kontuur'],['Juriidiline omanik','Selle kaardiperioodi kohta kontrollimata']);
  const e=parcelEvidence[p.id];
  if(e) rows.push(['Varasem perekond',e.heading]);
  body+='<p class="t-small">Tõenäoline kontuur · käsitsi vektoriseeritud, mitte täppismõõdistus.</p>'+dl(rows);
  if(e)body+='<div class="t-evidence"><h4>'+esc(e.role)+'</h4><p><b>Tõenäoline</b> · '+esc(e.text)+'</p><p>'+sourceLine(e)+'</p></div>';
  if(p.note)body+='<p>'+esc(p.note)+'</p>';
  const source=A.sources[p.source], related=A.records.find(r=>r.id===p.related);
  if(related)body+='<p class="t-small">Eraldi allikakirje ('+related.year+'): '+esc(related.text)+'</p>';
  if(related&&source)body+='<p>'+link(source[1],source[0])+'</p>';
  body+='<p>'+link('https://geoportaal.maaruum.ee/est/Teenused/WMS-teenused-p65.html','Maa- ja Ruumiamet · kk1940 WMS')+'</p>';
 }else if(row.mode==='administrative'){
  body+='<p>'+esc(p.kind)+' · '+year+'</p><p>See on haldusüksus, mitte maaomanik. Riigi, omavalitsuse ega eraomandi pindala selle põhjal ei määrata.</p><p>'+link(service+'?SERVICE=WFS&REQUEST=GetCapabilities','Ametlik halduspiiride allikas')+'</p>';
 }else{
  rows.push(['Kaardikiht','Mõisamaa kuni 1917'],['Liik',p.kind]);
  if(p.german) rows.push(['Saksa nimi',p.german]);if(p.parish)rows.push(['Kihelkond kihis',p.parish]);
  const o=getOwner(p.name),r=registryAt(p.name,year);
  const observations=relatedRecords(p.name).filter(r=>r.year===year&&r.kind==='owner');
  if(row.mode==='reform')rows.push(['Maareform',isReform(row.f)?'Mõisa riigistamine':'Kontrollimata']);
  else if(r)rows.push([exactLabel(r),dateLabel(r)+' · '+r.subject],['Teate liik',roleTitle(r)]);
  else if(o)rows.push(['Omanik / suguvõsa',o.owner]);
  else if(observations.length)rows.push(['Allikas nimetab',observations.map(r=>(r.role||'Roll')+': '+(r.owner||r.actor||'teadmata')).join('; ')]);
  else if(p.kind==='Kirikumõis'&&year===1917)rows.push(['Valduse liik','Kirikumõis (kiht)']);
  else rows.push(['Omanik valitud aastal','Teadmata']);
  body+=dl(rows);
  if(row.mode==='reference')body+='<p><b>Võrdluskontuur.</b> 1917 piir ei tõenda '+year+'. aasta omandi ulatust.</p>';
  if(row.mode==='reform'&&isReform(row.f)){
   const event=historyFor(p.name)?.events.find(e=>yr(e)===1919&&e.role==='state');
   body+='<p><b>Tõenäoline</b> · 1919 riigistati mõis; millised üksikud maad riigile läksid, vajab eraldi kontrolli.</p><p>'+(event?registryLink(event):sourceLine({source:'sipa'}))+'</p>';
  }
  if(r&&row.mode!=='reform')body+='<p><b>Tõenäoline</b> · '+esc(r.detail)+' See on registri kokkuvõte, mitte iseseisvalt loetud algakt ega iga krundi omandi tõend.</p><p>'+registryLink(r)+'</p>';
  if(o)body+='<p><b>Tõenäoline</b> · '+esc(o.event)+'</p><p>'+sourceLine(o)+'</p>';
  body+='<p class="t-small">'+link(catalog,'Rahvusarhiivi mõisamaa piirikiht')+' · ajaloolise aluskaardi täpsusega.</p>';
  const h=historyFor(p.name);
  if(h){
   body+='<div class="t-evidence"><h4>Kinnisturegistri tehingud ('+h.events.length+')</h4>';
   if(h.comparison)body+='<p>Väike-Kullamaa registriosa nr 36 on seotud võrdlusallikas. Mõisaregister eristab Väike- ja Suur-Kullamaad ning nende liitmisel tekkinud Kullamaa mõisa; selle polügooni samasust ei eeldata. '+link('https://www.ra.ee/apps/andmed/index.php/request/mois?page=17','Eesti ala mõisate register')+'</p>';
   body+='<p class="t-small">Tõenäoline · registri kokkuvõtted. Klõpsa aastale, et liikuda ajajoonel; kuupäev on kinnistuskuupäev või eraldi märgitud sündmuse kuupäev.</p><ol class="t-events">'+[...h.events].reverse().map(e=>'<li'+(yr(e)===year?' class="t-event-active"':'')+'><button type="button" class="t-event-year" data-event-year="'+yr(e)+'" aria-label="Vali aasta '+yr(e)+'">'+esc(dateLabel(e))+'</button><b>'+esc(roleTitle(e))+' · '+esc(e.subject)+'</b><p>'+esc(e.detail)+'</p>'+(e.ref?'<small>'+esc(e.ref)+'</small>':'')+'<small>'+registryLink(e)+'</small></li>').join('')+'</ol></div>';
  }
  const rec=relatedRecords(p.name);
  if(rec.length){
   const current=rec.filter(r=>r.year===year), other=rec.filter(r=>r.year!==year).sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year)).slice(0,4).sort((a,b)=>a.year-b.year);
   body+='<div class="t-evidence"><h4>'+ (current.length?'Valitud aasta teated':'Valitud aastal kirjet pole')+'</h4>'+current.map(recordHtml).join('')+'<h4>Teised dokumenteeritud aastad</h4>'+other.map(recordHtml).join('')+'</div>';
  }
 }
 if(map)body+='<button type="button" id="t-focus">Suurenda valitud maa-ala</button>';
 el.innerHTML=body;
 const focus=$('t-focus');if(focus)focus.onclick=()=>focusRow(row);
 el.querySelectorAll('[data-event-year]').forEach(b=>b.onclick=()=>{changeYear(Number(b.dataset.eventYear));});
 function dl(rows){return '<dl>'+rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>';}
}
function recordHtml(r){
 const s=A.sources[r.source];
 return '<article><b>'+r.year+' · '+esc(r.title)+'</b><small>'+esc(r.confidence)+' · '+esc(r.owner||r.actor||r.holder||r.kind)+'</small><p>'+esc(r.text)+'</p>'+ (s?'<small>'+link(s[1],s[0])+'</small>':'')+'</article>';
}
function setStatus(){
 const msg=[];
 if(!map)msg.push('Kaardi kuvamine ei õnnestunud. Vali nimekirjast või ava allikakirjed.');
 else if(failedBase)msg.push('Taustakaart ei laaditud täielikult; vektorpiirid jäävad nähtavale.');
 if(parcels.checked&&raster.checked&&map&&map.getZoom()<9)msg.push('Katastrikaarti näeb lähemalt. Vajuta „Iganõmme ja Laukna“.');
 if(failedCad&&parcels.checked&&raster.checked)msg.push('Katastrikaardi pilti ei laaditud täielikult; pilootkontuurid jäävad nähtavale.');
 $('t-alert').hidden=!msg.length;$('t-alert').textContent=msg.join(' ');
}
function updateRaster(){
 if(!map)return;
 const show=parcels.checked&&raster.checked&&map.getZoom()>=9;
 if(show&&!map.hasLayer(cad)){failedCad=false;cad.addTo(map);}
 if(!show&&map.hasLayer(cad)){map.removeLayer(cad);failedCad=false;}
 setStatus();
}
function selectRow(row,zoom=false){
 selected=row;details(row);refreshSelection();if(zoom)focusRow(row);
}
function focusRow(row){
 if(!map)return;
 const item=vectorById.get(row.f.properties.id);
 if(item)map.fitBounds(item.layer.getBounds(),{padding:[50,50],maxZoom:row.mode==='parcel'?11:9});
}
function refreshSelection(){
 for(const {layer,row} of vectorById.values()){
  const st=areaStyle(row.f,row.mode);
  layer.setStyle(selected?.f.properties.id===row.f.properties.id?{...st,weight:st.weight+1.6,color:'#992b31'}:st);
 }
 for(const button of $('territory-list').querySelectorAll('button'))button.setAttribute('aria-current',String(button.dataset.id===selected?.f.properties.id));
}
function updateList(){
 const q=search.value.trim().toLocaleLowerCase('et');
 const rows=selectable.filter(row=>(rowTitle(row)+' '+rowSub(row)+' '+(row.f.properties.german||'')).toLocaleLowerCase('et').includes(q));
 $('t-list-title').textContent=year===1917?'Mõisamaad':isFarmYear()?'Talukrundid ja võrdlusalad':year===1919?'Maareformi alad':'Piiride võrdlus';
 $('t-count').textContent=rows.length+' ala'+(q?' otsingus':'');
 const list=$('territory-list');list.replaceChildren();
 for(const row of rows){
  const button=document.createElement('button');button.type='button';button.dataset.id=row.f.properties.id;
  const st=areaStyle(row.f,row.mode);
  button.innerHTML='<i class="t-swatch '+(row.mode==='reference'?'dashed':'')+'" aria-hidden="true" style="--swatch:'+esc(st.fillColor||'transparent')+'"></i><span>'+esc(rowTitle(row))+'<small>'+esc(rowSub(row))+'</small></span>';
  button.addEventListener('click',()=>selectRow(row,true));list.append(button);
 }
 refreshSelection();
}
function updateLabels(){
 if(!map||!labelLayer)return;
 labelLayer.clearLayers();if(!labels.checked)return;
 const z=map.getZoom();
 // At overview, use a small set of useful names; other polygons expose names on hover/click.
 const occupied=[];
 const priority=[...selectable].sort((a,b)=>(a.mode==='parcel'?0:a.mode==='manor'||a.mode==='reform'?1:a.mode==='administrative'?2:3)-(b.mode==='parcel'?0:b.mode==='manor'||b.mode==='reform'?1:b.mode==='administrative'?2:3) || ((b.f.properties.area||0)-(a.f.properties.area||0)));
 for(const row of priority){
  const p=row.f.properties, isParcel=row.mode==='parcel';
  if(isParcel&&z<9)continue;
  if(!isParcel&&z<8&&!focusNames.has(p.name)&&row.mode!=='administrative')continue;
  if(row.mode==='reference'&&isFarmYear()&&z>=9&&!focusNames.has(p.name))continue;
  const pos=L.latLng(p.label[1],p.label[0]);
  if(!map.getBounds().contains(pos))continue;
  const xy=map.latLngToContainerPoint(pos);
  const own=(row.mode==='manor'||row.mode==='reference')?getOwner(p.name):null;
  const reg=(row.mode==='manor'||row.mode==='reference')?registryAt(p.name,year):null;
  const event=row.mode==='reference'?observedOwner(p.name):null;
  const sub=isParcel&&parcelEvidence[p.id]?parcelEvidence[p.id].heading+' · varasem teade':isReform(row.f)&&row.mode==='reform'?'Riigistamine 1919':(reg?shortReport(reg):own?.owner)||(event&&event.ownerKey?event.ownerKey+' · allikateade':null);
  const showSub=(z>=7||(ownerColors.checked&&z>=6))&&sub;
  const name=rowTitle(row);const w=Math.min(195,Math.max(name.length*6,showSub?sub.length*5:0)+10),h=showSub?32:17;
  const box=[xy.x-w/2,xy.y-h/2,xy.x+w/2,xy.y+h/2];
  if(occupied.some(b=>!(box[2]+3<b[0]||box[0]-3>b[2]||box[3]+3<b[1]||box[1]-3>b[3])))continue;
  occupied.push(box);
  L.tooltip({permanent:true,direction:'center',className:'t-zone-label'+(isParcel?' small':''),opacity:.94,interactive:false,pane:'territoryLabels'})
    .setLatLng(pos).setContent(esc(name)+(showSub?'<br><small>'+esc(sub)+'</small>':'')).addTo(labelLayer);
 }
}
function draw(){
 selectable=activeRows();
 const old=selected;
 selected=selectable.find(r=>r.f.properties.id===old?.f.properties.id)||selectable.find(r=>r.f.properties.name===old?.f.properties.name)||null;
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
 note();legend();updateList();details(selected);updateLabels();updateRaster();setStatus();
}
function changeYear(y,zoomFarms=false){
 const target=years.indexOf(Number(y));if(target<0)return;
 const oldFarm=isFarmYear();year=years[target];slider.value=target;
 if(!oldFarm&&isFarmYear())parcels.checked=true;
 if(oldFarm&&!isFarmYear())parcels.checked=false;
 search.value='';
 draw();
 if(zoomFarms&&map)zoomToFarms();
}
function zoomToFarms(){if(map)map.fitBounds([[6530470,509000],[6533200,511800]],{padding:[18,18],maxZoom:10});}
function goRegion(){if(map)map.fitBounds([[6515200,500200],[6538800,522800]],{padding:[14,14],maxZoom:7});}
slider.max=String(years.length-1);slider.value=String(years.indexOf(year));
if(window.L)try{
 const CRS=L.extend({},L.CRS.Simple,{code:'EPSG:3301',projection:L.Projection.LonLat,transformation:new L.Transformation(1,-40500,-1,5993000),scale:z=>Math.pow(2,z)/4000,zoom:s=>Math.log(s*4000)/Math.LN2,infinite:true});
 const Tms=L.TileLayer.extend({getTileUrl(c){return 'https://tiles.maaamet.ee/tm/tms/1.0.0/'+this._url+'/'+c.z+'/'+c.x+'/'+(-c.y-1)+'.png';}});
 map=L.map('territory-map',{crs:CRS,minZoom:6,maxZoom:12,zoomSnap:.5,zoomDelta:.5,zoomControl:true,maxBounds:[[6506000,490000],[6548000,533000]],maxBoundsViscosity:.85});
 map.createPane('survey');map.getPane('survey').style.zIndex=250;
 map.createPane('territoryAreas');map.getPane('territoryAreas').style.zIndex=400;
 map.createPane('territoryParcels');map.getPane('territoryParcels').style.zIndex=435;
 map.createPane('territoryReference');map.getPane('territoryReference').style.zIndex=415;
 map.createPane('territoryLabels');map.getPane('territoryLabels').style.zIndex=610;map.getPane('territoryLabels').style.pointerEvents='none';
 base=new Tms('kaart',{maxZoom:12,maxNativeZoom:12,attribution:'Maa- ja Ruumiamet'}).addTo(map);
 base.on('loading',()=>{failedBase=false;setStatus();});base.on('tileerror',()=>{failedBase=true;setStatus();});
 cad=L.tileLayer.wms('https://kaart.maaamet.ee/wms/ajalooline',{pane:'survey',layers:'kk1940',format:'image/jpeg',version:'1.1.1',tileSize:1024,minZoom:9,maxZoom:12,opacity:.90,attribution:'Katastrikaart 1930–1944 · Maa- ja Ruumiamet'});
 cad.on('loading',()=>{failedCad=false;setStatus();});cad.on('tileerror',()=>{failedCad=true;setStatus();});
 areasLayer=L.layerGroup().addTo(map);farmsLayer=L.layerGroup().addTo(map);labelLayer=L.layerGroup().addTo(map);
 L.control.scale({metric:true,imperial:false,maxWidth:120}).addTo(map);
 map.attributionControl.addAttribution('Ajaloolised halduspiirid: Rahvusarhiiv');
 goRegion();map.on('zoomend moveend',()=>{updateLabels();updateRaster();});
}catch(e){console.error('Maavalduste kaart',e);map=null;}
slider.addEventListener('input',()=>changeYear(years[Number(slider.value)]));
$('t-prev').onclick=()=>changeYear(years[Math.max(0,Number(slider.value)-1)]);
$('t-next').onclick=()=>changeYear(years[Math.min(years.length-1,Number(slider.value)+1)]);
for(const b of document.querySelectorAll('[data-year]'))b.onclick=()=>changeYear(Number(b.dataset.year),Number(b.dataset.year)===1936);
ref.onchange=draw;parcels.onchange=draw;ownerColors.onchange=draw;labels.onchange=updateLabels;raster.onchange=updateRaster;search.addEventListener('input',updateList);
$('t-reset').onclick=goRegion;$('t-farms').onclick=()=>{parcels.checked=true;draw();zoomToFarms();};
if(!map){$('territory-map').textContent='Kaardi kuvamine ei õnnestunud.';$('t-reset').disabled=true;$('t-farms').disabled=true;}
draw();
})();
