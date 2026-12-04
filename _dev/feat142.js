const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S142+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=142);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
// la card piccola (pasto dell'ora attivo): forzo il pasto dell'ora non registrato
const hasBtns=()=>{const t=D.getElementById('app').textContent;return /oggi mi riposo/.test(t)&&/Giornata no/.test(t);};
w.ST.tab='home';w.ST.p.nutritionOff=false;w.render();
T('Home: «Giornata no» accanto a «oggi mi riposo»',hasBtns());
const ib=[...D.querySelectorAll('#app button')].find(b=>/INIZIA/.test(b.textContent));T('INIZIA in lime (card piccola) o card grande',ib?/var\(--acc\)/.test(ib.getAttribute('style')||''):!!D.querySelector('.home-hero'));
w.ST.p.nutritionOff=true;w.render();
T('alimentazione spenta: card grande',!!D.querySelector('.home-hero')&&hasBtns());
w.__lightToggle();T('Giornata no attivabile',w.__isLightDay()&&/Giornata no attiva/.test(D.getElementById('app').textContent));
w.__lightToggle();w.ST.p.nutritionOff=false;
console.log('feat142  ok='+ok+' fail='+fail);process.exit(fail?1:0);
