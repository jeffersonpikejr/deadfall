#!/usr/bin/env node
// Writes sprites as one 3D Builds assembly, set out in rows, so the models can be opened, turned and changed there.
// node art/assembly.mjs OUT_DIR NAME WIDTH SCENE/SPRITE[:FRAME] ...     NAME.asm.txt, rows up to WIDTH mm long, plus every part file it uses.
// A resized or recolored copy becomes a small part of its own that imports the original, so nothing is left out. Build the meshes first: they give the sizes.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath,pathToFileURL} from 'node:url'; import {M4,figureInstances} from './rig.js';
const ART=path.dirname(fileURLToPath(import.meta.url)), [out,asm,width,...specs]=process.argv.slice(2);
const files={}; for(const g of fs.readdirSync(path.join(ART,'models'))) for(const f of fs.readdirSync(path.join(ART,'models',g))) files[f.replace('.part.txt','')]=path.join(ART,'models',g,f);
const box={}, bounds=m=>{ if(box[m]) return box[m]; const b=fs.readFileSync(path.join(ART,'mesh',m+'.stl')), lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; for(let i=0,n=b.readUInt32LE(80);i<n;i++) for(let v=0;v<9;v++){ const x=b.readFloatLE(84+i*50+12+v*4), k=v%3; if(x<lo[k]) lo[k]=x; if(x>hi[k]) hi[k]=x; } return box[m]=[lo,hi]; };
fs.mkdirSync(out,{recursive:true});
const n=v=>+(+v).toFixed(4), v3=a=>`[${a.map(n).join(', ')}]`, SEAT='  frame joint_origin = place(origin: [0, 0, 0], z: [0, 0, 1])\n}\n', src=m=>fs.readFileSync(files[m],'utf8').trimEnd();
const read=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}, MAP=path.join(out,'..',path.basename(out)+'.variants.json'), made=read(MAP);   // which file holds which color and size of a part
function variant(m,c,sc){   // the first color of a part at full size is the part itself
  const key=[m,c,sc.join('_')].join('|'); if(made[key]) return made[key]; const plain=sc.every(v=>Math.abs(v-1)<.005), base=made['base|'+m];
  const t=src(m), title=t.match(/part "([^"]*)"/)[1], paint=s=>c?s.replace(/color "#[0-9a-fA-F]+"/,`color "${c}"`):s;
  if(!base){ made['base|'+m]=m; fs.writeFileSync(path.join(out,m+'.part.txt'),(plain?paint(t):t).slice(0,(plain?paint(t):t).lastIndexOf('}'))+SEAT); if(plain) return made[key]=m; }
  let k=2; while(Object.values(made).includes(`${m}_v${k}`)) k++; const id=`${m}_v${k}`, even=sc.every(v=>Math.abs(v-sc[0])<.005), sculpt=/sculpt\(/.test(t), near=Math.max(...sc)/Math.min(...sc)<1.3;
  const s=even?String(n(sc[0])):sculpt&&near?String(n(Math.cbrt(sc[0]*sc[1]*sc[2]))):v3(sc); let from=`${m}.part`;   // a sculpted part can't be stretched unevenly: a slight stretch is evened out,
  if(!even&&sculpt&&!near){ const b=Buffer.from(fs.readFileSync(path.join(ART,'mesh',m+'.stl'))); for(let i=0,q=b.readUInt32LE(80);i<q;i++) for(let v=0;v<12;v++){ const o=84+i*50+v*4, k=v%3; b.writeFloatLE(v<3?0:b.readFloatLE(o)*sc[k],o); } from=`${id}.stl`; fs.writeFileSync(path.join(out,from+'.txt'),b.toString('base64')); }   // and a strong one imports its mesh
  fs.writeFileSync(path.join(out,id+'.part.txt'),`partdown 2\npart "${title}, ${plain?'another color':'another size'}" {\n  material "PLA"\n  made by print\n  color "${c||(t.match(/color "(#[0-9a-fA-F]+)"/)||[])[1]||'#888888'}"\n  body = import("${from}"${plain||from.endsWith('.stl')?'':`, scale: ${s}`})\n${SEAT}`); return made[key]=id; }
const L=['partdown 2',`assembly "${asm}" {`], used={}; let X0=0, Y0=0, deep=0, k=0; const GAP=22;
for(const spec of specs){ const [scene,q]=spec.split('/'), [name,fi=0]=q.split(':'), sp=[].concat((await import(pathToFileURL(path.join(ART,'scenes',scene+'.mjs')))).default).flatMap(j=>j.sprites).find(s=>s.name===name); if(!sp) throw new Error('No sprite '+spec);
  const fr={...sp.frames[+fi],show:null}, list=sp.type==='figure'?figureInstances(sp.figure,fr).filter(p=>!p.hide&&!p.hidden):(fr.parts||sp.parts).filter(p=>!p.hide).map(p=>({...p,M:M4.place(p.at,p.rot,p.mir,p.sc)}));
  const lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; for(const {m,M} of list){ const [a,b]=bounds(m); for(let c=0;c<8;c++){ const v=[c&1?b[0]:a[0],c&2?b[1]:a[1],c&4?b[2]:a[2]]; for(let i=0;i<3;i++){ const w=M[i]*v[0]+M[4+i]*v[1]+M[8+i]*v[2]+M[12+i]; lo[i]=Math.min(lo[i],w); hi[i]=Math.max(hi[i],w); } } }
  if(X0&&X0+hi[0]-lo[0]>+width){ X0=0; Y0-=deep+GAP; deep=0; } const D=[X0-lo[0],Y0-hi[1],0]; X0+=hi[0]-lo[0]+GAP; deep=Math.max(deep,hi[1]-lo[1]);
  for(const p of list){ const M=p.M, ax=[0,4,8].map(i=>[M[i],M[i+1],M[i+2]]), sc=ax.map(a=>Math.hypot(...a)), [X,Y,Z]=ax.map((a,i)=>a.map(v=>v/sc[i]));
    const mir=X[0]*(Y[1]*Z[2]-Y[2]*Z[1])-X[1]*(Y[0]*Z[2]-Y[2]*Z[0])+X[2]*(Y[0]*Z[1]-Y[1]*Z[0])<0, stem=(name.replace(/^(furn|cont|item|fx|scat)\./,'').replace(/\.(w|torso|x)$/,'')+'_'+p.m.replace(/^[a-z]_/,'')).replace(/\W/g,'_').toLowerCase(), id=stem+(used[stem]=(used[stem]||0)+1), file=variant(p.m,p.c,sc); k++;
    L.push(`  use ${id} = part("${file}.part"${mir?', mirror: yz':''})`,`  frame at_${id} = place(origin: ${v3([M[12]+D[0],M[13]+D[1],M[14]])}, z: ${v3(Z)}, x: ${v3(mir?X.map(v=>-v):X)})`,`  joint hold_${id} = fixed(at_${id}, ${id}.joint_origin, same_way: true)`); } }
L.push('}',''); fs.writeFileSync(path.join(out,asm+'.asm.txt'),L.join('\n')); console.log(`${asm}.asm.txt: ${specs.length} sprites, ${k} placed parts, ${fs.readdirSync(out).filter(f=>f.endsWith('.part.txt')).length} part files`);
fs.writeFileSync(MAP,JSON.stringify(made));
