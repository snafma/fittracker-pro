const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S119+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=119);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
// superserie nell'editor
const EXk=Object.keys(w.eval('EX')).filter(k=>{const e=w.eval('EX')[k];return e&&!e.isWarmup&&!e.isCooldown&&e.t!=='cardio'&&e.t!=='isometric';}).slice(0,3);
const draft={id:'cw_t1',name:'Prova',emoji:'🛠️',exercises:EXk.map(k=>({exId:k,sets:3,reps:'10',rest:90}))};
w.ST.sheet='customWorkout';w.ST.sheetData={draft,isNew:true};w.render();
const tg=()=>[...D.querySelectorAll('.ss-tg')];T('pulsante superserie su ogni esercizio tranne l\'ultimo',tg().length===2);
w.__ssToggle(0);T('collegato al successivo',draft.exercises[0].ss===true&&tg()[0].classList.contains('on'));
w.__ssToggle(1);T('una superserie è di 2: il precedente si scollega',draft.exercises[1].ss===true&&!draft.exercises[0].ss);
w.__ssToggle(1);w.__ssToggle(0);
w.ST.p.customWorkouts=[JSON.parse(JSON.stringify(draft))];w.ST.sheet=null;w.ST.sheetData=null;
const W=w.buildWorkout('cw_t1',w.ST.p,1,{},'m');const g=W.exercises.filter(x=>x.circ&&x.circ.ss);
T('in allenamento: coppia in superserie',g.length===2&&g[0].circ.steps.length===2&&g[0].circ.change===10&&g[0].circ.roundRest===90&&g[0].circ.rounds===3);
T('terzo esercizio normale',W.exercises.filter(x=>!x.isWarmup&&!x.isCooldown).length===3&&W.exercises.filter(x=>!x.isWarmup&&!x.isCooldown&&!x.circ).length===1);
T('intestazione SUPERSERIE',/SUPERSERIE/.test(src)&&/Superserie completata/.test(src));
// promemoria
const d=w.eval('currentDateStr'),ago=(n)=>new Date(new Date(d+'T12:00:00').getTime()-n*864e5).toISOString().slice(0,10);
w.ST.h=[{d:ago(9),w:84}];w.ST.remDismiss={};w.ST.p.sessions=0;w.ST.water={[d]:8};w.ST.nutri={[d]:{logged:['col']}};w.__ppCache=[];
let r=w.__reminder();T('peso da 9 giorni → promemoria peso',!!r&&r[0]==='w'&&/9 giorni/.test(r[2]),r&&r[2]);
w.ST.tab='home';w.render();const cc=D.querySelector('.coach-card');T('niente doppione se il coach parla già del peso',!cc||!/peso/i.test(cc.textContent)||!D.getElementById('homeRem'));
if(cc)cc.remove();w.__postRender.forEach(f=>{try{f()}catch(_){}});const hr=D.getElementById('homeRem');T('riga in Home sotto l\'intestazione',!!hr&&D.querySelector('.content .wrap').firstElementChild.nextElementSibling===hr);
hr.querySelector('.rem-x').click();T('✕: nascosto per oggi',w.ST.remDismiss[d].includes('w'));
w.ST.h=[{d:d,w:84}];w.ST.remDismiss={};T('tutto a posto: nessun promemoria',!w.__reminder()||w.__reminder()[0]!=='w');
w.ST.lang='en';w.ST.h=[{d:ago(6),w:84}];T('EN',/haven't weighed in/.test(w.__reminder()[2]));
console.log('feat119  ok='+ok+' fail='+fail);process.exit(fail?1:0);
