const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S125+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=125);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
w.ST.tab='work';w.render();T('Allenati: card Cosa vuoi fare',!!D.getElementById('qwCard'));
w.__qwOpen(1);T('foglio aperto',!!D.getElementById('qwSheet'));
w.__qwSet('z','lower');w.__qwSet('d',20);w.__qwSet('loc','home');w.__qwSet('l','easy');
const q=w.__qwBuild(w.ST.qw);T('esercizi giusti per 20 min leggero',q.exercises.length===w.__qwCount(20,2),q.exercises.length);
T('solo gambe/glutei/polpacci/core e da casa',q.exercises.every(x=>['quads','glutes','calves','core'].includes(w.eval('EX')[x.exId].cat)&&w.eval('EX')[x.exId].home!==false&&!/Leg Press|Bilancere|Macchina/.test(w.eval('EX')[x.exId].name)));
T('nessun esercizio ripetuto',new Set(q.exercises.map(x=>x.exId)).size===q.exercises.length);
T('60 min intenso → più esercizi di 20 min leggero',w.__qwCount(60,4)>=w.__qwCount(20,2)-0&&w.__qwCount(60,3)>w.__qwCount(20,3));
w.__qwGo();T('avviato come cw_quick',w.ST.aWo==='cw_quick'&&!!w.ST.p.quickWo);
const wo=w.getWo();T('motore allenamento: esercizi costruiti',wo&&wo.exercises.filter(x=>!x.isWarmup&&!x.isCooldown).length===q.exercises.length,wo&&wo.exercises.length);
T('non finisce tra le schede personali',!(w.ST.p.customWorkouts||[]).some(x=>x.id==='cw_quick'));
w.ST.aWo=null;w.ST.tab='home';const d=w.eval('currentDateStr');w.ST.water={[d]:0};w.render();
T('Home: niente promemoria acqua',!/bicchieri d'acqua oggi/.test(D.getElementById('app').textContent));
console.log('feat125  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
