const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S147+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=147);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();const D=w.document;
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
for(const nut of [true,false]){w.ST.p.nutritionOff=nut;w.ST.tab='home';w.render();
 const b=D.querySelector('#home-pill .cdx-b');T('Home'+(nut?'':' (con pasto)')+': «Oggi solo cardio»',!!b&&/startWo\('CARDIO'\)/.test(b.getAttribute('onclick'))&&/solo cardio/.test(b.textContent));}
w.ST.p.nutritionOff=true;
T('senza cardio fatto: nessuna card «cardio fatto»',!D.getElementById('cdxHome'));
w.ST.wLog=(w.ST.wLog||[]).concat([{d:w.currentDateStr,woId:'CARDIO',t:'SOLO CARDIO',dur:32,kcal:310,isRest:false}]);
w.render();const h=D.getElementById('cdxHome');T('Home: cardio fatto oggi con minuti e kcal',!!h&&/CARDIO FATTO OGGI/.test(h.textContent)&&/32 min/.test(h.textContent)&&/310 kcal/.test(h.textContent));
T('Home: pulsante diventa «Fai ancora cardio»',/Fai ancora cardio/.test(D.querySelector('#home-pill .cdx-b').textContent));
w.ST.tab='work';w.render();T('Allenati: cardio fatto oggi',!!D.getElementById('cdxWork')&&/32 min/.test(D.getElementById('cdxWork').textContent));
T('data passata: niente «∞ kg a settimana»',!/"∞"/.test(src));
w.ST.wLog=w.ST.wLog.filter(x=>x.woId!=='CARDIO');
console.log('feat147  ok='+ok+' fail='+fail);process.exit(fail?1:0);
