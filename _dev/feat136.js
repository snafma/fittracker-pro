const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S136+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=136);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.tab='home';w.render();
const m=D.getElementById('coachMini'),c=D.getElementById('coachCard');
T('coach in una riga',!!m&&!!c&&c.classList.contains('cm-hide')&&m.querySelector('.cm-t').textContent.length>0);
const kids=[...D.querySelector('.content .wrap').children];T('dopo il pasto di oggi, prima dell\'obiettivo',kids.indexOf(m)>kids.indexOf(D.getElementById('home-pill'))&&kids.indexOf(m)<kids.indexOf(D.getElementById('homeGoal')));
T('una sola frase',(m.querySelector('.cm-s').textContent.match(/[.!?]/g)||[]).length<=1);
w.__coachOpen();const f=D.getElementById('coachFull');T('tocco: tutto schermo con il testo completo',!!f&&f.textContent.includes(c.textContent.trim().slice(0,30)));
f.querySelector('.cf-bd').click();await new Promise(r=>setTimeout(r,5));T('tocco fuori dal testo: si chiude',!D.getElementById('coachFull'));
w.__coachOpen();await new Promise(r=>setTimeout(r,5));T('pagina sotto ferma',D.body.classList.contains('sheet-open'));w.__coachClose();
console.log('feat136  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
