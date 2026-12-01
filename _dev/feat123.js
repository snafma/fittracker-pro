const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S123+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=123);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
const G=w.__goalDelta,day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
let r=G(90,{t:'cut',g:80,targetD:day(70)});T('definizione: 10 kg in 10 sett → deficit limitato allo 0,7% del peso',r.d<0&&r.d>=-850&&r.r<=0.63,JSON.stringify(r));
r=G(90,{t:'cut',g:88,targetD:day(140)});T('definizione lenta: minimo 0,25 kg/sett',r.d===-275,r.d);
r=G(80,{t:'cut',g:80.1});T('obiettivo raggiunto → mantenimento',r.d===0&&r.keep);
r=G(70,{t:'bulk',g:75,targetD:day(30)});T('massa: surplus massimo 400',r.d>0&&r.d<=400,r.d);
r=G(70,{t:'cut'});T('senza obiettivo: −500 come prima',r.d===-500);
let m=null;try{m=w.calcMacrosForToday();}catch(e){console.log(String(e).slice(0,200));}T('calcMacros espone goalDelta',m&&typeof m.goalDelta==='number',m&&m.goalDelta);
T('spiegazione in Dieta',/TDEE/.test(w.__goalExplain(m)));
w.ST.tab='set';w.ST.setView='program';w.render();
T('Configurazione: card I tuoi obiettivi',!!D.getElementById('goalCfg'));
const g0=w.ST.p.g;w.__obEdit();T('modifica obiettivi aperta',!!D.getElementById('obEditWrap'));
w.__obEditClose&&w.__obEditClose();w.render();T('chiusa senza cambiare nulla',!D.getElementById('obEditWrap')&&w.ST.p.g===g0);
console.log('feat123  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
