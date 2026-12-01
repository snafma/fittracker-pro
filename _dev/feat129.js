const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S129+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=129);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.tab='work';w.render();
T('Allenati: sezioni in liste compatte',D.querySelectorAll('.wk-list').length>=2,D.querySelectorAll('.wk-list').length);
T('oggi resta una card grande',!!D.querySelector('.wk-today')&&!D.querySelector('.wk-list .wk-today'));
T('schede: senza elenco esercizi nella lista (CSS)',D.getElementById('s129css').textContent.indexOf('flex-wrap:wrap"]{display:none')>0);
// blocco scorrimento con il foglio aperto
w.scrollY=300;w.__qwOpen(1);T('foglio aperto: pagina sotto ferma',D.body.classList.contains('sheet-open')&&D.body.style.top==='-300px');
let y=null;w.scrollTo=(a,b)=>{y=b;};w.__qwOpen(0);T('foglio chiuso: pagina sbloccata e stessa posizione',!D.body.classList.contains('sheet-open')&&y===300);
w.__legalOpen('privacy');await new Promise(r=>w.queueMicrotask?w.queueMicrotask(r):Promise.resolve().then(r));T('documento aperto: pagina ferma',D.body.classList.contains('sheet-open'));w.__legalClose();await new Promise(r=>setImmediate(r));T('documento chiuso: sbloccata',!D.body.classList.contains('sheet-open'));
T('figure muscoli più piccole',/width="78" height="152"/.test(w.muscleSvg('chest')));
console.log('feat129  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
