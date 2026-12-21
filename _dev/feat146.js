const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S146+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=146);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();const D=w.document;
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.p.coachMode=false;
// PDF
T('PDF: emoji e simboli tolti',w.__pdfTxt('💪 PETTO & BICIPITI')==='PETTO & BICIPITI'&&w.__pdfTxt('Panca — Bilanciere')==='Panca — Bilanciere'&&w.__pdfTxt('⚡ HIIT finale ✓')==='HIIT finale');
// salta esercizio in ogni momento
w.ST.tab='work';w.startWo('A');const W=w.getWo();const i0=W.exercises.findIndex(e=>!e.isWarmup&&!e.isCooldown&&!e.circ);
w.ST.step=i0;w.ST.woPhase='active';w.ST.currentSet=1;w.render();
T('salta esercizio anche durante una serie',!!D.querySelector('#app [onclick="__skipEx()"]'));
w.ST.woPhase='rest';w.render();T('salta esercizio anche nel recupero',!!D.querySelector('#app [onclick="__skipEx()"]'));
let asked=null;w.__askChoice=(o)=>{asked=o;return {then:(f)=>f('do')}};w.__skipEx();
T('chiede «sei sicuro?» con pulsanti chiari',asked&&/SEI SICURO/.test(asked.title)&&asked.options.map(o=>o.label).join('|')==="Lo faccio|Salta l'esercizio");
T('«Lo faccio» → resta sull\'esercizio',w.ST.step===i0);
w.__askChoice=()=>({then:(f)=>f('skip')});w.__skipEx();
T('«Salta» → esercizio successivo e registrato come saltato',w.ST.step===i0+1&&w.ST.exSkip&&Object.values(w.ST.exSkip).some(s=>s.d===w.currentDateStr));
w.ST.aWo=null;w.ST.woPhase=null;w.ST.exSkip={};
// cardio: vuoi spingere
w.ST.p.cardioLevel=1;w.ST.__cardioPush=null;const base=parseInt(w.__buildCardio(w.ST.p).exercises[1].reps);
w.ST.__cardioPush='push';const pu=parseInt(w.__buildCardio(w.ST.p).exercises[1].reps);
w.ST.__cardioPush='light';const li=parseInt(w.__buildCardio(w.ST.p).exercises[1].reps);w.ST.__cardioPush=null;
T('spingi > normale > leggero',pu>base&&base>li,`${li}<${base}<${pu}`);
asked=null;w.__askChoice=(o)=>{asked=o;return {then:()=>{}}};w.startWo('CARDIO');
T('solo cardio: chiede «vuoi spingere?»',asked&&/SPINGERE/.test(asked.title)&&!w.ST.aWo);
// niente doppio cardio
w.ST.p.t='cut';const ex0=(w.buildWorkout('A',w.ST.p,1,{},'m').cardioExtraMin)||0;
w.ST.wLog=(w.ST.wLog||[]).concat([{d:w.currentDateStr,woId:'CARDIO',t:'SOLO CARDIO',dur:40,isRest:false}]);
const ex1=(w.buildWorkout('A',w.ST.p,1,{},'m').cardioExtraMin)||0;
T('solo cardio già fatto → niente cardio a fine scheda',ex0>0&&ex1===0,`${ex0} → ${ex1}`);
w.ST.wLog=w.ST.wLog.filter(x=>x.woId!=='CARDIO');
// macchina
const run={id:'cd_run',name:'Corsa / tapis roulant',t:'cardio'};
T('senza impostazioni: kcal come prima',w.__cardioMet(run)===0);
w.ST.p.cardioSet={tread:{spd:10,inc:0}};const m1=w.__cardioMet(run);w.ST.p.cardioSet.tread.inc=5;const m2=w.__cardioMet(run);
T('tapis: pendenza più alta → più kcal',m1>8&&m2>m1,`${m1} → ${m2}`);
w.ST.p.cardioSet.bike={lvl:4};const b1=w.__cardioMet({id:'cd_bike',name:'Bici / cyclette',t:'cardio'});w.ST.p.cardioSet.bike.lvl=14;const b2=w.__cardioMet({id:'cd_bike',name:'Bici',t:'cardio'});
T('cyclette: resistenza più alta → più kcal',b2>b1,`${b1} → ${b2}`);
w.ST.p.cardioSet=null;
// Allenati: esercizi visibili e personalizzabili
w.ST.tab='work';w.render();
const td=D.querySelector('.wk-today');T('oggi: lista esercizi aperta',!!td&&!!td.querySelector('.wkx-l')&&td.querySelectorAll('.wkx-r').length>=4);
const rows=[...D.querySelectorAll('.wk-row')].filter(r=>r.querySelector('.wkx-t'));T('altre schede: «Vedi gli esercizi»',rows.length>=1&&!rows[0].querySelector('.wkx-l'));
const id=(rows[0].innerHTML.match(/startWo\('([^']+)'\)/)||[])[1];w.__wkToggle(id);
T('tocco: si apre la lista',!!D.querySelector('.wk-row .wkx-l'));
w.__wkCustomize(id);T('personalizza: editor con serie, ripetizioni e riposo',w.ST.sheet==='customWorkout'&&w.ST.sheetData.draft.exercises.length>=3&&w.ST.sheetData.draft.exercises.every(e=>e.sets&&e.reps&&null!=e.rest));
w.ST.sheet=null;
console.log('feat146  ok='+ok+' fail='+fail);process.exit(fail?1:0);
