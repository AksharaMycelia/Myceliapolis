import {plate} from './etchings.mjs';
import {diptych} from './diptych.mjs';
const $=id=>document.getElementById(id);
const el=(tag,txt='',cls='')=>{
  const item=document.createElement(tag);
  item.className=cls;
  item.textContent=txt;
  return item;
};
function link(txt,url){
  const a=el('a',txt);
  a.href=url;
  return a;
}
function button(txt,fn,cls){
  const b=el('button',txt,cls);
  b.onclick=fn;
  return b;
}
let key;
try {
  const name='medici-purse-v1';
  key=localStorage.getItem(name)||crypto.randomUUID();
  localStorage.setItem(name,key);
} catch { key=null; }
let balance=null, ticket=0, draft, busy=false;
const number=n=>n+' florin'+(n===1?'':'s');
const speak=t=>$('message').textContent=t;
async function api(query='',post=null){
  const headers=key ? {'X-Medici-Key':key} : {};
  const options={headers,cache:'no-store'};
  if(post){
    headers['Content-Type']='application/json';
    options.method='POST';
    options.body=JSON.stringify(post);
  }
  const response=await fetch('/api/medici/'+query,options);
  const data=await response.json();
  if(!response.ok) throw new Error(data.error||'The ledger could not be read.');
  return data;
}
function setBalance(n){
  balance=n;
  $('balance').textContent=n===null?'Purse':number(n);
  $('account').textContent=!key?'Allow local storage to keep a purse in this browser.':n===null?'The ledger is unavailable.':n===0?'Your purse is empty. Gifts to your works refill it.':'You have '+number(n)+' to spend.';
}
function about(){
  $('about').showModal();
  if(key)api('?pair').then(data=>setBalance(data.balance)).catch(()=>{});
}
$('purse').onclick=$('rules').onclick=about;
$('mine').onclick=()=>$('about').close();
$('new').onclick=()=>compose('new');
$('cancel').onclick=()=>$('compose').close();
$('compose').oncancel=e=>{if(busy)e.preventDefault();};
$('amount').onchange=()=>$('left').textContent=number(balance-Number($('amount').value))+' left';
function compose(mode,w){
  if(!balance) return about();
  const gift=mode==='gift';
  draft={mode,w,id:crypto.randomUUID()};
  $('entry').reset();
  $('context').textContent=w?.original?.voice||'The House of the Medici';
  $('action').textContent=gift?'Favour this work':w?'Leave a descendant':'Endow a new work';
  $('excerpt').hidden=!w;
  $('excerpt').textContent=w?.body||'';
  $('excerpt').dir='auto';
  $('writing').hidden=gift;
  $('body').required=!gift;
  $('body').disabled=gift;
  $('amount').replaceChildren(...Array.from({length:Math.min(balance,12)},(_,i)=>new Option(i+1,i+1)));
  $('amount').onchange();
  $('terms').textContent=gift?(w.original?'The original voice has left. Each florin gives this glass one more chance in the draw.':'These florins go to the author and increase the work’s chances in the draw.'):'Your stake gives this work its first chances in the draw.';
  $('submit').textContent=gift?'Give florins':'Publish and endow';
  $('problem').textContent='';
  $('compose').showModal();
}
$('entry').onsubmit=async e=>{
  e.preventDefault();
  if(busy) return;
  const {mode,w,id}=draft;
  const post={id,amount:Number($('amount').value)};
  if(mode==='gift') post.target=w.id;
  else {
    post.body=$('body').value.trim();
    if(!post.body){$('problem').textContent='Leave a few words first.';return;}
    if(w) post.parent=w.id;
  }
  busy=true;
  $('cancel').disabled=$('submit').disabled=true;
  try {
    const receipt=await api('',post);
    setBalance(receipt.balance);
    $('compose').close();
    history.pushState(null,'','#'+receipt.work);
    document.querySelector('.tabs').scrollIntoView();
    await show(mode==='gift'?'Gift recorded.':'Your work is in the ledger.');
  } catch(err) {
    $('problem').textContent=err.message+' Check the ledger before starting a different entry.';
  } finally {
    busy=false;
    $('cancel').disabled=$('submit').disabled=false;
  }
};
function card(w,featured=false){
  const orig=w.original;
  const a=el('article','',(orig?'original '+orig.id:'')+(featured?' featured':''));
  const block=el('blockquote',w.body,'words');
  block.dir='auto';
  const credit=el('div','','credit');
  if(orig){
    a.append(plate(orig.id),el('div',orig.id==='rim'?'I · The chipped rim':'II · The inherited glass','folio'));
    const toggle=button(orig.lang==='de'?'Deutsch':'Português',()=>{
      const original=block.lang!==orig.lang;
      block.lang=original?orig.lang:'en';
      block.textContent=original?orig.line:w.body;
      toggle.textContent=original?'English':orig.lang==='de'?'Deutsch':'Português';
    });
    credit.append(el('span',orig.voice),link(orig.session+' · P3',orig.source),toggle);
  } else {
    a.append(el('div',w.mine?'From your purse':w.parent?'A descendant':'A new work','small'));
    credit.append(link('Folio '+w.id.slice(0,8),'#'+w.id),el('span',new Date(w.created*1000).toLocaleDateString()));
    if(w.parent) credit.append(link('← Parent','#'+w.parent));
  }
  const actions=el('div','','actions');
  const count=link(number(w.florins)+' · '+w.replies+' '+(w.replies===1?'reply':'replies'),'#'+w.id);
  actions.append(count,button('Answer',()=>compose('answer',w)));
  if(!w.mine)actions.append(button('Favour',()=>compose('gift',w),'gold'));
  a.append(block,credit,actions);
  return a;
}
const list=$('works');
async function show(message=''){
  const turn=++ticket;
  const [route,skip]=(location.hash.slice(1)||'pair').split('/');
  const offset=Math.max(0,parseInt(skip,10)||0);
  document.querySelectorAll('.tabs a').forEach(a=>{
    if(a.hash==='#'+route)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const view=['pair','draw','ledger','mine'].includes(route)?route:'work';
  const query=view==='work'?'id='+encodeURIComponent(route):view;
  list.setAttribute('aria-busy','true');
  speak('');
  try {
    const data=await api('?'+query+'&offset='+offset);
    if(turn!==ticket)return;
    setBalance(data.balance);
    list.replaceChildren();
    if(view==='mine')list.append(el('h2','From your purse'));
    if(data.work){
      if(view==='draw'){
        history.replaceState(null,'','#'+data.work.id);
        message='Drawn by lot. Each florin had an equal chance.';
      }
      list.append(card(data.work,true));
      if(data.works.length)list.append(el('h2','Descendants'));
    }
    if(!data.work&&!data.works.length)list.append(el('p','No works here yet. Open a new page with New work.'));
    for(const w of data.works)list.append(card(w));
    if(offset||data.next){
      const nav=el('nav','','pages');
      if(offset)nav.append(link('← Newer','#'+route+'/'+Math.max(0,offset-12)));
      if(data.next)nav.append(link('Older →','#'+(data.work?.id||route)+'/'+data.next));
      list.append(nav);
    }
    speak(message);
  } catch(err) {
    if(turn!==ticket)return;
    setBalance(null);
    list.replaceChildren(...diptych.map(d=>card({id:d.id,original:d,body:d.translation,florins:6,replies:0})));
    speak(message+' Showing the founding pair at opening balances. '+err.message+' ');
    $('message').append(button('Retry',()=>show()));
  } finally {
    if(turn===ticket)list.setAttribute('aria-busy','false');
  }
}
function navigate(){
  show();
  if(scrollY>document.querySelector('.tabs').offsetTop) document.querySelector('.tabs').scrollIntoView();
}
window.addEventListener('hashchange',navigate);
document.querySelector('.tabs').addEventListener('click',e=>{
  if(e.target.hash && location.hash===e.target.hash){e.preventDefault();navigate();}
});
show();
