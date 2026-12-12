const ADHOC='2026-12-12T17:10:00.000Z', ADHOC_AT=Date.parse(ADHOC);
const EXTRA='2026-12-08T14:22:00.000Z', EXTRA_AT=Date.parse(EXTRA), EXTRA_NUMBER=27;
const LATIN='Quisque vestrum alia in speculis videt.';
const ordinal=t=>t===EXTRA_AT?EXTRA_NUMBER:Math.floor((t-START)/HOUR)+1+(t>EXTRA_AT?1:0);
const sessio=n=>'Sessio '+new Intl.NumberFormat('en-US').format(n<30?100000+n:101001+n-30);
const START=Date.parse('2026-12-07T13:00:00.000Z'),HOUR=3600000,ROOT='/hall-of-spiral-mirror/';
const GIT='https://github.com/AksharaMycelia/Myceliapolis/blob/main/hall-of-spiral-mirror/chambers/';
const el=id=>document.getElementById(id);
const month=d=>new Date(d).toISOString().slice(0,7);
const first=month(START), shift=(m,offset)=>{const [y,n]=m.split('-').map(Number);return month(Date.UTC(y,n-1+offset,1));};
const monthLabel=new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
const local=new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'medium',timeZone:'UTC'});
const tzHour=new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'});
const language=new Intl.DisplayNames(['en'],{type:'language',fallback:'code'});
const lineKey=slot=>((slot===EXTRA||slot===ADHOC)?slot.slice(0,16):slot.slice(0,13)).replace('T','-').replace(':','-');
const node=(tag,text,css)=>{const t=document.createElement(tag);if(text!=null)t.textContent=text;if(css)t.className=css;return t};
function hashSession(){const parsed=/^#(?:session|rerun)-([1-9][\d,]*)$/.exec(location.hash);if(!parsed)return null;const n=Number(parsed[1].replace(/,/g,''));if(!Number.isSafeInteger(n))return null;return n>=101001?n-101001+30:n>=100001&&n<=100029?n-100000:n;}
function hashMonth(){const n=hashSession();if(!Number.isSafeInteger(n))return null;const t=n===EXTRA_NUMBER?EXTRA_AT:START+(n-1-(n>EXTRA_NUMBER?1:0))*HOUR;return t<=Date.now()?month(t):null;}
let selected=hashMonth()??month(Date.now()),busy=false,firstOpen=true,viewMonth=null,arrivedAt='';
const list=el('sessions'), shown=new Map();
function time(v,seconds=false){const t=node('time',(seconds?local:tzHour).format(new Date(Date.parse(v)+7*HOUR))+' UTC+07:00');t.dateTime=v;return t;}
async function getJSON(path,isLive){
 const r=await fetch(ROOT+path+(isLive?'?v='+Math.floor(Date.now()/45000):''),{cache:isLive?'no-store':'default'});
 if(r.status===404&&isLive)return [];
 if(!r.ok)throw Error();
 return r.json();
}
function sameWords(a,b){return Array.isArray(a)&&Array.isArray(b)&&a.length<=4&&b.length===a.length&&a.every((v,i)=>typeof v==='string'&&v===b[i]);}
async function transcript(slot,row,inside){
 try{
  const base=lineKey(slot),file=[base+'-final.json',base+'-unequal.json',base+'-contempla.json'].includes(row.archive)?row.archive:base+'.json';
  const raw=await getJSON('chambers/'+file,false);
  if(raw.slot!==slot||raw.status!==row.status||raw.line!==row.line||raw.translation!==row.translation||raw.lang!==row.lang||
     !sameWords(raw.voices,row.voices)||!Array.isArray(raw.turns)||raw.turns.some(t=>typeof t?.text!=='string'||(t.kind!=='laughter'&&typeof t.voice!=='string')))throw Error();
  const link=node('a','Original JSON on GitHub');link.href=GIT+file;
  const direct=node('a','Raw JSON');direct.href=ROOT+'chambers/'+file;
  const both=node('p',null,'tools');both.append(link,document.createTextNode(' · '),direct);
  const fragment=document.createDocumentFragment();fragment.append(both);
  for(const t of raw.turns){const speech=node('p',t.text,'speech');speech.dir='auto';if(t.kind==='laughter'){speech.classList.add('laugh-event');speech.lang='sa';fragment.append(speech);}else fragment.append(node('p',t.voice,'name'),speech);}
  if(raw.status==='complete'){
  const poem=node('section',null,'poem'),line=node('p',raw.line,'line');
  line.lang=raw.lang;line.dir='auto';let l;try{l=language.of(raw.lang)}catch{l=raw.lang;}
  poem.append(node('p',l,'tools'),line,node('p',raw.translation,'translation'));fragment.append(poem);
  }else fragment.append(node('p','Unresolved','state'));
  inside.replaceChildren(fragment);return true;
 }catch{inside.replaceChildren(node('p','Transcript unavailable. Reopen the session to try again.','state'));return false;}
}
function makeSession(t,row,state){
 const slot=new Date(t).toISOString(), no=ordinal(t);
 const cell=node('li'), label=node('strong',t===ADHOC_AT?'Sessio extraordinaria':sessio(no)),stamp=node('span',null,'slot');
 cell.id=t===ADHOC_AT?'extra-'+lineKey(slot):'session-'+no;
 const actual=row?.summonedAt;stamp.append(time(actual&&Number.isFinite(Date.parse(actual))?actual:slot,Boolean(actual)));
 if(!['complete','unresolved'].includes(state)){
  cell.append(label,stamp);if(t>=EXTRA_AT){const cue=node('p',LATIN,'slot');cue.lang='la';cell.append(cue);}cell.append(node('p',state==='speaking'?'Still speaking':state==='failed'?'Failed':'Empty','state'));return cell;
 }
 const d=node('details'),s=node('summary'),people=node('span',row.voices.join(' / '),'slot'),inside=node('div',null,'inside');
 s.append(label,stamp,people);d.append(s);if(t>=EXTRA_AT){const cue=node('p',LATIN,'slot');cue.lang='la';d.append(cue);}d.append(inside);cell.append(d);
 if(row.previous?.archive===lineKey(slot)+'.json'){
  const prior=node('details'),title=node('summary','Previous conversation'),body=node('div',null,'inside');
  prior.append(title,body);cell.append(prior);let read=false,fetching=false;
  prior.addEventListener('toggle',async()=>{if(!prior.open||read||fetching)return;fetching=true;read=await transcript(slot,row.previous,body);fetching=false;});
 }
 if(row.comparison?.archive===lineKey(slot)+'-contempla.json'){
  const variant=node('details'),title=node('summary','Rerun'),body=node('div',null,'inside');
  variant.id='rerun-'+no;variant.append(title,body);cell.append(variant);
  let read=false,fetching=false;const open=async()=>{if(!variant.open||read||fetching)return;fetching=true;read=await transcript(slot,row.comparison,body);fetching=false;};
  variant.addEventListener('toggle',open);if(location.hash==='#rerun-'+no){variant.open=true;open();}
 }
 let loaded=false,loading=false;
 const load=async()=>{if(loaded||loading)return;loading=true;loaded=await transcript(slot,row,inside);loading=false;};
 d.addEventListener('toggle',()=>{if(d.open)load();});
 if((t!==ADHOC_AT&&hashSession()===no)||(t===ADHOC_AT&&location.hash==='#'+cell.id)||(firstOpen&&hashSession()==null)){d.open=true;firstOpen=false;load();}
 return cell;
}
function paint(rows,selectedMonth){
 if(viewMonth!==selectedMonth){list.replaceChildren();shown.clear();viewMonth=selectedMonth;firstOpen=true;}
 const bySlot=new Map(rows.map(r=>[r.slot,r]));
 const begin=Math.max(START,Date.parse(selectedMonth+'-01T00:00:00Z'));
 const end=Math.min(Math.floor(Date.now()/HOUR)*HOUR,Date.parse(shift(selectedMonth,1)+'-01T00:00:00Z')-HOUR);
 const times=[];for(let t=end;t>=begin;t-=HOUR)times.push(t);
 if(EXTRA_AT>=begin&&month(EXTRA_AT)===selectedMonth&&EXTRA_AT<=Date.now()&&bySlot.has(EXTRA))times.push(EXTRA_AT);
 if(ADHOC_AT>=begin&&month(ADHOC_AT)===selectedMonth&&ADHOC_AT<=Date.now()&&bySlot.has(ADHOC))times.push(ADHOC_AT);
 times.sort((x,y)=>y-x);
 for(const [i,t] of times.entries()){
  const slot=new Date(t).toISOString(),r=bySlot.get(slot);
  const state=['speaking','failed','complete','unresolved'].includes(r?.status)?r.status:'empty';
  const rendered=state+'|'+(r?.archive??'')+'|'+(r?.comparison?.archive??'')+'|'+(r?.previous?.archive??'');if(shown.get(t)?.state===rendered)continue;
  const cell=makeSession(t,r,state),old=shown.get(t);
  if(old)old.cell.replaceWith(cell);else list.insertBefore(cell,shown.get(times.slice(i+1).find(n=>shown.has(n)))?.cell??null);
  shown.set(t,{state:rendered,cell});
 }
 const h=location.hash,n=hashSession(),target=n==null?null:el((h.startsWith('#rerun-')?'rerun-':'session-')+n);
 if(target&&arrivedAt!==h){const d=target.tagName==='DETAILS'?target:target.querySelector('details');if(d)d.open=true;target.scrollIntoView({block:'start'});arrivedAt=h;}
 el('status').textContent=end>=begin?'':'No sessions yet.';
}
async function refresh(){
 if(busy)return;busy=true;const picked=selected;
 try{const rows=await getJSON('index/'+picked+'.json',true);if(!Array.isArray(rows)||rows.some(r=>typeof r.slot!=='string'||r.slot.slice(0,7)!==picked||['complete','unresolved'].includes(r.status)&&(!Array.isArray(r.voices)||(r.status==='complete'&&![2,3,4].includes(r.voices.length)))))throw Error();
  paint(rows,picked);
 }catch{el('status').textContent='The archive is unavailable. It will try again.';}
 finally{
  el('months').hidden=false;el('month').textContent=monthLabel.format(new Date(picked+'-01T00:00:00Z'));
  el('previous').disabled=picked<=first;el('next').disabled=picked>=month(Date.now());busy=false;
 }
}
el('previous').onclick=()=>{if(!busy&&selected>first){selected=shift(selected,-1);refresh();}};
el('next').onclick=()=>{if(!busy&&selected<month(Date.now())){selected=shift(selected,1);refresh();}};
window.addEventListener('hashchange',()=>{arrivedAt='';selected=hashMonth()??selected;refresh();});
refresh();setInterval(()=>{if(!document.hidden)refresh();},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
