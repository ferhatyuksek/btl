import test from 'node:test';
import assert from 'node:assert/strict';
import {SECRET_HEART_IDS,createSecretHeartState,collectSecretHeart,dismissSecretHeart} from '../src/utils/secretHearts.js';

test('collects a heart only once during a visit',()=>{let state=createSecretHeartState();state=collectSecretHeart(state,SECRET_HEART_IDS[0]);assert.deepEqual(state.found,[SECRET_HEART_IDS[0]]);assert.equal(collectSecretHeart(state,SECRET_HEART_IDS[0]),state);assert.equal(state.completed,false)});
test('finishes on the seventh distinct heart',()=>{let state=createSecretHeartState();for(const id of SECRET_HEART_IDS)state=collectSecretHeart(state,id);assert.equal(state.found.length,7);assert.equal(state.completed,true);assert.equal(state.played,true);assert.equal(collectSecretHeart(state,SECRET_HEART_IDS[0]),state)});
test('starts a fresh hunt on a new site visit',()=>{let firstVisit=createSecretHeartState();for(const id of SECRET_HEART_IDS)firstVisit=collectSecretHeart(firstVisit,id);firstVisit=dismissSecretHeart(firstVisit);const nextVisit=createSecretHeartState();assert.equal(firstVisit.dismissed,true);assert.deepEqual(nextVisit,{found:[],completed:false,played:false,dismissed:false})});
test('ignores IDs outside the seven hidden hearts',()=>{const state=createSecretHeartState();assert.equal(collectSecretHeart(state,'not-a-heart'),state);assert.equal(state.found.length,0)});
