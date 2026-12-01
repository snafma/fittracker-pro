const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S130+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=130);
T('medaglie salvate online',/medals: ST\.medals \|\| \{\}/.test(src)||/medals:ST\.medals\|\|\{\}/.test(src));
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.medals={};
const a=w.__challenges('2026-11'),b=w.__challenges('2026-12');
T('5 sfide al mese, con gli allenamenti',a.length===5&&a[0].id==='wo');
T('mix diverso da un mese all\'altro',a.map(x=>x.id).join()!==b.map(x=>x.id).join(),a.map(x=>x.id).join()+' / '+b.map(x=>x.id).join());
T('allenamenti raggiungibili (~85% del piano)',a[0].max===Math.round(3.6*w.ST.p.sessions));
// completa la sfida allenamenti → festa
const d=w.eval('currentDateStr'),mo=d.slice(0,7);const n=w.__challenges(mo)[0].max;
for(let i=0;i<n;i++)w.ST.wLog.push({d:mo+'-0'+(1+(i%9)),t:'A',vol:1000,dur:50,isRest:false,woId:'A'});
w.ST.tab='home';w.render();
T('festa a schermo intero',!!D.getElementById('celeb')&&/SFIDA COMPLETATA|CHALLENGE COMPLETED/.test(D.getElementById('celeb').textContent));
const m=w.ST.medals[mo+':wo'];T('medaglia con data e nome',m&&m.d===d&&/allenamenti|workouts/.test(m.t));
w.render();T('non si ripete',D.querySelectorAll('#celeb').length===1);
w.__celebClose(1);T('chiusa dall\'utente, apre le medaglie',!D.getElementById('celeb')&&!!D.getElementById('qeOv'));
T('storico con data',/LE TUE MEDAGLIE|YOUR MEDALS/.test(D.getElementById('qeOv').textContent)&&D.querySelectorAll('#qeOv .ch-hr').length===1);
w.ST.medals['2026-01:water']='2026-01-20';w.__chOpen();T('vecchie medaglie (solo data) leggibili',D.querySelectorAll('#qeOv .ch-hr').length===2);
w.__qeClose&&w.__qeClose();
console.log('feat130  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
