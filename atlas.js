/* Interaktiivne, aastapõhine vaatluskaart. Mitte omandi või rahvastiku interpolatsioon. */
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const dataset=window.LAND_ATLAS;
  if(!dataset){$('atlas-details').textContent='Andmefail ei laaditunud. Ava ajaloolised kaardiallikad.';return;}
  const {sites,sources,records}=dataset;
  const years=[...new Set(records.map(r=>r.year).concat(2026))].sort((a,b)=>a-b);
  const groupColors={'Väike-Kullamaa':'#7368ad','Tolli':'#237f77','Leevre':'#b36b37','Luiste':'#8c604f','Laukna':'#8e586d','Sipa':'#517ca9','Maidla':'#738448','Käända':'#795b43','Koluvere':'#8a713c'};
  const ownerColors={'Lyven':'#ad6435','Treiden':'#6952a3','Wrangell':'#456e9d','Toll':'#a04d5d','Huene':'#338577','Lilienfeld':'#88682e','Buxhoevden':'#657a3a','Riik':'#526273'};
  const kinds={owner:'Mõisa omand / valdus',claim:'Vaidlus või nõue',holding:'Talupidamine',parcel:'Krundiplaan',population:'Rahvastikukanne'};
  const populationColor='#275b85',claimColor='#a35d2c';
  const slider=$('atlas-year'), place=$('atlas-place'), cad=$('atlas-cad'), opacity=$('atlas-opacity');
  const filterButtons=[...document.querySelectorAll('[data-mode]')];
  let mode='all', map=null, base=null, cadastral=null, markers=null, selected=null, visible=[];
  let baseFailed=false, cadFailed=false, cadLoading=false;
  const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  slider.max=years.length-1;slider.value=years.indexOf(1936);
  $('atlas-start').textContent=years[0];$('atlas-end').textContent=years[years.length-1];
  for(const name of [...new Set(records.map(r=>r.group))].sort((a,b)=>a.localeCompare(b,'et'))){
    const option=document.createElement('option');option.value=name;option.textContent=name;place.append(option);
  }
  function isOwnership(r){return r.kind==='owner'||r.kind==='claim';}
  function modeMatches(r){
    return mode==='all'||mode==='owner'&&isOwnership(r)||mode==='land'&&(r.kind==='holding'||r.kind==='parcel'||r.kind==='claim')||mode==='population'&&!!r.population;
  }
  function currentYear(){return years[Number(slider.value)];}
  function color(r){
    if(mode==='population')return populationColor;
    if(isOwnership(r))return ownerColors[r.ownerKey]||(r.kind==='claim'?claimColor:groupColors[r.group])||'#777';
    return groupColors[r.group]||'#777';
  }
  function shape(r){return r.kind==='owner'?'square':r.kind==='claim'?'diamond':'';}
  function shortLabel(r){return mode==='population' ? r.population : r.owner||r.actor||r.holder||r.area||r.holdings||r.group;}
  function legendKey(r){
    if(mode==='population') return 'Rahvastikukanne';
    if(isOwnership(r)) return r.ownerKey? r.ownerKey+' · '+(r.owner?'omanik':'valdus / tehing'):'Vaidlus / nõue';
    return r.group;
  }
  function dot(r){return '<i aria-hidden="true" class="atlas-dot '+shape(r)+'" style="--dot:'+color(r)+'"></i>';}
  function setStatus(){
    const available=currentYear()>=1930&&currentYear()<=1944;
    const on=!!(map&&cadastral&&map.hasLayer(cadastral));
    let msg=[];
    if(!map)msg.push('Kaardi kuvamine ei õnnestunud. Allikakirjed on siiski loetavad.');
    else if(baseFailed)msg.push('Taustakaart ei laaditud täielikult; kohamärgid jäävad alles.');
    if(available&&cad.checked&&map&&!on)msg.push('Krundipiiride nägemiseks suurenda kaarti või vali allikakirje.');
    if(on&&cadLoading)msg.push('Laen 1930–1944 katastrikaarti…');
    else if(on&&cadFailed)msg.push('Katastrikaardi pilti ei õnnestunud täielikult laadida. Ava arhiivikaart allikaviitest.');
    $('atlas-status').hidden=!msg.length;
    $('atlas-status').textContent=msg.join(' ');
  }
  function updateMapLayer(){
    const available=currentYear()>=1930&&currentYear()<=1944;
    cad.disabled=!available||!map;opacity.disabled=!available||!cad.checked||!map;
    if(map&&cadastral){
      // Ametlik WMS on ajalooliste kruntide alus; kaarti ei joonistata punktidest.
      const show=available&&cad.checked&&map.getZoom()>=9;
      if(show&&!map.hasLayer(cadastral)){cadFailed=false;cadLoading=true;cadastral.addTo(map);}
      else if(!show&&map.hasLayer(cadastral)){map.removeLayer(cadastral);cadFailed=false;cadLoading=false;}
      $('atlas-map-note').textContent=show?'Katastrikaart 1930–1944 · Maa- ja Ruumiamet. Nähtavad piirid pärinevad selle perioodi kaardikihist, mitte valitud aasta täpsest rekonstruktsioonist.':'Tänapäevane taustkaart · Maa- ja Ruumiamet. Kohamärgid on piirkondlikud orientiirid.';
    }else $('atlas-map-note').textContent='Kaardivaade ei ole kättesaadav. Vaata allikakirjeid ja kaardiviiteid.';
    setStatus();
  }
  function updateLegend(){
    const legends=new Map();
    for(const r of visible){if(!r.site)continue;const key=legendKey(r);if(!legends.has(key))legends.set(key,r);}
    $('atlas-legend').innerHTML=[...legends.entries()].map(([key,r])=>'<span>'+dot(r)+safe(key)+'</span>').join('');
  }
  function showHistory(r){
    const h=$('atlas-history');
    if(!r||!r.site){h.hidden=true;h.replaceChildren();return;}
    // Group history offers other source years without inventing persistence or tenure.
    const candidates=records.filter(x=>x.group===r.group&&x.year!==r.year&&modeMatches(x))
      .sort((a,b)=>Math.abs(a.year-r.year)-Math.abs(b.year-r.year)||a.year-b.year).slice(0,7).sort((a,b)=>a.year-b.year);
    h.hidden=!candidates.length;h.replaceChildren();if(!candidates.length)return;
    const title=document.createElement('h3');title.textContent=r.group+' · teised allikaaastad';h.append(title);
    for(const item of candidates){
      const b=document.createElement('button');b.type='button';
      b.innerHTML='<b>'+item.year+'</b><span>'+safe(item.title)+'</span>';
      b.addEventListener('click',()=>{slider.value=years.indexOf(item.year);render(item.id,true);});
      h.append(b);
    }
  }
  function showDetails(r){
    selected=r||null;
    const card=$('atlas-details');
    if(!r){
      card.innerHTML='<h3>'+(currentYear()===2026?'Tänapäeva võrdlus':'Allikakirjeid pole')+'</h3><p>'+(currentYear()===2026?'Praegusi omanikke ja elanikke ei kaardistata. Võrdle taustakaardil paiku varasemate allikatega.':'Valitud aasta ja filtri all pole praegu kirjeid. Andmete puudumine ei tähenda, et talusid või elanikke ei olnud.')+'</p>';
      showHistory(null);return;
    }
    const source=sources[r.source], rows=[['Allika aasta',r.year],['Piirkond',r.group],['Kirje liik',kinds[r.kind]],['Omanik / ostja',r.owner||'Teadmata']];
    if(r.actor)rows.push([r.role||'Dokumendis nimetatud',r.actor]);
    if(r.owner&&r.role)rows.push(['Roll',r.role]);
    if(r.holder)rows.push(['Peremees / loendis nimetatud',r.holder]);
    rows.push(['Maaarvestus / pindala',r.area||'Teadmata']);
    if(r.holdings)rows.push(['Talude arv',r.holdings]);
    const pos=r.site?sites[r.site].name:'Täpsem asukoht teadmata';
    rows.push(['Kaardimärgi asukoht',pos]);
    const peopleHtml=Array.isArray(r.people)&&r.people.length?'<div class="atlas-people" aria-label="Seotud isikulehed">'+r.people.map(p=>'<a href="inimene.html?id='+safe(p.id)+'">'+safe(p.name)+' →</a>').join('')+'</div>':'';
    card.innerHTML='<h3>'+safe(r.title)+'</h3><p class="atlas-meta"><span class="atlas-confidence">'+safe(r.confidence)+'</span>'+(r.basis?' · '+safe(r.basis):'')+'</p>'+
      (r.population?'<p class="atlas-metric">'+safe(r.population)+'</p><p class="atlas-meta">'+safe(r.populationNote)+'</p>':'')+
      '<dl>'+rows.map(([k,v])=>'<dt>'+safe(k)+'</dt><dd>'+safe(v)+'</dd>').join('')+'</dl>'+peopleHtml+'<p>'+safe(r.text)+'</p>'+
      '<p class="atlas-details-source"><a target="_blank" rel="noopener" href="'+safe(source[1])+'">'+safe(source[0])+'</a></p>'+
      '<p class="atlas-meta">'+(r.site?'Punkt on senise ajakaardi piirkondlik orientiir; see ei näita omandipiiri.':'Asukoha täpsustamiseni puudub kaardimärk.')+'</p>'+
      (r.site&&map?'<button id="atlas-focus" type="button">Suurenda piirkonda</button>':'');
    const focus=$('atlas-focus');if(focus)focus.addEventListener('click',()=>map.setView(sites[r.site].ne,10));
    for(const button of $('atlas-list').querySelectorAll('button'))button.setAttribute('aria-current',String(button.dataset.record===r.id));
    showHistory(r);
    // Keep marker selection synchronized, without moving the map on every click.
    if(markers)renderMarkers();
  }
  function renderMarkers(){
    if(!map||!markers)return;
    markers.clearLayers();
    for(const site of new Set(visible.filter(r=>r.site).map(r=>r.site))){
      const rs=visible.filter(r=>r.site===site);
      const r=rs.includes(selected)?selected:rs[0];
      const picked=rs.includes(selected);
      const count=rs.length;
      const label=count>1?sites[site].name+' · '+count+' kirjet':r.ownerKey?r.ownerKey+' · '+sites[site].name:sites[site].name;
      const html='<span class="atlas-pin '+(r.kind==='owner'?'square':r.kind==='claim'?'claim':'')+(picked?' chosen':'')+'" style="--marker:'+color(r)+'">'+(count>1?count:r.kind==='owner'?'M':r.kind==='claim'?'!':mode==='population'?'R':'')+'</span>';
      const icon=L.divIcon({className:'atlas-map-pin',html,iconSize:[26,26],iconAnchor:[13,13],tooltipAnchor:[0,-15]});
      L.marker(sites[site].ne,{icon,keyboard:true,title:label,alt:label,riseOnHover:true}).bindTooltip(safe(label),{permanent:true,direction:'top',className:'atlas-map-label',opacity:.93})
        .on('click',()=>showDetails(r)).addTo(markers);
    }
  }
  function fitVisible(){
    if(!map)return;
    const points=[...new Set(visible.filter(r=>r.site).map(r=>r.site))].map(id=>sites[id].ne);
    if(points.length===1){map.setView(points[0],currentYear()>=1930&&currentYear()<=1944?10:9);}
    else if(points.length>1){map.fitBounds(L.latLngBounds(points),{maxZoom:9,padding:[45,45]});}
    else map.setView([6530000,512000],7);
  }
  function render(preferredId=null,recenter=false){
    const year=currentYear();
    const old=selected;
    $('atlas-year-label').textContent=year;slider.setAttribute('aria-valuetext',String(year));
    $('atlas-prev').disabled=Number(slider.value)===0;$('atlas-next').disabled=Number(slider.value)===years.length-1;
    visible=records.filter(r=>r.year===year&&(place.value==='all'||r.group===place.value)&&modeMatches(r));
    const list=$('atlas-list');list.replaceChildren();
    for(const r of visible){
      const b=document.createElement('button');b.type='button';b.className='atlas-result';b.dataset.record=r.id;
      b.innerHTML=dot(r)+'<span>'+safe(r.title)+'<small>'+safe(shortLabel(r))+'</small></span>';
      b.addEventListener('click',()=>{showDetails(r);if(map&&r.site)map.setView(sites[r.site].ne,r.kind==='parcel'?10:9);});
      list.append(b);
    }
    $('atlas-summary').textContent=visible.length+' kirjet'+(visible.some(r=>!r.site)?' · '+visible.filter(r=>!r.site).length+' ilma kaardipunktita':'');
    updateLegend();
    const next=visible.find(r=>r.id===preferredId)||visible.find(r=>r.id===old?.id)||visible.find(r=>r.site&&r.site===old?.site)||visible[0]||null;
    showDetails(next);
    if(recenter)fitVisible();
    updateMapLayer();
  }
  // Existing site's official EPSG:3301 coordinate system and TMS grid.
  if(window.L){try{
    const CRS=L.extend({},L.CRS.Simple,{code:'EPSG:3301',projection:L.Projection.LonLat,transformation:new L.Transformation(1,-40500,-1,5993000),scale:z=>Math.pow(2,z)/4000,zoom:s=>Math.log(s*4000)/Math.LN2,infinite:true});
    const Tms=L.TileLayer.extend({getTileUrl(c){return 'https://tiles.maaamet.ee/tm/tms/1.0.0/'+this._url+'/'+c.z+'/'+c.x+'/'+(-c.y-1)+'.png';}});
    map=L.map('atlas-map',{crs:CRS,minZoom:6,maxZoom:12,zoomControl:true}).setView(sites.laukna.ne,10);
    map.createPane('atlasHistorical');map.getPane('atlasHistorical').style.zIndex=250;
    base=new Tms('kaart',{maxZoom:12,maxNativeZoom:12,attribution:'Maa- ja Ruumiamet',keepBuffer:1}).addTo(map);
    base.on('loading',()=>{baseFailed=false;setStatus();});
    base.on('tileerror',()=>{baseFailed=true;setStatus();});
    cadastral=L.tileLayer.wms('https://kaart.maaamet.ee/wms/ajalooline',{pane:'atlasHistorical',layers:'kk1940',format:'image/jpeg',version:'1.1.1',tileSize:512,keepBuffer:0,minZoom:9,maxZoom:12,opacity:.85,attribution:'Maa- ja Ruumiamet · 1930–1944'});
    cadastral.on('loading',()=>{cadLoading=true;cadFailed=false;setStatus();});
    cadastral.on('load',()=>{cadLoading=false;setStatus();});
    cadastral.on('tileerror',()=>{cadFailed=true;cadLoading=false;setStatus();});
    markers=L.layerGroup().addTo(map);map.on('zoomend',updateMapLayer);
    $('atlas-reset').addEventListener('click',()=>{map.setView([6530000,512000],7);updateMapLayer();});
    opacity.addEventListener('input',()=>cadastral.setOpacity(Number(opacity.value)/100));
  }catch(e){map=null;}}
  if(!map){$('atlas-map').textContent='Kaardi kuvamine ebaõnnestus. Allikakirjed on siiski loetavad.';$('atlas-reset').disabled=true;}
  slider.addEventListener('input',()=>render(null,true));
  place.addEventListener('change',()=>render(null,true));
  for(const b of filterButtons)b.addEventListener('click',()=>{mode=b.dataset.mode;for(const f of filterButtons)f.setAttribute('aria-pressed',String(f===b));render(null,true);});
  cad.addEventListener('change',updateMapLayer);
  $('atlas-prev').addEventListener('click',()=>{slider.value=Math.max(0,Number(slider.value)-1);render(null,true);});
  $('atlas-next').addEventListener('click',()=>{slider.value=Math.min(years.length-1,Number(slider.value)+1);render(null,true);});
  render('laukna1936');
})();
