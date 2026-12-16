import {predict} from './inference.mjs';
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const read=file=>JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''));
const base=process.argv[2]||'models/portable';
const forest=read(base+'/forest.json'),expected=read(base+'/expected.json');
const fields=read('app/fields.json'),rows=read('app/static/demo.json');
assert.equal(rows.length,636);
rows.forEach((row,i)=>{
  const actual=predict(forest,fields,row,true);
  assert.equal(actual.flagged,expected[i].flagged);
  assert(Math.abs(actual.score-expected[i].score)<1e-12);
  for(const key of forest.columns) assert(Math.abs(actual.effects[key]-expected[i].effects[key])<1e-12);
});
console.log('Matched Python scores, flag decisions, and individual feature contributions for 636 test records.');
