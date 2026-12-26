// S176: dieta disattivata → nessun avviso o consiglio sul cibo; date con l'anno nella card obiettivo
const file=process.argv[2]||'Index-SORGENTE.html';let ok=0,fail=0;const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
const w=require('./harness_lib')(file);w.save=()=>Promise.resolve();w.saveU=()=>Promise.resolve(true);const D=w.document;w.ST.aWo=null;w.__autoRestoreDone=true;w.ST.lang='it';w.ST.tab='home';
const app=()=>D.getElementById('app').textContent.replace(/\s+/g,' '),day=n=>{const q=new Date(w.currentDateStr+'T12:00:00');q.setDate(q.getDate()+n);return q.toISOString().slice(0,10);};
const RD=w.Date;w.Date=class extends RD{getHours(){return 18}};
w.detectCheatPattern=()=>({todayMatches:true,dowName:'sabato',count:5,avgKcal:1456});w.ST.nutri={};
w.ST.p.nutritionOff=false;w.render();T('dieta attiva: avviso sgarri con consiglio per la sera',/SGARRI DEL SABATO/.test(app())&&/resta leggero negli altri pasti/.test(app())&&!/a pranzo per compensare/.test(app()));
w.ST.p.nutritionOff=true;w.render();T('dieta disattivata: nessun avviso sgarri',!/SGARRI DEL|sgarri/i.test(app()));
w.Date=RD;
const F=/\b(kcal|calorie|sgarr|dieta|mangi\w*|past[oi]|pranzo|cena|colazione|carbo\w*|protein\w*|deficit|yogurt)\b/i;
Object.assign(w.ST.p,{t:'cut',s:95,g:80,targetD:day(150)});const H=(a)=>a.map(([n,x])=>({d:day(-n),w:x}));
const cases={piano:[[28,91.6],[14,91.3],[7,91.1],[0,90.8]],veloce:[[21,98],[14,95],[7,93],[0,90.8]],fermo:[[21,91],[14,91],[7,91],[0,91]],sale:[[21,90],[14,91],[7,92],[0,93]]};let bad=[];
for(const l of ['it','en'])for(const t of ['cut','bulk'])for(const k in cases){w.ST.lang=l;w.ST.p.t=t;w.ST.h=H(cases[k]);w.ST.p.g=t==='bulk'?100:80;const r=w.getTargetSummary(w.ST.h,w.ST.p);const g=w.__goalCoach&&w.__goalCoach();for(const x of [r&&r.advice,g&&g.msg])if(x&&(F.test(x)||/\b(diet|calories|eat)\b/i.test(x)))bad.push(k+t+': '+x);
 if(r&&!r.advice&&r.status!=='insufficient_data')bad.push('vuoto '+k+t);}
T('consigli sull\'obiettivo senza cibo, mai vuoti',!bad.length,bad.slice(0,3).join(' || '));
w.ST.lang='it';w.ST.p.t='cut';const loc=w.generateLocalCoachingAdvice({weightHistory:H(cases.sale),nutritionLog:[{cheat:9}],strategy:'cut',workoutsCompleted14d:5,workoutsTarget14d:6,sessionsPerWeek:3,currentWeight:90},{status:'stalled'},{kcal:2100,prot:180},w.ST);T('coach locale senza cibo',loc.length>20&&!F.test(loc),loc.slice(0,160));
T('frasi sul cibo tolte, le altre restano',w.__noFood('Ottimo lavoro. Mangia più proteine. Dormi 8 ore.')==='Ottimo lavoro. Dormi 8 ore.');w.ST.p.nutritionOff=false;T('con la dieta attiva i testi non cambiano',w.__noFood('Mangia più proteine.')==='Mangia più proteine.');
(async()=>{let sent='';w.fetch=async(u,o)=>{sent=o&&o.body||'';return{ok:true,json:async()=>({content:[{text:'ok'}]})}};w.ST.p.nutritionOff=true;const fn='aiRecalculatePlan';w.alert=()=>{};w.confirm=()=>true;w.AI_CACHE.plan={};try{await w[fn]()}catch(e){}
 T('coach AI: niente dati sui pasti e divieto di parlarne',/DISATTIVATO la sezione dieta/.test(sent)&&!/nutritionLog|targetKcal/.test(sent),fn+' '+sent.length);
 w.ST.p.nutritionOff=false;w.ST.p.g=80;w.ST.h=H([[25,91.4],[0,90.8]]);const x=w.__goalData();const c=D.createElement('div');c.innerHTML=w.__goalCard();T('data stimata lontana: si vede l\'anno',x.eta.slice(0,4)!==w.currentDateStr.slice(0,4)&&c.textContent.includes(x.eta.slice(0,4)),(c.textContent.match(/intorno al .*/)||[])[0]);
 console.log('feat176  ok='+ok+' fail='+fail);process.exit(fail?1:0);})();
