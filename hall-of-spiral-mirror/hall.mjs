const ROOT='/hall-of-spiral-mirror/poetry/';
const FIRST='2026-12';
const monthKey=date=>date.toISOString().slice(0,7);
const priorMonth=month=>{const [year,m]=month.split('-').map(Number);return monthKey(new Date(Date.UTC(year,m-2,1)));};
const display=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',dateStyle:'medium',timeStyle:'short'});
const language=new Intl.DisplayNames(['en'],{type:'language',fallback:'code'});
const byId=id=>document.getElementById(id);
const entries=new Map();
let oldest=monthKey(new Date()), busy=false;
const isRow=r=>r&&typeof r.slot==='string'&&/^\d{4}-\d\d-\d\dT\d\d:00:00\.000Z$/.test(r.slot)&&Number.isFinite(Date.parse(r.slot))&&/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(r.lang)&&r.lang.split('-')[0]!=='en'&&typeof r.line==='string'&&r.line.trim()&&typeof r.translation==='string'&&r.translation.trim()&&Array.isArray(r.voices)&&r.voices.length===2&&r.voices.every(v=>typeof v==='string'&&v.trim());
async function readMonth(month){
  const res=await fetch(ROOT+month+'.json?v='+Math.floor(Date.now()/60000),{cache:'no-store'});
  if(res.status===404) return [];
  if(!res.ok) throw Error('Poem unavailable');
  const rows=await res.json();
  if(!Array.isArray(rows)||rows.some(row=>!isRow(row)||row.slot.slice(0,7)!==month)) throw Error('Poem format changed');
  return rows;
}
function insert(rows){
  const poem=byId('poem');
  let changed=false;
  for(const row of rows){
    if(entries.has(row.slot)) continue;
    const li=document.createElement('li'), meta=document.createElement('p'), line=document.createElement('p'), gloss=document.createElement('p'), time=document.createElement('time');
    li.id='line-'+row.slot.slice(0,13).replace('T','-');
    meta.className='stamp';time.dateTime=row.slot;time.textContent=display.format(new Date(Date.parse(row.slot)+7*3600000))+' UTC+07:00';
    let lang;try{lang=language.of(row.lang);}catch{lang=row.lang;}
    meta.append(time,document.createTextNode(' · '+lang+' · '+row.voices.join(' / ')));
    line.className='line';line.lang=row.lang;line.dir='auto';line.textContent=row.line;
    gloss.className='gloss';gloss.lang='en';gloss.textContent=row.translation;
    li.append(meta,line,gloss);
    entries.set(row.slot,li);changed=true;
  }
  const sorted=[...entries].sort(([a],[b])=>a.localeCompare(b));
  if(changed){
    for(const [,node] of sorted){
      if(!node.isConnected){
        const ahead=sorted.find(([slot,other])=>other.isConnected&&slot.slice(0,13).replace('T','-')>node.id.slice(5));
        poem.insertBefore(node,ahead?.[1]??null);
      }
    }
  }
  const latest=byId('latest');
  latest.hidden=!sorted.length;
  if(sorted.length) latest.href='#'+sorted.at(-1)[1].id;
}
async function refresh(){
  if(busy)return;
  busy=true;
  try{
    const now=monthKey(new Date());
    const months=[priorMonth(now),now].filter(m=>m>=FIRST);
    const got=await Promise.all(months.map(readMonth));
    insert(got.flat());
    if(months.length&&months[0]<oldest) oldest=months[0];
    const status=byId('status');
    const msg=entries.size?'':'No line has been placed yet.';
    if(status.textContent!==msg) status.textContent=msg;
  }catch{byId('status').textContent='Could not check for a new line. The hall will try again.';}
  finally{byId('older').hidden=oldest<=FIRST;busy=false;}
}
byId('older').addEventListener('click',async()=>{
  if(busy||oldest<=FIRST)return;busy=true;
  const older=byId('older');older.disabled=true;
  try{const previous=priorMonth(oldest);insert(await readMonth(previous));oldest=previous;}
  catch{byId('status').textContent='Could not load the previous month.';}
  finally{older.disabled=false;older.hidden=oldest<=FIRST;busy=false;}
});
for(const door of document.querySelectorAll('[data-source]')){
  const body=door.querySelector('.source');
  let loaded=false,loading=false;
  door.addEventListener('toggle',async()=>{
    if(!door.open||loaded||loading)return;loading=true;
    body.textContent='Opening the text…';
    try{const text=await fetch(door.dataset.source);if(!text.ok)throw Error();
      const words=await text.text();body.textContent=words.replace(/^\s*<!--[^]*?-->\s*$/gm,'').trim();loaded=true;}
    catch{body.textContent='The text did not load. Use the plain-text link above.';}
    finally{loading=false;}
  });
}
refresh();
setInterval(()=>{if(!document.hidden)refresh();},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
