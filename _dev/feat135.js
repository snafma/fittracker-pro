const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S135+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=135);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;const d=w.eval('currentDateStr');
// allenamento iniziato: finestra con le 3 scelte
w.ST.aWo='A';const W=w.getWo();w.ST.aWo=null;w.ST.wHistory[d]={};W.exercises.slice(0,3).forEach(x=>w.ST.wHistory[d][x.id]={ok:true,kg:20,actualReps:10});
w.startWo('A');const o=D.getElementById('qeOv');T('iniziato: chiede cosa fare',!!o&&/Continua|Continue/.test(o.textContent)&&/Ricomincia|Start over/.test(o.textContent)&&/Annulla|Cancel/.test(o.textContent)&&!w.ST.aWo);
w.__qeClose();T('annulla: resto dov\'ero',!w.ST.aWo);
w.startWo('A','resume');T('continua: riparte dall\'esercizio giusto',w.ST.aWo==='A'&&w.ST.step===3,w.ST.step);
w.ST.aWo=null;w.startWo('A','restart');T('ricomincia: dal primo',w.ST.aWo==='A'&&w.ST.step===0);w.ST.aWo=null;
// finito: vedi cosa hai fatto
w.ST.wLog.push({d,t:'A',vol:1200,dur:45,kcal:300,isRest:false,woId:'A'});w.startWo('A');
T('finito: vedi cosa hai fatto o rifallo',/Vedi cosa hai fatto|See what you did/.test(D.getElementById('qeOv').textContent));
w.__qeClose();w.__woReview('A');const r=D.getElementById('qeOv');T('riepilogo con minuti, volume ed esercizi',/45/.test(r.textContent)&&r.querySelectorAll('.wr-r').length===W.exercises.slice(0,3).filter(x=>!x.isWarmup).length);w.__qeClose();
// quick workout sempre nuovo
w.ST.wLog.push({d,t:'Q',vol:0,dur:20,kcal:100,isRest:false,woId:'cw_quick'});w.__qwOpen(1);w.__qwGo();T('Cosa vuoi fare: parte senza chiedere',w.ST.aWo==='cw_quick');w.ST.aWo=null;
// dieta
w.ST.tab='diet';w.render();const ch=[...D.querySelector('.content .wrap').children];const hi=ch.findIndex(c=>/PASTI DI OGGI/.test(c.textContent)&&c.classList.contains('hk-h'));const qi=ch.findIndex(c=>c.querySelector&&c.querySelector('#quickFoodInput'));
T('Segna cosa hai mangiato sotto Pasti di oggi',qi>hi&&qi<=hi+2,hi+'/'+qi);
w.ST.nutri[d]={k:0,p:0,c:0,f:0,logged:['col','sp1','pra','sp2'],skipped:[]};T('pasto suggerito tra quelli non fatti',w.__mealNow()==='cen');
w.setQuickMeal('col');T('scelta a mano vale per ora',w.__qMeal()==='col');w.ST.quickMealAt=Date.now()-2*36e5;T('dopo mezz\'ora torna quella suggerita',w.__qMeal()==='cen');
// grafico peso
const H=Array.from({length:60},(_,i)=>({d:new Date(Date.now()-(59-i)*864e5).toISOString().slice(0,10),w:90-i*0.05}));const g=w.__weightChart(H,80);
T('grafico peso: tendenza e niente puntini con tante pesate',/tendenza|trend/.test(g)&&!/<circle/.test(g));
T('pochi dati: puntini',/<circle/.test(w.__weightChart(H.slice(-5),80)));
// alimenti
const F=w.FOOD_DB;T('alimenti nuovi',['brownie','bagel','onigiri_tonno','shakshuka'].every(id=>F.find(f=>f.id===id)));
T('doppioni tolti ma alias attivi',!F.find(f=>f.id==='curgette')&&w.FOOD_ALIAS.curgette==='zucchine');
console.log('feat135  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
