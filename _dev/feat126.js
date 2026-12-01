const fs=require('fs');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c,x)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n+(x!==undefined?' ['+x+']':''));};
T('versione S126+',+src.match(/build-SESSION(\d+)-BOOT/)[1]>=126);
const w=require('./harness_lib')(file);w.saveBg=()=>{};w.saveU=()=>Promise.resolve(true);const D=w.document;
try{w.localStorage.setItem('ft_news_seen_v','999');}catch(_){}
(async()=>{
w.ST.aWo=null;w.ST.sheet=null;w.__autoRestoreDone=true;w.ST.p.tipsOn=false;
for(const k of ['privacy','terms','med']){const h=w.__legalDoc(k);T('documento '+k+' presente',h.length>800);}
const pv=w.__legalDoc('privacy');T('informativa: art. 9, AI, trasferimenti, diritti, Garante',/9\.2\.a/.test(pv)&&/Anthropic/.test(pv)&&/Cloudflare/.test(pv)&&/Data Privacy Framework/.test(pv)&&/garanteprivacy/.test(pv)&&/16 anni/.test(pv));
// già accettato: niente schermata
w.ST.tab='home';w.render();T('consensi in regola: nessuna schermata',!D.getElementById('lgGate'));
// versione vecchia: schermata obbligatoria
w.ST.p.legal={v:'2020-01-01',at:'2020-01-01',health:true,terms:true};w.render();T('documenti aggiornati: schermata di accettazione',!!D.getElementById('lgGate'));
w.__legalAccept();T('senza spunte non accetta',w.ST.p.legal.v==='2020-01-01'&&D.querySelectorAll('#lgGate label.miss').length===3);
['gtAge','gtTerms','gtHealth'].forEach(i=>D.getElementById(i).checked=true);w.__legalAccept();
T('con le spunte salva prova del consenso',w.ST.p.legal.v===w.LEGAL_V&&w.ST.p.legal.health&&!!w.ST.p.legal.at);
w.render();T('schermata chiusa',!D.getElementById('lgGate'));
// lettore con scroll
w.__legalOpen('terms');const b=D.getElementById('lgBody');T('lettore aperto con corpo scorrevole',!!b&&/Termini|Terms/.test(D.getElementById('lgView').textContent));
T('scorre solo il testo (CSS)',/\.lg-bd\{[^}]*overflow-y:auto[^}]*min-height:0|\.lg-bd\{[^}]*min-height:0[^}]*overflow-y:auto/.test(D.getElementById('s126css').textContent));
w.__legalOpen('privacy');T('schede tra i documenti',/Informativa privacy|Privacy notice/.test(D.querySelector('#lgView .lg-ti').textContent));
w.__legalClose();T('lettore chiuso',!D.getElementById('lgView'));
// registrazione: spunte obbligatorie
w.AU.user=null;w.ST.p=w.ST.p;const box=D.createElement('div');box.innerHTML='<input id="aA" value="15"><div id="regMsg"></div><button onclick="doReg()">CREA</button>';D.getElementById('app').appendChild(box);
w.__postRender.forEach(f=>{try{f()}catch(_){}});T('registrazione: spunte prima di Crea account',!!D.getElementById('lgReg')&&!!D.getElementById('rgHealth'));
let called=0;const msgs=[];w.setMsg=(m)=>msgs.push(m);
w.doReg();T('senza spunte non registra',msgs.length===1&&!w.localStorage.getItem('ft_legal_pending'));
['rgAge','rgTerms','rgHealth'].forEach(i=>D.getElementById(i).checked=true);w.doReg();T('sotto i 16 anni non registra',/16/.test(msgs[msgs.length-1])&&!w.localStorage.getItem('ft_legal_pending'));
// consenso AI al primo uso
w.ST.p.legal.ai=false;w.confirm=()=>false;let rej=false;try{await w.fetch(w.AI_PROXY_URL,{method:'POST'});}catch(e){rej=/consent/.test(e.message);}
T('AI: senza consenso non parte la richiesta',rej);
w.confirm=()=>true;try{await w.fetch(w.AI_PROXY_URL,{method:'POST'}).catch(()=>{});}catch(_){}T('AI: consenso registrato al primo uso',w.ST.p.legal.ai===true&&!!w.ST.p.legal.aiAt);
w.__aiRevoke();T('AI: consenso revocabile',w.ST.p.legal.ai===false);w.__legalClose();
console.log('feat126  ok='+ok+' fail='+fail);process.exit(fail?1:0);
})();
