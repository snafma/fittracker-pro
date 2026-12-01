const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S105+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=105);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document,app=()=>D.getElementById('app');
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.tab='home';w.render();
const wr=D.querySelector('.content .wrap'),txt=app().textContent;
T('niente più "Inserimento rapido"',!D.getElementById('qW')&&!/INSERIMENTO RAPIDO/.test(txt));
T('niente più "Oggi in numeri" (resta lo sport outdoor)',!/OGGI IN NUMERI/.test(txt)&&!!D.getElementById('home-sport')&&/SPORT OUTDOOR/.test(D.getElementById('home-sport').textContent));
const g=D.getElementById('home-kpi');T('griglia OGGI con 6 riquadri',!!g&&g.querySelectorAll('.hk-t').length===6);
const kids=[...wr.children],ix=(e)=>kids.indexOf(e);
T('ordine: coach, oggi, griglia, sport, obiettivo',ix(wr.querySelector('.coach-card'))<ix(D.getElementById('home-pill'))&&ix(D.getElementById('home-pill'))<ix(g)&&ix(g)<ix(D.getElementById('home-sport'))&&ix(D.getElementById('home-sport'))<ix(kids.find(c=>/PROGRESSO OBIETTIVO/.test(c.textContent.slice(0,60)))));
// peso dalla finestrella
const d=w.eval('currentDateStr');w.__qe('w');let i=D.getElementById('qW');T('tocco su Peso: finestrella con un campo',!!D.getElementById('qeOv')&&!!i);
i.value='81,6';w.__qeSave('quickLogW');T('peso salvato e finestra chiusa',w.ST.h.some(x=>x.d===d&&x.w===81.6)&&!D.getElementById('qeOv'));
T('riquadro aggiornato',/81,6/.test(D.getElementById('home-kpi').textContent)&&/pesato oggi/.test(D.getElementById('home-kpi').textContent));
let warned='';w.alert=(m)=>{warned=m;};w.__qe('w');D.getElementById('qW').value='abc';w.__qeSave('quickLogW');T('valore sbagliato: avviso e finestra aperta',!!warned&&!!D.getElementById('qeOv'));w.__qeClose();
w.__qe('steps');D.getElementById('qP').value='8400';w.__qeSave('quickLogP');T('passi',w.ST.life[d].steps===8400&&/8400|8\.400/.test(D.getElementById('home-kpi').textContent));
w.__qe('sleep');[...D.querySelectorAll('#qeOv .qe-c')].find(b=>/7,5/.test(b.textContent)).click();T('sonno con un tocco',w.ST.life[d].sleep===7.5&&!D.getElementById('qeOv'));
const w0=w.ST.water[d]||0;D.querySelector('#home-kpi .hk-plus').click();T('acqua: + diretto',(w.ST.water[d]||0)===w0+1&&new RegExp('^💧 ACQUA'+(w0+1)).test(D.querySelector('#home-kpi .hk-t:nth-child(4)').textContent));
w.__qe('water');D.querySelector('#qeOv .qe-r').click();T('acqua: − nella finestrella',(w.ST.water[d]||0)===w0&&D.getElementById('qeWater').textContent===String(w0));w.__qeClose();
w.ST.p.nutritionOff=true;w.render();T('dieta spenta: settimana al posto delle calorie mangiate',/SETTIMANA/.test(D.getElementById('home-kpi').textContent)&&!/MANGIATE/.test(D.getElementById('home-kpi').textContent));w.ST.p.nutritionOff=false;
w.ST.lang='en';w.render();T('EN',/TODAY/.test(D.getElementById('home-kpi').textContent)&&/WEIGHT/.test(D.getElementById('home-kpi').textContent));w.ST.lang='it';
T('stile: pulsanti a pillola e card piatte',/s105css/.test(src)&&/\.btn\{border-radius:999px!important/.test(src));
console.log('feat105  ok='+ok+' fail='+fail);process.exit(fail?1:0);
