const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S124+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=124);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
// grafici: Tutto
w.ST.tab='body';w.ST.bodyView='body';w.setChartFlt(99999);
T('grafici: pulsante Tutto attivo',[...D.querySelectorAll('.flt-btn.on')].some(b=>/TUTTO|ALL/.test(b.textContent)));
// QR a schermo intero
const q=D.createElement('div');q.id='shQr';q.innerHTML='<svg></svg>';D.body.appendChild(q);q.click();
T('QR: tocco apre schermo intero',!!D.getElementById('qrFull'));D.getElementById('qrFull').click();T('QR: altro tocco chiude',!D.getElementById('qrFull'));q.remove();
// mantenimento con isteresi
const G=w.__goalDelta;T('mantieni: entro 1,5 kg resta mantenimento',G(81,{t:'cut',g:80,keepGoal:true}).d===0&&G(81,{t:'cut',g:80}).d<0);
// obiettivo raggiunto → e adesso?
const H=w.ST.h;const last=H[H.length-1]||{};const g=w.ST.p.g;w.ST.h=[...H,{d:w.eval('currentDateStr'),w:g}];w.ST.p.keepGoal=false;
w.ST.tab='home';w.render();T('Home: obiettivo raggiunto → scelta del prossimo passo',!!D.getElementById('goalNext'));
w.__goalNext('keep');w.render();T('scelto mantenere: la card sparisce',w.ST.p.keepGoal===true&&!D.getElementById('goalNext'));
w.ST.p.keepGoal=false;w.__goalNext('bulk');T('mettere muscolo: domande aperte su Massa',!!D.getElementById('obEditWrap')&&/Mettere muscolo|Build muscle/.test(D.querySelector('#obEditWrap .on, #obEditWrap [class*=on]')?D.getElementById('obEditWrap').textContent:''));
w.__obEditClose();w.ST.h=H;
// pasto fatto in Home: niente cibi
const d=w.eval('currentDateStr');w.ST.p.nutritionOff=false;w.ST.nutri[d]={k:0,p:0,c:0,f:0,logged:['col','sp1','spu','pra','sp2','spu2','cen'],skipped:[]};w.ST.tab='home';w.render();
T('Home: pasto fatto senza lista cibi',!D.querySelector('.mi-home'));
console.log('feat124  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
