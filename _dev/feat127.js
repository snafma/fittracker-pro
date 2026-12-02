const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S127+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=127);
T('figure caricate da body_svg.js',/<script src="body_svg.js"><\/script>/.test(src));
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
T('dati figure (uomo/donna, fronte/retro)',!!(w.BODY_SVG&&w.BODY_SVG.m.front&&w.BODY_SVG.f.back&&w.BODY_SVG.m.front.p.chest));
const s=w.muscleSvg('chest',null,'Petto / Tricipiti');T('muscoli esercizio: petto principale, tricipiti secondari',(s.match(/#c5f135/g)||[]).length>=2&&/#7d9a22/.test(s)&&(s.match(/<svg/g)||[]).length===2);
T('figura per livello di grasso diversa',w.__bodyFig({lv:0})!==w.__bodyFig({lv:5}));
w.ST.tab='home';w.render();const h=D.querySelector('.home-hero .hero-fig');T('Home: figura con i muscoli di oggi',(!h||/<svg/.test(h.innerHTML))&&/#09090b/.test(w.__heroArt('A')));
w.ST.tab='work';w.render();const mm=D.getElementById('muscleMap');T('mappa muscoli: figure vere',!!mm&&mm.querySelectorAll('svg.bfig').length===2);
w.ST.sheet='injury';w.ST.sheetData={area:'knee',days:7};w.render();const f=D.getElementById('injFig');T('zona dolore: figura vera e punti',!!f&&!!f.querySelector('svg.bfig')&&f.querySelectorAll('button').length>=10);w.ST.sheet=null;
w.ST.tab='set';w.render();w.__obEdit();w.__obNext();w.__obNext();const ob=D.getElementById('obEditWrap');
T('come sei / come sarai: 2 gruppi da 6 figure',!!ob&&ob.querySelectorAll('.ob-bt').length===2&&ob.querySelectorAll('.ob-bc svg.bfig').length===12);
w.__obPick('gl',1);T('scelta obiettivo',D.querySelectorAll('#obEditWrap .ob-bt')[1].querySelectorAll('.ob-bc')[1].classList.contains('on'));
w.__obEditClose();
console.log('feat127  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
