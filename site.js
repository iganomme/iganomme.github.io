/* Lehtede sisu: avaleht, inimesed, isiku leht, fotod, allikad, rahvajutud */
{
const D=window.DATA,$=i=>document.getElementById(i),h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ok=u=>/^https?:\/\//.test(u||''),who=i=>'inimene.html?id='+encodeURIComponent(i),P=D.people,I=Object.entries(D.items).map(([id,x])=>({id,...x}));
const rich=s=>h(s).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,(_,t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(<[^>]+>)|(?<!\*)\*(?!\*|\s)([^*\n<>]+?)(?<!\*|\s)\*(?!\*)/g,(_,t,i)=>t||`<i>${i}</i>`).replace(/\[\[(\w+)\|([^\]]+)\]\]/g,(_,i,t)=>P[i]?`<a href="${who(i)}">${t}</a>`:t);
const confIdx=c=>{const i=['Tõestatud','Tõenäoline','Jälg','Oletus','Perekonnalt'].indexOf(c);return i>=0?i:c==='Jälg ja oletus'?2:-1};
const tag=c=>{if(!c)return'';const i=confIdx(c);return `<span class="tag${i>=0?' c'+i:''}">${h(c)}</span>`};
const im=(s,alt,w=900)=>`<img loading="lazy" decoding="async" src="${PIC(s,w)}" alt="${h(alt)}">`;
function trailSources(s){
 if(Array.isArray(s)){if(!s.length)return'<span class="none">Allikaid ei ole veel lisatud.</span>';return `<ul class="trail-src">${s.map(x=>{if(typeof x==='string')return `<li>${rich(x)}</li>`;const label=h(x?.t||x?.u||'');const body=ok(x?.u)?`<a href="${h(x.u)}" target="_blank" rel="noopener">${label}</a>`:label;return `<li>${body}${x?.note?` <span class="trail-note">${h(x.note)}</span>`:''}</li>`}).join('')}</ul>`}
 return s?rich(s):'<span class="none">Allikaid ei ole veel lisatud.</span>';
}
function trailCard(t,open){
 const id=t.id?` id="trail-${h(t.id)}"`:'';
 return `<details class="trail"${id}${open?' open':''}><summary><span class="trail-t">${h(t.title)}</span>${tag(t.conf)}</summary><dl class="trail-dl"><dt>Ühendus</dt><dd>${rich(t.link||'–')}</dd><dt>Kindlusaste</dt><dd>${tag(t.conf)||'<span class="none">Määramata</span>'}</dd><dt>Allikad</dt><dd>${trailSources(t.sources)}</dd><dt>Poolt</dt><dd>${rich(t.for||'–')}</dd><dt>Vastu ja lüngad</dt><dd>${rich(t.against||'–')}</dd><dt>Kuidas edasi kontrollida</dt><dd>${rich(t.next||'–')}</dd></dl></details>`;
}
// A citation may cover several volumes. Keep the primary URL for older clients.
function citation(label,url,frames){
 const title=h(label||url||'');
 if(!frames?.length)return ok(url)?`<a href="${h(url)}" target="_blank" rel="noopener">${title}</a>`:title;
 const groups=new Map();
 for(const ref of frames){
  const pos=ref.lastIndexOf(':'),book=ref.slice(0,pos),num=ref.slice(pos+1);
  if(pos<=0||!/^\d+$/.test(num))continue;
  if(!groups.has(book))groups.set(book,[]);
  const href='https://www.ra.ee/dgs/_purl.php?shc='+encodeURIComponent(book)+':'+num;
  groups.get(book).push(`<a href="${h(href)}" target="_blank" rel="noopener" aria-label="Ava Saagas: ${h(book)}, kaader ${num}">Kaader ${num} ↗</a>`);
 }
 return title+[...groups].map(([book,links])=>`<span class="frames"><small>${h(book)}</small>${links.join(' ')}</span>`).join('');
}
const src=x=>x.source||x.url?`<p class="src">Allikas: ${citation(x.source,x.url,x.frames)}</p>`:'';
const entry=x=>`<article class="it"><h4>${h(x.title)}${x.date?` <span class="d">· ${h(x.date)}</span>`:''}${tag(x.conf)}</h4>${x.text?`<p style="white-space:pre-line">${rich(x.text)}</p>`:''}${x.img&&!(P[x.person]?.pic&&x.img.endsWith(P[x.person].pic.f))?`<a href="${PIC(x.img,2400)}" target="_blank" rel="noopener">${im(x.img,'Skaneering: '+x.title,1400)}</a>`:''}${src(x)}</article>`;
const yr=p=>+p.y1||9999,link=i=>`<a href="${who(i)}">${h(P[i].name)}${P[i].years?` <small class="none">${h(P[i].years)}</small>`:''}</a>`;
const page=document.body.dataset.page;
if(page==='avaleht'){
 $('uus').innerHTML=D.site.news.intro.split('\n\n').slice(0,6).map(x=>{const m=/^\*\*(.+?)\*\*\s*(.*)$/s.exec(x);if(!m)return `<article><p>${rich(x)}</p></article>`;return `<article><h3>${h(m[1].replace(/\.$/,''))}</h3><p>${rich(m[2])}</p></article>`}).join('')}
if(page==='avaleht'&&$('pv')){
 const A=D.photos.filter(x=>x.home),f=$('pv'),fc=f.querySelector('figcaption'),B=f.querySelector('.pv-b');let i=Math.max(0,A.findIndex(x=>/leevre-mois-1938/.test(x.img))),t=0,stop=matchMedia('(prefers-reduced-motion:reduce)').matches,busy=false;
 const btn=()=>{$('pvs').textContent=stop?'Jätka':'Peata';$('pvs').setAttribute('aria-label',stop?'Jätka pildivahetust':'Peata pildivahetus')},plan=()=>{clearTimeout(t);if(!stop)t=setTimeout(()=>document.hidden?plan():go(1),7000)};
 const go=(s,left=A.length)=>{if(busy||!left)return;busy=true;i=(i+s+A.length)%A.length;const x=A[i],n=new Image;n.alt=x.t;
  n.onload=()=>{const o=B.querySelector('img:last-child');B.append(n);n.className='in';setTimeout(()=>{o.remove();n.className='';busy=false},650);fc.innerHTML=`${h(x.t)}. ${x.d?rich(x.d)+' ':''}<a href="${h(x.u)}" target="_blank" rel="noopener">${h(x.r)}</a>`;plan()};
  n.onerror=()=>{busy=false;go(s,left-1)};n.src=PIC(x.img,1400)};
 $('pvn').onclick=()=>go(1);$('pvp').onclick=()=>go(-1);$('pvs').onclick=()=>{stop=!stop;btn();plan()};btn();plan()}
/* Kirjapildid: vana kuju viib inimeseni. Sama volditud võrdlus nagu varasemas nimekujude otsingus. */
const fold=s=>String(s||'').toLowerCase().replace(/ü|y/g,'u').replace(/õ|ö/g,'o').replace(/ä/g,'a').replace(/cks|x|ks/g,'ks').replace(/ck/g,'k').replace(/h/g,'').replace(/w/g,'v').replace(/j/g,'i').replace(/c|g/g,'k').replace(/d/g,'t').replace(/b/g,'p').replace(/(.)\1+/g,'$1').replace(/[ou]\b/g,'o');
const VR=D.site.vars.rows,VP={'Pükso Jaak':'r3','Peedu Maddis':'p1','Peedu Jüri':'p2','Jaan Monop':'p3','Madis Monop':'p4','Voldemar Iganõmme':'p6','Ketu Peet':'c3'},stems=e=>e.n.split(/, | ja | \(/).map(x=>x.replace(/ (mõis|küla)$/,'').toLowerCase()).filter(x=>x.length>2),starts=(s,w)=>(' '+s.toLowerCase().replace(/[^\p{L}\d]+/gu,' ')).includes(' '+w);
const near=(e,p)=>e.g==='Pukso mujal'||/^Pukso mujal|^Pickiste/.test(e.n)?false:stems(e).some(w=>starts(e.g.startsWith('Mõisad')?p.place||'':e.g==='Talud'?p.name+' '+(p.aka||'')+' '+(p.place||''):p.name+' '+(p.aka||''),w));
if(page==='inimesed'){
 const all=Object.keys(P).filter(i=>!/nimi varjatud/i.test(P[i].name)).sort((a,b)=>P[a].name.localeCompare(P[b].name,'et')),n=I.reduce((o,x)=>(o[x.person]=(o[x.person]||0)+1,o),{});
 const go=()=>{const q=$('q').value.trim().toLowerCase(),s=$('s').value,W={},txt=i=>P[i].name+' '+(P[i].aka||'')+' '+(P[i].place||''),f=q.length>2?fold(q):'',a=all.filter(i=>txt(i).toLowerCase().includes(q)),seen=new Set(a);
 if(f){const put=(i,w)=>{if(!seen.has(i)){seen.add(i);a.push(i);W[i]=w}},hit=x=>(' '+fold(x)).includes(' '+f);
  for(const e of [...VR].sort((x,y)=>!!VP[y.n]-!!VP[x.n])){const v=e.v.find(v=>hit(v.f))||(hit(e.n)&&{f:e.n});if(!v)continue;if(VP[e.n])put(VP[e.n],v.f);else for(const i of all)if(near(e,P[i]))put(i,v.f)}
  for(const i of all)if(hit(P[i].name)||hit(P[i].aka))put(i,'')}if(s==='aeg')a.sort((x,y)=>yr(P[x])-yr(P[y]));if(s==='allikad')a.sort((x,y)=>(n[y]||0)-(n[x]||0));
 $('cnt').textContent=a.length+(a.length===1?' inimene':' inimest');$('list').innerHTML=a.map(i=>`<li><a href="${who(i)}"><b>${h(P[i].name)}</b><span>${h([P[i].years,n[i]?n[i]+(n[i]>1?' allikat':' allikas'):''].filter(Boolean).join(' · '))||'&nbsp;'}${W[i]?`<br>Kirjapilt: ${h(W[i])}`:''}</span></a></li>`).join('')};
 $('q').oninput=$('s').onchange=go;go()}
if(page==='inimene'){
 const id=new URLSearchParams(location.search).get('id'),p=P[id];
 if(!p){$('pn').textContent='Inimest ei leitud';$('ps').innerHTML='<a href="inimesed.html">Ava inimeste nimekiri</a>'}
 else{document.title=p.name+' – Iganõmme';$('pn').textContent=p.name;$('ps').innerHTML=h(p.years)+' '+tag(p.conf);
 const f=[['Teised nimekujud',p.aka],['Sündinud',p.born],['Surnud',p.died],['Abikaasa',p.partner],['Kohad',p.place]].filter(a=>a[1]);
 const it=I.filter(x=>x.person===id).sort((a,b)=>(+a.order||0)-(+b.order||0)),kids=Object.keys(P).filter(i=>P[i].parent===id).sort((a,b)=>yr(P[a])-yr(P[b])),sib=p.parent?Object.keys(P).filter(i=>i!==id&&P[i].parent===p.parent).sort((a,b)=>yr(P[a])-yr(P[b])):[];
 /* Esivanemad põlvede kaupa, ainult puul olevate vanemate järgi */
 const GN=['Vanemad','Vanavanemad','Vanavanavanemad'],anc=[];{const S=new Set([id]);let q=[id];while(q.length&&anc.length<14){const n=[...new Set(q.flatMap(i=>[P[i].parent,P[i].mother]).filter(i=>i&&P[i]&&!S.has(i)))];n.forEach(i=>S.add(i));if(n.length)anc.push(n);q=n}}
 const an=anc.flat().length,ancHtml=anc.length>1?`<details class="same anc"><summary>Esivanemad <small>${an} inimest, ${anc.length} põlve</small></summary>${anc.map((g,i)=>`<h4>${GN[i]||(i+1)+'. põlv tagasi'} <small>${g.length}</small></h4><ul>${g.map(j=>`<li>${link(j)}${P[j].conf&&P[j].conf!=='Tõestatud'?' '+tag(P[j].conf):''}</li>`).join('')}</ul>`).join('')}</details>`:'';
 const ev=p.y1?Object.values(D.events).filter(e=>+e.y1<=(+p.y2||+p.y1)&&(+e.y2||+e.y1)>=+p.y1).sort((a,b)=>a.y1-b.y1):[];
 const tr=Array.isArray(D.trails)?D.trails.filter(t=>Array.isArray(t.people)&&t.people.includes(id)):[];
 const trHtml=tr.length?`<section class="trails" aria-labelledby="trails-h"><h2 id="trails-h">Tõendusrada</h2><p class="trails-lead">Oletuslikud seosed, mida kontrollitakse sammhaaval arhiiviallikate järgi.</p>${tr.map(t=>trailCard(t,false)).join('')}</section>`:'';
 const KR=VR.filter(e=>VP[e.n]===id||((e.g==='Talud'||e.g==='Perekonnanimed')&&near({...e},{name:p.name,aka:'',place:''}))),kuj=KR.length?`<details class="same kuj"><summary>Nime vanad kirjapildid <small>${KR.reduce((n,e)=>n+e.v.length,0)}</small></summary>${KR.map(e=>`<h4>${h(e.n)}</h4>${e.k?`<p>${h(e.k)}</p>`:''}<ul>${e.v.map(v=>`<li>${ok(v.u)?`<a href="${h(v.u)}" target="_blank" rel="noopener">${h(v.f)}</a>`:h(v.f)} <small>${h([v.y,v.l,v.s].filter(Boolean).join(' · '))}</small></li>`).join('')}</ul>`).join('')}</details>`:'';
 $('pb').innerHTML=`<div>${p.story?`<p class="st" style="white-space:pre-line">${rich(p.story)}</p>`:''}${p.alt?`<div class="alt"><h2>Võimalik ka</h2><ul>${p.alt.map(a=>`<li>${rich(a)}</li>`).join('')}</ul></div>`:''}${trHtml}${ancHtml}${kuj}${f.length?`<dl>${f.map(a=>`<dt>${a[0]}</dt><dd>${h(a[1])}</dd>`).join('')}</dl>`:''}${[['Kirikuraamatud, perekirjad ja arhiiv',['Kirikuraamat või loend','Perekonna allikas','Arhiiviallikas']],['Mainimised mujal',['Ajaleht või teataja','Mälestus või päevik','Veeb või nimekiri','Foto']],['Lood ja selgitused',['Lugu','Selgitus']]].map(([t,k])=>{const a=it.filter(x=>k.includes(x.kind));return a.length?`<section class="grp"><h2>${t}</h2>${a.map(entry).join('')}</section>`:''}).join('')}${(p.srcs||[]).map(s=>`<p class="src"><a href="${h(s.u)}" target="_blank" rel="noopener">${h(s.t)}</a></p>`).join('')}${ev.length?`<details class="same"><summary>Mis toimus samal ajal <small>${ev.length} sündmust</small></summary>${ev.map(e=>`<div class="ev"><b>${h(e.y1)}${e.y2&&e.y2!==e.y1?'–'+h(e.y2):''}</b><div><h4>${h(e.title)}</h4><p>${rich(e.text)}</p>${ok(e.url)?`<p class="src"><a href="${h(e.url)}" target="_blank" rel="noopener">${h(e.source||'Allikas')}</a></p>`:''}</div></div>`).join('')}</details>`:''}</div><aside>${p.pic?`<figure><a href="${PIC(p.pic.f,1600)}" target="_blank" rel="noopener">${im(p.pic.f,p.pic.t,700)}</a><figcaption>${h(p.pic.t)}. <a href="${h(p.pic.u)}" target="_blank" rel="noopener">${h(p.pic.r)}</a></figcaption></figure>`:''}${p.parent&&P[p.parent]?`<h3>Vanem</h3>${link(p.parent)}`:''}${P[p.mate]?`<h3>Abikaasa</h3>${link(p.mate)}`:''}${kids.length?`<h3>Lapsed</h3>${kids.map(link).join('')}`:''}${sib.length?`<h3>Õed ja vennad</h3>${sib.map(link).join('')}`:''}${ok(p.tree)?`<h3>Teises sugupuus</h3><a href="${h(p.tree)}" target="_blank" rel="noopener">${h(p.treename||'Ava')}</a>`:''}<h3>Edasi</h3><a href="sugupuu.html?suur=${encodeURIComponent(id)}">Näita suurel sugupuul</a><a href="inimesed.html">Kõik inimesed</a></aside>`}}
if(page==='fotod'){
 const c=(f,x)=>`<figure><a href="${/^https:/.test(x.img)?h(x.u):PIC(x.img,2400)}" target="_blank" rel="noopener">${im(x.img,x.t)}</a><figcaption><b>${h(x.t)}</b>${rich(x.d)}<br><a href="${h(x.u)}" target="_blank" rel="noopener">${h(x.r)}</a></figcaption></figure>`;
 $('g1').innerHTML=D.photos.filter(x=>x.p===1).map(x=>c(0,x)).join('');$('g2').innerHTML=D.photos.filter(x=>!x.p).map(x=>c(0,x)).join('');$('g3').innerHTML=D.photos.filter(x=>x.p===2).map(x=>c(0,x)).join('')}
if(page==='allikad'){
 const rows=[...I.filter(x=>x.source||x.url).map(x=>({t:x.title,d:x.date,s:x.source,u:x.url,i:x.img,w:x.person,frames:x.frames})),...D.photos.map(x=>({t:x.t,s:x.r,u:x.u,i:x.img,g:/^https:/.test(x.img)?'Wikimedia Commons':'Rahvusarhiivi fotod'})),...D.site.links.rows.flatMap(r=>r.v).filter(v=>ok(v.u)).map(v=>({t:v.t.replace(/\[\[\w+\|([^\]]+)\]\]/g,'$1').replace(/\*\*/g,''),d:v.d,s:v.s,u:v.u,i:v.i}))];
 const key=r=>{if(r.g)return r.g;const s=(r.s||'')+' '+decodeURIComponent((r.u||'').split('shc=')[1]||''),m=/\b(?:EAA|ERA|TLA|EFA|LAMA)\.[\dIVX]+[\w.\-]*?\d(?=[:,;\s)]|$)/.exec(s)||/\bERA II \d+/.exec(s)||/\bRKM II \d+/.exec(s);if(m)return m[0];try{return new URL(r.u).hostname.replace('www.','')}catch{return'Muud allikad'}};
 const G={};rows.forEach(r=>(G[key(r)]=G[key(r)]||[]).push(r));
 const draw=()=>{const q=$('q').value.trim().toLowerCase(),o=$('o').checked;let n=0;
 $('list').innerHTML=Object.keys(G).sort((a,b)=>G[b].length-G[a].length||a.localeCompare(b)).map(k=>{const a=G[k].filter(r=>(!o||r.i)&&(k+' '+(r.frames||[]).join(' ')+' '+r.t+' '+(r.s||'')+' '+(r.d||'')+' '+(P[r.w]?.name||'')).toLowerCase().includes(q));if(!a.length)return'';n+=a.length;const nm=D.books[k];
 return `<details${q?' open':''}><summary>${h(nm?nm:k)} <small>${nm?h(k)+' · ':''}${a.length}</small></summary>${a.map(r=>`<div class="sr${r.i?'':' plain'}">${r.i?`<div><a href="${PIC(r.i,2400)}" target="_blank" rel="noopener">${im(r.i,'Skaneering: '+r.t,400)}</a></div>`:''}<div><b>${h(r.t)}</b>${r.d?` · ${h(r.d)}`:''}${P[r.w]?`<p>Isik: <a href="${who(r.w)}">${h(P[r.w].name)}</a></p>`:''}<p>${citation(r.s,r.u,r.frames)}</p></div></div>`).join('')}</details>`}).join('');$('cnt').textContent=n+(n===1?' viide':' viidet')};
 $('q').oninput=$('o').onchange=draw;draw()}
if($('folk')){
 const FG=[['rahvapärimus','Rahvapärimus'],['perelugu','Perelugu'],['nimelugu','Nimelugu'],['paikkonna ajalugu','Paikkonna ajalugu'],['muu','Muud lood']];
 // Living or unverified-status IDs must never appear in any public filter dropdown.
 const HIDE=new Set(['p7','p8','w7','s71','s72','s81','rtkal','tyto','tyel','rtpa','g4','g7','g8','g9','koitx','koity','matxa','matxb','matxc','matxd']);
 const stories=I.filter(x=>x.kind==='Lugu'&&!x.read),memories=I.filter(x=>x.kind==='Mälestus või päevik'),pool=[...stories,...memories];
 const fg=$('fg'),fp=$('fp'),ft=$('ft'),fr=$('fr'),fc=$('fcnt'),ff=$('folk-fil');
 const grpLabel=Object.fromEntries(FG);
 if(ff&&fg&&fp&&ft){
  for(const [k,t] of FG){if(stories.some(x=>(x.storyGroup||'muu')===k)){const o=document.createElement('option');o.value=k;o.textContent=t;fg.appendChild(o)}}
  const pIds=[...new Set(pool.map(x=>x.person).filter(i=>i&&P[i]&&!HIDE.has(i)))].sort((a,b)=>P[a].name.localeCompare(P[b].name,'et'));
  for(const i of pIds){const o=document.createElement('option');o.value=i;o.textContent=P[i].name;fp.appendChild(o)}
  const tNames=[...new Set(pool.map(x=>x.teller).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'et'));
  for(const name of tNames){const o=document.createElement('option');o.value=name;o.textContent=name;ft.appendChild(o)}
  ff.hidden=false;
 }
 const card=x=>{
  const meta=[P[x.person]&&!HIDE.has(x.person)?`Isik: <a href="${who(x.person)}">${h(P[x.person].name)}</a>`:'',x.teller?`Jutustaja: ${h(x.teller)}`:'',x.date?h(x.date):''].filter(Boolean).join(' · ');
  const kTag=x.kind==='Mälestus või päevik'?` <span class="folk-kind">Mälestus või päevik</span>`:'';
  return `<details class="card"><summary>${h(x.title)}${kTag}${tag(x.conf)}</summary><p>${rich(x.text)}</p>${meta?`<p class="src folk-meta">${meta}</p>`:''}${src(x)}</details>`;
 };
 const draw=()=>{
  const gVal=fg?fg.value:'',pVal=fp?fp.value:'',tVal=ft?ft.value:'';
  const hasFilter=Boolean(gVal||pVal||tVal);
  if(fr)fr.hidden=!hasFilter;
  const match=x=>(!pVal||x.person===pVal)&&(!tVal||x.teller===tVal);
  if(tVal){
   const sHit=stories.filter(x=>match(x)&&(!gVal||(x.storyGroup||'muu')===gVal)).sort((a,b)=>a.title.localeCompare(b.title,'et'));
   const mHit=gVal?[]:memories.filter(match).sort((a,b)=>(+a.order||0)-(+b.order||0)||a.title.localeCompare(b.title,'et'));
   const total=sHit.length+mHit.length;
   if(fc)fc.textContent=total+(total===1?' kirje':' kirjet');
   const out=[];
   if(sHit.length)out.push(`<div class="folk-g"><h3>Lood <small>${sHit.length}</small></h3>${sHit.map(card).join('')}</div>`);
   if(mHit.length)out.push(`<div class="folk-g"><h3>Mälestused ja päevikud <small>${mHit.length}</small></h3>${mHit.map(card).join('')}</div>`);
   $('folk').innerHTML=out.join('')||'<p class="folk-empty">Ühtegi sobivat kirjet ei leitud.</p>';
   return;
  }
  const sHit=stories.filter(x=>match(x)&&(!gVal||(x.storyGroup||'muu')===gVal));
  if(fc)fc.textContent=sHit.length+(sHit.length===1?' lugu':' lugu');
  $('folk').innerHTML=FG.map(([k,t])=>{
   if(gVal&&gVal!==k)return'';
   const a=sHit.filter(x=>(x.storyGroup||'muu')===k).sort((x,y)=>x.title.localeCompare(y.title,'et'));
   return a.length?`<div class="folk-g"><h3>${grpLabel[k]||t} <small>${a.length}</small></h3>${a.map(card).join('')}</div>`:'';
  }).join('')||'<p class="folk-empty">Ühtegi sobivat lugu ei leitud.</p>';
 };
 if(fg&&fp&&ft){
  fg.onchange=fp.onchange=ft.onchange=draw;
  if(fr)fr.onclick=()=>{fg.value=fp.value=ft.value='';draw()};
 }
 draw();
}
}
