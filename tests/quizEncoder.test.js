import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeQuiz,decodeQuiz} from '../src/utils/quizEncoder.js';

test('result links round-trip questions and free-text answers',async()=>{const oldWindow=globalThis.window;globalThis.window=globalThis;try{const payload={version:1,type:'quiz-result',questions:[{text:'Birlikte izlediğimiz film?',answer:'Kurtlar Vadisi'}]};const encoded=await encodeQuiz(payload);const decoded=await decodeQuiz(encoded);assert.equal(decoded.type,'quiz-result');assert.deepEqual(decoded.questions,payload.questions)}finally{if(oldWindow===undefined)delete globalThis.window;else globalThis.window=oldWindow}});
