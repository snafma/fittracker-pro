const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S150+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=150);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();const D=w.document;
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
const d=w.currentDateStr;
const x=w.__hkParse(`d=${d}T07:30:00+01:00;w=85,6;s=8.540;z=26100`);
T('lettura dei dati del Comando rapido (virgole e punti italiani)',x&&x.d===d&&x.w===85.6&&x.s===8540&&x.z===7.5,JSON.stringify(x));
T('dati non validi ignorati',w.__hkParse('ciao')===null);
// import dal cloud
w.AU.user=w.AU.user||'u1';
const cloud={hkInbox:`d=${d}T07:30:00+01:00;w=85,6;s=8540;z=7,5`};w.DB={g:async()=>cloud,s:async()=>({ok:true})};
w.ST.hk={on:true};w.ST.h=(w.ST.h||[]).filter(h=>h.d!==d);
w.__hkCheck().then(async()=>{
 T('peso, passi e sonno importati',w.ST.h.some(h=>h.d===d&&h.w===85.6)&&w.ST.life[d].steps===8540&&w.ST.life[d].sleep===7.5);
 w.ST.tab='home';w.render();const h=D.getElementById('hkHome');
 T('Home: esito «importati oggi» con i valori',!!h&&/Importati oggi/.test(h.textContent)&&/85,6 kg/.test(h.textContent)&&!h.querySelector('.hkc-b'));
 w.ST.hk.d='2020-01-01';w.render();const h2=D.getElementById('hkHome');
 T('Home: non arrivati → «Riprova»',!!h2&&/non sono ancora arrivati/.test(h2.textContent)&&!!h2.querySelector('.hkc-b'));
 const n=w.ST.h.length;await w.__hkCheck();T('stesso invio non reimportato due volte',w.ST.h.length===n);
 w.ST.tab='set';w.ST.setView='integr';w.render();T('Configurazione › Integrazioni: istruzioni del Comando rapido',!!D.getElementById('hkSet')&&/FitTracker Salute/.test(D.getElementById('hkSet').textContent));
 T('salvataggio conserva l\'esito',/hk:\s*ST\.hk\s*\|\|\s*null/.test(src));
 console.log('feat150  ok='+ok+' fail='+fail);process.exit(fail?1:0);
});
