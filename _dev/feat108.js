const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S108+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=108);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document,app=()=>D.getElementById('app');
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.p.nutritionOff=false;
const d=w.eval('currentDateStr');w.ST.nutri[d]={k:800,p:60,c:90,f:25,logged:['col'],skipped:[]};
w.ST.tab='diet';w.render();const s=D.getElementById('dietSum');
T('anello delle calorie con mangiate, rimaste e obiettivo',!!s&&/800/.test(s.textContent)&&/kcal rimaste/.test(s.textContent)&&/obiettivo/.test(s.textContent)&&!!s.querySelector('svg'));
T('barre di proteine, carboidrati e grassi',s.querySelectorAll('.ds-mb').length===3&&/Proteine/.test(s.textContent)&&/60/.test(s.textContent));
T('niente più vecchio "Bilancio del giorno"',!/BILANCIO DEL GIORNO/.test(app().textContent));
const meals=[...D.querySelectorAll('.ml-c')];T('5 pasti compatti con riga riassuntiva',meals.length>=4&&meals.every(m=>m.querySelector('.ml-sum')),meals.length);
T('al massimo un pasto aperto da solo',meals.filter(m=>!m.classList.contains('ml-closed')).length<=1);
const col=D.getElementById('meal-col');T('pasto fatto: chiuso e segnato',col.classList.contains('ml-closed')&&col.classList.contains('ml-ok')&&/^✓/.test(col.querySelector('.ml-sum').textContent.trim()));
T('riga riassuntiva = nome del piatto',!/target/.test(col.querySelector('.ml-n').textContent),col.querySelector('.ml-n').textContent);
// un pasto chiuso (quello dell'ora è già aperto da solo)
const mk=['pra','cen','sp2','sp1'].find(k=>{const m=D.getElementById('meal-'+k);return m&&m.classList.contains('ml-closed')&&!m.classList.contains('ml-ok');})||'pra';
w.__mlToggle(mk);T('tocco: si apre',!D.getElementById('meal-'+mk).classList.contains('ml-closed'),mk);
w.render();T('resta aperto dopo un ridisegno',!D.getElementById('meal-'+mk).classList.contains('ml-closed'));
const kids=[...D.querySelector('.content .wrap').children],ix=(re)=>kids.findIndex(c=>re.test(c.textContent.slice(0,80)));
const s2=D.getElementById('dietSum'),c2=D.getElementById('meal-col');T('ordine: riepilogo, aggiungi cibo, pasti, sgarro (S135)',kids.indexOf(s2)<ix(/SEGNA COSA HAI MANGIATO/)&&ix(/SEGNA COSA HAI MANGIATO/)<kids.indexOf(c2)&&kids.indexOf(c2)<ix(/SGARRO/)&&true&&ix(/SEGNA COSA HAI MANGIATO/)<ix(/SGARRO/));
const mb=D.querySelector('.qf-mbtn');T('"i tuoi soliti": primi 3 + mostra altri',!mb||(/Mostra altri/.test(mb.textContent)&&D.getElementById('quickFoodResults').classList.contains('qf-less')));
mb&&mb.click();T('mostra tutti',!D.getElementById('quickFoodResults').classList.contains('qf-less'));
w.ST.lang='en';w.render();T('EN',/kcal left/.test(D.getElementById('dietSum').textContent)&&/TODAY'S MEALS/.test(app().textContent));w.ST.lang='it';
w.ST.tab='work';w.render();T('Allenamento: titolo non ripetuto',[...D.querySelectorAll('.content .wrap .bebas')].filter(x=>/^ALLENAMENTO$/.test(x.textContent.trim())&&x.style.display!=='none'&&!x.closest('.pg-hero')).length===0);
T('barra in alto pulita con la barra in basso',D.body.classList.contains('tb-clean'));
console.log('feat108  ok='+ok+' fail='+fail);process.exit(fail?1:0);
