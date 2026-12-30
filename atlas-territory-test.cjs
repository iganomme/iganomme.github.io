const fs=require('fs'),vm=require('vm'),assert=require('assert');
class El {
 constructor(id){this.id=id;this.children=[];this.value='';this.checked=false;this.dataset={};this.attributes={};this.hidden=false;this.disabled=false;this.textContent='';this.innerHTML='';this.className='';}
 setAttribute(k,v){this.attributes[k]=v;}
 addEventListener(k,f){this['on'+k]=f;}
 append(x){this.children.push(x);}
 replaceChildren(){this.children=[];}
 querySelectorAll(s){return this.children;}
}
const html=fs.readFileSync(__dirname+'/atlas.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);
const els=Object.fromEntries(ids.map(id=>[id,new El(id)]));
for(const id of ['t-reference','t-labels','t-raster','t-markers'])els[id].checked=true;
els['t-opacity'].value='90';
els['t-basemap'].value='kaart';
const yearBtns=[...html.matchAll(/data-year="([^"]+)"/g)].map(x=>Object.assign(new El(),{dataset:{year:x[1]}}));
const modeBtns=[...html.matchAll(/data-mode="([^"]+)"/g)].map(x=>Object.assign(new El(),{dataset:{mode:x[1]}}));
const document={
 getElementById:id=>els[id]||null,
 createElement:()=>new El(),
 querySelectorAll:s=>s==='[data-mode]'?modeBtns:s==='[data-year]'?yearBtns:[]
};
let zoom=7, fitBoundsCalls=0, lastZoom=7;
class Layer{
 constructor(){this.layers=[];}
 addTo(l){l.layers.push(this);return this}
 on(){return this} bindTooltip(){return this} setStyle(){return this} setLatLng(){return this} setContent(){return this} setOpacity(){return this} bringToBack(){return this} clearLayers(){this.layers=[];} getBounds(){return {};}
}
const map=new Layer();
Object.assign(map,{
 panes:{},
 createPane(k){this.panes[k]={style:{}};},
 getPane(k){return this.panes[k]},
 getZoom(){return zoom},
 setView(ll,z){zoom=z;lastZoom=z;},
 fitBounds(b,o){fitBoundsCalls++;if(o?.maxZoom){zoom=o.maxZoom;lastZoom=o.maxZoom;}},
 getBounds(){return {contains(){return true}}},
 latLngToContainerPoint(ll){return {x:Math.round(ll.lng%3000/10),y:Math.round(ll.lat%3000/10)}},
 hasLayer(l){return this.layers.includes(l)},
 removeLayer(l){this.layers=this.layers.filter(v=>v!==l)},
 attributionControl:{addAttribution(){}}
});
function Tms(){return new Layer()}
const L={
 extend:Object.assign,
 CRS:{Simple:{}},
 Projection:{LonLat:{}},
 Transformation:function(){},
 TileLayer:{extend(){return Tms}},
 map:()=>map,
 tileLayer:{wms:()=>new Layer()},
 layerGroup:()=>new Layer(),
 geoJSON:()=>new Layer(),
 latLng:(lat,lng)=>({lat,lng}),
 latLngBounds:pts=>pts,
 divIcon:o=>o,
 marker:()=>new Layer(),
 tooltip:()=>new Layer(),
 control:{scale:()=>new Layer()}
};
const ctx={document,window:{L},L,console,Map,Set,Math,Array,Boolean,Number,String};
vm.createContext(ctx);
for(const f of ['atlas-data.js','atlas-territory-data.js','atlas-territory.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx);

function pickYear(y){yearBtns.find(b=>Number(b.dataset.year)===y).onclick();}
function pickMode(m){modeBtns.find(b=>b.dataset.mode===m).onclick();}
const list=()=>els['territory-list'].children;
const areaRows=()=>list().filter(x=>x.dataset.id);
const obsRows=()=>list().filter(x=>x.dataset.kind==='observation');

// 1917 baseline
assert.equal(areaRows().length,41);
assert.match(els['t-note'].textContent,/kuni 1917/);

// 1456 historic era
pickYear(1456);assert.equal(areaRows().length,41);assert.equal(obsRows().length,2);assert.match(els['t-note'].textContent,/ei ole digiteeritud/);

// 1919 land reform
pickYear(1919);assert.equal(areaRows().length,41);assert.equal(areaRows().filter(x=>x.innerHTML.includes('Riigistamine dokumenteeritud')).length,3);

// 1936 farms + deceased person links
pickYear(1936);assert.equal(areaRows().length,51);assert.equal(els['t-parcels'].checked,true);assert.equal(zoom,10);
const iga=areaRows().find(x=>x.dataset.id==='iganomme');assert.ok(iga);iga.onclick();
assert.match(els['territory-detail'].innerHTML,/Monopite perekond/);
assert.match(els['territory-detail'].innerHTML,/inimene\.html\?id=s61/);
const meuse=areaRows().find(x=>x.dataset.id==='meuse');meuse.onclick();
assert.match(els['territory-detail'].innerHTML,/Grenzsteinide perekond/);

// Search (while on 1936 with farm parcels visible)
els['t-search'].value='Vainu';els['t-search'].oninput();assert.equal(areaRows().length,1);
els['t-search'].value='';els['t-search'].oninput();

// Stuck zoom fix: leaving 1936 (zoom=10) to 1919 resets view via fitBounds
const fbBefore=fitBoundsCalls;
pickYear(1919);
assert.ok(fitBoundsCalls>fbBefore,'Expected fitBounds reset when leaving 1936 to 1919');
assert.ok(lastZoom<=7.5,'Expected region zoom after leaving 1936, got '+lastZoom);

// 2026 administrative boundaries
pickYear(2026);assert.equal(els['t-parcels'].checked,false);assert.equal(areaRows().length,43);assert.match(els['t-note'].textContent,/haldusjaotus/);
els['t-reference'].checked=false;els['t-reference'].onchange();assert.equal(areaRows().length,2);
els['t-reference'].checked=true;

// Population mode switches to 1712 and renders Tolli 213, Übina 8, Mätto empty
pickMode('population');
assert.equal(els['t-year'].textContent,1712);
assert.equal(obsRows().length,3);
const tolliPop=obsRows().find(x=>x.dataset.obs==='tolli1712');assert.ok(tolliPop);tolliPop.onclick();
assert.match(els['territory-detail'].innerHTML,/213 surnud talupoega/);
assert.ok(obsRows().some(x=>x.dataset.obs==='ubina1712'));
assert.ok(obsRows().some(x=>x.dataset.obs==='motte1712'));

// Orphaned group alias: Väike-Kullamaa records show under Kullamaa manor
pickMode('all');
pickYear(1686);
const kul=areaRows().find(x=>x.innerHTML.includes('Kullamaa')&&!x.innerHTML.includes('kirikumõis'));
assert.ok(kul,'Expected Kullamaa manor row');
kul.onclick();
assert.match(els['territory-detail'].innerHTML,/Mätto · Ketu peremehed/);
assert.match(els['territory-detail'].innerHTML,/Väike-Kullamaa · varasem üksus/);

// Deceased person link in puxo1732
pickYear(1732);
const puxo=obsRows().find(x=>x.dataset.obs==='puxo1732');assert.ok(puxo);puxo.onclick();
assert.match(els['territory-detail'].innerHTML,/inimene\.html\?id=r3/);

// Quick farm view toggle from 1917
pickYear(1917);els['t-farms'].onclick();assert.equal(areaRows().length,51);assert.match(els['t-note'].textContent,/võrdluskiht/);

// Basemap switch & opacity control smoke
els['t-basemap'].value='foto';els['t-basemap'].onchange();
els['t-opacity'].value='65';els['t-opacity'].oninput();

// Walk every slider stop
for(let i=0;i<=Number(els['t-slider'].max);i++){els['t-slider'].value=i;els['t-slider'].oninput();assert.ok(els['t-year'].textContent);}

console.log('PASS: all timeline stops, 41 manor polygons, 3 reform records, 10 parcel traces, population mode (1712), Väike-Kullamaa alias, zoom reset, deceased person links, basemap/opacity controls. Mock Leaflet/DOM.');
