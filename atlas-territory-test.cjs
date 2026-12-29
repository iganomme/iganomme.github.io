const fs=require('fs'),vm=require('vm'),assert=require('assert');
class El {
 constructor(id){this.id=id;this.children=[];this.value='';this.checked=false;this.dataset={};this.attributes={};this.hidden=false;this.disabled=false;this.textContent='';this.innerHTML='';}
 setAttribute(k,v){this.attributes[k]=v;}
 addEventListener(k,f){this['on'+k]=f;}
 append(x){this.children.push(x);}
 replaceChildren(){this.children=[];}
 querySelectorAll(s){return this.children;}
}
const html=fs.readFileSync(__dirname+'/atlas.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);
const els=Object.fromEntries(ids.map(id=>[id,new El(id)]));
for(const id of ['t-reference','t-labels','t-raster'])els[id].checked=true;
const btns=[...html.matchAll(/data-year="([^"]+)"/g)].map(x=>Object.assign(new El(),{dataset:{year:x[1]}}));
const document={getElementById:id=>els[id]||null,createElement:n=>new El(),querySelectorAll:s=>btns};
let zoom=7;
class Layer{
 constructor(){this.layers=[];}
 addTo(l){l.layers.push(this);return this}
 on(){return this} bindTooltip(){return this} setStyle(){return this} setLatLng(){return this} setContent(){return this} clearLayers(){this.layers=[];} getBounds(){return {};}
}
const map=new Layer();Object.assign(map,{panes:{},createPane(k){this.panes[k]={style:{}};},getPane(k){return this.panes[k]},getZoom(){return zoom},fitBounds(){},getBounds(){return {contains(){return true}}},latLngToContainerPoint(ll){return {x:Math.round(ll.lng%3000/10),y:Math.round(ll.lat%3000/10)}},hasLayer(l){return this.layers.includes(l)},removeLayer(l){this.layers=this.layers.filter(v=>v!==l)},attributionControl:{addAttribution(){}}});
function Tms(){return new Layer()}
const L={extend:Object.assign,CRS:{Simple:{}},Projection:{LonLat:{}},Transformation:function(){},TileLayer:{extend(){return Tms}},map:()=>map,tileLayer:{wms:()=>new Layer()},layerGroup:()=>new Layer(),geoJSON:()=>new Layer(),latLng:(lat,lng)=>({lat,lng}),tooltip:()=>new Layer(),control:{scale:()=>new Layer()}};
const ctx={document,window:{L},L,console,Map,Set,Math}; vm.createContext(ctx);
for(const f of ['atlas-data.js','atlas-territory-data.js','atlas-territory.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx);
function pick(y){btns.find(b=>Number(b.dataset.year)===y).onclick();}
const list=()=>els['territory-list'].children;
assert.equal(list().length,41);
assert.match(els['t-note'].textContent,/kuni 1917/);
pick(1456);assert.equal(list().length,41);assert.match(els['t-note'].textContent,/ei ole digiteeritud/);
pick(1919);assert.equal(list().length,41);assert.equal(list().filter(x=>x.innerHTML.includes('Riigistamine dokumenteeritud')).length,3);
pick(1936);assert.equal(list().length,51);assert.equal(els['t-parcels'].checked,true);
const iga=list().find(x=>x.dataset.id==='iganomme'); assert.ok(iga); iga.onclick();assert.match(els['territory-detail'].innerHTML,/Monopite perekond/);assert.match(els['territory-detail'].innerHTML,/kontrollimata/);
const meuse=list().find(x=>x.dataset.id==='meuse');meuse.onclick();assert.match(els['territory-detail'].innerHTML,/Grenzsteinide perekond/);
els['t-search'].value='Vainu';els['t-search'].oninput();assert.equal(list().length,1);
pick(2026);assert.equal(els['t-parcels'].checked,false);assert.equal(list().length,43);assert.match(els['t-note'].textContent,/haldusjaotus/);
els['t-reference'].checked=false;els['t-reference'].onchange();assert.equal(list().length,2);
pick(1917);els['t-farms'].onclick();assert.equal(list().length,51);assert.match(els['t-note'].textContent,/võrdluskiht/);
for(let i=0;i<=Number(els['t-slider'].max);i++){els['t-slider'].value=i;els['t-slider'].oninput();assert.ok(els['t-year'].textContent);}
console.log('PASS: all timeline stops, 41 manor polygons, 3 reform records, 10 parcel traces, labels, filters, source detail, comparisons. Mock Leaflet/DOM (not browser rendering).');
