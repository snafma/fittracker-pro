const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S110+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=110);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.tab='home';w.render();
const more=()=>D.getElementById('ftMore'),tb=()=>[...D.querySelectorAll('#ftTab .tb-i')];
tb()[4].click();T('Altro apre la nuova schermata, non il menu laterale',!!more()&&!w.drawerOpen&&/ALTRO/.test(more().textContent));
T('voci principali',['AI Coach','Lista della spesa','Classifica','Configurazione','Profilo','Invita un amico','Rivedi il tour','Esci','Cerca una funzione'].every(x=>more().textContent.includes(x)));
T('Altro evidenziato nella barra',tb()[4].classList.contains('on')&&!tb()[0].classList.contains('on'));
w.render();T('resta aperta dopo un ridisegno',!!more());
[...more().querySelectorAll('.mo-row')].find(b=>/Lista della spesa/.test(b.textContent)).click();T('voce: va alla pagina e chiude',w.ST.tab==='shopping'&&!more());
w.toggleDrawer();T('anche il vecchio ☰ apre la nuova schermata',!!more());
tb()[1].click();T('tocco su un\'altra voce della barra: chiude',!more()&&w.ST.tab==='work');
w.toggleDrawer();more().querySelector('.mo-x').click();T('✕ chiude',!more());
w.toggleDrawer();more().querySelector('.mo-me').click();T('profilo in alto → Profilo',w.ST.tab==='profile'&&!more());
let s=0;w.openSearch=()=>{s=1;};w.toggleDrawer();more().querySelector('.mo-srch').click();T('cerca una funzione',s===1&&!more());
w.ST.lang='en';w.toggleDrawer();T('EN',/MORE/.test(more().textContent)&&/Shopping list/.test(more().textContent));w.__moreClose();w.ST.lang='it';
console.log('feat110  ok='+ok+' fail='+fail);process.exit(fail?1:0);
