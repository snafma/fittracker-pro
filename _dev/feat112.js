const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S112+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=112);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.__dlNow=()=>false;w.isDeloadWeek=()=>false;w.ST.lightDay=null;
w.ST.aWo='A';const W=w.getWo();const i=W.exercises.findIndex(x=>!x.isWarmup&&!x.isCooldown&&x.t!=='cardio'&&x.t!=='isometric');const ex=W.exercises[i];
w.ST.step=i;w.ST.currentSet=0;w.ST.woPhase='ready';w.ST.woPaused=null;w.render();
let t=D.getElementById('setTable');T('tabella delle serie al posto dei pallini',!!t&&!D.querySelector('.wo .set-dot')&&t.querySelectorAll('.stb-r').length===parseInt(ex.sets),ex.sets);
T('prima serie "adesso"',t.querySelectorAll('.stb-now').length===1&&t.querySelector('.stb-r').classList.contains('stb-now')&&/ADESSO/.test(t.textContent));
w.ST.woPhase='active';w.render();const kw=D.getElementById('wkW'),kr=D.getElementById('wkReps');
if(kw){kw.value='42.5';}if(kr){kr.value='9';}w.completeSet();
const d=w.eval('currentDateStr');T('serie salvata con peso e ripetizioni',JSON.stringify(w.ST.setLog[d][ex.id][0])==='{"kg":42.5,"reps":9}',JSON.stringify(w.ST.setLog&&w.ST.setLog[d]));
w.ST.woPhase='ready';w.render();t=D.getElementById('setTable');
T('serie fatta: peso × ripetizioni e ✓, la seconda è "adesso"',/42,5 kg × 9/.test(t.querySelector('.stb-ok').textContent)&&t.querySelectorAll('.stb-r')[1].classList.contains('stb-now'));
w.ST.lang='en';w.render();T('EN',/WEIGHT × REPS/.test(D.getElementById('setTable').textContent));
console.log('feat112  ok='+ok+' fail='+fail);process.exit(fail?1:0);
