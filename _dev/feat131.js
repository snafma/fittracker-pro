const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S131+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=131);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
T('funzioni morte tolte',['buildWeeklyPlan','shareViaWhatsApp','logSleepBtn','skeleton','formatStopwatch'].every(n=>w[n]===undefined));
let err=0;const tabs=['home','work','diet','body','stats','set','profile','coach','share','shopping','social','more'];
for(const t of tabs){try{w.ST.tab=t;w.render();if(!D.getElementById('app').textContent.trim())err++;}catch(e){err++;console.log(t,e.message);}}
T('tutte le pagine si disegnano',err===0,err);
T('tour attuale',typeof w.getTourSteps==='function'&&w.getTourSteps().length>=5);
console.log('feat131  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
