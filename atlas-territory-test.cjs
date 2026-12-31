const fs=require('fs'),vm=require('vm'),assert=require('assert');
class El {
 constructor(id){this.id=id;this.children=[];this.value='';this.checked=false;this.dataset={};this.attributes={};this.hidden=false;this.disabled=false;this.textContent='';this.innerHTML='';this.className='';this.firstChild=null;this.style={setProperty(){}};}
 setAttribute(k,v){this.attributes[k]=v;}
 addEventListener(k,f){this['on'+k]=f;}
 append(...xs){for(const x of xs){this.children.push(x);if(!this.firstChild)this.firstChild=x;}}
 replaceChildren(...xs){this.children=[];this.firstChild=null;if(xs.length)this.append(...xs);}
 querySelectorAll(){return this.children;}
 scrollIntoView(){}
 classList={add(){},remove(){}};
}
const html=fs.readFileSync(__dirname+'/atlas-uurija.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(ids.length,new Set(ids).size,'Duplicate HTML IDs found');
const els=Object.fromEntries(ids.map(id=>[id,new El(id)]));
for(const id of ['t-reference','t-labels','t-raster','t-markers','t-owner-color'])els[id].checked=true;
els['t-opacity'].value='88';
els['t-basemap'].value='kaart';
const yearBtns=[...html.matchAll(/data-year="([^"]+)"/g)].map(x=>Object.assign(new El(),{dataset:{year:x[1]}}));
const modeBtns=[...html.matchAll(/data-mode="([^"]+)"/g)].map(x=>Object.assign(new El(),{dataset:{mode:x[1]}}));
const storyBtns=[...html.matchAll(/data-story="([^"]+)"/g)].map(x=>Object.assign(new El(),{dataset:{story:x[1]}}));
const document={
 getElementById:id=>els[id]||null,
 createElement:()=>new El(),
 addEventListener(){},
 querySelectorAll:s=>s==='[data-mode]'?modeBtns:s==='[data-year]'?yearBtns:s==='[data-story]'?storyBtns:[]
};
let zoom=7, fitBoundsCalls=0, lastZoom=7;
class Layer{
 constructor(){this.layers=[];}
 addTo(l){l.layers.push(this);return this;}
 on(){return this;} bindTooltip(){return this;} setStyle(){return this;} setLatLng(){return this;} setContent(){return this;} setOpacity(){return this;} bringToBack(){return this;} clearLayers(){this.layers=[];} getBounds(){return {};}
}
const map=new Layer();
Object.assign(map,{
 panes:{},
 createPane(k){this.panes[k]={style:{}};},
 getPane(k){return this.panes[k];},
 getZoom(){return zoom;},
 panTo(){},
 setView(ll,z){zoom=z;lastZoom=z;},
 fitBounds(b,o){fitBoundsCalls++;if(o?.maxZoom){zoom=o.maxZoom;lastZoom=o.maxZoom;}},
 getBounds(){return {contains(){return true;}};},
 latLngToContainerPoint(ll){return {x:Math.round(ll.lng%3000/10),y:Math.round(ll.lat%3000/10)};},
 hasLayer(l){return this.layers.includes(l);},
 removeLayer(l){this.layers=this.layers.filter(v=>v!==l);},
 invalidateSize(){},
 attributionControl:{addAttribution(){}}
});
function Tms(){return new Layer();}
const L={
 extend:Object.assign,
 CRS:{Simple:{}},
 Projection:{LonLat:{}},
 Transformation:function(){},
 TileLayer:{extend(){return Tms;}},
 map:()=>map,
 tileLayer:{wms:()=>new Layer()},
 layerGroup:()=>new Layer(),
 featureGroup:()=>new Layer(),
 geoJSON:()=>new Layer(),
 latLng:(lat,lng)=>({lat,lng}),
 latLngBounds:pts=>pts,
 divIcon:o=>o,
 marker:()=>new Layer(),
 tooltip:()=>new Layer(),
 control:{zoom:()=>new Layer(),scale:()=>new Layer()}
};
const ctx={document,window:{L},L,console,Map,Set,Math,Array,Boolean,Number,String,setInterval,clearInterval,setTimeout};
vm.createContext(ctx);
for(const f of ['atlas-data.js','atlas-territory-data.js','atlas-ownership.js','atlas-territory.js']){
 vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx);
}

const pickYear=y=>yearBtns.find(b=>Number(b.dataset.year)===y).onclick();
const pickMode=m=>modeBtns.find(b=>b.dataset.mode===m).onclick();
const detailWrap=els['territory-detail'].children[1];
const fullIndex=els['t-full-index'];

// 1917 initial state: 41 manors, 9 Kinnistute register estates, 101 events
assert.equal(ctx.window.LAND_TERRITORY.snapshots[1917].length,41);
assert.equal(Object.keys(ctx.window.LAND_OWNERSHIP.registry).length,9);
assert.equal(els['t-year'].textContent,1917);
assert.match(els['t-overview-stats'].innerHTML,/101/);
assert.ok(fullIndex.children.length>0,'Full index should be populated');

// Open Tolli manor via story card and verify Kinnistute register timeline (1699 Kuitzikas, 1718 Güldenstubbe, 1901 Sivers)
storyBtns.find(b=>b.dataset.story==='tolli').onclick();
assert.match(detailWrap.innerHTML,/Kuitzikase/);
assert.match(detailWrap.innerHTML,/Güldenstubbe/);
assert.match(detailWrap.innerHTML,/eluaegne valdus/i);

// 1919 reform: 8 documented reform areas (Sipa + 7 register estates)
storyBtns.find(b=>b.dataset.story==='reform').onclick();
assert.equal(els['t-year'].textContent,1919);
assert.match(els['t-overview-stats'].innerHTML,/>8</);
assert.equal(els['territory-list'].children.length,8);

// 1936 farm mode: 16 parcels (10 Laukna/Iganõmme + 6 Tolli/Übina/Ketu), Iganõmme A10 links to Liisa Monop (s61)
storyBtns.find(b=>b.dataset.story==='farms').onclick();
assert.equal(els['t-year'].textContent,1936);
assert.equal(els['t-parcels'].checked,true);
assert.equal(ctx.window.LAND_TERRITORY.parcels.length,16,'Expected 16 farm parcels');
for(const pid of ['allika','putko','uustalu','madise','peedu','ketu']){
 const f=ctx.window.LAND_TERRITORY.parcels.find(x=>x.properties.id===pid);
 assert.ok(f,'Missing parcel '+pid);
 const ring=f.geometry.coordinates[0];
 assert.ok(ring.length>=4,'Ring too short for '+pid);
 assert.deepEqual(ring[0],ring[ring.length-1],'Ring not closed for '+pid);
}
assert.ok(els['t-tolli-farms'],'Missing t-tolli-farms button');
els['t-tolli-farms'].onclick();
assert.equal(els['t-year'].textContent,1936);
assert.equal(els['t-parcels'].checked,true);
storyBtns.find(b=>b.dataset.story==='farms').onclick();
assert.match(detailWrap.innerHTML,/Monopite perekond/);
assert.match(detailWrap.innerHTML,/inimene\.html\?id=s61/);

// Stuck zoom reset when leaving 1936 (zoom=10) -> 1919
const fbBefore=fitBoundsCalls;
pickYear(1919);
assert.ok(fitBoundsCalls>fbBefore,'Expected fitBounds zoom reset when leaving 1936 to 1919');
assert.ok(lastZoom<=7.5,'Expected regional zoom after leaving 1936, got '+lastZoom);

// Population mode jumps to 1712 with Tolli 213, Übina 8, Mätto empty
pickMode('population');
assert.equal(els['t-year'].textContent,1712);
assert.equal(els['territory-list'].children.length,3);
assert.match(els['t-overview-stats'].innerHTML,/213†/);
els['territory-list'].children.find(b=>b.dataset.obs==='tolli1712').onclick();
assert.match(detailWrap.innerHTML,/213 surnud talupoega/);

// Search dropdown matches Vainu and Mohrenschildt
els['t-search'].value='Vainu';els['t-search'].oninput();
assert.equal(els['t-search-results'].hidden,false);
assert.match(els['t-search-results'].children.map(x=>x.innerHTML||x.textContent).join(' '),/Vainu 13/);
els['t-search'].value='Mohrenschildt';els['t-search'].oninput();
assert.match(els['t-search-results'].children.map(x=>x.innerHTML||x.textContent).join(' '),/Leevre/);

// Owner color toggle + basemap + opacity controls
els['t-owner-color'].checked=false;els['t-owner-color'].onchange();
els['t-owner-color'].checked=true;els['t-owner-color'].onchange();
els['t-basemap'].value='foto';els['t-basemap'].onchange();
els['t-opacity'].value='65';els['t-opacity'].oninput();
assert.equal(els['t-opacity-out'].textContent,'65%');

// Walk every timeline stop
for(let i=0;i<=Number(els['t-slider'].max);i++){
 els['t-slider'].value=String(i);els['t-slider'].oninput();
 assert.ok(els['t-year'].textContent);
}

console.log('PASS: 41 manors, 9 Kinnistute registries (101 events), 8 reform estates, 16 farm parcels (s61 + Tolli/Übina/Ketu), population mode (1712), search dropdown, story cards, full index, zoom reset, owner color toggle, all slider stops.');
