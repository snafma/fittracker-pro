const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S143+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=143);
T('barra pulsanti attaccata al fondo (compensa il margine della finestra)',/\.sh-act\{position:sticky;bottom:calc\(-40px - env\(safe-area-inset-bottom/.test(src));
T('finestre alte fino quasi all\'orologio',/\.sh\{max-height:calc\(100dvh - env\(safe-area-inset-top/.test(src));
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
w.ST.aWo=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
for(const [n,s] of [[2,'record battuti'],[1,'record battuto']]){w.ST.tab='home';w.ST.sheet='workoutDone';w.ST.sheetData={woName:'A',dur:40,vol:1000,kcal:200,prCount:n,exCount:5};w.render();
 const t=D.getElementById('app').textContent;T(n+' → «'+s+'»',t.includes(n+' '+s+'!')&&!/battutoi/.test(t));}
w.ST.sheet=null;
console.log('feat143  ok='+ok+' fail='+fail);process.exit(fail?1:0);
