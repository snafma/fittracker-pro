const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S128+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=128);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.tab='work';
w.startWo('A');w.render();const n=w.getWo().exercises.length;
T('segmenti: uno per esercizio',D.querySelectorAll('#woSeg span').length===n,n);
T('riscaldamento: niente figura grande',!D.getElementById('woFig'));
w.ST.step=1;w.ST.woPhase='ready';w.render();
T('esercizio: figura con i muscoli prima di partire',!!D.getElementById('woFig')&&/#c5f135/.test(D.getElementById('woFig').innerHTML));
T('segmento precedente completato',D.querySelectorAll('#woSeg span.d').length===1&&D.querySelectorAll('#woSeg span.c').length===1);
w.ST.workoutSecOpen={howto:true};w.render();T('come si fa: figura non ripetuta',!D.querySelector('.wo .ht-mus'));
w.ST.woPhase='active';w.render();T('durante la serie: niente figura grande',!D.getElementById('woFig'));
w.ST.aWo=null;w.ST.woPhase='ready';
console.log('feat128  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
