/* Pere vaade. Elavate pereliikmete andmed on failis pere.enc.json krüpteeritult (AES-256-GCM, võti paroolist: PBKDF2-SHA-256).
   Parooli ega avatud andmeid ei saadeta kuhugi. Avatud vaade kestab kuni vahelehe sulgemiseni või lukustamiseni. */
(()=>{
const KEY='pere',FILE='pere.enc.json',IT=600000,AAD=new TextEncoder().encode('iganomme-pere-v1');
const enc=new TextEncoder,dec=new TextDecoder,b64=u=>{let s='';for(const c of new Uint8Array(u))s+=String.fromCharCode(c);return btoa(s)},raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const norm=s=>String(s).normalize('NFKC').trim().replace(/\s+/g,' ');
const key=async(p,salt,it)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},await crypto.subtle.importKey('raw',enc.encode(norm(p)),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const lock=async(data,p)=>{const s=crypto.getRandomValues(new Uint8Array(16)),i=crypto.getRandomValues(new Uint8Array(12)),k=await key(p,s,IT);return{v:1,it:IT,s:b64(s),i:b64(i),c:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv:i,additionalData:AAD},k,enc.encode(JSON.stringify(data))))}};
const unlock=async(box,p)=>{if(box?.v!==1||!(box.it>=100000&&box.it<=5000000))throw new Error('vorming');return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw(box.i),additionalData:AAD},await key(p,raw(box.s),box.it),raw(box.c))))};
const load=async()=>{const r=await fetch(FILE,{cache:'no-store'});if(!r.ok)return null;return r.json()};
let open=null;try{open=JSON.parse(sessionStorage.getItem(KEY))}catch{}
const PD={name:'',aka:'',born:'',died:'',years:'',y1:0,y2:0,parent:'',near:'',line:'haru',order:0,partner:'',children:'',place:'',story:'',conf:'Perekonnalt'};
if(open&&window.DATA)for(const c of['people','items'])for(const[i,p]of Object.entries(open[c]||{})){if(/^[a-z0-9_]{1,24}$/i.test(i)&&p&&typeof p==='object')DATA[c][i]={...(DATA[c][i]||(c==='people'?PD:{})),...p}}
window.PERE={lock,unlock,load,norm,open,set:d=>sessionStorage.setItem(KEY,JSON.stringify(d)),close:()=>sessionStorage.removeItem(KEY)};
const page=document.body?.dataset.page;if(!['sugupuu','inimene','inimesed'].includes(page))return;
const css='.pv{display:inline-flex;gap:2px 4px;flex-wrap:wrap}.pv button,.pv a{font:inherit;font-weight:600;font-size:16px;color:#fff;background:none;border:0;padding:9px;border-radius:4px;cursor:pointer;text-decoration:none;white-space:nowrap}.pv button:hover,.pv a:hover{background:#0002}.pvd button{font:600 15px/1.2 inherit;padding:10px 14px;border-radius:8px;border:1px solid var(--line,#bbb);background:var(--bg,#fff);color:var(--ink,inherit);cursor:pointer;min-height:44px}.pv svg{width:16px;height:16px;vertical-align:-2px;margin-right:6px}.pvd{border:1px solid var(--line,#bbb);border-radius:12px;padding:22px;max-width:min(92vw,380px);background:var(--bg,#fff);color:var(--ink,inherit)}.pvd::backdrop{background:#0008}.pvd h2{margin:0 0 8px;font-size:22px}.pvd p{margin:0 0 12px}.pvd input{width:100%;box-sizing:border-box;font-size:17px;padding:11px;border:1px solid var(--line,#888);border-radius:8px;background:transparent;color:inherit}.pvd .e{color:#c3172b;min-height:1.4em;margin:8px 0}.pvd .r{display:flex;gap:8px;justify-content:flex-end}.pvd button.go{background:#c3172b;border-color:#c3172b;color:#fff}';
const ic=o=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="${o?'M8 11V7a4 4 0 0 1 7.7-1.5':'M8 11V7a4 4 0 0 1 8 0v4'}"/></svg>`;
const start=box=>{document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);const w=document.createElement('div');w.className='pv';
 if(open){w.innerHTML=`<button type="button">${ic(1)}Lukusta pere vaade</button><a href="pere.html">Muuda peret</a>`;w.firstChild.onclick=()=>{PERE.close();location.reload()}}
 else{w.innerHTML=`<button type="button">${ic(0)}Pere vaade</button>`;const d=document.createElement('dialog');d.className='pvd';d.innerHTML='<form><h2>Pere vaade</h2><p>Parooliga näed puul ka elavaid pereliikmeid.</p><input type="password" autocomplete="current-password" aria-label="Parool" required><p class="e" role="alert"></p><div class="r"><button type="button" class="x">Loobu</button><button class="go">Ava</button></div></form>';
  const f=d.querySelector('form'),i=d.querySelector('input'),e=d.querySelector('.e'),g=d.querySelector('.go');d.querySelector('.x').onclick=()=>d.close();
  f.onsubmit=async v=>{v.preventDefault();e.textContent='';g.disabled=true;g.textContent='Avan…';try{const x=await unlock(box,i.value);i.value='';PERE.set(x);location.reload()}catch{e.textContent='Parool ei sobi.';g.disabled=false;g.textContent='Ava';i.select()}};
  document.body.append(d);w.firstChild.onclick=()=>{d.showModal();i.focus()}}
 (document.querySelector('.top nav')||document.body).append(w)};
if(open)start();else load().then(b=>b&&start(b)).catch(()=>{});
})();
