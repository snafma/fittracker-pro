const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S104+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=104);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document,app=()=>D.getElementById('app');
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;
(async()=>{
// ── foto progressi ──
w.ST.tab='body';w.render();await new Promise(r=>setImmediate(r));await w.__ppRefresh();
T('card in Progressi',!!D.getElementById('ppCard')&&/solo sul telefono/.test(D.getElementById('ppCard').textContent));
T('nessuna foto: invito alla prima',/AGGIUNGI LA PRIMA FOTO/.test(D.getElementById('ppBody').textContent));
const img='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
w.ST.h=[{d:'2026-09-01',w:86},{d:'2026-11-01',w:82.5}];
await w.__ppAddData(img,'2026-09-01');T('una foto: invito alla seconda',D.querySelectorAll('#ppBody img').length===1&&/seconda/.test(D.getElementById('ppBody').textContent));
await w.__ppAddData(img,'2026-11-01');const t=D.getElementById('ppBody').textContent;
T('confronto prima/dopo con date, peso e differenza',D.querySelectorAll('#ppBody img').length===2&&/PRIMA/.test(t)&&/DOPO/.test(t)&&/61 giorni/.test(t)&&/−3,5 kg/.test(t),t.replace(/\s+/g,' ').slice(0,160));
await w.__ppAddData(img,'2026-10-01');T('tre foto: miniature da scegliere',/TOCCA DUE FOTO/.test(D.getElementById('ppBody').textContent));
const l=await w.__ppList();w.__ppPickSel(l[1].id);await new Promise(r=>setTimeout(r,0));await w.__ppRefresh();
T('foto solo per questo utente e ordinate',l.length===3&&l[0].d==='2026-09-01'&&l[2].d==='2026-11-01');
T('nessuna foto su Firebase',!/ppCache[^;]*saveU|img:\s*[^,]*save\(/.test(src)&&!JSON.stringify(w.ST).includes('data:image/gif'));
w.confirm=()=>true;w.__ppDel(l[0].id);await new Promise(r=>setTimeout(r,5));await w.__ppRefresh();T('elimina',(await w.__ppList()).length===2);
// ── dolori sulla figura ──
w.ST.tab='home';w.openInjurySheet();T('figura nella finestra infortunio',!!D.getElementById('injFig')&&D.querySelectorAll('#injFig button').length===11);
w.__injPick('knee');T('tocco ginocchio: zona scelta e cosa tolgo',w.ST.sheetData.area==='knee'&&/gambe e cardio/.test(D.getElementById('injFig').textContent));
w.ST.sheet=null;w.ST.sheetData=null;
// ── fine allenamento ──
w.ST.sheet='workoutDone';w.ST.sheetData={vol:3200,kcal:310,dur:50,exCount:7,prCount:1,woName:'PETTO'};w.render();
T('settimana a pallini',!!D.getElementById('woWeek')&&D.querySelectorAll('#woWeek [style*="border-radius:999px"]').length===7&&/Questa settimana/.test(D.getElementById('woWeek').textContent));
let shared='';w.navigator.share=(o)=>{shared=o.text;return Promise.resolve();};w.__woShare();
T('condividi',!!D.getElementById('woShareBtn')&&/PETTO · 50 min · 3200 kg/.test(shared)&&/1 record/.test(shared),shared);
w.ST.lang='en';w.ST.sheet=null;w.render();w.ST.sheet='workoutDone';w.render();T('EN',/This week/.test(D.getElementById('woWeek').textContent));
console.log('feat104  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
