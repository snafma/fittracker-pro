const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S111+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=111);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document,app=()=>D.getElementById('app');
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
const vis=(re)=>[...D.querySelectorAll('.content .wrap > *')].some(c=>c.style.display!=='none'&&re.test(c.textContent.slice(0,120)));
const seg=()=>[...D.querySelectorAll('#pgx .pgx-seg button')];
w.ST.tab='body';w.ST.bodyView=null;w.render();
T('Corpo: peso e composizione, niente calendario né statistiche',vis(/COMPOSIZIONE/)&&!vis(/Tap su un giorno futuro/)&&!vis(/STATISTICHE AVANZATE/)&&seg()[0].classList.contains('on'));
w.ST.wLog=[{d:w.eval('currentDateStr'),woId:'A',vol:3000,kcal:300,dur:50,isRest:false}];w.__pgGo(1);T('Allenamenti: statistiche e diario, niente composizione',w.ST.tab==='body'&&w.ST.bodyView==='wo'&&vis(/STATISTICHE AVANZATE/)&&!vis(/COMPOSIZIONE/)&&!!D.getElementById('woStats')&&seg()[1].classList.contains('on'));
w.__pgGo(3);T('Calendario: solo il calendario',w.ST.bodyView==='cal'&&vis(/Tap su un giorno futuro/)&&!vis(/COMPOSIZIONE/)&&!vis(/STATISTICHE AVANZATE/)&&seg()[3].classList.contains('on'));
w.__pgGo(2);T('Record resta nelle statistiche',w.ST.tab==='stats'&&w.ST.statsView==='calc1rm'&&seg()[2].classList.contains('on'));
w.ST.tab='stats';w.ST.statsView='overview';w.render();T('vecchio collegamento "statistiche" → Allenamenti',w.ST.tab==='body'&&w.ST.bodyView==='wo'&&seg()[1].classList.contains('on'));
// configurazione
w.ST.tab='set';w.ST.setView=null;w.render();const ps=()=>[...D.querySelectorAll('.ps-x button')];
T('Configurazione: pillole delle sezioni',ps().length===7&&ps()[0].classList.contains('on')&&/Programma/.test(ps()[0].textContent));
T('una sezione alla volta',vis(/PROGRAMMA/)&&!vis(/NOTIFICHE/)&&!vis(/ASPETTO/)&&!vis(/NAVIGA RAPIDAMENTE/));
w.__setGo('advanced');T('sezione App',vis(/ASPETTO/)&&vis(/LINGUA/)&&!vis(/ORARI PERSONALIZZATI/)&&ps()[6].classList.contains('on'));
w.__setGo('notifications');T('sezione Notifiche',vis(/NOTIFICHE/)&&!vis(/ASPETTO/));
w.ST.setView='program';w.render();w.__hlPending={needle:'APPLE HEALTH',until:Date.now()+5000};w.__hlApply(false);T('ricerca: apre la sezione giusta',w.ST.setView==='integr',w.ST.setView);
// coach
w.ST.tab='coach';w.render();const cp=[...D.querySelectorAll('.ps-x button')];T('Coach: pillole',cp.length>=4&&cp.some(b=>b.classList.contains('on'))&&!/🔔/.test(cp[0].textContent),cp.map(b=>b.textContent).join('|'));
cp[1].click();T('pillola Coach funziona',[...D.querySelectorAll('.ps-x button')][1].classList.contains('on'));
w.ST.lang='en';w.ST.tab='set';w.render();T('EN',/Notifications/.test(D.querySelector('.ps-x').textContent));
console.log('feat111  ok='+ok+' fail='+fail);process.exit(fail?1:0);
