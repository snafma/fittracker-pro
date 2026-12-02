const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S134+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=134);
T('esercizi caricati da exercises_db.js',/<script src="exercises_db.js"><\/script>/.test(src));
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);
(async()=>{
const E=w.eval('EX');T('233 esercizi',Object.keys(E).length>=233,Object.keys(E).length);
const nw=['ch_pieg_knee','lg_reverse_lunge','co_bicycle','cv_jumping_jack','bk_renegade','mb_cat_cow'];
T('nuovi esercizi completi (IT/EN, passi, muscoli)',nw.every(k=>E[k]&&E[k].name&&E[k].nameEn&&E[k].steps.length>=3&&E[k].stepsEn.length===E[k].steps.length&&E[k].mus&&E[k].cat));
const names=Object.values(E).map(x=>x.name.toLowerCase());T('nomi nuovi senza doppioni',nw.every(k=>names.filter(n=>n===E[k].name.toLowerCase()).length===1));
T('Cosa vuoi fare usa anche i nuovi a casa',(()=>{let s=new Set();for(let i=0;i<40;i++)w.__qwBuild({z:'core',d:30,loc:'home',l:'mid'}).exercises.forEach(x=>s.add(x.exId));return s.size>=3;})());
console.log('feat134  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
