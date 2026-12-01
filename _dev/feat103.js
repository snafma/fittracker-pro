const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S103+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=103);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document,app=()=>D.getElementById('app');
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
const today=w.eval('currentDateStr');
// ── giornata no ──
w.__dlNow=()=>false;w.isDeloadWeek=()=>false;w.ST.lightDay=null;w.ST.aWo='A';
const norm=w.getWo().exercises.filter(x=>!x.isWarmup&&!x.isCooldown&&x.t!=='cardio'&&x.t!=='isometric'&&x.sets>=2);
w.__lightToggle();T('giornata no attivata per oggi',w.ST.lightDay===today&&w.__isLightDay());
const lw=w.getWo();const li=lw.exercises.filter(x=>norm.some(n=>n.id===x.id));
T('una serie in meno sugli esercizi di forza',li.length>0&&li.every(x=>x.sets===norm.find(n=>n.id===x.id).sets-1),li.map(x=>x.sets).join(','));
T('avviso sull\'esercizio',/Giornata no/.test((li[0].cues||[])[0]||''));
w.ST.wHistory={'2026-01-01':{[li[0].id]:{kg:40,actualReps:8,unit:'kg',ok:true}}};
const s1=w.getSuggest(li[0].id,w.ST.wHistory,'kg');T('carico −15%',s1&&s1.kg>0&&/GIORNATA NO/.test(s1.hint),JSON.stringify(s1));
w.ST.step=lw.exercises.indexOf(li[0]);w.ST.currentSet=0;w.ST.woPhase='active';
D.body.insertAdjacentHTML('beforeend','<input id="wkW" value="34"><input id="wkReps" value="8">');w.completeSet();
T('serie della giornata no esclusa dalla progressione',!!(w.ST.wHistory[today]&&w.ST.wHistory[today][li[0].id]&&w.ST.wHistory[today][li[0].id].dl));
w.__lightToggle();T('annulla',!w.__isLightDay()&&w.getWo().exercises.find(x=>x.id===li[0].id).sets===norm.find(n=>n.id===li[0].id).sets);
T('tasto in Home',/__lightBtn/.test(src)&&/Giornata no/.test(w.__lightBtn()));
w.ST.aWo=null;w.ST.woPhase=null;w.ST.woPaused=null;w.ST.liveWo=null;w.__autoRestoreDone=true;try{w.localStorage.removeItem('ft_wo_live_v1');}catch(_){}
// ── mappa muscoli ──
const d1=new Date(new Date(today+'T12:00:00').getTime()-864e5).toISOString().slice(0,10),d4=new Date(new Date(today+'T12:00:00').getTime()-4*864e5).toISOString().slice(0,10);
w.ST.wHistory={[d1]:{ch_man:{ok:true,kg:20}},[d4]:{[Object.keys(w.eval('EX')).find(k=>w.eval('EX')[k].cat==='back')]:{ok:true,kg:30}}};
const m=w.__muscleState();T('petto ieri → in recupero, schiena 4 giorni fa → pronta, gambe → da allenare',m.st.chest==='rec'&&m.st.back==='ready'&&m.st.legs==='todo',JSON.stringify(m.st));
w.ST.tab='work';w.ST.sheet=null;w.render();const mm=D.getElementById('muscleMap');
T('mappa in Allenamento',!!mm&&mm.querySelectorAll('svg').length===2&&/Da allenare/.test(mm.textContent));
w.ST.lang='en';w.render();T('mappa EN',/MUSCLES/.test(D.getElementById('muscleMap').textContent));w.ST.lang='it';
// ── adattamento visibile ──
w.analyze=()=>({calAdj:-150,cardioAdj:1,msg:'⚠️ Lento. Riduco le calorie e aggiungo cardio.'});w.ST.h=[1,2,3,4,5].map(i=>({d:'2026-01-0'+i,w:80}));
T('motivo e modifica',/−150 kcal al giorno e \+1 cardio/.test(w.__adaptLine())&&/lento/.test(w.__adaptLine()),w.__adaptLine());
w.analyze=()=>({calAdj:0,cardioAdj:0,msg:'✅ Progresso nella norma. Il piano funziona.'});T('nessuna modifica',/resta uguale: progresso nella norma/.test(w.__adaptLine()),w.__adaptLine());
const sun='2026-11-29';w.eval('currentDateStr="'+sun+'"');const ws=w.__weekSum({prot:150});T('domenica: riga nel riepilogo',/adaptLine/.test(ws)&&/resta uguale/.test(ws));w.eval('currentDateStr="'+today+'"');
// ── suggerimenti per sezione ──
w.ST.p.tipsOn=true;w.ST.p.tipsSeen={};w.ST.tab='diet';w.render();T('prima visita in Dieta: suggerimento',!!D.getElementById('secTip')&&/Cosa mangi oggi/.test(D.getElementById('secTip').textContent));
w.__tipClose('diet');w.render();T('chiuso: non torna',!D.getElementById('secTip')&&w.ST.p.tipsSeen.diet===1);
w.ST.p.tipsOn=false;w.ST.tab='stats';w.render();T('utenti di prima: nessun suggerimento',!D.getElementById('secTip'));
T('nuova registrazione: niente tour lungo, sì suggerimenti',/tourCompleted:\s*!0,\s*tipsOn:\s*!0/.test(src));
console.log('feat103  ok='+ok+' fail='+fail);process.exit(fail?1:0);
