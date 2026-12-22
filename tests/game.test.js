import {test} from 'node:test';
import assert from 'node:assert/strict';
import {MathEngine} from '../src/MathEngine.js';
import {normalizeProgress, storage, CAPACITY} from '../src/utils/storage.js';

test('all grades generate numeric answer and accept exact input', () => {
  for(let grade=1; grade<=12; grade++) {
    for(let i=0;i<30;i++){
      const q=MathEngine.generateQuestion(grade);
      assert.ok(q.question);
      assert.ok(Number.isFinite(q.answer));
      assert.ok(MathEngine.isCorrect(q, String(q.answer)));
      assert.equal(MathEngine.isCorrect(q,''),false);
      assert.equal(MathEngine.isCorrect(q,'not a number'),false);
    }
  }
});
test('integer questions reject fractional and malformed inputs', () => {
  const q={answer:5};
  for(const value of ['5.001','5abc','Infinity','  ']) assert.equal(MathEngine.isCorrect(q,value),false);
});
test('decimal answer tolerance is narrower than the previous 0.01', () => {
  const q={answer:0.707,tolerance:0.0005};
  assert.equal(MathEngine.isCorrect(q,'0.707'),true);
  assert.equal(MathEngine.isCorrect(q,'0.71'),false);
});
test('saved data is sanitized and derived score matches number of buildings', () => {
  const item={x:1,y:2,type:'house'};
  const result=normalizeProgress({grade:99,score:999,cityData:[item,item,{x:-1,y:2,type:'tree'},{x:0,y:0,type:'unknown'},null]});
  assert.deepEqual(result,{grade:1,score:1,cityData:[item]});
});
test('board capacity is finite', () => assert.equal(CAPACITY,192));
test('corrupt or unavailable storage does not crash', () => {
  globalThis.localStorage={getItem:()=>'{broken',setItem(){throw new Error('quota')},removeItem(){throw new Error('blocked')}};
  assert.equal(storage.loadProgress(),null);
  assert.equal(storage.saveProgress(1,0,[]),false);
  assert.equal(storage.clearProgress(),false);
});
