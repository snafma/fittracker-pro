const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S148+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=148);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
w.ST.tab='diet';w.render();w.toggleDrawer();T('primo tocco: Altro aperto',!!w.__moreOn&&!!D.getElementById('ftMore'));
w.toggleDrawer();T('secondo tocco: resta su Altro',!!w.__moreOn&&!!D.getElementById('ftMore'));
w.__moreClose();T('✕ chiude e torna alla voce di prima',!w.__moreOn&&w.ST.tab==='diet');
console.log('feat148  ok='+ok+' fail='+fail);process.exit(fail?1:0);
