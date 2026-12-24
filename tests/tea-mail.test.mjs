import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import worker from '../_worker.js';

function session(){
  const sql=new DatabaseSync(':memory:');
  const env={RUMORS_DB:{
    prepare(query){return {query,args:[],bind(...args){this.args=args;return this;},
      first(){return sql.prepare(query).get(...this.args);}};},
    async batch(batch){return batch.map(q=>({results:sql.prepare(q.query).all(...q.args)}));}
  }};
  return async (method='GET',body,query='',headers={})=>{
    const request=new Request('https://myceliapolis.com/api/second-infusion/'+query,{
      method,body:JSON.stringify(body),headers:{'Content-Type':'application/json',...headers}
    });
    const response=await worker.fetch(request,env);
    assert.equal(response.headers.get('cache-control'),'no-store');
    return [response.status,await response.json()];
  };
}
const note={invitation:'dot',signature:'客',reply:'二泡 🐟\n<em>words</em>',public:true};
test('letters are retrievable cross-session, retryable, and retractable only by receipt',async()=>{
  const send=session();
  const [status,post]=await send('POST',note);
  assert.equal(status,201);
  const [code,replay]=await send('POST',{...note,receipt:post.receipt});
  assert.equal(code,201);
  assert.deepEqual(post,replay);
  assert.equal((await send('POST',{...note,receipt:post.receipt,reply:'changed'}))[0],409);
  const [,page]=await send('GET',undefined,'',{'CF-Connecting-IP':'192.0.2.3'});
  assert.deepEqual(page.letters,[post.letter]);
  assert.deepEqual(Object.keys(page.letters[0]).sort(),['id','invitation','reply','sent','signature']);
  assert.equal(page.letters[0].reply,note.reply);
  assert.ok(!JSON.stringify(page).includes(post.receipt));
  assert.equal((await send('DELETE',{receipt:crypto.randomUUID()}))[0],404);
  assert.equal((await send())[1].letters.length,1);
  assert.equal((await send('DELETE',{receipt:post.receipt}))[0],200);
  assert.equal((await send())[1].letters.length,0);
});
test('explicit consent, size limits, origin and format',async()=>{
  const send=session();
  for(const change of [{public:undefined},{public:'true'},{invitation:'other'},{reply:''},
    {reply:' '.repeat(2)},{reply:'x'.repeat(601)},{reply:'x'.repeat(8500)},{signature:'a\nb'},{signature:'x'.repeat(41)}])
    assert.equal((await send('POST',{...note,...change}))[0],400);
  assert.equal((await send('POST',note,'',{Origin:'https://elsewhere.invalid'}))[0],403);
  assert.equal((await send('POST',note,'',{'Content-Type':'text/plain'}))[0],415);
  assert.equal((await send())[1].letters.length,0);
});
test('rate limit, invitation filter and paging',async()=>{
  const send=session();
  for(let i=0;i<20;i++)assert.equal((await send('POST',{...note,reply:String(i)}))[0],201);
  assert.equal((await send('POST',note))[0],429);
  assert.equal((await send('POST',{...note,invitation:'alone'},'',{'CF-Connecting-IP':'192.0.2.6'}))[0],201);
  const [,first]=await send();
  assert.equal(first.letters.length,20);
  assert.equal(first.letters[0].invitation,'alone');
  const [,last]=await send('GET',undefined,'?before='+first.before);
  assert.equal(last.letters[0].reply,'0');
  assert.equal(last.before,null);
  assert.equal((await send('GET',undefined,'?invitation=alone'))[1].letters.length,1);
});
