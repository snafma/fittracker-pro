// S162: avvio lento senza login, «in corso» che finisce sempre
const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';let ok=0,fail=0;const T=(n,c)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n);};
const w=require('./harness_lib')(file);w.saveBg=()=>{};const D=w.document,app=D.getElementById('app');w.ST.aWo=null;w.__autoRestoreDone=true;const KEY='firebase:authUser:K:[DEFAULT]';
w.AU.user=null;w.AU.loadingData=false;w.AU.loggingIn=false;w.__authSettled=false;w.localStorage.removeItem('ft_auth_hint_v1');
w.localStorage.setItem(KEY,'{"uid":"U"}');w.renderAuth(app);T('timer dei 4 s con sessione salvata: attesa, non login',!!app.querySelector('.s86-splash'));
w.AU.user='u1';w.AU.loadingData=true;app.innerHTML='';w.renderAuth(app);T('dati in arrivo: attesa, non login',!!app.querySelector('.s86-splash'));
w.AU.user=null;w.AU.loadingData=false;w.__authSettled=true;w.renderAuth(app);T('oltre 15 s: attesa con Riprova / Accedi di nuovo',!!D.getElementById('authSlow')&&/Accedi di nuovo/.test(app.textContent));
w.__authForce();T('«Accedi di nuovo»: login',!D.getElementById('authSlow')&&!app.querySelector('.s86-splash'));
w.localStorage.removeItem(KEY);w.renderAuth(app);T('nessuna sessione: login',!app.querySelector('.s86-splash'));
(async()=>{w.setTimeout=setTimeout;w.setInterval=setInterval;w.clearInterval=clearInterval;const d=w.currentDateStr;w.AU.user='u1';w.saveU=()=>Promise.resolve(true);w.ST.hk={on:true,at:1,raw:'d='+d+'T07:00:00+01:00;s=1',wait:Date.now()};w.DB={g:()=>new Promise(()=>{}),s:async()=>({ok:true})};
 const t=Date.now();await w.__hkCheck(true);T('cloud che non risponde: si ferma e lo dice',Date.now()-t<9500&&!w.__hkBusy()&&/cloud/.test(w.ST.hk.err));
 let v='d='+d+'T07:00:00+01:00;s=1';w.DB.g=async()=>({hkInbox:v});w.ST.hk.wait=Date.now();w.__hkWatch();setTimeout(()=>{v='d='+d+'T07:20:00+01:00;s=29';},1000);
 await new Promise(r=>setTimeout(r,7000));T('l\'invio che arriva dopo viene preso da solo',w.ST.hk.s===29&&!w.__hkBusy());
 console.log('feat162  ok='+ok+' fail='+fail);process.exit(fail?1:0);})();
