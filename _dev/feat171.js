// S171: pasti suggeriti e lista della spesa in inglese; valori dei cibi coerenti
const file=process.argv[2]||'Index-SORGENTE.html';let ok=0,fail=0;const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
const w=require('./harness_lib')(file);w.save=()=>Promise.resolve();w.saveU=()=>Promise.resolve(true);
const I=new Set(),B=new Set(),C=new Set(),al=['gluten','lactose','eggs','nuts','fish'];w.ST.lang='it';
for(let k=0;k<32;k++)for(const d of ['omnivore','vegetarian','vegan'])for(const r of [true,false])for(const s of [true,false])for(const kc of [1300,2000,3600])for(const wt of [null,'17:30'])
 for(const m of w.buildMeals({kcal:kc,prot:150,carb:200,fat:60},al.filter((_,i)=>k>>i&1),'m',r,d,{col:'07:00',sp1:'10:30',pra:'13:00',sp2:'16:00',cen:'19:30'},s,null,wt))for(const o of m.opts){B.add(o.lbl);o.items.forEach(i=>{I.add(i);const p=w._parseIngredient(i);p&&C.add(p.cleanName);});}
w.ST.lang='en';
const IT=/\b(di|del|della|con|e|o|al|la|il|una?|cotti|crud[oa]|lesse|pane|riso|frutt[oa]|uova|fett[ae]|verdure|latte|noci|mandorle|miele|tè|caffè|integrale|pollo|manzo|tonno|cucchia\w+|extra virgin olio)\b/i;
const bad=a=>[...a].filter(x=>IT.test(w.__mealTr(x))||(w.__mealTr(x)===x&&!/^[^a-z]*$/i.test(x)&&!/quinoa|ricotta|avocado|^1 kiwi$|^1 banana$|^farro$/i.test(x)));
T('ingredienti tutti in inglese',I.size>100&&!bad(I).length,I.size+' '+bad(I).slice(0,5).join('; '));T('titoli dei piatti in inglese',!bad(B).length,bad(B).join('; '));T('lista della spesa in inglese',!bad(C).length,[...bad(C)].join('; '));
const t=w.__mealTr;T('frasi corrette',t('1 fetta pane integrale tostato')==='1 slice of toasted wholemeal bread'&&t('2 fette pane integrale')==='2 slices of wholemeal bread'&&t('200g Yogurt Greco 0%')==='200g Greek yogurt (0% fat)'&&t('15g Cioccolato fondente 85%')==='15g dark chocolate (85% cocoa)'&&t('130g Riso (crudo)')==='130g rice (raw)'&&t('1 cucchiaio EVO (~10g)')==='1 tbsp extra virgin olive oil (~10g)');
T('riga intera con più cibi',t('1 mela o pera · 20g Noci o Mandorle')==='1 apple or pear · 20g walnuts or almonds');
T('pagina: testo intero, niente frasi a metà',w.autoTranslate('<b>Wok di verdure colorate</b><i>120g Farro (crudo)</i>')==='<b>Stir-fried mixed vegetables</b><i>120g farro (raw)</i>');
T('testi non dei pasti: lasciati alla traduzione normale',t('Ciao Marcello')==='Ciao Marcello');
w.ST.lang='it';T('in italiano non cambia nulla',w.autoTranslate('<b>Verdure crude</b>')==='<b>Verdure crude</b>');
const pn=x=>w._parseIngredient(x).cleanName;T('spesa: nomi giusti in italiano',pn('1 cucchiaino miele')==='Miele'&&pn('1 frutto di stagione')==='Frutta di stagione'&&pn('1 cucchiaio EVO (~10g)')==='Olio EVO'&&pn('1 banana')==='Banana'&&pn('2 cucchiai EVO (~180 kcal)')==='Olio EVO'&&w._parseIngredient('2 cucchiai EVO').grams===20,[pn('1 cucchiaino miele'),pn('1 frutto di stagione'),pn('1 cucchiaio EVO (~10g)')].join());
const ct=w._categorizeFood;T('spesa: reparti giusti',/Verdura/.test(ct('Wok di verdure colorate'))&&/Verdura/.test(ct('Frutta di stagione'))&&/Pesce/.test(ct('Merluzzo / Orata / Branzino'))&&/Uova/.test(ct('Yogurt Greco 0%'))&&/Vari/.test(ct('Frutta secca')));
const f=i=>w.foodById(i);T('valori aggiornati dalle etichette',f('cappelletti').kcal===291&&f('passatelli').kcal===283&&f('fiocchi_latte_senza_latt').kcal===216&&f('salsa_rosa').kcal===600);
const inc=w.FOOD_DB.filter(x=>x.kcal>60&&!['bevande','bar','condimenti','cereali','snack'].includes(x.cat)&&Math.abs(4*x.p+4*x.c+9*x.f-x.kcal)>.2*x.kcal);T('kcal coerenti con i macronutrienti',!inc.length,inc.map(x=>x.id).join());
const R=w.RECIPE_DB,nums=a=>(a.join(' ').match(/\d+/g)||[]).sort().join(),df=R.filter(r=>!r.tEn||!r.descEn||!r.stepsEn||r.stepsEn.length!==r.steps.length||(nums(r.steps)!==nums(r.stepsEn)&&!['pra_minestrone','col_pancake_proteici'].includes(r.id)));T('ricette: id unici e inglese fedele all\'italiano',new Set(R.map(r=>r.id)).size===R.length&&!df.length,R.length+' '+df.map(r=>r.id).join());
w.ST.aWo=null;w.__autoRestoreDone=true;w.ST.p.nutritionOff=false;const pk=()=>{const x=w.renderDiet?w.calcMacrosForToday().kcal:0;return x;};const ms=w.buildMeals(w.calcMacrosForToday(),[],'m',w.isTodayRestDay(),'omnivore',w.ST.p.times);T('quote dei pasti: somma 100%',Math.abs(ms.reduce((a,m)=>a+m.pct,0)-1)<1e-6&&pk()>0);
console.log('feat171  ok='+ok+' fail='+fail);process.exit(fail?1:0);
