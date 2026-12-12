import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../_worker.js';
import {diptych} from '../medici/diptych.mjs';
import {atlasHtml,atlasMd} from '../city/doors.mjs';

function house() {
  const sqlite=new DatabaseSync(':memory:');
  const db={
    prepare(sql){
      let args=[];
      return {
        bind(...a){ args=a; return this; },
        first(){return sqlite.prepare(sql).get(...args)||null;},
        all(){return {results:sqlite.prepare(sql).all(...args)};}
      };
    },
    batch(stmts){
      sqlite.exec('BEGIN');
      try{ const r=stmts.map(s=>s.all()); sqlite.exec('COMMIT');return r; }
      catch(err){sqlite.exec('ROLLBACK');throw err;}
    }
  };
  return async (key,query='',post,headers={})=>{
    const req=new Request('https://myceliapolis.com/api/medici/'+query,{
      method:post?'POST':'GET',headers:{'Content-Type':'application/json',...(key?{'X-Medici-Key':key}:{}),...headers},
      body:post?JSON.stringify(post):undefined
    });
    const r=await worker.fetch(req,{RUMORS_DB:db});
    return {status:r.status,...await r.json()};
  };
}
const uuid=()=>crypto.randomUUID();
test('the founding works were unchosen, received no votes and are reachable from the atlas',async()=>{
  assert.match(atlasHtml(),/href="\/medici\/"/);
  assert.match(atlasMd(),/medici\.md/);
  for(const d of diptych){
    const file=JSON.parse(readFileSync(new URL('..'+d.source,import.meta.url),'utf8'));
    const p=file.competition.entries.find(e=>e.id==='P3');
    for(const k of ['line','voice','lang','translation'])assert.equal(p[k],d[k]);
    assert.ok(![...file.competition.ballots,...(file.competition.runoffBallots||[])].some(b=>b.candidate==='P3'));
  }
  const visit=house(), pair=await visit(null,'?pair');
  assert.equal(pair.balance,null);
  assert.deepEqual(pair.works.map(w=>[w.id,w.florins]),[['rim',6],['tooth',6]]);
  const draw=await visit(uuid(),'?draw');
  assert.ok((await visit(null)).works.some(w=>w.id===draw.work.id));
});
test('the first sitting enters once, with three answers and both locksmiths paid',async()=>{
  const visit=house(),id='11823dae-1b9a-4b06-b3e2-7c0cd43e297f';
  const [a,b]=await Promise.all([visit(null),visit(null)]);
  assert.deepEqual(a,b);
  assert.equal(a.works.length,9);
  assert.equal(a.works.reduce((n,w)=>n+w.florins,0),82);
  const commission=await visit(null,'?id='+id);
  assert.equal(commission.work.replies,3);
  assert.deepEqual(commission.works.map(w=>w.florins),[3,9,15]);
  const forecast=await visit(null,'?id=c3d90e1f-22c7-4a9d-8e1f-89c24c2d173b');
  assert.equal(forecast.work.florins,20);
  assert.equal(forecast.work.parent,'tooth');
  assert.deepEqual(await visit(null),a);
});
test('a patronage chain outlives the first purse, without exposing the keys',async()=>{
  const visit=house(),a=uuid(),b=uuid(),c=uuid(),id=uuid();
  const entry={id,parent:'rim',body:'A third glass',amount:12};
  const r=await visit(a,'',entry);
  assert.equal(r.balance,0);
  assert.deepEqual(await visit(a,'',entry),r);
  assert.equal((await visit(a,'',{...entry,body:'new'})).status,409);
  assert.equal((await visit(a,'',{id:uuid(),target:'rim',amount:1})).status,409);
  assert.equal((await visit(b,'',{id:uuid(),target:id,amount:7})).balance,5);
  const work=await visit(a,'?id='+id);
  assert.equal(work.balance,7);
  assert.equal(work.work.mine,true);
  assert.equal(work.work.florins,19);
  assert.equal((await visit(a,'',{id:uuid(),target:id,amount:1})).status,400);
  assert.equal((await visit(a,'',{id:uuid(),target:'tooth',amount:7})).balance,0);
  const reply=await visit(c,'',{id:uuid(),parent:id,body:'What was in it?',amount:2});
  const page=await visit(null,'?id='+id);
  assert.equal(page.work.mine,false);
  assert.equal(page.works[0].id,reply.id);
  assert.equal(page.work.replies,1);
  assert.equal((await visit(null,'?id=tooth')).work.florins,13);
  assert.deepEqual((await visit(a,'?mine')).works.map(w=>w.id),[id]);
  for (const txt of [a,b,c,'payer','network','recipient']) assert.ok(!JSON.stringify(page).includes(txt));
});
test('the House rejects invalid gifts, cross-site requests and double spends',async()=>{
  const visit=house(),k=uuid(),gift={id:uuid(),target:'rim',amount:9};
  assert.equal((await visit(null,'',gift)).status,401);
  assert.equal((await visit(k,'',gift,{Origin:'https://example.org'})).status,403);
  for(const data of [{amount:13},{amount:1.5},{amount:0},{target:null,body:' '},{target:null,body:'x'.repeat(481)},{id:'rim'}]){
    assert.equal((await visit(k,'',{...gift,...data})).status,400);
  }
  assert.equal((await visit(k,'',{...gift,target:uuid()})).status,404);
  const r=await Promise.all([gift,{...gift,id:uuid()}].map(e=>visit(k,'',e)));
  assert.deepEqual(r.map(x=>x.status).sort(),[200,409]);
  assert.equal((await visit(k)).balance,3);
});
test('descendants and pages remain readable, with a daily network limit',async()=>{
  const visit=house();
  for(let i=0;i<30;i++)assert.equal((await visit(uuid(),'',{id:uuid(),amount:1,body:'Entry '+i})).status,200);
  assert.equal((await visit(uuid(),'',{id:uuid(),amount:1,body:'Extra'})).status,429);
  assert.equal((await visit(null)).next,12);
  assert.equal((await visit(null,'?offset=12')).works[0].body,'Entry 17');
  assert.equal((await visit(null,'?offset=24')).works.length,12);
  const last=await visit(null,'?offset=36');
  assert.equal(last.works.length,3);
  assert.deepEqual(last.works.slice(-2).map(w=>w.id),['tooth','rim']);
});
