const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S133+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=133);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;const E=w.eval('EX');
const d=w.eval('currentDateStr');const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
w.ST.h=[{d:y,w:88}];w.ST.tab='home';w.render();const t=D.getElementById('home-kpi').textContent;
T('peso non di oggi: indicato come l\'ultimo',/ultimo, di ieri|last, yesterday/.test(t));
w.__qe('w');const q=D.getElementById('qW');T('finestra peso vuota con l\'ultimo come suggerimento',q&&q.value===''&&/88/.test(q.placeholder));w.__qeClose&&w.__qeClose();
w.__qe('sleep');D.getElementById('qS').value='6,5';w.__qeSave('quickLogS');T('sonno 6,5 accettato',w.ST.life[d]&&w.ST.life[d].sleep===6.5);
T('Archer Push-Up: ripetizioni',w.getExerciseUnit({...E.ch_pieg_archer,id:'ch_pieg_archer'})==='reps');
T('elastico: ripetizioni',w.getExerciseUnit({...E.bk_band_row,id:'bk_band_row'})==='reps');
T('manubri: kg',w.getExerciseUnit({...E.ch_man,id:'ch_man'})==='kg');
// allenamento con esercizio in kg: peso 0 accettato
w.ST.tab='work';w.startWo('A');const W=w.getWo();const i=W.exercises.findIndex(x=>!x.isWarmup&&!x.isCooldown&&w.getExerciseUnit(x)==='kg');
w.ST.step=i;w.ST.woPhase='active';w.ST.currentSet=0;w.render();
T('suggerimento peso 0',!!D.getElementById('kg0'));
D.getElementById('wkW').value='0';const r=D.getElementById('wkReps');r&&(r.value='10');w.completeSet();
const h=w.ST.wHistory[d]&&w.ST.wHistory[d][W.exercises[i].id];T('serie con 0 kg registrata',!!h&&h.kg===0&&h.reps===10&&h.ok);
// elastico: resistenza
w.ST.aWo=null;w.ST.p.customWorkouts=[{id:'cw_t',name:'T',exercises:[{exId:'bk_band_row',sets:3,reps:'12',rest:60}]}];w.startWo('cw_t');const j=w.getWo().exercises.findIndex(x=>x.id==='bk_band_row'||x.exId==='bk_band_row');w.ST.step=j;w.ST.woPhase='ready';w.render();
T('elastico: scelta resistenza',!!D.getElementById('bandLv'));w.__bandSet(w.getWo().exercises[j].id,'hard');w.render();T('resistenza ricordata',D.querySelector('#bandLv button.on')&&/Forte|Heavy/.test(D.querySelector('#bandLv button.on').textContent));
w.ST.aWo=null;w.ST.p.customWorkouts=[];
console.log('feat133  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
