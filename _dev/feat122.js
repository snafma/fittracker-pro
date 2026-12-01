const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S122+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=122);
const w=require('./harness_lib')(file);w.saveBg=()=>{};const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;w.ST.p.nutritionOff=false;
// il salvataggio online "lento": la schermata deve cambiare prima che finisca
let release;w.saveU=()=>new Promise(r=>{release=()=>r(true);});
const d=w.eval('currentDateStr');w.ST.nutri[d]={k:0,p:0,c:0,f:0,logged:[],skipped:[]};
w.ST.tab='diet';w.render();
const id='col';w.skipMeal(id);const p=w.save();
T('tocco immediato: la schermata cambia prima del salvataggio online',D.getElementById('meal-col').classList.contains('ml-skip'));
release();await p;T('salvataggio online completato dopo',true);
const it=w.__mealItems('pra');T('cibi del pasto disponibili',Array.isArray(it)&&it.length>0,it.slice(0,3).join(' | '));
w.ST.mealOpts={pra:1};const it2=w.__mealItems('pra');T('cambia piatto → cambiano i cibi',it2.join()!==it.join());w.ST.mealOpts={};
w.saveU=()=>Promise.resolve(true);w.render();
const row=D.querySelector('#meal-pra .ml-items');T('Dieta: cibi sotto il nome del piatto',!!row&&row.textContent.length>5,row&&row.textContent);
w.ST.p.customMeals={cen:[{name:'Salmone 150g',kcal:300},{name:'Riso 70g',kcal:250}]};T('pasto personalizzato: i suoi cibi',w.__mealItems('cen').join()==='Salmone 150g,Riso 70g');w.ST.p.customMeals={};
w.ST.tab='home';w.render();const mh=D.querySelector('.mi-home');
T('Home: "cosa mangi" con i cibi al posto di "vedi dettaglio"',!/vedi dettaglio cibi/.test(D.getElementById('app').textContent)&&(!mh||mh.querySelectorAll('.mi-i').length>0));
console.log('feat122  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
