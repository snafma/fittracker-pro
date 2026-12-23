// S160: avvio con rete ferma → copia salvata entro 3 s
const fs=require('fs'),path=require('path'),vm=require('vm');const file=process.argv[2]||'Index-SORGENTE.html';const src=fs.readFileSync(file,'utf8');let ok=0,fail=0;
const T=(n,c)=>{c?ok++:fail++;console.log((c?'✓':'✗ FAIL')+' '+n);};
T('font non bloccanti',/fonts\.googleapis\.com\/css2[^>]*media="?print/.test(src));
const run=async(net,has)=>{const H={},puts=[];const R=(t)=>({ok:true,status:200,t,headers:{get:()=>'text/html'},clone(){return this;},arrayBuffer:async()=>t});
 const c={self:{addEventListener:(k,f)=>H[k]=f,location:{origin:'https://a.it'},skipWaiting(){},clients:{claim(){}}},caches:{match:async()=>has?R('copia'):undefined,open:async()=>({put:async(q,r)=>puts.push(r)}),keys:async()=>[]},
 fetch:()=>net==='hang'?new Promise(()=>{}):net==='503'?Promise.resolve({ok:false,status:503,t:'err'}):net==='off'?Promise.reject(new Error('x')):Promise.resolve(R('nuova')),
 Response:function(t){this.t=t;},URL,Promise,Error,console:{log(){}},setTimeout:(f,ms)=>setTimeout(f,ms/100)};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8'),c);let out;H.fetch({request:{method:'GET',url:'https://a.it/',mode:'navigate'},respondWith:p=>out=p,waitUntil(){}});const r=await out;return{t:r.t,puts:puts.length};};
(async()=>{let r=await run('ok',true);T('rete buona: versione nuova, salvata',r.t==='nuova'&&r.puts===1);
 T('rete ferma: copia salvata',(await run('hang',true)).t==='copia');r=await run('503',true);T('errore del server: copia salvata, errore non salvato',r.t==='copia'&&r.puts===0);
 T('offline: copia salvata',(await run('off',true)).t==='copia');T('offline senza copia: avviso',/Offline/.test((await run('off',false)).t));T('primo avvio: dalla rete',(await run('ok',false)).t==='nuova');
 const sw=fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8');T('file grandi: copia fatta subito',!/then\(c => c\.put\(req, fresh\.clone/.test(sw)&&/food_db\.js', 'body_svg/.test(sw));
 const w=require('./harness_lib')(file);w.AU.user=null;w.AU.loadingData=false;w.AU.loggingIn=false;w.__authSettled=false;const D=w.document;
 w.localStorage.removeItem('ft_auth_hint_v1');w.localStorage.setItem('firebase:authUser:K:[DEFAULT]','{"uid":"U"}');w.render();T('sessione salvata: attesa, non il login',!!D.querySelector('#app .s86-splash'));
 w.localStorage.removeItem('firebase:authUser:K:[DEFAULT]');w.render();T('nessuna sessione: login',!D.querySelector('#app .s86-splash'));
 console.log('feat160  ok='+ok+' fail='+fail);process.exit(fail?1:0);})();
