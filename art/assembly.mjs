#!/usr/bin/env node
// Writes sprites as 3D Builds assemblies, so the models can be opened, turned and changed there.
// node art/assembly.mjs OUT_DIR SCENE SPRITE[:FRAME][=NAME] ...     One NAME.asm.txt each, plus every part file they use.
// A resized or recolored copy becomes a small part of its own that imports the original, so nothing is left out.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath,pathToFileURL} from 'node:url'; import {M4,figureInstances} from './rig.js';
const ART=path.dirname(fileURLToPath(import.meta.url)), [out,scene,...specs]=process.argv.slice(2);
const sprites=[].concat((await import(pathToFileURL(path.join(ART,'scenes',scene+'.mjs')))).default).flatMap(j=>j.sprites);
const files={}; for(const g of fs.readdirSync(path.join(ART,'models'))) for(const f of fs.readdirSync(path.join(ART,'models',g))) files[f.replace('.part.txt','')]=path.join(ART,'models',g,f);
fs.mkdirSync(out,{recursive:true});
const n=v=>+(+v).toFixed(4), v3=a=>`[${a.map(n).join(', ')}]`, SEAT='  frame joint_origin = place(origin: [0, 0, 0], z: [0, 0, 1])\n}\n', src=m=>fs.readFileSync(files[m],'utf8').trimEnd();
const read=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}, MAP=path.join(out,'.variants.json'), made=read(MAP);   // which file holds which color and size of a part
function variant(m,c,sc){   // the first color of a part at full size is the part itself
  const key=[m,c,sc.join('_')].join('|'); if(made[key]) return made[key]; const plain=sc.every(v=>Math.abs(v-1)<.005), base=made['base|'+m];
  const t=src(m), title=t.match(/part "([^"]*)"/)[1], paint=s=>c?s.replace(/color "#[0-9a-fA-F]+"/,`color "${c}"`):s;
  if(!base){ made['base|'+m]=m; fs.writeFileSync(path.join(out,m+'.part.txt'),(plain?paint(t):t).slice(0,(plain?paint(t):t).lastIndexOf('}'))+SEAT); if(plain) return made[key]=m; }
  let k=2; while(Object.values(made).includes(`${m}_v${k}`)) k++; const id=`${m}_v${k}`, s=sc.every(v=>Math.abs(v-sc[0])<.005)?String(n(sc[0])):v3(sc);
  fs.writeFileSync(path.join(out,id+'.part.txt'),`partdown 2\npart "${title}, ${plain?'another color':'another size'}" {\n  material "PLA"\n  made by print\n  color "${c||(t.match(/color "(#[0-9a-fA-F]+)"/)||[])[1]||'#888888'}"\n  body = import("${m}.part"${plain?'':`, scale: ${s}`})\n${SEAT}`); return made[key]=id; }
for(const spec of specs){ const [q,as]=spec.split('='), [name,fi=0]=q.split(':'), sp=sprites.find(s=>s.name===name); if(!sp) throw new Error('No sprite '+name);
  const fr=sp.frames[+fi], list=sp.type==='figure'?figureInstances(sp.figure,fr).filter(p=>!p.hide):(fr.parts||sp.parts).filter(p=>!p.hide).map(p=>({...p,M:M4.place(p.at,p.rot,p.mir,p.sc)}));
  const L=['partdown 2',`assembly "${name}" {`]; let k=0;
  for(const p of list){ const M=p.M, ax=[0,4,8].map(i=>[M[i],M[i+1],M[i+2]]), sc=ax.map(a=>Math.hypot(...a)), [X,Y,Z]=ax.map((a,i)=>a.map(v=>v/sc[i]));
    const mir=X[0]*(Y[1]*Z[2]-Y[2]*Z[1])-X[1]*(Y[0]*Z[2]-Y[2]*Z[0])+X[2]*(Y[0]*Z[1]-Y[1]*Z[0])<0, id='p'+(++k), file=variant(p.m,p.c,sc);
    L.push(`  use ${id} = part("${file}.part"${mir?', mirror: yz':''})`,`  frame at_${id} = place(origin: ${v3([M[12],M[13],M[14]])}, z: ${v3(Z)}, x: ${v3(mir?X.map(v=>-v):X)})`,`  joint hold_${id} = fixed(at_${id}, ${id}.joint_origin, same_way: true)`); }
  L.push('}',''); const f=path.join(out,(as||name.replace(/\W/g,'_'))+'.asm.txt'); fs.writeFileSync(f,L.join('\n')); console.log(`${path.basename(f)}: ${k} parts`); }
fs.writeFileSync(MAP,JSON.stringify(made));
