const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S116+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=116);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
T('un solo aggancio a render per le sessioni recenti',w.__hooksOn===1&&Array.isArray(w.__postRender)&&w.__postRender.length>=12&&Array.isArray(w.__preRender)&&w.__preRender.length>=2,w.__postRender&&w.__postRender.length);
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
let n=0;w.__postRender.push(()=>{n++;});w.ST.tab='home';w.render();T('le funzioni registrate girano a ogni disegno',n===1);w.__postRender.pop();
let bad=0;w.__postRender.unshift(()=>{throw new Error('x');});try{w.render();}catch(_){bad=1;}T('un errore in una funzione non blocca le altre',!bad&&!!D.getElementById('ftTab')&&!!D.getElementById('home-kpi'));w.__postRender.shift();
for(const t of ['home','work','diet','body','coach','set','profile']){w.ST.tab=t;let e=null;try{w.render();}catch(x){e=x;}T('schermata '+t+' disegnata',!e&&D.querySelector('.content .wrap').children.length>1);}
console.log('feat116  ok='+ok+' fail='+fail);process.exit(fail?1:0);
