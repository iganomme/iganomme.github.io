/* Pere teekond ajakaardil: kus isaliini pere eri aegadel elas. Kohad pärinevad kaardi kohaandmetest (map.js, TM.P), lood isikulehtedelt.
   Koordinaadid EPSG:3301 [N,E]. Elavate inimeste kodusid siin ei ole. */
window.LAND_FAMILY={stops:[
 {y:1686,ne:[6526120,506369],n:'Mätto küla',p:'zm',pn:'Ketu Maddis',c:'Jälg ja oletus',t:'Siin pidas talu Ketu Maddis. Ta võis olla Pükso Jaagu isa, aga see ei ole tõestatud.'},
 {y:1718,ne:[6522490,517860],n:'Pükso talu, Übina küla',p:'r3',pn:'Pükso Jaak',c:'Tõestatud',t:'Isaliini vanim kindel kodu. Talu täpne koht külas ei ole teada, märk näitab küla.'},
 {y:1744,ne:[6522118,517911],n:'Peedu talu, Übina küla',p:'p1',pn:'Peedu Maddis',c:'Tõenäoline',t:'Maddis läks umbes 1744. aastal Peedule peremeheks. Pärast teda pidas talu poeg Jüri.'},
 {y:1826,ne:[6531002,509583],n:'Vainu talu, Laukna',p:'p3',pn:'Jaan Monop',c:'Tõenäoline',t:'Jaan lahkus 1826. aastal Tollist ja oli 1834. aastaks siin peremees. 1835. aastal sai pere nimeks Monop.'},
 {y:1903,ne:[6534315,511775],n:'Leevre mõis',p:'p5',pn:'Karl Monop',c:'Tõenäoline',t:'Karl ja Leena abiellusid 1903. aastal ja elasid Leevre ja Sooniste kandis.'},
 {y:1913,ne:[6536045,512405],n:'Sooniste mõis',p:'p6',pn:'Voldemar',c:'Tõestatud',t:'Siin sündis 7. oktoobril 1913 Voldemar.'},
 {y:1926,ne:[6532541,510735],n:'Iganõmme talu',p:'w5',pn:'Leena Iganõmme',c:'Tõenäoline',t:'Talu tekkis Leevre mõisa maade jagamisel. Karl suri 1926. aastal ja Leena pidas talu edasi. 1936. aastal sai pere talult nime.'},
 {y:1938,ne:[6531958,514527],n:'Nõmme talu',p:'p6',pn:'Voldemar',c:'Tõenäoline',t:'Voldemar elas 1938. aasta lõpus siin. Ema Leena ja nooremad lapsed olid Iganõmmel.'},
 {y:1960,ne:[6541316,511274],n:'Soosalu',p:'p6',pn:'Voldemar',c:'Tõenäoline',t:'1960. aastal oli Voldemar siin metsavaht. Märk on umbkaudne.'}
],init({map,L,year,go}){
 const S=this.stops,b=document.getElementById('t-pere');if(!b)return;const k=document.getElementById('t-pere-k');if(!map){b.disabled=true;if(k)k.disabled=true;return}
 map.createPane('pere');map.getPane('pere').style.zIndex=580;map.createPane('pereLine');map.getPane('pereLine').style.zIndex=540;
 const g=L.layerGroup().addTo(map),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');let on=true,cy=year;
 const off=(s,i)=>{const near=S.findIndex((q,j)=>j<i&&Math.hypot(q.ne[0]-s.ne[0],q.ne[1]-s.ne[1])<900);return near<0?[17,17]:[-8,17]};
 const draw=y=>{cy=y;g.clearLayers();b.setAttribute('aria-pressed',String(on));if(k)k.checked=on;if(!on)return;const V=S.filter(s=>s.y<=y),l=V.length-1;
  V.forEach((s,i)=>{if(i){const q=V[i-1],un=i===1;L.polyline([q.ne,s.ne],{pane:'pereLine',interactive:false,color:'#fff',weight:7,opacity:.85}).addTo(g);L.polyline([q.ne,s.ne],{pane:'pereLine',interactive:false,color:'#c3172b',weight:3.5,dashArray:un?'3 8':null}).addTo(g)}});
  V.forEach((s,i)=>{const m=L.marker(s.ne,{pane:'pere',keyboard:true,title:s.n,zIndexOffset:i===l?1000:i,icon:L.divIcon({className:'at-pere'+(i===l?' now':''),html:'<b>'+(i+1)+'</b>'+(i===l?'<span>'+esc(s.n)+'</span>':''),iconSize:[34,34],iconAnchor:off(s,i)})});
   m.bindPopup('<div class="at-pp"><small>'+s.y+' · '+esc(s.c)+'</small><h3>'+esc(s.n)+'</h3><p>'+esc(s.t)+'</p><p><a href="inimene.html?id='+s.p+'">'+esc(s.pn)+'</a></p></div>',{minWidth:230,maxWidth:260,autoPanPaddingTopLeft:[20,110],autoPanPaddingBottomRight:[20,30]});m.addTo(g)})};
 this.year=draw;
 const fit=()=>{const w=innerWidth>820,V=S.filter(s=>s.y<=cy);map.fitBounds(L.latLngBounds((V.length>1?V:S).map(s=>s.ne)),{paddingTopLeft:[40,w?110:85],paddingBottomRight:[w?400:50,w?165:45],maxZoom:8.5})};
 const flip=()=>{on=!on;draw(cy);if(on)fit()};b.onclick=flip;if(k)k.onchange=flip;
 const c=document.querySelector('[data-pere]');if(c)c.onclick=()=>{on=true;document.getElementById('at-stage')?.scrollIntoView({behavior:'smooth',block:'start'});go(1960);draw(1960);fit()};
 draw(year);fit()}};
