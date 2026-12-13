'use strict';
const el=id=>document.getElementById(id),press=(id,v)=>el(id).setAttribute('aria-pressed',v?'true':'false');
const on=(id,f)=>el(id).onclick=f,show=(id,v)=>el(id).hidden=!v;
const set=(id,v)=>{el(id).textContent=v};
const canvas=el('pool'),ctx=canvas.getContext('2d'),stage=el('stage');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const modes=['grown','clean','twins','drafts'],home=()=>({yaw:-.38,pitch:.59,zoom:.93});
let camera=home(),mode='grown',series=prepare(),pair=series[12],reply=null;
let under=false,joined=false,signal=104,log=[],past=false,verse=12,demo=false,timer=null,run=null;
let W=1,H=1,stacked=false,points=[],panels=[],clock=0,frame=0,dirty=true;
let shown=pair.map(s=>s.x.slice()),dest=shown,from=shown,hot=[vector(),vector()],begin=-1e4,duration=0;
let audio=null,sound=false;
const local=i=>typeof i==='number'&&i<0,site=i=>typeof i==='number'?(i<0?-i-1:i):null;
const format=x=>x===0?'0.00':x<.005?'<0.01':x.toFixed(2);
const num=i=>String(i+1).padStart(3,'0');
const description=i=>typeof i==='string'?i:local(i)?'Touch near '+num(site(i)):labels[i];
const activePair=()=>past?series[verse]:pair;
const turns=()=>log.reduce((t,e)=>t+e[1],0);
function update(){
 const p=activePair(),now=past?verse:12;
 const a=mode==='twins'&&now<12?0:count[now-1]||0,b=mode==='drafts'?a:now===12?N:0;
 stage.classList.toggle('joined',joined);
 set('metric',under?'Sensitivity gap':'Shape gap');
 set('distance',format(gap(p,under)));
 set('titleA',mode==='twins'?'Given':mode==='clean'?'No drafts':'Grown');
 set('titleB',mode==='drafts'?'No drafts':'Given');
 show('gap',!past);
 set('outA',!past&&reply?'Response '+format(reply[0]):a+' / 108');
 set('outB',!past&&reply?'Response '+format(reply[1]):b+' / 108');
 set('sanskrit',typeof signal==='string'?'Stranger':local(signal)?'Local pressure':num(signal)+'   ·   '+(names[signal]||'◯'));
 set('english',description(signal));
 set('turns',turns()+' '+(turns()===1?'turn':'turns'));
 set('repeat',run?'Stop · '+run.done:'×108');
 set('verse',verse+' / 12');el('time').value=verse;el('historyKind').value=mode;
 set('run',timer?'Ⅱ':'▶');
 set('enter',log.length?'Replay touches →':'Play both →');
 set('story',past?'← Return':'Childhood');
 if(!past)el('story').prepend(storyIcon);
 press('form',!under);press('sense',under);press('join',joined);press('story',past);
 show('live',!past);show('past',past);
 el('undo').disabled=!log.length||past;el('demo').disabled=past;
 let text='Drag to turn · Tap a light or invoke a name';
 if(past){
  text=verse===0?'Before either field has heard a name':mode==='twins'?(verse===12?'Both received the complete hymn':'Both fields wait for the complete hymn'):mode!=='clean'?'Verse '+verse+' · '+drafts[verse-1]+' came and went':'Verse '+verse+' · No draft entered';
 }else if(run)text='Repeating '+(typeof signal==='number'&&!local(signal)?num(signal):description(signal))+' · '+run.done+' / 108';
 else if(demo)text='108 silent touches · Try Sensitivity, then invoke 97';
 else if(log.length){
  const entry=log.at(-1),i=entry[0];
  text='Last touch · '+(typeof i==='number'&&!local(i)?num(i)+'   '+(names[i]||'◯'):description(i))+(entry[1]>1?' × '+entry[1]:'')
 }else if(under)text='These folds show how strongly each place can respond';
 set('status',text);
 dirty=true
}
const storyIcon=el('story').querySelector('svg');
function animate(ms=640,pulse=false){
 let next=activePair();dest=next.map(q=>layer(q,under));from=shown.map(x=>x.slice());
 begin=performance.now();duration=reduced?0:ms;
 hot=next.map((q,n)=>q.x.map((x,i)=>pulse?clamp(abs(dest[n][i]-from[n][i])*.98):0));
 update()
}
function layout(){
 let box=stage.getBoundingClientRect();W=max(box.width,1);H=max(box.height,1);
 let dpr=min(devicePixelRatio||1,W<850?2:1.65);
 canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 stacked=!joined&&H>W*.89;
 stage.classList.toggle('stacked',stacked);
 let w=min(W,H)*.93;
 panels=joined?[[W/2,H/2,w],[W/2,H/2,w]]:stacked?
  [[W*.535,H*.254,min(H*.484,.82*W)],[W*.465,H*.746,min(H*.484,.82*W)]]:
  [[W*.257,H*.503,min(W*.451,H*.937)],[W*.743,H*.503,min(W*.451,H*.937)]];
 dirty=true
}
function draw(ms){
 requestAnimationFrame(draw);
 const age=ms-begin;
 if(!dirty&&(ms-frame<33||reduced&&age>duration+100))return;
 if(!reduced)clock+=min(72,(ms-frame))*.001;
 frame=ms;dirty=false;
 const progress=duration?clamp(age/duration):1,p=progress*progress*(3-2*progress);
 ctx.clearRect(0,0,W,H);
 for(let i=0;i<330;i++){
  const j=(i+9)*(i+11);
  let x=W*seed(j*13),y=H*seed(j*17);
  ctx.globalAlpha=(.08+.055*cos(i+clock*.46))*(i%5?1:1.75);
  ctx.fillStyle=i%4?'#aad4e1':'#ffc48e';ctx.fillRect(x,y,i%4?1:1.65,i%4?1:1.65)
 }
 ctx.globalAlpha=1;
 for(let k=0;k<2;k++){
  let face=dest[k].map((x,i)=>blend(from[k][i],x,p));shown[k]=face;
  let glow=hot[k].map(g=>g*sin(p*PI));
  const amount=past?(verse===12?N:(k&&mode!=='drafts')||mode==='twins'?0:count[verse-1]||0):N;
  let panel=panels[k];
  let s=amount?(.55+.45*sqrt(amount/N)):.20;
  points[k]=bloom(ctx,[panel[0],panel[1],panel[2]*s],face,camera,clock,{
   glow,active:past?null:site(signal),amount,small:panel[2]<405,
   fade:(joined?.64:1)*(amount?1:.26),overlay:joined?(k?'#69caff':'#ff9545'):null
  })
 }
}
function voiceSound(i,power){
 if(!sound||!audio||typeof i==='number'&&i>=105)return;
 const id=typeof i==='string'?hash(i)%105:site(i);
 const f=130.81*2**(([0,2,3,7,9,10][id%6]+12*(floor(id/6)%3))/12);
 for(let k=0;k<2;k++){
  let pan=audio.createStereoPanner();pan.pan.value=k?.78:-.78;pan.connect(audio.destination);
  let t=audio.currentTime,d=run?.35:2.6;
  for(let r of [1,2.003,3.013]){
   let a=audio.createOscillator(),v=audio.createGain();
   a.frequency.value=f*r;
   v.gain.setValueAtTime(.00001,t);v.gain.exponentialRampToValueAtTime((run?.018:.09)*clamp(power[k]/30,.065,1)/r,t+.024);
   v.gain.exponentialRampToValueAtTime(.00001,t+d/sqrt(r));
   a.connect(v);v.connect(pan);a.start(t);a.stop(t+d);a.onended=()=>{v.disconnect();a.disconnect();if(r===1)pan.disconnect()}
  }
 }
}
function stopPlayback(){
 if(timer)clearInterval(timer);timer=null;
 if(run)clearTimeout(run.timer);run=null;
}
function recall(){
 stopPlayback();series=prepare(mode);pair=series[12];reply=null;
 for(let [i,n] of log){
  if(n>1)pair=play(pair,i,n-1);
  ({pair,reply}=trial(pair,i))
 }
 animate()
}
function invoke(i,n=1,special=false){
 stopPlayback();demo=false;
 if(log.length>=256){set('status','256 gestures · Undo or reset to begin again');return}
 signal=i;
 log.push([i,0]);
 function impulse(){
  ({pair,reply}=trial(pair,i));
  log.at(-1)[1]++;
  if(run)run.done++;
  if(!run||run.done<5||run.done%6===0)voiceSound(i,reply)
 }
 if(n===1){impulse();animate(930,true);return}
 run={done:0,timer:null};
 function cycle(){
  const stopAt=min(n,run.done+(run.done<6?1:run.done<20?2:4));
  while(run.done<stopAt)impulse();
  if(run.done===n){
   run=null;
   if(special){signal=96;demo=true}
   animate(270,true);return
  }
  const delay=run.done<6?310:120;
  animate(delay,true);
  run.timer=setTimeout(cycle,delay)
 }
 cycle()
}
function select(i){stopPlayback();signal=i;demo=false;update()}
on('prev',()=>select(((site(signal)??0)+107)%108));on('next',()=>select(((site(signal)??-1)+1)%108));
on('send',()=>invoke(signal));
on('repeat',()=>{if(run){stopPlayback();update()}else invoke(signal,108)});
on('undo',()=>{demo=false;signal=log.pop()[0];recall()});
function reset(){
 stopPlayback();demo=false;mode='grown';log=[];signal=104;past=false;verse=12;under=false;joined=false;
 camera=home();show('home',false);recall();layout();
 history.replaceState(null,'',location.pathname)
}
on('reset',reset);
function lastBlank(){reset();invoke(107,108,true)}
on('demo',lastBlank);
function setView(x){if(x!==under){under=x;animate(820)}}
on('form',()=>setView(false));on('sense',()=>setView(true));
on('join',()=>{joined=!joined;layout();update()});
on('home',()=>{camera=home();show('home',false);dirty=true});
function watch(){
 stopPlayback();if(verse>=12)verse=0;
 timer=setInterval(()=>{
  verse++;
  if(verse>=12)stopPlayback();
  animate(720,true);
  if(mode!=='twins'||verse===12)voiceSound(min(count[verse-1]-1,104),[15,verse===12?15:0])
 },1140);
 animate()
}
function leavePast(){stopPlayback();past=false;recall()}
on('story',()=>{if(past)leavePast();else{past=true;demo=false;verse=0;watch()}});
on('run',()=>{if(timer){stopPlayback();update()}else watch()});
el('time').oninput=e=>{stopPlayback();verse=Number(e.target.value);animate(330,true)};
el('historyKind').onchange=e=>{mode=e.target.value;series=prepare(mode);animate(450)};
on('enter',leavePast);
on('sound',async()=>{
 try{
  if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
  await audio.resume();sound=!sound;press('sound',sound);
  if(sound)voiceSound(signal,reply||[14,14]);else await audio.suspend()
 }catch{set('status','This browser could not play sound')}
});
function modal(id){stopPlayback();update();el(id).showModal()}
on('gap',()=>{
 modal('scan');
 let rows=seq(N,i=>{
  let [a,b]=trial(pair,i).reply;
  return {i,a,b,d:abs(a-b)}
 }).sort((a,b)=>b.d-a.d);
 let limit=max(...rows.map(q=>max(q.a,q.b))),box=el('probes');
 box.replaceChildren();
 for(let {i,a,b} of rows){
  let btn=document.createElement('button'),label=document.createElement('span');
  label.textContent=num(i)+'   ·   '+labels[i];btn.append(label);
  for(let n of [a,b]){
   let x=document.createElement('meter'),v=document.createElement('b');
   x.max=limit;x.value=n;v.textContent=format(n);btn.append(x,v)
  }
  btn.onclick=()=>{el('scan').close();select(i)};box.append(btn)
 }
 box.scrollTop=0
});
on('info',()=>modal('about'));
for(let e of document.querySelectorAll('.close'))e.onclick=()=>e.parentElement.close();
on('foreign',()=>{modal('visitor');el('text').focus()});
el('word').onsubmit=e=>{
 e.preventDefault();let s=el('text').value.trim().normalize('NFC');
 if(s){el('visitor').close();invoke(s)}
};
function list(){
 let q=el('search').value.toLowerCase().trim(),panel=el('items');panel.replaceChildren();
 for(let i=0;i<N;i++){
  if(q&&!(Number(q)===i+1||num(i).startsWith(q)||(labels[i]+names[i]).toLowerCase().includes(q)))continue;
  let b=document.createElement('button'),a=document.createElement('span');
  a.textContent=num(i)+'   '+(names[i]||'◯');b.append(a,labels[i]);b.onclick=()=>{el('list').close();select(i)};panel.append(b)
 }
 if(!panel.childElementCount)panel.textContent='No matching name';
 panel.scrollTop=0
}
on('name',()=>{el('search').value='';list();modal('list');el('items').scrollTop=el('items').children[site(signal)??0].offsetTop-el('items').firstChild.offsetTop});
el('search').oninput=list;
const pointers=new Map();
let moved=false,start=null,span=0;
function width(){const [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
function touch(x,y){
 if(past||!points.length)return;
 const b=canvas.getBoundingClientRect();x-=b.left;y-=b.top;
 let d=Infinity,id=null;
 for(let list of points)for(let p of list){
  let r=Math.hypot(x-p[0],y-p[1]);
  if(r<d){d=r;id=p[3]}
 }
 if(d>max(68,panels[0][2]*.26))return;
 invoke(d<(stacked?13:11)?id:-id-1)
}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY];pointers.set(e.pointerId,start);
 moved=pointers.size>1;if(moved)span=width()
};
canvas.onpointermove=e=>{
 const id=e.pointerId,last=pointers.get(id);if(!last)return;
 if(!moved&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<5)return;
 moved=true;pointers.set(id,[e.clientX,e.clientY]);
 if(pointers.size>1){
  const next=width();camera.zoom=clamp(camera.zoom*next/(span||next||1),.36,3.2);span=next
 }else{
  camera.yaw-=(e.clientX-last[0])*.009;camera.pitch+=(e.clientY-last[1])*.009
 }
 show('home',true);dirty=true
};
canvas.onpointerup=e=>{if(pointers.delete(e.pointerId)&&!moved)touch(e.clientX,e.clientY)};
canvas.onpointercancel=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
canvas.addEventListener('wheel',e=>{e.preventDefault();camera.zoom=clamp(camera.zoom*exp(-.0013*e.deltaY),.36,3.2);dirty=true;show('home',true)},{passive:false});
// Replay a validated list. The URL fragment stays on the visitor's device.
function address(){return location.origin+location.pathname+'#v1.'+encodeURIComponent(JSON.stringify([mode,log,signal,+under,+joined,camera.yaw,camera.pitch,camera.zoom,past?verse:-1]))}
on('share',()=>{
 modal('sharebox');el('url').value=address();
 set('shareNote',log.some(e=>typeof e[0]==='string')?'This link includes your stranger’s words.':'The link restores the touches, camera and preparation.');set('copy','Copy link')
});
on('copy',async()=>{try{await navigator.clipboard.writeText(el('url').value);set('copy','Copied')}catch{el('url').select();set('copy','Select and copy')}});
function restore(){
 if(!location.hash.startsWith('#v1.'))return;
 try{
  const [m,l,i,h,o,y,p,z,j]=JSON.parse(decodeURIComponent(location.hash.slice(4,250000)));
  const valid=x=>typeof x==='string'?x.length>0&&x.length<=80:Number.isInteger(x)&&x>=-108&&x<108;
  if(!modes.includes(m)||!valid(i)||![y,p,z].every(Number.isFinite)||!Number.isInteger(j)||j< -1||j>12||
    !Array.isArray(l)||l.length>256||!l.every(a=>Array.isArray(a)&&valid(a[0])&&Number.isInteger(a[1])&&a[1]>0&&a[1]<=108))return;
  log=l;signal=i;mode=m;under=!!h;joined=!!o;camera={yaw:y,pitch:p,zoom:clamp(z,.36,3.2)};
  past=j>=0;verse=past?j:12;show('home',true);recall()
 }catch{}
}
restore();update();layout();new ResizeObserver(layout).observe(stage);requestAnimationFrame(draw);
if(location.hash==='#blank')lastBlank();
if(location.hash==='#childhood')el('story').click();
