import {leaves, letters} from './leaves.mjs';
const $ = id => document.getElementById(id);
const stages = [...$('stages').children];
let stage = -1, object = 0, pair = [0, 1], letter = 0, enclosure = null;
const icons = leaves.map((leaf,i) =>
  '<button data-pick="'+i+'" aria-label="'+leaf.name+'"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+leaf.path+'"/></svg>'+leaf.name+'</button>').join('');
const next = name => '<button class="pour" id="next">'+name+'</button>';
const swap = '<button class="underline" id="swap">Reverse order</button>';
const tray = '<div class="tray" role="group" aria-label="Objects on the table">'+icons+'</div>';

function choose(i) {
  if (stage === 3) {
    if (i === pair[0]) pair.reverse();
    else if (i !== pair[1]) pair = [pair[1], i];
  } else {
    object = i;
    pair = [i, pair.find(x => x !== i)];
  }
  render();
  $('page').querySelectorAll('[data-pick]')[i].focus({preventScroll:true});
}

function render() {
  $('intro').hidden = stage !== -1;
  $('colophon').hidden = stage !== -1;
  $('table').hidden = stage === -1;
  $('reset').hidden = stage === -1;
  $('room').dataset.stage = stage;
  if (stage === -1) return;
  stages.forEach((b,i) => {
    if(stage === i) b.setAttribute('aria-current','step');
    else b.removeAttribute('aria-current');
  });
  const leaf = leaves[object];
  const [a,b] = pair.map(i => leaves[i]);
  let html;
  if (stage < 2) {
    html = '<h2>'+(stage ? 'What came with it' : 'Things left behind')+'</h2>'+tray+
      '<div aria-live="polite"><blockquote>'+leaf.text+'</blockquote>'+
      (stage ? '<div class="provenance">'+leaf.source+'</div>'+
        '<p class="note">'+leaf.note+'</p>'+(leaf.original ?
          '<details><summary>Read the original</summary><p lang="'+leaf.lang+'">'+leaf.original+'</p></details>' : '') : '')+
       '</div>'+next(stage ? 'Pour the third infusion' : 'Pour the second infusion');
  } else if (stage === 2) {
    html = '<h2>Four invitations</h2><p class="guide">Each one has room for a reply. Keep it here, pass it on, or post it to the public mailbox.</p><div class="letters">'+
      letters.map(([title], i)=>'<button data-letter="'+i+'">'+title+'<span aria-hidden="true">↗</span></button>').join('')+
      '</div>'+next('Pour over ice');
  } else {
    html = '<h2>The heresy</h2><p class="guide">Two objects and a letter, poured over ice. Touch an object to change the order.</p>'+
      tray+'<div aria-live="polite"><blockquote>'+a.start+'\n'+b.turn+'\n'+letters[letter][2]+'</blockquote>'+
      '<div class="provenance">'+a.name+' &nbsp;·&nbsp; '+b.name+' &nbsp;·&nbsp; '+letters[letter][0]+'</div></div>'+
      '<div class="actions">'+next('Stir again')+swap+'</div><button id="copy" class="underline">Copy this cup</button><p id="feedback" role="status"></p><textarea rows="4" aria-label="Copy this cup" id="cup" readonly hidden></textarea>';
  }
  // All templates use authored text only. Visitor letters never enter the HTML.
  $('page').innerHTML = html;
  $('page').querySelectorAll('[data-pick]').forEach((el,i)=>{
    el.setAttribute('aria-pressed', stage === 3 ? pair.includes(i) : i === object);
    if(stage === 3 && pair.includes(i)) el.dataset.order = pair.indexOf(i)+1;
    el.onclick = () => choose(i);
  });
  $('page').querySelectorAll('[data-letter]').forEach((el,i)=>{
    el.onclick = () => openLetter(i);
    if (enclosure?.id === i || read(i)) el.classList.add('marked');
  });
  $('next').onclick = () => {
    if (stage !== 3) return show(stage+1);
    const pick = n => Math.floor(Math.random()*n);
    const start = (pair[0]+1+pick(leaves.length-1)) % leaves.length;
    pair = [start,(start+1+pick(leaves.length-1))%leaves.length];
    letter = (letter+1+pick(letters.length-1))%letters.length;
    render();
    $('next').focus({preventScroll:true});
  };
  if(stage === 3){
    $('swap').onclick = () => { pair.reverse(); render(); $('swap').focus({preventScroll:true}); };
    $('copy').onclick = () => copyText($('page').querySelector('blockquote').textContent,'feedback','cup','Cup copied.');
  }
}
function show(n) {
  stage=n;
  render();
  const target = document.querySelector(n===-1?'h1':'#page h2');
  target.tabIndex=-1;
  target.focus({preventScroll:true});
  window.scrollTo(0,0);
}

const key = i => 'second-infusion.draft.'+i;
function read(i) {
  try { return (localStorage.getItem(key(i)) || '').slice(0,600); }
  catch { return ''; }
}
function openLetter(i) {
  $('signature').value='';
  $('publish').open=false;
  $('readMail').hidden=true;
  letter = i;
  $('letterTitle').textContent = letters[i][0];
  $('address').textContent = letters[i][1];
  $('inherited').hidden = enclosure?.id !== i;
  $('inherited').querySelector('blockquote').textContent = enclosure?.id === i ? enclosure.note : '';
  $('reply').value=read(i);
  $('forget').hidden=!read(i);
  $('notice').textContent='';
  $('manual').hidden=true;
  $('letterTitle').tabIndex=-1;
  $('letterTitle').closest('dialog').showModal();
  $('letterTitle').focus();
  $('writing').scrollTop=0;
}
$('reply').oninput=()=>{ $('notice').textContent=''; $('manual').hidden=true; };
function save(value){
  try {
    if(value.trim()) localStorage.setItem(key(letter),value);
    else localStorage.removeItem(key(letter));
    $('forget').hidden=!value.trim();
    $('notice').textContent=value.trim()?'Saved in this browser.':'Draft erased.';
    $('page').querySelectorAll('[data-letter]')[letter].classList.toggle('marked', !!value.trim() || enclosure?.id === letter);
  } catch { $('notice').textContent='This browser won’t store drafts. You can still copy a letter link.'; }
}
$('forget').onclick=()=>{ $('reply').value=''; $('manual').hidden=true; save(''); };
$('save').onclick=()=>save($('reply').value);
async function copyText(text, status, fallback, ok) {
  try {
    await navigator.clipboard.writeText(text);
    $(status).textContent=ok;
  } catch {
    $(fallback).hidden=false;
    $(fallback).value=text;
    $(fallback).select();
    $(status).textContent='Select and copy the text below.';
  }
}
$('share').onclick=()=>{
  const url = new URL(location.pathname, location.origin);
  url.hash='letter='+letter+'&note='+encodeURIComponent(new TextDecoder().decode(new TextEncoder().encode($('reply').value.trim())));
  copyText(url.href,'notice','manual','Link copied. Pass it on when you like.');
};
$('enter').hidden = false;
$('enter').onclick=()=>show(0);
stages.forEach((b,i)=>b.onclick=()=>show(i));
$('reset').onclick=()=>{
  history.replaceState(null,'',location.pathname);
  enclosure=null; object=0; letter=0; pair=[0,1];
  show(-1);
};
function arrive() {
  const raw = location.hash.slice(1);
  if(raw==='mailbox') return openMailbox();
  if(raw.length>6000) return;
  const params = new URLSearchParams(raw);
  const id=params.get('letter');
  if(!/^[0-3]$/.test(id)) return;
  const note=(params.get('note')||'').slice(0,600);
  if(note) enclosure={id:Number(id),note};
  show(2);
  openLetter(Number(id));
}
window.addEventListener('hashchange',()=>{
  document.querySelector('dialog[open]')?.close();
  enclosure=null;
  arrive();
});

// The public mailbox has a separate, explicit submit action. Never send drafts or enclosures.
const endpoint='/api/second-infusion/';
const topics=['dot','zagreus','senses','alone'];
const receipts = new Map();
const receiptKey=id=>'second-infusion.receipt.'+id;
function remember(id,token) {
  receipts.set(id,token);
  try {
    if (token) localStorage.setItem(receiptKey(id),token);
    else localStorage.removeItem(receiptKey(id));
    return true;
  } catch { return false; }
}
function own(id) {
  if (receipts.has(id)) return receipts.get(id);
  try {return localStorage.getItem(receiptKey(id));} catch {return null;}
}
async function mailRequest(method,payload,before) {
  const response=await fetch(endpoint+(before?'?before='+before:''),{
    method,cache:'no-store',referrerPolicy:'no-referrer',
    headers:payload ? {'Content-Type':'application/json'} : {},
    body:payload ? JSON.stringify(payload) : undefined,
    signal:AbortSignal.timeout(15000)
  });
  const data=await response.json();
  if (!response.ok) throw new Error(data.error||'Mailbox unavailable.');
  return data;
}
let pending=null, generation=0, cursor=null;
$('post').onclick=async()=>{
  const reply=$('reply').value.trim(), signature=$('signature').value.trim();
  if (!reply) { $('reply').focus(); $('notice').textContent='Write a few words before posting.'; return; }
  const data={public:true,invitation:topics[letter],reply,signature};
  const fingerprint=JSON.stringify(data);
  if (pending?.fingerprint!==fingerprint) pending={fingerprint,receipt:crypto.randomUUID()};
  const receipt=pending.receipt;
  const buttons=['post','signature','reply','close','forget','save'];
  buttons.forEach(id=>$(id).disabled=true);
  $('notice').textContent='Posting…';
  try {
    const result=await mailRequest('POST',{...data,receipt});
    const saved=remember(result.letter.id,receipt);
    $('notice').textContent=saved?'Posted publicly. You can withdraw this letter from the mailbox in this browser.':
      'Posted publicly. Storage is off. To withdraw this letter, use the mailbox before closing this tab.';
    $('readMail').hidden=false;
    $('publish').open=false;
    $('readMail').focus();
  } catch(e) {
    $('notice').textContent=e.message+' If delivery is uncertain, retry with the same text.';
  } finally {
    buttons.forEach(id=>$(id).disabled=false);
    $('notice').scrollIntoView({block:'nearest'});
  }
};
$('writing').oncancel=e=>{if($('post').disabled)e.preventDefault();};
function appendLetter(item) {
  const row=document.createElement('article');
  function add(tag,content,style) {
    const el=document.createElement(tag);
    el.className=style;
    el.textContent=content;
    row.append(el);
    return el;
  }
  const title=letters[topics.indexOf(item.invitation)][0];
  add('div',title+' · '+new Date(item.sent).toLocaleDateString(),'label');
  add('blockquote',item.reply,'').dir='auto';
  add('p',item.signature||'A guest','signed').dir='auto';
  const receipt=own(item.id);
  if (receipt) {
    const withdraw=add('button','Withdraw my letter','underline');
    withdraw.onclick=async()=>{
      if (!confirm('Remove this public letter from the mailbox? Your local draft will stay as it is.')) return;
      withdraw.disabled=true;
      try {
        await mailRequest('DELETE',{receipt});
        remember(item.id,null);
        await loadMail();
        $('mailStatus').textContent='Letter withdrawn.';
      } catch {withdraw.disabled=false;withdraw.textContent='Could not confirm withdrawal. Try again.';}
    };
  }
  $('mailList').append(row);
}
async function loadMail(older=false) {
  const run=++generation;
  $('more').hidden=true;
  if (!older) {cursor=null;$('mailList').replaceChildren();}
  $('mailStatus').textContent='Looking for letters…';
  try {
    const result=await mailRequest('GET',null,cursor);
    if (run!==generation) return;
    result.letters.forEach(appendLetter);
    cursor=result.before;
    $('more').hidden=!cursor;
    $('mailStatus').textContent=$('mailList').childElementCount?'':'The first envelope is still waiting for a hand.';
  } catch {
    if (run===generation) {
      $('mailStatus').textContent='The mailbox could not be reached. Try again in a moment.';
      $('more').hidden=!cursor;
    }
  }
}
function openMailbox() {
  $('writing').close();
  $('mailbox').showModal();
  $('mailTitle').focus();
  $('mailbox').scrollTop=0;
  loadMail();
}
$('mail').hidden=false;
$('mail').onclick=$('readMail').onclick=openMailbox;
$('refresh').onclick=()=>loadMail();
$('more').onclick=()=>loadMail(true);
$('mailbox').onclose=()=>{
  if (location.hash==='#mailbox' && !$('mailbox').open)
    history.replaceState(null,'',location.pathname+location.search);
};
$('write').onclick=()=>{$('mailbox').close();show(2);};
arrive();
