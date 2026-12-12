const $=id=>document.getElementById(id);
const nights=['I','II','III','IV','V'], traits=['appetite','capacity','aversion','partiality'];
const languages={Latin:'la',Sanskrit:'sa',Italian:'it',Japanese:'ja',Chinese:'zh',Thai:'th',French:'fr',German:'de',Portuguese:'pt',Spanish:'es',Russian:'ru',Greek:'el',Tamil:'ta'};
const el=(tag,txt='',cls='')=>{
 const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e;
};
const link=(txt,url)=>{const a=el('a',txt);a.href=url;return a};
function poem(out,c) {
 const verse=el('blockquote',c.original);
 verse.dir='auto';verse.lang=languages[c.language]||'';
 out.append(verse,el('p',c.translation,'gloss'),el('p',c.voice+' · '+c.language,'by'));
}
function dialogue(out,events,n,part,jump){
 const nav=el('nav','Round','roundlinks');
 nav.setAttribute('aria-label','Go to a round');
 const rounds=new Map();
 out.append(nav);
 for(const e of events){
  if(e.round&&!rounds.has(e.round)){
   const title=el('h3','Round '+e.round,'turn');
   title.tabIndex=-1;
   rounds.set(e.round,title);
   nav.append(link(e.round,'#'+n+'/'+part+'/'+e.round));
   out.append(title);
  }
  const article=el('article','', 'voice '+e.role);
  const text=el('p',e.text);text.dir='auto';
  article.append(el('h3',e.speaker),text);out.append(article);
 }
 if(rounds.has(jump))rounds.get(jump).focus();
}
function ballot(out,b){
 for(const [id,c] of Object.entries(b.closing)){
  const detail=el('details');
  const voters=Object.entries(b.ballots).filter(([,v])=>v===id).map(([u])=>u);
  const runoff=Object.entries(b.runoff||{}).filter(([,v])=>v===id).map(([u])=>u);
  detail.append(el('summary',id+' · '+c.voice+' · '+voters.length+(voters.length===1?' vote':' votes')+(b.winner===id?' · Winner':b.submerged===id?' · Below ground':'')));
  poem(detail,c);
  detail.append(el('p',voters.length?'Chosen by '+voters.join(', '):'No first-ballot votes.','tip'));
  if(runoff.length)detail.append(el('p','Runoff votes from '+runoff.join(', '),'tip'));
  out.append(detail);
 }
}
const tabs=$('sections'),out=$('reading'),menu=[...$('nights').querySelectorAll('a')];
const urls=nights.map((_,i)=>'nights/'+(i+1)+'.json');
const records=[];
async function load(i){
 try{
  const response=await fetch(urls[i],{cache:'no-cache'});
  if(!response.ok)throw Error();
  const d=await response.json();
  if(d.night!==i+1)throw Error();
  records[i]=d;
  menu[i].classList.toggle('ripe',!!d.winner);menu[i].title=d.title;
 }catch{if(!records[i]) records[i]=null}
}
function render(){
 const [key,view,jump]=location.hash.slice(1).split('/');
 let n=Number(key);
 if(!Number.isInteger(n)||n<1||n>5)n=Math.max(1,...records.map(d=>d?.winner?d.night:0));
 const b=records[n-1],roman=nights[n-1];
 menu.forEach((a,i)=>i===n-1?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('title').textContent=b?.title||'Night '+roman;
 $('session').textContent=b?.winner?b.chamber:'Night '+roman;
 $('raw').href=urls[n-1];$('raw').textContent='Night '+roman+' · JSON';
 out.replaceChildren();tabs.replaceChildren();tabs.hidden=true;
 if(!b||b.pending){
  out.append(el('p',b?'This night has yet to enter the forest.':'This record could not be reached.','tip'));
  if(n>1)out.append(link('← Return to Night I','#1'));
  const retry=el('button','Check again');retry.onclick=async()=>{retry.disabled=true;await load(n-1);render()};
  const again=el('p');again.append(retry);out.append(again);
  return;
 }
 const items={poem:'The poem',voices:'Conversation',ballot:'Ballots'};
 if(b.submerged)items.roots='Below ground';
 if(b.rehearsal&&view==='rehearsal')items.rehearsal='Rehearsal';
 const section=Object.hasOwn(items,view)?view:'poem';
 for(const [id,title] of Object.entries(items)){
  const a=link(title,'#'+n+'/'+id);
  if(id===section)a.setAttribute('aria-current','page');
  tabs.append(a);
 }
 tabs.hidden=false;
 if(section==='voices'){
  out.append(el('p',b.voices.join('   ·   '),'tip'));
  if(b.rehearsal)out.append(link('Before the curtain · Read the rehearsal →','#1/rehearsal'));
  dialogue(out,b.events,n,section,Number(jump));
  out.append(el('p',b.secondLaughter,'gift'),link('Read the four closing pieces →','#'+n+'/ballot'));
 }else if(section==='rehearsal'){
  out.append(el('p','Next Door · A two-round rehearsal with three Becky Sharps and Undine Spragg. The cast changed when the last two texts arrived. Nothing from this rehearsal entered the ballot.','tip'));
  dialogue(out,b.rehearsal,n,section,Number(jump));
 }else if(section==='ballot'){
  out.append(el('p','Four private submissions. Four visitors and the keeper, Astra, each had one vote.','tip'));
  ballot(out,b);
 }else if(section==='roots'){
  const trait=traits[n-1];
  out.append(el('p','Submerged inheritance · '+b.submerged,'kicker'));
  poem(out,b.closing[b.submerged]);
  const aside=el('aside');
  aside.append(el('h3','Night '+nights[n]+' inherits this '+trait,'kicker'),el('blockquote',b[trait],'gift'));
  if(records[n]?.winner)aside.append(link('Visit Night '+nights[n]+' →','#'+(n+1)));
  out.append(aside);
 }else{
  poem(out,b.closing[b.winner]);
  const aside=el('aside');
  if(b.submerged)aside.append(link('Follow the '+traits[n-1]+' below ground ↓','#'+n+'/roots'));
  else aside.append(link('Read the encounter →','#'+n+'/voices'));
  out.append(aside);
 }
}
$('rules').hidden=false;$('rules').onclick=()=>document.querySelector('dialog').showModal();
function navigate(){
 render();
 if(!location.hash.split('/')[2]&&$('nights').getBoundingClientRect().top<0)$('nights').scrollIntoView();
}
window.addEventListener('hashchange',navigate);
await Promise.all(urls.map((_,i)=>load(i)));
render();
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden)return;
 const wasReady=records.map(d=>!!d?.winner);
 await Promise.all(records.map((b,i)=>b?.winner?null:load(i)));
 if(wasReady.some((w,i)=>!w&&records[i]?.winner&&menu[i].hasAttribute('aria-current')))render();
});
