export const SECRET_HEART_STORAGE_KEY='betul-ferhat-secret-hearts-v1';
export const SECRET_HEART_IDS=Array.from({length:7},(_,index)=>`hidden-heart-${index+1}`);
export const EMPTY_SECRET_HEART_STATE=Object.freeze({found:[],completed:false,played:false,dismissed:false});

export function readSecretHeartState(storage=globalThis.localStorage){try{const value=JSON.parse(storage.getItem(SECRET_HEART_STORAGE_KEY));return {found:Array.isArray(value?.found)?value.found.filter(id=>SECRET_HEART_IDS.includes(id)):[],completed:!!value?.completed,played:!!value?.played,dismissed:!!value?.dismissed}}catch{return {...EMPTY_SECRET_HEART_STATE}}}
export function saveSecretHeartState(value,storage=globalThis.localStorage){try{storage.setItem(SECRET_HEART_STORAGE_KEY,JSON.stringify(value));return true}catch{return false}}
export function collectSecretHeart(current,id){if(!SECRET_HEART_IDS.includes(id)||current.completed||current.dismissed||current.found.includes(id))return current;const found=[...current.found,id];const completed=found.length===SECRET_HEART_IDS.length;return {found,completed,played:completed?true:current.played,dismissed:false}}
export function dismissSecretHeart(current){return {...current,dismissed:true}}
