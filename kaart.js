/* Kaart: mõisad ja pere kodud aastate kaupa. Piirid ja omanikud: atlas-territory-data.js, atlas-ownership.js. Koordinaadid EPSG:3301. */
(()=>{
const $=i=>document.getElementById(i),D=window.LAND_TERRITORY,O=window.LAND_OWNERSHIP.histories,h=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const H={matto:[6526120,506369,'Mätto küla'],pukso:[6522490,517860,'Pükso talu'],peedu:[6522118,517911,'Peedu talu'],vainu:[6531002,509583,'Vainu talu'],leevre:[6534315,511775,'Leevre mõis'],soon:[6536045,512405,'Sooniste mõis'],iga:[6532541,510735,'Iganõmme talu'],nomme:[6531958,514527,'Nõmme talu'],soos:[6541316,511274,'Soosalu']};
const ALL=[[6515500,500500],[6543500,523500]];
const S=[
{y:1456,l:'1456',t:'Übina küla müüakse',m:'Tolli',b:ALL,x:'Vennad Lievenid ostavad Übina küla. Seal on 11 talu. Sellest külast saab hiljem meie pere vanim kindel kodu, aga pere enda kohta selle aja kirjeid ei ole.'},
{y:1686,l:'1686',t:'Võimalik algus Mättos',m:'Kullamaa',at:'matto',past:[],b:[[6518500,500500],[6532500,519500]],q:1,x:'Mätto külas peab talu [[zm|Ketu Maddis]]. Ta võis olla Pükso Jaagu isa. See on oletus, mitte tõestatud side.'},
{y:1718,l:'1718',t:'Pükso Jaak Übinas',m:'Tolli',at:'pukso',b:[[6516500,503500],[6534500,524500]],x:'[[r3|Pükso Jaak]] peab talu Tolli mõisa Übina külas. Tema on isaliini vanim kindel mees. Pere on mõisa pärisorjad.'},
{y:1744,l:'1744',t:'Üle küla Peedule',m:'Tolli',at:'peedu',past:['pukso'],b:'Tolli',x:'Jaagu poeg [[p1|Maddis]] saab umbes 1744. aastal Peedu talu peremeheks. Pärast teda peab talu tema poeg [[p2|Jüri]].'},
{y:1826,l:'1826',t:'Tollist Lauknasse',m:'Koluvere',at:'vainu',past:['pukso','peedu'],b:[[6518500,503500],[6535500,520500]],x:'[[p3|Jaan]] lahkub Tollist. Hiljemalt 1834. aastal on ta Vainu talu peremees ja 1835. aastal saab pere nimeks Monop.'},
{y:1903,l:'1903',t:'Karl ja Leena Leevrel',m:'Leevre',at:'leevre',past:['pukso','peedu','vainu'],b:[[6529000,503500],[6543000,519000]],x:'[[p5|Karl Monop]] ja [[w5|Leena Preimann]] abielluvad ja elavad Leevre ja Sooniste kandis.'},
{y:1913,l:'1913',t:'Voldemar sünnib',m:'Sooniste',at:'soon',past:['vainu','leevre'],b:[[6529000,503500],[6543000,519000]],x:'[[p6|Voldemar]] sünnib 7. oktoobril 1913 Soonistes.'},
{y:1919,l:'1919',t:'Mõisad võetakse riigile',st:1,past:['vainu','leevre','soon'],b:ALL,x:'Maaseadus võtab mõisad omanikelt ära. Värvitud on need mõisad, mille kohta on tehing registrist leitud. Maa jagatakse taludeks.'},
{y:1936,l:'1936',t:'Iganõmme talu',farms:'laukna',at:'iga',hot:'iganomme',b:[[6530350,508700],[6533650,512100]],x:'Leevre mõisa maast saab Iganõmme talu ja talult saab pere 1936. aastal uue nime. All Lauknas on veel alles Vainu talu. Mihkel Ristheini vanematel oli tõenäoliselt Meuse talu.'},
{y:1937,l:'1930. aastad',t:'Vana kodukoht Übinas',farms:'tolli',hot2:['putko','peedu'],b:[[6521650,517250],[6523150,518850]],x:'Vanad talunimed on 1930. aastate kaardil alles: Pukso, Peedu, Madise, Uustalu ja Allika. Puksu ja Peedu on jõe ääres ka tänasel kaardil. Kas maa on sama mis Pükso Jaagu ajal, ei ole teada.'},
{y:1960,l:'1960',t:'Metsavaht Soosalus',at:'soos',past:['vainu','leevre','soon','iga','nomme'],b:[[6529000,501500],[6545000,521500]],x:'1938. aasta lõpus elab [[p6|Voldemar]] Nõmme talus. 1960. aastal on ta Soosalu metsavaht. Koht on kaardil umbkaudne.'}
];
const TOLLI=new Set(['allika','putko','uustalu','madise','peedu','ketu']),FN={putko:'Pukso',peedu:'Peedu',meuse:'Meuse',a5:'A5'};
const SIPA=[[1617,'Fersen'],[1816,'Rosenthal'],[1891,'Wetter-Rosenthal'],[1919,'riik']];
const COL={"Buxhoeveden":"#93b9cf","Löwen":"#a9b6d6","Mohrenschildt":"#b5c78f","Mohrenschildt / Wetter-Rosenthal":"#b5c78f","Wetter-Rosenthal":"#d6dda8","Rosenthal":"#d6dda8","Fersen":"#d9cf9c","Lieven":"#e2b36f","Toll":"#dba488","Güldenstubbe":"#d3b765","Lilienfeld":"#cda9c6","Stackelberg":"#e0b184","Sivers":"#d9c27a","Maydell":"#c5b0d3","Rudnitski-Sipaillo":"#c8adcf","Laurson":"#c8adcf","Gruenewaldt":"#e6bfa8","Zindt":"#e6bfa8","Lode":"#b3c8a0","Berg":"#b3c8a0","Pilar von Pilchau":"#a8c3a4","Dannenstern":"#d3a7a7","Baranoff":"#d3a7a7","riik":"#d8d3c6"};
const GAP={Koluvere:[1680,1723],Maidla:[1665,1723],Leevre:[1710,1767],Loodna:[1702,1739]};
const own=(n,y)=>{if(GAP[n]&&y>=GAP[n][0]&&y<=GAP[n][1])return null;if(n==='Sipa'){const a=SIPA.filter(e=>e[0]<=y).pop();return a?a[1]:null}let r=null;for(const e of O[n]?.events||[])if(+String(e.date).slice(0,4)<=y&&e.group&&e.role!=='note')r=e.group;return r};
const mn=k=>k==='Kullamaa'?'Väike-Kullamaa':k;
const nm=(g,y)=>g==='riik'?(y<1919?'Rootsi riik':'Eesti riik'):g==='Mohrenschildt / Wetter-Rosenthal'?'Mohrenschildt ja Wetter-Rosenthal':g;
const F=D.snapshots[1917],low=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rich=s=>h(s).replace(/\[\[(\w+)\|([^\]]+)\]\]/g,(_,i,t)=>`<a href="inimene.html?id=${i}">${t}</a>`);
let n=0,want=false,tiles=()=>{},map,lyr,par,pins,lab,today=null;
$('k-years').innerHTML=S.map((s,i)=>`<button type="button" data-i="${i}">${s.l}</button>`).join('');
const HOUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.5 12 4l8.5 7.5M6 10v9.5h12V10M10 19.5V14h4v5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const manorStyle=f=>{const s=S[n],k=f.properties.name,g=own(k,s.y),me=k===s.m,far=!!s.farms,state=s.y>=1919;let fill='#efe5cf',op=1;
 if(state){if(s.st&&g==='riik')fill='#a9c3b0'}else if(g)fill=COL[g]||'#ddcfae';
 return{color:me?'#c3172b':'#fffaf0',weight:me?3.5:far?1:1.4,opacity:1,fillColor:fill,fillOpacity:far?0:today?.42:op,lineJoin:'round'}};
const farmStyle=f=>{const s=S[n],i=f.properties.id,a=i===s.hot,b=(s.hot2||[]).includes(i)||(s.hot&&(i==='vainu'||i==='meuse'));return{color:a||b?'#c3172b':'#8d7b52',weight:a?3.5:b?2.5:1.3,fillColor:a?'#ee9f97':b?'#f4cfc3':'#fbf5e4',fillOpacity:a||b?.8:.72,lineJoin:'round'}};
const owners=k=>{const L=[];for(const e of k==='Sipa'?SIPA.map(a=>({date:a[0],group:a[1],role:''})):O[k]?.events||[])if(e.group&&e.role!=='note'&&L[L.length-1]?.[1]!==e.group)L.push([String(e.date).slice(0,4),e.group]);return L};
const manorPop=f=>{const p=f.properties,L=owners(p.name),y=S[n].y,c=own(p.name,y);return `<div class="k-pop"><h3>${h(mn(p.name))}</h3>${L.length?`<table>${L.map(([a,g])=>`<tr${g===c&&+a<=y&&!L.some(q=>+q[0]>+a&&+q[0]<=y)?' class="on"':''}><td>${a}</td><td>${h(nm(g,+a))}</td></tr>`).join('')}</table>`:'<p>Omanikke ei ole veel uuritud.</p>'}</div>`};
const labels=()=>{lab.clearLayers();const s=S[n],box=[],sz=map.getSize(),hit=r=>box.some(b=>r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1]);
 const pin=[...(s.past||[]).map(i=>[H[i],0]),...(s.at?[[H[s.at],1]]:[])];for(const[c,a]of pin){const p=map.latLngToContainerPoint([c[0],c[1]]);box.push(a?[p.x-22,p.y-22,p.x+30+c[2].length*8.5,p.y+22]:[p.x-9,p.y-9,p.x+9,p.y+9])}
 const put=(ll,a,b,cls,off)=>{const p=map.latLngToContainerPoint(ll),w=Math.max(a.length*8.2,(b||'').length*6.9)/2+4,t=b?19:10;for(const[dx,dy]of off||[[0,0],[0,26],[0,-26],[34,14],[-34,14],[0,46],[0,-46]]){const r=[p.x+dx-w,p.y+dy-t,p.x+dx+w,p.y+dy+t];if(r[0]<4||r[2]>sz.x-4||r[1]<4||r[3]>sz.y-4||hit(r))continue;box.push(r);L.marker(map.containerPointToLatLng([p.x+dx,p.y+dy]),{interactive:false,keyboard:false,pane:'lab',icon:L.divIcon({className:'k-lab '+cls,iconSize:[0,0],html:`<span><b>${h(a)}</b>${b?`<small>${h(b)}</small>`:''}</span>`})}).addTo(lab);return}};
 const hs=i=>i==='vainu'||i==='meuse'||(s.hot2||[]).includes(i);if(s.farms){for(const f of [...D.parcels].sort((a,b)=>hs(b.properties.id)-hs(a.properties.id))){if(f.properties.id==='a5')continue;if(TOLLI.has(f.properties.id)!==(s.farms==='tolli')||f.properties.id===s.hot)continue;const r=f.geometry.coordinates[0],c=[0,0];r.forEach(q=>{c[0]+=q[1]/r.length;c[1]+=q[0]/r.length});put(c,FN[f.properties.id]||f.properties.name.split(' /')[0],'',hs(f.properties.id)?'hot':'',[[0,0],[0,-7],[0,7]])}return}
 (s.past||[]).forEach(i=>{const c=H[i];const p=map.latLngToContainerPoint([c[0],c[1]]),w=c[2].length*4+18;put([c[0],c[1]],c[2],'','past',[[w,0],[-w,0],[0,20],[0,-20]])});
 const R=F.map(f=>({f,g:own(f.properties.name,s.y)})).sort((a,b)=>(b.f.properties.name===s.m)-(a.f.properties.name===s.m)||!!b.g-!!a.g||b.f.properties.area-a.f.properties.area);
 for(const{f,g}of R){const p=f.properties,me=p.name===s.m;const show=s.y<1919?g:s.st&&g==='riik';if(!me&&!show&&sz.x<700)continue;put([p.label[1],p.label[0]],mn(p.name),s.y<1919&&g?nm(g,s.y):'',me?'hot':show?'':'dim')}};
const show=(i,fly=true)=>{n=Math.max(0,Math.min(S.length-1,i));const s=S[n];
 $('k-y').textContent=s.l;$('k-t').textContent=s.t;$('k-x').innerHTML=rich(s.x);const g=s.m&&own(s.m,s.y);$('k-o').innerHTML=s.m?`Mõis: <b>${h(mn(s.m))}</b>${g?`<br>Omanik: <b>${h(nm(g,s.y))}</b>`:''}`:'';$('k-o').hidden=!s.m;const vg={2:'ketu',3:'ubina',4:'ubina',5:'laukna',9:'laukna',10:'ubina'}[n+1];$('k-v').hidden=!vg;$('k-vb').onclick=()=>window.KAART.vanad(vg);
 $('k-prev').disabled=!n;$('k-next').disabled=n===S.length-1;$('k-next').textContent=n===S.length-1?'Lõpp':'Edasi';
 [...$('k-years').children].forEach((b,j)=>{b.setAttribute('aria-current',j===n?'step':'false');b.classList.toggle('done',j<n)});const a=$('k-years').children[n],w=$('k-years');w.scrollTo({left:a.offsetLeft-w.clientWidth/2+a.offsetWidth/2,behavior:low?'auto':'smooth'});
 if(!map)return;map.closePopup();tiles(!!s.farms||want);$('k-today').hidden=!!s.farms;lyr.setStyle(manorStyle);const me=lyr.getLayers().find(q=>q.feature.properties.name===s.m);me?.bringToFront();
 par.clearLayers();if(s.farms)L.geoJSON({type:'FeatureCollection',features:D.parcels},{pane:'farm',coordsToLatLng:c=>L.latLng(c[1],c[0]),style:farmStyle,interactive:false}).addTo(par);
 pins.clearLayers();const P=(s.past||[]).map(i=>H[i]),cur=s.at&&H[s.at],line=[...P,...(cur?[cur]:[])].map(c=>[c[0],c[1]]);
 line.forEach((c,j)=>{if(!j)return;const q=(s.past||[])[j-1]==='matto';L.polyline([line[j-1],c],{pane:'line',interactive:false,color:'#c3172b',weight:2.2,opacity:q?.55:.75,dashArray:q?'2 7':null,lineCap:'round'}).addTo(pins)});
 P.forEach(c=>L.marker([c[0],c[1]],{pane:'pin',title:c[2],icon:L.divIcon({className:'k-dot',iconSize:[18,18],html:'<i></i>'})}).bindPopup(`<div class="k-pop"><h3>${h(c[2])}</h3><p>Pere varasem kodu.</p></div>`).addTo(pins));
 if(cur)L.marker([cur[0],cur[1]],{pane:'pin',zIndexOffset:900,interactive:false,keyboard:false,icon:L.divIcon({className:'k-pin'+(s.q?' q':''),iconSize:[38,38],html:`<i>${HOUSE}</i><b>${h(cur[2])}</b>`})}).addTo(pins);
 const b=s.b==='Tolli'?me.getBounds().pad(.12):L.latLngBounds(s.b),o={padding:[8,8]};lab.clearLayers();fly&&!low?map.flyToBounds(b,{...o,duration:.9}):(map.fitBounds(b,{...o,animate:false}),me?.bringToFront(),labels());
 try{history.replaceState(null,'','#'+(n+1))}catch{}};
try{const CRS=L.extend({},L.CRS.Simple,{projection:L.Projection.LonLat,transformation:new L.Transformation(1,-40500,-1,5993000),scale:z=>Math.pow(2,z)/4000,zoom:s=>Math.log(s*4000)/Math.LN2,infinite:true});
 map=L.map('k-map',{crs:CRS,minZoom:5,maxZoom:11,zoomSnap:0,zoomDelta:.7,zoomControl:false,scrollWheelZoom:false,attributionControl:true,maxBounds:[[6500000,484000],[6556000,540000]]});map.attributionControl.setPrefix('');map.attributionControl.addAttribution('Piirid: Rahvusarhiiv ja Maa- ja Ruumiamet');L.control.zoom({position:'topright',zoomInTitle:'Suurenda',zoomOutTitle:'Vähenda'}).addTo(map);
 [['tile',150],['land',300],['farm',380],['line',420],['lab',560],['pin',600]].forEach(([p,z])=>{map.createPane(p);map.getPane(p).style.zIndex=z});map.getPane('lab').style.pointerEvents='none';
 lyr=L.geoJSON({type:'FeatureCollection',features:F},{pane:'land',coordsToLatLng:c=>L.latLng(c[1],c[0]),style:()=>({}),onEachFeature:(f,q)=>q.bindPopup(()=>manorPop(f),{maxWidth:280,maxHeight:250})}).addTo(map);
 par=L.layerGroup().addTo(map);pins=L.layerGroup().addTo(map);lab=L.layerGroup().addTo(map);map.on('moveend',labels);
 const T=L.TileLayer.extend({getTileUrl(c){return `https://tiles.maaamet.ee/tm/tms/1.0.0/kaart/${c.z}/${c.x}/${-c.y-1}.png`}});
 tiles=on=>{if(on&&!today)today=new T('',{pane:'tile',maxZoom:12,maxNativeZoom:11,minNativeZoom:5}).addTo(map);if(!on&&today){map.removeLayer(today);today=null}$('k-today').setAttribute('aria-pressed',String(on))};
 $('k-today').onclick=()=>{want=!today;tiles(want);lyr.setStyle(manorStyle)};
}catch(e){console.error(e);map=null;$('k-map').textContent='Kaarti ei saanud näidata. Lood on siin all alles.'}
$('k-years').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)};$('k-prev').onclick=()=>show(n-1);$('k-next').onclick=()=>show(n+1);
$('k-map').parentNode.addEventListener('keydown',e=>{if(e.target.closest('.leaflet-container'))return;if(e.key==='ArrowRight')show(n+1);if(e.key==='ArrowLeft')show(n-1)});
const H0=window.H0||'',koht=new URLSearchParams(location.search).get('koht'),V={pere:$('v-pere'),muistised:$('v-muistised'),vanad:$('v-vanad')},TB=[...document.querySelectorAll('.k-tabs button')];
const load=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.body.append(s)});let ready=null,view='pere';
/* Muististe kaardi andmed on suured, seepärast laaditakse need alles siis, kui see kaart avatakse. */
const old=()=>ready??=(async()=>{for(const u of['data.js?v=86','app.js?v=53','map.js?v=48'])await load(u);$('v-wait').hidden=true;
 const R=window.DATA.site.vars.rows.filter(e=>e.g==='Mõisad, külad ja kihelkonnad');$('kn').innerHTML=R.map(e=>`<details><summary><b>${h(e.n)}</b><time>${e.v.length}</time></summary><div>${e.k?`<p>${h(e.k)}</p>`:''}<ul>${e.v.map(v=>`<li>${/^https?:/.test(v.u||'')?`<a href="${h(v.u)}" target="_blank" rel="noopener">${h(v.f)}</a>`:h(v.f)} <small>${h([v.y,v.l,v.s].filter(Boolean).join(' · '))}</small></li>`).join('')}</ul></div></details>`).join('');$('kohanimed').hidden=false})().catch(e=>{console.error(e);ready=null;$('v-wait').hidden=false;$('v-wait').textContent='Kaarti ei saanud laadida. Laadi leht uuesti.'});
const pick=(v,url=true)=>{view=v;for(const k in V)V[k].hidden=k!==v;TB.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kaart===v)));if(v==='muistised')old();else if(v==='pere'){map?.invalidateSize();show(n,false)}if(url)try{history.replaceState(null,'',v==='pere'?'#'+(n+1):'#'+v)}catch{}};
/* Vanade kaartide kogu */
const M=window.VANAD_KAARDID||[],GN=[['','Kõik'],['ubina','Übina ja Tolli'],['laukna','Laukna ja Iganõmme'],['ketu','Ketu ja Kullamaa'],['muu','Mujal']],dlg=$('g-dlg'),TAG={'Tõestatud':0,'Tõenäoline':1,'Jälg':2};let gf='',gi=0;
const text=s=>rich(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').split('\n\n').map(p=>`<p>${p}</p>`).join(''),list=()=>M.filter(m=>!gf||m.g===gf);
const grid=()=>{$('g-chips').innerHTML=GN.map(([k,t])=>`<button type="button" data-g="${k}" aria-pressed="${k===gf}">${t} <small>${k?M.filter(m=>m.g===k).length:M.length}</small></button>`).join('');
 $('g-grid').innerHTML=list().map(m=>`<li><button type="button" data-id="${m.id}"><span class="g-im"><img loading="lazy" decoding="async" src="${h(m.i[0])}" alt=""></span><span class="g-c"><i>${h(m.y)}</i><b>${h(m.t)}</b><span>${h(m.s)}</span></span></button></li>`).join('')};
const pic=u=>{const p=$('g-pic');p.classList.remove('big');$('g-img').src=u;[...$('g-th').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.u===u)))};
const open=id=>{let L=list();gi=L.findIndex(m=>m.id===id);if(gi<0){gf='';grid();L=list();gi=L.findIndex(m=>m.id===id)}const m=L[gi];if(!m)return;
 $('g-y').textContent=m.y;$('g-t').textContent=m.t;$('g-x1').innerHTML=`<span class="tag c${TAG[m.c]}">${h(m.c)}</span>`+text(m.x);$('g-src').textContent=m.r;
 $('g-l').innerHTML=m.l.map(([t,u])=>`<a href="${h(u)}" target="_blank" rel="noopener">${h(t)}</a>`).join('')+(m.k?`<button type="button" data-k="${m.k}">Näita pere kodude kaardil</button>`:'');
 $('g-img').alt=m.t+', '+m.y;$('g-th').innerHTML=m.i.length>1?m.i.map((u,i)=>`<button type="button" data-u="${h(u)}" aria-label="Pilt ${i+1}"><img src="${h(u)}" alt=""></button>`).join(''):'';pic(m.i[0]);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;try{history.replaceState(null,'','#'+m.id)}catch{}};
$('g-chips').onclick=e=>{const b=e.target.closest('[data-g]');if(b){gf=b.dataset.g;grid();$('g-chips').querySelector('[aria-pressed=true]').focus()}};
$('g-grid').onclick=e=>{const b=e.target.closest('[data-id]');if(b)open(b.dataset.id)};
$('g-th').onclick=e=>{const b=e.target.closest('[data-u]');if(b)pic(b.dataset.u)};
$('g-pic').onclick=e=>{const p=$('g-pic'),r=$('g-img').getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;p.classList.toggle('big');if(p.classList.contains('big')){p.scrollLeft=x*p.scrollWidth-p.clientWidth/2;p.scrollTop=y*p.scrollHeight-p.clientHeight/2}};
$('g-l').onclick=e=>{const b=e.target.closest('[data-k]');if(b){n=+b.dataset.k-1;dlg.close();pick('pere');scrollTo(0,0)}};
const step=d=>{const L=list();open(L[(gi+d+L.length)%L.length].id)};$('g-prev').onclick=()=>step(-1);$('g-next').onclick=()=>step(1);$('g-x').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});dlg.addEventListener('close',()=>{$('g-img').removeAttribute('src');if(view==='vanad')try{history.replaceState(null,'','#vanad')}catch{}});
const vanad=g=>{gf=g||'';grid();pick('vanad');scrollTo(0,0)};grid();
TB.forEach(b=>b.onclick=()=>pick(b.dataset.kaart));
show((+H0||3)-1,false);window.KAART={show,S,pick,vanad,open};
const gm=M.find(m=>m.id===H0),tgt=H0&&!+H0&&document.getElementById(H0),inM=!!tgt&&V.muistised.contains(tgt);
if(gm||H0==='vanad'||H0==='vanad-kaardid'){pick('vanad',false);if(gm)open(gm.id)}else if(koht||H0==='muistised'||inM)pick('muistised',false);
if(!+H0&&H0&&!gm)try{history.replaceState(null,'','#'+H0)}catch{}
if(inM){if(tgt.tagName==='DETAILS')tgt.open=true;old().then(()=>setTimeout(()=>tgt.scrollIntoView(),400))}
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(M.some(m=>m.id===k)){pick('vanad',false);open(k)}else if(V[k])pick(k,false);else if(+k){n=+k-1;pick('pere',false)}});
})();
