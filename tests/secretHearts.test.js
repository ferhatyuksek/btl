import test from 'node:test';
import assert from 'node:assert/strict';
import {SECRET_HEART_IDS,collectSecretHeart,dismissSecretHeart,readSecretHeartState,saveSecretHeartState} from '../src/utils/secretHearts.js';

function memoryStorage(){const values=new Map();return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)}}

test('collects a heart only once and stores its unique ID',()=>{let state=readSecretHeartState(memoryStorage());state=collectSecretHeart(state,SECRET_HEART_IDS[0]);assert.deepEqual(state.found,[SECRET_HEART_IDS[0]]);assert.equal(collectSecretHeart(state,SECRET_HEART_IDS[0]),state);assert.equal(state.completed,false)});
test('finishes once on the seventh distinct heart and persists progress',()=>{const storage=memoryStorage();let state=readSecretHeartState(storage);for(const id of SECRET_HEART_IDS)state=collectSecretHeart(state,id);saveSecretHeartState(state,storage);assert.equal(state.found.length,7);assert.equal(state.completed,true);assert.equal(state.played,true);assert.equal(readSecretHeartState(storage).completed,true);assert.equal(collectSecretHeart(state,SECRET_HEART_IDS[0]),state)});
test('dismissal persists and blocks future collection',()=>{let state=readSecretHeartState(memoryStorage());state=collectSecretHeart(state,SECRET_HEART_IDS[0]);state=dismissSecretHeart(state);assert.equal(state.dismissed,true);assert.equal(collectSecretHeart(state,SECRET_HEART_IDS[1]),state)});
test('ignores IDs outside the seven hidden hearts',()=>{const state=readSecretHeartState(memoryStorage());assert.equal(collectSecretHeart(state,'not-a-heart'),state);assert.equal(state.found.length,0)});
