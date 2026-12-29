import React,{useEffect,useState} from 'react';
import Header from './components/Header.jsx';
import Snowfall from './components/Snowfall.jsx';
import Splash from './components/Splash.jsx';
import SecretHeartHunt from './components/SecretHeartHunt.jsx';
import Home from './pages/Home.jsx';
import CreateQuiz from './pages/CreateQuiz.jsx';
import SolveQuiz from './pages/SolveQuiz.jsx';
import {decodeQuiz} from './utils/quizEncoder.js';
import {loadDraft} from './utils/storage.js';
function readPayload(){const hash=window.location.hash;if(hash.startsWith('#quiz='))return {kind:'quiz',value:hash.slice(6)};if(hash.startsWith('#preview='))return {kind:'preview',value:hash.slice(9)};const params=new URLSearchParams(window.location.search);if(params.has('quiz'))return {kind:'quiz',value:params.get('quiz')};return null}
export default function App(){const [page,setPage]=useState('home'),[incoming,setIncoming]=useState(null),[error,setError]=useState(''),[draft,setDraft]=useState(loadDraft());async function parse(){const payload=readPayload();if(!payload){setIncoming(null);setError('');return}try{const quiz=payload.kind==='preview'?JSON.parse(decodeURIComponent(escape(atob(payload.value.replace(/-/g,'+').replace(/_/g,'/'))))):await decodeQuiz(payload.value);if(!Array.isArray(quiz.questions)||!quiz.questions.length)throw Error('Quizde soru yok.');setIncoming(quiz);setError('');setPage(payload.kind==='preview'?'solve':'solve')}catch(e){setIncoming(null);setError(e.message||'Quiz bağlantısı açılamadı.');setPage('home')}}useEffect(()=>{parse();const listener=()=>parse();window.addEventListener('hashchange',listener);return()=>window.removeEventListener('hashchange',listener)},[]);function home(){setPage('home');window.history.replaceState(null,'',window.location.pathname);setError('')}return <div className="app"><Snowfall/><Splash/><Header onHome={home}/>{error&&<div className="error-banner">{error} <button onClick={()=>setError('')}>×</button></div>}{page==='home'&&<Home onCreate={()=>{setDraft(loadDraft());setPage('create')}}/>}{page==='create'&&<CreateQuiz initial={draft} onHome={home}/ >}{(page==='home'||page==='create')&&<SecretHeartHunt page={page}/>}{page==='solve'&&incoming&&<SolveQuiz quiz={incoming} onHome={home}/>}<footer className="footer">BETÜL <span>♥</span> FERHAT <i>·</i> BİRLİKTE GEÇİRECEĞİMİZ NİCE YILLARA</footer></div>}
