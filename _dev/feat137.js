const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S137+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=137);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
const td=new Date();const ds=n=>{const x=new Date(td);x.setDate(x.getDate()-n);return x.toISOString().slice(0,10)};
w.ST.h=[];for(let i=40;i>=0;i-=2)w.ST.h.push({d:ds(i),w:+(88-(40-i)*0.06).toFixed(1)});
const tt=()=>{const e=D.querySelector('.pg-hero .pg-tt');return e?e.textContent:''};
// titoli nella lingua attuale, non in quella di avvio
w.ST.lang='en';w.ST.tab='work';w.render();T('EN: titolo Allenati tradotto',tt()==='TRAIN',tt());
w.ST.tab='diet';w.render();T('EN: titolo Dieta tradotto',tt()==='DIET',tt());
w.ST.tab='set';w.render();T('EN: titolo Configurazione tradotto',tt()==='SETTINGS',tt());
w.ST.lang='it';w.ST.tab='work';w.render();T('IT: titolo come la barra (Allenati)',tt()==='ALLENATI',tt());
// Home: avviso una volta sola, decimali con la virgola, niente emoji accanto al testo
w.ST.tab='home';w.render();
const ts=D.getElementById('tgtShift'),cm=D.getElementById('coachMini');
T('Home: card obiettivo impossibile presente',!!ts);
T('Home: coach non ripete l\'avviso',!cm||cm.style.display==='none'||!/Impossibile entro/.test(cm.textContent));
T('Home: singolare «1 settimana»',!/\b1 settimane\b/.test(D.getElementById('app').textContent));
T('IT: decimali con la virgola',!/\d\.\d+ ?kg/.test(D.getElementById('app').textContent));
T('IT: niente emoji accanto al testo nei titoli',!/\p{Extended_Pictographic}/u.test((D.querySelector('#tgtShift')||{}).textContent||''));
w.ST.lang='en';w.render();T('EN: decimali col punto',/\d\.\d+ ?kg/.test(D.getElementById('app').textContent)&&!/\b1 weeks\b/.test(D.getElementById('app').textContent));
w.ST.lang='it';
// fine allenamento: Condividi nella riga in basso
w.ST.tab='work';w.ST.sheet='workoutDone';w.ST.sheetData={woName:'A',dur:40,vol:1000,kcal:200,prCount:0,exCount:5};w.render();
const sb=D.getElementById('woShareBtn');T('fine allenamento: Condividi nella riga dei pulsanti',!!sb&&sb.parentElement.classList.contains('sh-act'));
w.ST.sheet=null;
T('stile S137 caricato',!!D.getElementById('s137css')&&/var\(--acc\)/.test(D.getElementById('s137css').textContent));
T('testi: niente «liftato», «Logout», «Train/Rest»',!/liftato|>🚪 LOGOUT<|Train\/Rest/.test(src));
console.log('feat137  ok='+ok+' fail='+fail);process.exit(fail?1:0);
