import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {CITY,atlasHtml,atlasMd} from '../city/doors.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('the Forest and Hall connect both ways and appear on both maps',()=>{
 for(const [from,to] of [['mirrors','ohmu-forest'],['ohmu-forest','mirrors']]){
  assert.ok(CITY.doors.some(d=>d.from==='quarter/'+from&&d.to==='quarter/'+to));
 }
 for(const text of [atlasHtml(),atlasMd(),read('hall-of-spiral-mirror/index.html')])assert.ok(text.includes('/ohmu-forest/'));
 assert.ok(read('ohmu-forest/index.html').includes('/hall-of-spiral-mirror/'));
});
test('five distinct nights with intact, public performance records',()=>{
 for(let n=1;n<=5;n++){
  const raw=read('ohmu-forest/nights/'+n+'.json'), d=JSON.parse(raw);
  assert.equal(d.night,n);
  assert.ok(d.title);
  if(d.pending){assert.ok(n>1);continue}
  assert.equal(d.voices.length,4);
  assert.equal(Object.keys(d.closing).length,4);
  assert.ok(d.closing[d.winner]);
  for(let r=1;r<=6;r++){
   const names=d.events.filter(e=>e.round===r&&e.role==='voice').map(e=>e.speaker);
   assert.deepEqual(names.sort(),[...d.voices].sort());
  }
  assert.equal(Object.keys(d.ballots).length,5);
  for(const [voter,id] of Object.entries(d.ballots))assert.notEqual(d.closing[id].voice,voter);
  const score=id=>Object.values(d.ballots).filter(v=>v===id).length;
  const scores=Object.keys(d.closing).map(score);
  assert.equal(score(d.winner),Math.max(...scores));
  if(n<5){
   assert.ok(d.closing[d.submerged]);
   assert.equal(score(d.submerged),Math.min(...scores));
   assert.ok(d[['','appetite','capacity','aversion','partiality'][n]]);
  }
  assert.doesNotMatch(raw,/"(reply|inheritanceManifest|packet|testimony|interview)"\s*:/);
 }
});
