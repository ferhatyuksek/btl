const KEY='betul-ferhat-quiz-draft-v1';
export function loadDraft(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch{return null}}
export function saveDraft(value){localStorage.setItem(KEY,JSON.stringify(value))}
export function clearDraft(){localStorage.removeItem(KEY)}
