const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S145+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=145);
T('niente più «OK = … / Annulla = …» nelle domande',!/OK = s|OK = termino|Annulla = no|Annulla = ricomincia|Annulla = continuo/.test(src));
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();const D=w.document;
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
// tastiere
w.ST.tab='set';w.ST.setView='program';w.render();
const eG=D.getElementById('eG');T('peso obiettivo: tastierino con decimali',eG&&eG.getAttribute('inputmode')==='decimal');
w.ST.tab='measures';w.render();
const nums=[...D.querySelectorAll('#app input[type=number]')];T('tutti i campi numerici con tastierino',nums.length>0&&nums.every(i=>/^(numeric|decimal)$/.test(i.getAttribute('inputmode')||'')),nums.length);
// vacanza «solo dieta» = riposo
const t=w.getToday(),d=new Date(t);d.setDate(d.getDate()+3);const e=d.toISOString().slice(0,10);
w.ST.vacationMode={active:true,startD:t,endD:e,dietOnly:true};w.ST.tab='home';w.render();
T('vacanza solo dieta: niente promemoria «giorno di allenamento»',!(w.__reminder()||[]).toString().includes('giorno di allenamento')&&!/giorno di allenamento/.test(D.getElementById('app').textContent));
T('vacanza solo dieta: in Home niente allenamento',!D.querySelector('.home-hero')&&!/INIZIA/.test(D.getElementById('home-pill').textContent));
const ws=w.getWeekStatus(t,w.ST.wLog,w.ST.p.sessions||3,w.ST.programStart,1,null,'total');
T('vacanza solo dieta: settimana a riposo nei giorni di vacanza',ws.filter(x=>x.d>=t&&x.d<=e).every(x=>x.planned==='rest'));
T('Home: vacanza con pulsante Termina',[...D.querySelectorAll('#app button')].some(b=>/^Termina$/.test(b.textContent.trim())&&/endVacation/.test(b.getAttribute('onclick')||'')));
w.ST.travelMode={active:true,startD:t,endD:e,dietOnly:true};w.render();
T('Home: trasferta con pulsante Termina',[...D.querySelectorAll('#app button')].some(b=>/endTravelMode/.test(b.getAttribute('onclick')||'')));
w.ST.travelMode={active:false};
w.ST.vacationMode.dietOnly=false;w.render();T('vacanza con allenamenti: card allenamento',/INIZIA/.test(D.getElementById('home-pill').textContent));
const __ac=w.__askChoice;w.__askChoice=()=>Promise.resolve('end');
w.endVacation().then(()=>{T('Termina la vacanza: disattivata',!w.ST.vacationMode);w.__askChoice=__ac;go();});
function go(){
w.ST.vacationMode=null;w.render();
// scelta con pulsanti chiari
const pr=w.startVacation();
setTimeout(()=>{const dp=D.getElementById('dpOv');D.getElementById('dpOk').onclick();
 setTimeout(()=>{const ch=D.getElementById('chOv');const bs=ch?[...ch.querySelectorAll('button')].map(b=>b.textContent):[];
  T('vacanza: due pulsanti chiari',bs.length===2&&/Solo dieta/.test(bs[0])&&/Proponimi/.test(bs[1]),bs.join(' | '));
  ch&&ch.querySelector('button').click();
  pr.then(()=>{T('scelta «Solo dieta» → riposo',w.ST.vacationMode&&w.ST.vacationMode.dietOnly===true);
   w.ST.vacationMode=null;console.log('feat145  ok='+ok+' fail='+fail);process.exit(fail?1:0);});
 },10);},10);
}
