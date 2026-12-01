const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S115+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=115);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
const day=(n)=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
w.ST.p.t='cut';w.ST.p.s=88;w.ST.p.g=80;w.ST.h=[{d:day(40),w:88},{d:day(22),w:86},{d:day(0),w:84.5}];w.__ppCache=[];
w.ST.tab='home';w.render();const c=()=>D.getElementById('homeGoal');
T('card obiettivo in Home',!!c()&&/IL TUO OBIETTIVO/.test(c().textContent));
T('kg mancanti e percentuale',/4,5 KG/.test(c().textContent)&&/44%/.test(c().textContent),c().textContent.replace(/\s+/g,' ').slice(0,120));
T('partenza → oggi → obiettivo',/Partenza 88/.test(c().textContent)&&/Oggi 84,5/.test(c().textContent)&&/Obiettivo 80/.test(c().textContent));
T('stima della data al ritmo attuale',/Al ritmo attuale ci arrivi/.test(c().textContent));
T('senza foto: figure oggi/obiettivo e invito alla foto',c().querySelectorAll('.hg-figs svg').length>=2&&/aggiungi una foto/.test(c().textContent));
T('vecchia card "Progresso obiettivo" tolta',!/PROGRESSO OBIETTIVO/.test(D.querySelector('.content .wrap').textContent));
T('sopra la griglia OGGI',c().nextElementSibling===D.getElementById('home-kpi'));
const img='data:image/gif;base64,R0lGODlhAQABAAAAACw=';w.__ppCache=[{id:'a',d:day(40),img},{id:'b',d:day(1),img}];w.render();
T('con le foto: prima e oggi affiancate',c().querySelectorAll('.hg-ph img').length===2&&/PRIMA/.test(c().textContent)&&!/aggiungi una foto/.test(c().textContent));
c().click();T('tocco → Progressi › Corpo',w.ST.tab==='body'&&w.ST.bodyView==='body');
w.ST.tab='home';w.ST.p.figNow=4;w.ST.p.figGoal=2;w.__ppCache=[];w.render();T('figure dalla registrazione',w.__goalData().lvN===4&&w.__goalData().lvG===2);
w.ST.h.push({d:day(0),w:80});w.render();T('obiettivo raggiunto',/RAGGIUNTO/.test(c().textContent));
w.ST.lang='en';w.render();T('EN',/YOUR GOAL/.test(c().textContent));
console.log('feat115  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
