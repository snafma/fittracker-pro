// genera body_svg.js dai dati MIT di react-native-body-highlighter
const fs=require('fs'),P=process.argv[2],out=process.argv[3];
const load=(f)=>{const m={exports:{}};new Function('exports','module',fs.readFileSync(P+'/dist/assets/'+f+'.js','utf8'))(m.exports,m);return Object.values(m.exports)[0];};
const parts=(arr)=>{const o={};arr.forEach(x=>{const p=x.path||{};const a=[].concat(p.left||[],p.right||[],p.common||[]);if(a.length)o[x.slug]=(o[x.slug]||[]).concat(a);});return o;};
const wrap=(f)=>{const s=fs.readFileSync(P+'/dist/components/'+f+'.js','utf8');const vb=[...s.matchAll(/side === "front" \? "([^"]+)" : "([^"]+)"/g)][0];const fr=s.match(/side === "front" && \(<[^>]*? d="([^"]+)"/);const bk=s.match(/side === "back" && \(<[^>]*? d="([^"]+)"/);return {vb:[vb[1],vb[2]],o:[fr[1],bk[1]]};};
const M=wrap('SvgMaleWrapper'),F=wrap('SvgFemaleWrapper');
const B={m:{front:{vb:M.vb[0],o:M.o[0],p:parts(load('bodyFront'))},back:{vb:M.vb[1],o:M.o[1],p:parts(load('bodyBack'))}},f:{front:{vb:F.vb[0],o:F.o[0],p:parts(load('bodyFemaleFront'))},back:{vb:F.vb[1],o:F.o[1],p:parts(load('bodyFemaleBack'))}}};
const BB=process.argv[4]?JSON.parse(fs.readFileSync(process.argv[4],'utf8')):null;
if(BB)for(const sx of ['m','f'])for(const side of ['front','back']){const o=BB[sx+side];B[sx][side].b={};['_o','abs','obliques','chest','gluteal','lower-back'].forEach(k=>o[k]&&(B[sx][side].b[k==='_o'?'o':k]=o[k]));}
const JJ=process.argv[5]?JSON.parse(fs.readFileSync(process.argv[5],'utf8')):null;
if(JJ)for(const sx of ['m','f'])B[sx].front.j=JJ[sx];
const lic=fs.readFileSync(P+'/LICENSE','utf8').trim().split('\n').map(l=>'// '+l).join('\n');
fs.writeFileSync(out,`// FitTracker PRO — figure del corpo (uomo/donna, fronte/retro) per mappe muscolari.\n// Dati vettoriali da react-native-body-highlighter v3.2.0 (https://github.com/HichamELBSI/react-native-body-highlighter), licenza MIT:\n${lic}\nwindow.BODY_SVG=${JSON.stringify(B)};\n`);
console.log(Object.keys(B.m.front.p).join(','),fs.statSync(out).size);
