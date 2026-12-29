export const SECRET_HEART_IDS=Array.from({length:7},(_,index)=>`hidden-heart-${index+1}`);
export function createSecretHeartState(){return {found:[],completed:false,played:false,dismissed:false}}
export function collectSecretHeart(current,id){if(!SECRET_HEART_IDS.includes(id)||current.completed||current.dismissed||current.found.includes(id))return current;const found=[...current.found,id];const completed=found.length===SECRET_HEART_IDS.length;return {found,completed,played:completed?true:current.played,dismissed:false}}
export function dismissSecretHeart(current){return {...current,dismissed:true}}
