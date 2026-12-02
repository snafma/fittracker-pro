const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S138+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=138);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
w.ST.aWo=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
w.ST.chatSessions=[{id:'a',title:'Prova',msgs:[],up:Date.now()}];w.ST.activeChatId='a';
for(const n of ['chatList','myRecipes','barcodeScan','plannedDay','travelDiet','travelEx']){
  w.ST.sheet=n;w.ST.sheetData={};try{w.render();}catch(e){}
  const sh=D.querySelector('#app .sh');if(!sh){T(n+': finestra aperta',false);continue;}
  const a=sh.querySelector('.sh-act');
  T(n+': barra in basso è un contenitore (non il pulsante)',!!a&&a.tagName==='DIV'&&a.querySelector('button')&&!D.querySelector('#app button.sh-act'));
}
w.ST.sheet='chatList';w.render();const a=D.querySelector('#app .sh .sh-act');
T('Le mie chat: Nuova chat e Chiudi nella stessa barra',!!a&&a.querySelectorAll('button').length===2);
w.ST.sheet=null;w.ST.tab='home';w.render();
w.toggleDrawer();
T('Altro aperto',!!D.getElementById('ftMore'));
T('Altro scorre (pagina non bloccata)',!D.body.classList.contains('sheet-open'));
T('Altro è una pagina dentro la pagina (non un livello fisso)',(D.getElementById('ftMore')||{}).parentNode===D.querySelector('#app .content')&&D.getElementById('ftMore').classList.contains('mo-page'));
T('Altro: la pagina sotto non viene bloccata (la barra in basso non si sposta su iPhone)',!/body\.more-open\{overflow:hidden/.test(src)&&getComputedStyleSafe());
function getComputedStyleSafe(){const t=D.getElementById('ftTab');return !!t&&/position:fixed;left:0;right:0;bottom:0/.test(src);}
w.toggleDrawer();
T('iPhone: html alto almeno schermo + safe area in alto (barra in basso ferma)',/html\{min-height:calc\(100% \+ env\(safe-area-inset-top/.test(src));
for(const v of ['program','training','coachsnd']){w.ST.tab='set';w.ST.setView=v;w.render();try{w.toggleSessVisibilitySettings();}catch(e){}
 const f=D.getElementById('wrapEFocus');let e=f,hid=false;while(e&&e.id!=='app'){if(e.style.display==='none'||e.classList.contains('sess-off'))hid=true;e=e.parentElement}
 T('Configurazione › '+v+': Focus '+(v==='training'?'visibile':'nascosto'),!!f&&(v==='training'?!hid:hid));}
console.log('feat138  ok='+ok+' fail='+fail);process.exit(fail?1:0);
