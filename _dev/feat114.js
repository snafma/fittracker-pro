const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S114+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=114);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.tab='coach';w.ST.coachView='chat';w.render();
const wr=D.querySelector('.content .wrap');
T('chat: campo di testo e invio presenti',!!wr.querySelector('input,textarea')&&!!wr.querySelector('[onclick*="sendMsg"]'));
T('chat: messaggio di benvenuto e domande pronte',/Sono il tuo coach/.test(wr.textContent)&&/Come accelero/.test(wr.textContent));
T('chat: pillole in alto, una sola volta',D.querySelectorAll('.ps-x').length===1&&D.querySelectorAll('.ps-x button').length===5&&[...D.querySelectorAll('.ps-x button')][4].classList.contains('on'));
T('chat: altezza adattata alla barra in basso',/100dvh - 170px/.test(src));
let sent=0;const __s=w.sendMsg;w.sendMsg=()=>{sent++;};const inp=wr.querySelector('input,textarea');inp.value='ciao';wr.querySelector('[onclick*="sendMsg"]').click();T('invio collegato',sent===1);w.sendMsg=__s;
w.ST.coachView='proactive';w.render();T('altre viste del coach intatte',D.querySelectorAll('.ps-x button').length===5&&D.querySelector('.content .wrap').children.length>=3);
console.log('feat114  ok='+ok+' fail='+fail);process.exit(fail?1:0);
