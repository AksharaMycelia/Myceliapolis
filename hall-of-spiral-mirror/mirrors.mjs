const ADHOC='2026-12-12T17:10:00.000Z', ADHOC_AT=Date.parse(ADHOC);
const EXTRA='2026-12-08T14:22:00.000Z', EXTRA_AT=Date.parse(EXTRA), EXTRA_NUMBER=27;
const LATIN='Quisque vestrum alia in speculis videt.';
const ordinal=t=>t===EXTRA_AT?EXTRA_NUMBER:Math.floor((t-first)/HOUR)+1+(t>EXTRA_AT?1:0);
const sessio=n=>'Sessio '+new Intl.NumberFormat('en-US').format(n<30?100000+n:101001+n-30);
const ROOT='/hall-of-spiral-mirror/';
const HOUR=3600000;
const firstSlot='2026-12-07T13:00:00.000Z';
const first=Date.parse(firstSlot), firstMonth=firstSlot.slice(0,7);
const dateTime=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',dateStyle:'medium',timeStyle:'short'});
const names=new Intl.DisplayNames(['en'],{type:'language',fallback:'code'});
const el=id=>document.getElementById(id);
const journal=new Map(), mirrorNodes=new Map(), poemNodes=new Map();
const month=d=>new Date(d).toISOString().slice(0,7);
const prior=value=>{const [y,m]=value.split('-').map(Number);return month(Date.UTC(y,m-2,1));};
const key=s=>((s===EXTRA||s===ADHOC)?s.slice(0,16):s.slice(0,13)).replace('T','-').replace(':','-');
const timestamp=v=>typeof v==='string'&&Number.isFinite(Date.parse(v));
let oldest=month(Date.now()), busy=false;
function node(tag,text,css){const p=document.createElement(tag);if(text!=null)p.textContent=text;if(css)p.className=css;return p;}
const time=v=>{const t=node('time',dateTime.format(new Date(Date.parse(v)+7*HOUR))+' UTC+07:00');t.dateTime=v;return t;};
const lang=l=>{try{return names.of(l)}catch{return l}};
function valid(row,m){
 return row&&typeof row.slot==='string'&&row.slot.slice(0,7)===m&&(row.slot===EXTRA||row.slot===ADHOC||/^\d{4}-\d\d-\d\dT\d\d:00:00\.000Z$/.test(row.slot))&&timestamp(row.slot)&&['speaking','failed','complete','unresolved'].includes(row.status)&&
 (row.status!=='complete'||(typeof row.line==='string'&&typeof row.translation==='string'&&typeof row.lang==='string'&&Array.isArray(row.voices)&&[2,3,4].includes(row.voices.length)&&row.voices.every(x=>typeof x==='string')));
}
async function getJSON(path,live=false){
 const r=await fetch(ROOT+path+(live?'?v='+Math.floor(Date.now()/45000):''),{cache:live?'no-store':'default'});
 if(r.status===404&&live)return [];
 if(!r.ok)throw Error();
 return r.json();
}
async function loadMonth(m){
 const rows=await getJSON('index/'+m+'.json',true);
 if(!Array.isArray(rows)||rows.some(r=>!valid(r,m)))throw Error();
 for(const r of rows)journal.set(r.slot,r);
}
let arrivedAt='';
function focusLine(){
 const h=location.hash;
 if(!/^#line-\d{4}-\d\d-\d\d-\d\d(?:-\d\d)?$/.test(h)||arrivedAt===h)return;
 const target=el(h.slice(1));if(!target)return;
 arrivedAt=h;target.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',()=>{arrivedAt='';focusLine();});
function renderPoem(){
 const list=el('poem'), seq=[...journal.values()].filter(row=>row.status==='complete').sort((a,b)=>a.slot.localeCompare(b.slot));
 for(const r of seq){
   const existing=poemNodes.get(r.slot);if(existing){const l=existing.querySelector('.line'),tr=existing.querySelector('.gloss');if(l.textContent!==r.line||tr.textContent!==r.translation||l.lang!==r.lang){l.textContent=r.line;l.lang=r.lang;tr.textContent=r.translation;existing.querySelector('.stamp').replaceChildren(time(r.slot),document.createTextNode(' · '+lang(r.lang)));}continue;}
   const li=node('li'), meta=node('p',null,'stamp'), l=node('p',r.line,'line'), tr=node('p',r.translation,'gloss');
   li.id='line-'+key(r.slot);meta.append(time(r.slot),document.createTextNode(' · '+lang(r.lang)));l.lang=r.lang;l.dir='auto';tr.lang='en';
   li.append(meta,l,tr);const after=seq.find(x=>x.slot>r.slot&&poemNodes.has(x.slot));list.insertBefore(li,after?poemNodes.get(after.slot):null);poemNodes.set(r.slot,li);
 }
 for(const [slot,li] of poemNodes){if(journal.get(slot)?.status!=='complete'){li.remove();poemNodes.delete(slot);}}
 const latest=el('latest');latest.hidden=!seq.length;if(seq.length)latest.href='#line-'+key(seq.at(-1).slot);
 focusLine();
}
function renderMirrors(){
 const wrap=el('mirrors'), begin=Math.max(first,Date.parse(oldest+'-01T00:00:00Z')), last=Math.floor(Date.now()/HOUR)*HOUR;
 const times=[];for(let t=last;t>=begin;t-=HOUR)times.push(t);
 if(EXTRA_AT>=begin&&EXTRA_AT<=Date.now()&&journal.has(EXTRA))times.push(EXTRA_AT);
 if(ADHOC_AT>=begin&&ADHOC_AT<=Date.now()&&journal.has(ADHOC))times.push(ADHOC_AT);
 times.sort((x,y)=>y-x);
 for(const [i,t] of times.entries()){
   const slot=new Date(t).toISOString(), r=journal.get(slot), state=r?.status??(t===last?'speaking':'empty');
   const rendered=state+'|'+(r?.archive??'');if(mirrorNodes.get(slot)?.state===rendered)continue;
   const id='mirror-'+key(slot), li=node('li'), summary=node('summary');
   const sign=t===ADHOC_AT?'Sessio extraordinaria':sessio(ordinal(t));
   li.id=id;
   const icon=node('span','◉','mirror-icon');icon.setAttribute('aria-hidden','true');
   if(['complete','unresolved'].includes(state)){
     summary.append(icon,node('span',sign,'voice'),time(r.summonedAt&&timestamp(r.summonedAt)?r.summonedAt:slot));
     const d=node('details'), who=node('p',r.voices.join(' / '),'voice'), transcript=node('div');
     d.append(summary);if(t>=EXTRA_AT){const cue=node('p',LATIN,'voice');cue.lang='la';d.append(cue);}d.append(who,transcript);li.append(d);
     let opened=false,loading=false;
     d.addEventListener('toggle',async()=>{
       if(!d.open||opened||loading)return;loading=true;
       try{
         const base=key(slot), file=[base+'-final.json',base+'-unequal.json'].includes(r.archive)?r.archive:base+'.json';
         const chamber=await getJSON('chambers/'+file);
         if(chamber.slot!==slot||chamber.status!==r.status||chamber.line!==r.line||chamber.translation!==r.translation||!Array.isArray(chamber.turns)||chamber.turns.some(x=>typeof x.text!=='string'||(x.kind!=='laughter'&&typeof x.voice!=='string')))throw Error();
         for(const turn of chamber.turns){const voice=node('p',turn.voice,'voice'), speech=node('p',turn.text,'turn');speech.dir='auto';if(turn.kind==='laughter'){speech.classList.add('laugh-event');speech.lang='sa';transcript.append(speech);}else transcript.append(voice,speech);}
         if(chamber.status==='complete'){
         const line=node('p',chamber.line,'line'), tr=node('p',chamber.translation,'gloss');
         line.lang=chamber.lang;line.dir='auto';tr.lang='en';transcript.append(line,tr);
         }else transcript.append(node('p','Unresolved','empty'));
         opened=true;
       }catch{transcript.replaceChildren(node('p','Unavailable','empty'));}
       finally{loading=false;}
     });
   }else{
     li.append(icon,node('span',sign,'voice'),time(r?.summonedAt&&timestamp(r.summonedAt)?r.summonedAt:slot),node('p',state==='speaking'?'Still speaking':state==='failed'?'Failed':'Empty','empty'));
   }
   const old=mirrorNodes.get(slot);
   if(old)old.node.replaceWith(li);
   else{
     const next=times.slice(i+1).map(v=>new Date(v).toISOString()).find(v=>mirrorNodes.has(v));
     const nxt=mirrorNodes.get(next)?.node;
     if(nxt)wrap.insertBefore(li,nxt);else wrap.append(li);
   }
   mirrorNodes.set(slot,{state:rendered,node:li});
 }
}
async function refresh(){
 if(busy)return;busy=true;
 try{
   const now=month(Date.now()), back=prior(now);const plan=[back,now].filter(m=>m>=firstMonth);
   await Promise.all(plan.map(loadMonth));
   if(plan.length&&plan[0]<oldest)oldest=plan[0];
   el('status').textContent='';
 }catch{el('status').textContent='Unavailable';}
 finally{renderPoem();renderMirrors();el('older').hidden=oldest<=firstMonth;busy=false;}
}
el('older').addEventListener('click',async()=>{
 if(busy||oldest<=firstMonth)return;busy=true;el('older').disabled=true;
 try{const back=prior(oldest);await loadMonth(back);oldest=back;renderPoem();renderMirrors();}
 catch{el('status').textContent='Unavailable';}
 finally{el('older').hidden=oldest<=firstMonth;el('older').disabled=false;busy=false;}
});
for(const door of document.querySelectorAll('[data-source]')){
 const body=door.querySelector('.source');let read=false,loading=false;
 door.addEventListener('toggle',async()=>{
   if(!door.open||read||loading)return;loading=true;
   try{const r=await fetch(door.dataset.source);if(!r.ok)throw Error();body.textContent=await r.text();read=true;}
   catch{body.textContent='Unavailable';}
   finally{loading=false;}
 });
}
refresh();
setInterval(()=>{if(!document.hidden)refresh();},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
