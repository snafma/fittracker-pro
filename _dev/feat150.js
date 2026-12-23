const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S150+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=150);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();const D=w.document;
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
const d=w.currentDateStr;
const x=w.__hkParse(`d=${d}T07:30:00+01:00;w=85,6;s=8.540;z=26100`);
T('lettura dei dati del Comando rapido (virgole e punti italiani)',x&&x.d===d&&x.w===85.6&&x.s===8540&&x.z===7.5,JSON.stringify(x));
T('dati non validi ignorati',w.__hkParse('ciao')===null);
T('S153: peso di un altro giorno ignorato',w.__hkParse(`d=${d};w=85,6;wd=2020-01-01;s=10`).w===null&&w.__hkParse(`d=${d};w=85,6;wd=${d}`).w===85.6);
T('S153: più controlli al rientro',/12e3|12000/.test(src)&&/25e3|25000/.test(src));
const det=()=>{const e=D.createElement('div');e.innerHTML=w.__hkHomeHTML();return e;};
// S158: giorni passati
{const dd=n=>{const q=new Date(d+'T12:00:00');q.setDate(q.getDate()-n);return q.toISOString().slice(0,10);};
const h0=JSON.stringify([w.ST.h,w.ST.life,w.ST.hk]);w.ST.life={};w.ST.life[dd(1)]={steps:3000,sleep:7};w.ST.hk={on:true,d:dd(1),s:3000};w.ST.h=[];
const r=(y)=>`d=${d}T07:30:00+01:00;w=;s=1.200;z=;gs=${dd(20)}T00:00:00+01:00=999|${dd(2)}T00:00:00+01:00=8.540|${dd(1)}T00:00:00+01:00=${y}|${d}T00:00:00+01:00=1200;gw=${dd(2)}T08:00:00+01:00=85,1|${dd(1)}T08:00:00+01:00=85,4`;
const b0=w.__burnToday?w.__burnToday(dd(1)):null;
w.__hkApply(w.__hkParse(r('12300,4')));
T('S158: passi di ieri completati sulla loro data, oggi giusto',w.ST.life[dd(1)].steps===12300&&w.ST.life[d].steps===1200&&w.ST.life[dd(1)].sleep===7);
T('S159: solo il giorno prima',!w.ST.life[dd(20)]&&!w.ST.life[dd(2)]);
T('S158: peso passato solo nei giorni vuoti',w.ST.h.find(h=>h.d===dd(1)).w===85.4&&!w.ST.h.some(h=>h.d===d));
w.ST.life[dd(1)].steps=13000;w.__hkApply(w.__hkParse(r('12300,4')));T('S158: correzione a mano conservata se Salute non cambia',w.ST.life[dd(1)].steps===13000);
w.__hkApply(w.__hkParse(r('14000')));T('S159: corretto a mano resta anche se Salute cambia',w.ST.life[dd(1)].steps===13000);
w.ST.life[dd(1)]={steps:9000};w.ST.hk={on:true,tag:{[dd(1)]:{}}};w.__hkApply(w.__hkParse(r('14000')));T('S159: messo a mano e mai importato: resta',w.ST.life[dd(1)].steps===9000);
w.ST.life[dd(1)]={};w.__hkApply(w.__hkParse(r('14000')));const a1=w.ST.life[dd(1)].steps;w.__hkApply(w.__hkParse(r('15000')));T('S159: vuoto → importo; importato e non toccato → aggiorno',a1===14000&&w.ST.life[dd(1)].steps===15000);
T('S158: numeri dei passi',['8540','8.540','8,540','8540,377','8540.377','12.345,6','12,345.6'].map(v=>w.__hkParse(`d=${d};s=${v}`).s).join()==='8540,8540,8540,8540,8540,12346,12346');
w.ST.life[dd(1)]={steps:1511};w.ST.hk={on:true,d:d,s:5,imp:{},tag:{[dd(1)]:{}}};w.AU.user='u1';{const x=w.__hkParse(r('12300'));w.__hkApply(x);w.ST.hk=Object.assign(w.ST.hk,{d:x.d,at:Date.now(),s:x.s,y:12300,ym:1511});
w.ST.tab='home';w.render();const u=det().querySelector('.hkf-u');T('S160: «resta il tuo» con «Usa Salute»',w.ST.life[dd(1)].steps===1511&&!!u&&/resta il tuo/.test(det().textContent));
w.__hkUseY();T('S160: «Usa Salute» sostituisce il valore di ieri',w.ST.life[dd(1)].steps===12300&&!det().querySelector('.hkf-u'));}
T('S160: data senza orario scartata e segnalata',(q=>q.bad===true&&!q.gs[dd(1)])(w.__hkParse(`d=${d}T07:00:00+01:00;s=16;gs=${dd(1)}=16`)));
T('S158: giorni non ISO segnalati',w.__hkParse(`d=${d};gs=22 dic 2026=8540`).bad===true&&w.__hkParse(`d=${d};s=1`).bad===false);
[w.ST.h,w.ST.life,w.ST.hk]=JSON.parse(h0).map(v=>v||undefined);w.ST.life=w.ST.life||{};}
T('S163: i dati si mostrano prima del salvataggio',!/await saveU\(\)/.test(src.slice(src.indexOf('__hkCheck'),src.indexOf('__hkCheck')+2500)));
// import dal cloud
w.AU.user=w.AU.user||'u1';
const cloud={hkInbox:`d=${d}T07:30:00+01:00;w=85,6;s=8540;z=7,5`};w.DB={g:async()=>cloud,s:async()=>({ok:true})};
w.ST.hk={on:true};w.ST.h=(w.ST.h||[]).filter(h=>h.d!==d);
w.__hkCheck().then(async()=>{
 T('peso, passi e sonno importati',w.ST.h.some(h=>h.d===d&&h.w===85.6)&&w.ST.life[d].steps===8540&&w.ST.life[d].sleep===7.5);
 w.ST.tab='home';w.render();{const g=D.getElementById('hkHome'),tx=g.textContent;const a=g.querySelectorAll('.hkx-t').length;g.querySelector('.hkx-r').click();const q=D.getElementById('hkPop');T('S168: Home: una riga con data e ora, dettaglio in un popup',a===0&&/SINCRONIZZATO/.test(tx)&&/Oggi, \d\d:\d\d/.test(tx)&&!!q&&q.querySelectorAll('.hkx-t').length===3&&/Sincronizza ora/.test(q.textContent)&&/Impostazioni di Salute/.test(q.textContent));}
 const h=(()=>{const e=D.createElement('div');e.innerHTML=D.getElementById('hkHome').innerHTML+D.getElementById('hkPop').innerHTML;w.__hkPop(true);return e;})();
 T('Home: esito «importati oggi» con i valori',!!h&&/Sincronizzato oggi alle/.test(h.innerHTML)&&/Peso85,6kg/.test(h.textContent)&&/Passi8\.?540/.test(h.textContent)&&h.querySelectorAll('.hkx-t').length===3&&/Sincronizza/.test(h.querySelector('.hkc-b').textContent));
 const tags=[...D.querySelectorAll('#home-kpi .hk-src')].map(b=>b.closest('.hk-t').getAttribute('onclick'));
 T('Home: cuore di Salute su peso, passi e sonno importati',[...D.querySelectorAll('#home-kpi .hk-src')].every(b=>b.querySelector('svg')&&!b.textContent.trim()&&/Salute/.test(b.getAttribute('aria-label')))&&tags.length===3&&tags.some(x=>/'w'/.test(x))&&tags.some(x=>/steps/.test(x))&&tags.some(x=>/sleep/.test(x)),tags.join(','));
 w.ST.life[d].steps=9000;w.render();T('cambiato a mano: etichetta tolta solo lì',D.querySelectorAll('#home-kpi .hk-src').length===2);w.ST.life[d].steps=8540;
 w.ST.hk.d='2020-01-01';w.render();const h2=D.getElementById('hkHome');
 T('S157: Home: ultima sincronizzazione di un altro giorno, con pulsante Sincronizza',!!h2&&/Sincronizzato/.test(h2.innerHTML)&&/Sincronizza/.test(h2.querySelector('.hkc-b').textContent));
 { // S161
 const mk=(h,x)=>`d=${d}T${h}:00+01:00;w=;s=${x};z=`;const y1=(q=>{q.setDate(q.getDate()-1);return q.toISOString().slice(0,10);})(new Date(d+'T12:00:00'));
 w.ST.hk={on:true,raw:mk('07:04',16),d,s:16,at:1};w.ST.life[y1]={steps:1511};cloud.hkInbox=mk('07:25',29)+`;gs=${y1}T00:00:00+01:00=1898`;w.ST.hkInbox=null;
 w.ST.hk.imp={[y1]:1511};await w.__hkCheck();
 T('S161: importato a metà giornata → completato',w.ST.life[y1].steps===1898&&w.ST.life[d].steps===29);
 T('S161: registro per giorno',w.ST.hk.tag[y1].s===1898&&w.ST.hk.tag[d].s===29);
 const old=cloud.hkInbox;cloud.hkInbox=mk('07:10',5);await w.__hkCheck();T('S161: un invio più vecchio non sovrascrive',w.ST.life[d].steps===29);
 cloud.hkInbox=undefined;w.ST.hkInbox=mk('07:30',40);await w.__hkCheck();T('S161: invio arrivato con il login',w.ST.life[d].steps===40);
 w.ST.hk.wait=Date.now();await w.__hkCheck(true);T('S161: nessun invio nuovo → lo dice',w.ST.hk.err==='none'&&(w.ST.tab='home',w.render(),/Nessun dato nuovo/.test(det().querySelector('.hkx-m').textContent)&&/Apri Comandi/.test(det().querySelector('.hkx-m').textContent))&&!w.__hkBusy());
 cloud.hkInbox=`d=${d}T07:31:00+01:00;w=85,6;s=8540;z=7,5`;await w.__hkCheck();}
 {const K=w.ST.hk;w.ST.hk={on:false};w.__hkPop();w.__hkOn(true);const q=()=>D.getElementById('hkPop').textContent;
 T('S166: attivare non avvia il comando e spiega il primo passo',!w.ST.hk.wait&&w.ST.hk.on&&/Pronto/.test(q())&&/Prima sincronizzazione/.test(q())&&/Consenti sempre/.test(q())&&/Sincronizza ora/.test(q())&&!/Nessun dato nuovo/.test(q()));
 w.ST.hk.wait=Date.now()-9e4;T('S166: la prima volta dopo 90 s è ancora in corso',w.__hkBusy());w.ST.hk.fresh=false;T('S166: le volte dopo no',!w.__hkBusy());
 w.ST.hk.fresh=true;w.ST.hk.wait=0;w.ST.hk.err='none';w.ST.tab='home';w.render();T('S166: primo invio mancato: cosa controllare',/Ancora nessun dato/.test(D.getElementById('hkHome').textContent)&&/Consenti sempre/.test(det().textContent));
 cloud.hkInbox=`d=${d}T07:40:00+01:00;w=85,6;s=8540;z=7,5`;await w.__hkCheck();T('S166: arrivati i dati, stato normale',w.ST.hk.fresh===false&&!w.ST.hk.err&&!det().querySelector('.hkx-m'));w.__hkPop(true);w.ST.hk=Object.assign(K,w.ST.hk);}
 T('S161: prima del primo salvataggio si legge l\'invio',/hkRead/.test(src)||/Promise\.race\(\[__hkCheck\(\)/.test(src));
 const n=w.ST.h.length;await w.__hkCheck();T('stesso invio non reimportato due volte',w.ST.h.length===n);
 w.ST.tab='set';w.ST.setView='program';w.render();T('non compare nelle altre sezioni di Configurazione',!D.getElementById('hkSet'));
 w.ST.setView='integr';w.render();T('Integrazioni: riga «Salute automatica» da toccare',!!D.getElementById('hkSet')&&/Salute automatica/.test(D.getElementById('hkSet').textContent));
 w.__hkPop();const pp=D.getElementById('hkPop');T('tocco: finestra con le istruzioni',!!pp&&/FitTracker Salute/.test(pp.textContent)&&!!pp.querySelector('.hkp-s'));
 w.__hkPop();T('ritocco / Chiudi: si chiude',!D.getElementById('hkPop'));
w.ST.hk.on=false;w.__hkPop();let pp2=D.getElementById('hkPop');T('S157: da attivare: codice, comando iCloud, «Ho installato il comando», niente orari',!!pp2&&/icloud\.com\/shortcuts\/03af88f3/.test(pp2.innerHTML)&&/__hkCopy\('rt'\)/.test(pp2.innerHTML)&&/Ho installato il comando/.test(pp2.textContent)&&!pp2.querySelector('.hks-ch')&&!/Automazione/.test(pp2.textContent));w.__hkPop(true);
 w.ST.hk.on=true;w.ST.hk.d=d;w.ST.hk.at=Date.now();w.ST.hk.s=null;w.__hkPop();pp2=D.getElementById('hkPop');T('S157: attiva: ultima sincronizzazione, campi arrivati e mancanti, Sincronizza ora, Disattiva',!!pp2&&/Sincronizzato oggi/.test(pp2.innerHTML)&&/Peso85,6/.test(pp2.textContent)&&pp2.querySelectorAll('.hkx-t.no').length===1&&/Sincronizza ora/.test(pp2.textContent)&&!!pp2.querySelector('.hks-off')&&!/ORARI/.test(pp2.textContent));w.__hkPop(true);w.ST.hk.s=8540;
 T('S155: orari conservati quando arrivano i dati',/Object\.assign\(ST\.hk,/.test(src.replace(/\s/g,'').replace('Object.assign(ST.hk,','Object.assign(ST.hk,'))||/Object\.assign\(ST\.hk,/.test(src));
 w.location={href:''};const r0=w.ST.hk.wait;w.__hkRetry();const t1=w.ST.hk.wait;w.__hkRetry();T('S155: sincronizza al massimo una volta al minuto',t1>0&&w.ST.hk.wait===t1&&w.__hkBusy());
 w.ST.tab='home';w.render();const hb=D.querySelector('#hkHome .hkc-b');T('S155: Home mostra «In corso…» e blocca il pulsante',!!hb&&hb.disabled&&/In corso/.test(hb.textContent)&&/Sincronizzazione in corso/.test(D.getElementById('hkHome').innerHTML)&&!!D.querySelector('#hkHome .hkx-p'));w.ST.hk.wait=0;
 w.ST.tab='set';w.ST.setView='integr';w.render();const tit=[...D.querySelectorAll('.content .card .bebas')].map(b=>b.textContent.trim());T('S155: Integrazioni senza i vecchi import di Salute, con «Esporta i tuoi dati»',!tit.some(t=>/APPLE HEALTH SYNC|^INTEGRAZIONI$/.test(t))&&!!D.getElementById('exSet')&&D.querySelectorAll('#exSet .exr').length>=3,tit.join('|'));
 T('salvataggio conserva l\'esito',/hk:\s*ST\.hk\s*\|\|\s*null/.test(src));
 console.log('feat150  ok='+ok+' fail='+fail);process.exit(fail?1:0);
});
