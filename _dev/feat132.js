const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S132+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=132);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.wLog=[];
w.ST.tab='stats';w.render();const ws=D.getElementById('woStats');T('Progressi › Allenamenti senza dati: messaggio visibile',!!ws&&ws.style.display!=='none'&&/Nessun dato|No data/.test(ws.textContent));
w.ST.tab='work';w.ST.sheet='workoutDone';w.ST.sheetData={woName:'A',dur:40,vol:1000,kcal:200,prCount:0,exCount:5};w.render();
const b=[...D.querySelectorAll('.sh button')].find(x=>/Analisi|Analysis/.test(x.textContent));T('fine allenamento: pulsante Analisi',!!b&&/bodyView='wo'/.test(b.getAttribute('onclick')));
w.ST.sheet=null;
T('benvenuto con figura del corpo',/ob-art-f/.test(src));
console.log('feat132  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
