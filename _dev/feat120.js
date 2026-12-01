const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S120+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=120);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.__dlNow=()=>false;w.ST.lightDay=null;w.ST.aWo='A';const W=w.getWo();const i=W.exercises.findIndex(x=>!x.isWarmup&&!x.isCooldown&&x.t!=='cardio');
w.ST.step=i;w.ST.currentSet=0;w.ST.woPhase='ready';w.ST.workoutSecOpen={};w.render();const t=()=>D.querySelector('.wo').textContent;
T('una sola sezione "Come si fa"',/COME SI FA/.test(t())&&!/TIPS PROFESSIONALI|ERRORI COMUNI|MUSCOLO LAVORATO/.test(t())&&!/VEDI TUTORIAL VIDEO/.test(t()));
w.toggleWorkoutSec('howto');T('aperta: muscoli con figura, esecuzione, consigli, video',/ESECUZIONE/.test(t())&&/CONSIGLI/.test(t())&&(!!D.querySelector('.wo .ht-mus svg')||!!D.querySelector('#woFig svg'))&&!!D.querySelector('.wo a.ht-v'));
T('errori nella stessa lista dei consigli',D.querySelectorAll('.wo .ht-er').length>0&&D.querySelectorAll('.wo .ht-li').length>D.querySelectorAll('.wo .ht-er').length);
w.ST.lang='en';w.render();T('EN',/HOW TO DO IT/.test(t())&&/Watch the video/.test(t()));
console.log('feat120  ok='+ok+' fail='+fail);process.exit(fail?1:0);
