const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S102+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=102);
const w=require('./harness_lib')(file);w.saveU=()=>Promise.resolve(true);w.save=()=>Promise.resolve();w.saveBg=()=>{};const D=w.document,app=()=>D.getElementById('app'),$=(s)=>D.querySelector(s);
try{w.localStorage.setItem('ft_news_seen_v','999');w.localStorage.removeItem('ft_known_v1');w.localStorage.removeItem('ft_ob_v1');}catch(_){}
// ── nuovo telefono: benvenuto, non il login ──
const P=w.ST.p,U=w.AU.user,PR=w.AU.profile;
w.AU.user=null;w.AU.loggingIn=false;w.__authSettled=true;w.AU.tab='login';w.AU.msg='';w.OB.mode=null;w.render();
T('nuovo telefono: schermata di benvenuto',!!$('#obRoot')&&$('#obRoot').dataset.step==='welcome'&&/IN TASCA/.test(app().textContent));
w.__obLogin();T('"Ho già un account" → login',!!D.getElementById('lP')&&!$('#obRoot'));
w.AU.tab='reg';w.render();T('Registrati senza risposte → si parte dalle domande',!!$('#obRoot'));
// ── domande ──
w.__obNext();T('obiettivo',$('#obRoot').dataset.step==='goal'&&$('#obRoot').querySelectorAll('.ob-card').length===3);
w.__obSet('goal','cut');w.__obNext();T('dati',$('#obRoot').dataset.step==='body');
w.__obNext();T('dati mancanti: restano, in rosso, con messaggio',$('#obRoot').dataset.step==='body'&&D.getElementById('obFn').classList.contains('miss')&&/Controlla/.test(D.getElementById('obMsg').textContent));
w.__obIn('fn','Marcello');w.__obIn('ag','40');w.__obIn('ht','178');w.__obIn('w','84');w.__obNext();
T('figure oggi / obiettivo',$('#obRoot').dataset.step==='shape'&&$('#obRoot').querySelectorAll('.ob-bt').length===2&&$('#obRoot').querySelectorAll('.ob-bc').length===12);
const g0=w.OB.d;const sg=parseFloat($('.ob-step div').textContent.replace(',','.'));T('peso obiettivo proposto sotto il peso attuale (definizione)',sg<84&&sg>65,sg);
w.__obPick('gl',1);const sg2=parseFloat($('.ob-step div').textContent.replace(',','.'));T('figura più magra → obiettivo più basso',sg2<sg,sg+' → '+sg2);
w.__obGw(0.5);T('peso obiettivo regolabile',parseFloat($('.ob-step div').textContent.replace(',','.'))===sg2+0.5);
w.__obNext();T('allenamento',$('#obRoot').dataset.step==='train');
w.__obSess(4);T('4 volte → 4 giorni',$('#obRoot').querySelectorAll('.ob-days .ob-chip.on').length===4);
w.__obDay(6);T('tocco su un giorno libero → 5 volte',w.OB.d.sess===5&&$('#obRoot').querySelectorAll('.ob-days .ob-chip.on').length===5);
w.__obDay(6);w.__obSet('loc','home');w.__obNext();T('alimentazione',$('#obRoot').dataset.step==='food');
w.__obSet('diet','vegetarian');w.__obIntol('lactose');w.__obNext();
const tg=app().textContent;T('traguardo: peso, data, curva, kcal e proteine',$('#obRoot').dataset.step==='target'&&/KG ENTRO/.test(tg)&&!!$('#obRoot svg[role=img]')&&/kcal al giorno/.test(tg)&&/MARCELLO/.test(tg));
w.__obNext();T('piano: settimana e riepilogo',$('#obRoot').dataset.step==='plan'&&$('#obRoot').querySelectorAll('.ob-wd.tr').length===4&&/IL TUO PIANO/.test(app().textContent));
// ── account per ultimo ──
w.__obToReg();T('modulo account già compilato e dati nascosti',D.getElementById('aW').value==='84'&&D.getElementById('aH').value==='178'&&D.getElementById('aA').value==='40'&&!!D.getElementById('obRegHead')&&D.getElementById('aW').closest('.g2').style.display==='none');
T('risposte salvate sul telefono',/"done":true/.test(w.localStorage.getItem('ft_ob_v1')||''));
w.__obRedo();T('"Rivedi le risposte" → torna al piano',$('#obRoot')&&$('#obRoot').dataset.step==='plan');
// ── dopo l'accesso il programma si crea da solo ──
w.AU.user='U';w.AU.profile={un:'u',ht:178,ag:40,sx:'m'};w.ST.p=null;w.ST.h=[{d:w.eval('currentDateStr'),w:84}];w.render();
T('primo accesso: "preparo il tuo piano"',/Preparo il tuo piano/.test(app().textContent));
w.__obFinish();const p=w.ST.p||{};
T('programma creato con le risposte',p.t==='cut'&&p.sessions===4&&p.loc==='home'&&p.diet==='vegetarian'&&p.intol.join()==='lactose'&&p.g<84&&p.s===84&&!!p.targetD&&JSON.stringify(p.trainDays)===JSON.stringify(w.__defTrainDows(4)),JSON.stringify(p));
T('nome nel profilo',w.AU.profile.fn==='Marcello');
T('risposte cancellate dal telefono',!w.localStorage.getItem('ft_ob_v1'));
T('data realistica (min 0,25 kg/sett, max 0,7% del peso)',(()=>{const wk=(new Date(p.targetD)-Date.now())/6048e5;const r=(84-p.g)/wk;return r>0.2&&r<=0.6;})());
// telefono conosciuto → login diretto
w.AU.user=null;w.OB.mode=null;w.AU.tab='login';w.render();T('telefono già usato: subito il login',!!D.getElementById('lP')&&!$('#obRoot'));
// account senza programma e senza risposte: le stesse domande (senza benvenuto)
w.AU.user='U';w.ST.p=null;w.render();T('account senza programma: domande dal primo passo',!!$('#obRoot')&&$('#obRoot').dataset.step==='goal');
w.ST.lang='en';w.render();T('EN',/WHY ARE YOU HERE/.test(app().textContent));w.ST.lang='it';
// ── Home ──
w.ST.p=P||p;w.AU.profile=PR||w.AU.profile;w.AU.user=U||'U';w.ST.tab='home';w.ST.sheet=null;w.ST.aWo=null;w.render();
const pill=D.getElementById('home-pill'),k=D.getElementById('home-kpi');
T('Home: riquadri sotto la card di oggi',!!pill&&!!k&&((pill.nextElementSibling&&pill.nextElementSibling.id==='coachMini'&&(pill.nextElementSibling.nextElementSibling===k||pill.nextElementSibling.nextElementSibling.id==='homeGoal'))||pill.nextElementSibling===k||(pill.nextElementSibling&&pill.nextElementSibling.id==='homeGoal'&&pill.nextElementSibling.nextElementSibling===k)));
T('Home: card grande di oggi',/class="home-hero"/.test(src)&&/__heroArt/.test(src));
T('serie: "già compilato con l\'ultima volta"',/Già compilato con l'ultima volta/.test(src));
console.log('feat102  ok='+ok+' fail='+fail);process.exit(fail?1:0);
