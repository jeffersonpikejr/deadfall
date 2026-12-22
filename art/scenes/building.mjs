// Walls, doors, windows, boards, floors and ground.
// Floors and ground are seamless sheets several tiles wide, in two frames: 0 plain, 1 the same surface with something
// different confined to each tile (a crack, a stain, a clump). The game picks a frame per tile, so nothing repeats visibly.
const h=(i,j,k=0)=>{ let n=(i*374761393+j*668265263+k*1274126177)|0; n=(n^(n>>>13))*1274126177|0; return ((n^(n>>>16))>>>0)/4294967296; };
const hex=(c,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(c.slice(i,i+2),16)*f))).toString(16).padStart(2,'0')).join('');
const S=.25, TILE=128;
// a sheet n tiles wide; the cell runs 8 px past it on the right and below, which the baker fades into the far side
const sheet=(name,n,frames,o={})=>({name,s:S,cell:[n*32+8,n*32+8],org:[0,0],wrap:[n*32,n*32,8],outline:0,ink:.5,expo:.30,sat:.66,...o,frames:frames.map(parts=>({parts}))});
// a grid of n x n cells of w x d mm, period p x q, plus one spare row and column so that the edges match
const grid=(cols,rows,w,d,f)=>{ const a=[]; for(let j=-1;j<=rows;j++) for(let i=-1;i<=cols;i++){ const r=f((i+cols)%cols,(j+rows)%rows,i,j); if(r) for(const p of Array.isArray(r)?r:[r]) a.push({...p,at:[(i+.5)*w+(p.at?p.at[0]:0),-(j+.5)*d+(p.at?p.at[1]:0),p.at?p.at[2]||0:0]}); } return a; };
const bed=(c,c2,pat,o={})=>[{m:'b_ground',c,c2,pat,grime:.35,at:[272,-272,0],sc:[1.3,1.3,1],seed:3.1,...o}];   // one piece, larger than the sheet, so it has no joins
const flat=(c,o={})=>({m:'b_ground',c,grime:.3,at:[130,-130,-6],sc:[1.6,1.6,1],...o});
// n tufts at repeating places over a sheet of t tiles
const strew=(m,n,t,k,f)=>{ const L=t*TILE, a=[]; for(let i=0;i<n;i++){ const x=h(i,k)*L, y=h(i,k,1)*L, p=f(i); for(const dx of [0,L]) for(const dy of [0,L]) if(x+dx-L<60&&y+dy-L<60) a.push({m,...p,at:[x+dx,-(y+dy),p.z||0],rot:[0,0,h(i,k,2)*360]}); } return a; };
// one feature near the middle of each tile of a t x t sheet
const per=(t,k,f)=>{ const a=[]; for(let j=0;j<t;j++) for(let i=0;i<t;i++) for(const p of [].concat(f(i,j,h(i,j,k))||[])) a.push({...p,at:[(i+.5)*TILE+(p.at?p.at[0]:0),-(j+.5)*TILE+(p.at?p.at[1]:0),p.at?p.at[2]||0:0]}); return a; };

const GRASS=['#5c6e42','#66784a','#586a44','#707a4c','#4f6340'];
const grass=[...bed('#4c5a38','#5f6c42','leaf'),...strew('b_tuft',300,4,5,i=>({c:GRASS[i%5],sc:.8+h(i,9)*.7}))];
const grassAlt=[...grass,...per(4,7,(i,j,r)=>r<.3?[{m:'b_patch',c:'#6a5a40',c2:'#54462f',pat:'leaf',at:[0,0,-1],sc:[1,1.2,1]},{m:'b_pebble',c:'#8a8272',at:[14,8,1]},{m:'b_pebble',c:'#7c7566',at:[-20,-6,1],sc:.7}]
  :r<.6?[0,1,2,3,4].map(k=>({m:'b_pebble',c:['#c9bd7a','#b48ab8','#d0cdb8'][(i+j)%3],at:[h(k,i,j)*80-40,h(k,j,i)*80-40,9],sc:.5}))
  :[0,1,2,3,4,5].map(k=>({m:'b_tuft',c:GRASS[(k+1)%5],at:[h(k,i,j)*50-25,h(k,j,i)*50-25,2],rot:[0,0,k*61],sc:1.7})))];
const road=[...bed('#4b4b50','#3e3e43','plain',{grime:.5})];
const worn=per(4,3,(i,j,r)=>r<.4?{m:'b_crack',c:'#232326',at:[0,0,2.6],rot:[0,0,r*900]}:r<.65?{m:'b_patch',c:'#39393e',at:[0,0,1],rot:[0,0,r*500]}:r<.85?[{m:'b_crack',c:'#232326',at:[-14,18,2.6],rot:[0,0,r*700],sc:.8},{m:'b_crack',c:'#232326',at:[16,-18,2.6],rot:[0,0,r*300],sc:.7},{m:'b_tuft',c:'#66734a',at:[6,-6,1],sc:.9}]:[0,1,2,3].map(k=>({m:'b_pebble',c:'#66666a',at:[h(k,i,j)*80-40,h(k,j,i)*80-40,1],sc:.6}))), roadAlt=[...road,...worn];
const lot=bed('#57575c','#494950','plain',{grime:.5});
const paver=(alt)=>[...grid(2,2,TILE,TILE,(i,j)=>({m:alt&&(i+j)%2===0?'b_paver_cracked':'b_paver',c:hex('#85857f',.94+h(i,j,4)*.12),grime:.5,rot:[0,0,((i+j*2)%4)*90],seed:i+j*2})),flat('#4a4a40',{at:[130,-130,-3]}),...(alt?per(2,2,(i,j)=>(i+j)%2===0?[{m:'b_tuft',c:'#66734a',at:[-6,-8,8],sc:.9},{m:'b_tuft',c:'#5c6a42',at:[4,30,8],sc:.7}]:[{m:'b_patch',c:'#6e6e68',at:[6,-4,8.6],sc:[.8,.8,.7]}]):[])];
const path=[...bed('#84765c','#6c6049','cloth',{grime:.6}),...strew('b_pebble',70,4,8,i=>({c:['#9c9078','#7f745e','#a89c84'][i%3],sc:.5+h(i,2)*.7,z:-1}))];
const pathAlt=[...path,...per(4,9,(i,j,r)=>r<.5?[0,1,2,3,4].map(k=>({m:'b_pebble',c:'#8f856f',at:[h(k,i,j)*70-35,h(k,j,i)*70-35,0],sc:.8+h(k,j)*1})):[{m:'b_tuft',c:'#6a7446',at:[-18,10,0]},{m:'b_tuft',c:'#74784a',at:[22,-16,0],sc:.8}])];
const field=(v,alt)=>{ const a=[flat('#5a4833',{at:[130,-130,-8]})]; for(let k=-1;k<9;k++){ const y=(k+.5)*32, c=hex('#735c40',.94+h((k+8)%8,1)*.12); for(let q=0;q<2;q++) a.push(v?{m:'b_furrow',c,c2:'#5c4932',pat:'leaf',at:[y,-q*256-TILE,0],rot:[0,0,90],seed:(k+8)%8}:{m:'b_furrow',c,c2:'#5c4932',pat:'leaf',at:[q*256+TILE,-y,0],seed:(k+8)%8});
    for(let q=-1;q<10;q++){ const r=h((k+8)%8,(q+8)%8,6); if(r<(alt?.45:.12)) continue; const u=(q+.5)*32; a.push({m:'b_sprout',c:r<.4?'#8f8748':['#6d8240','#5f7639','#7a8c48'][(q+k+18)%3],at:v?[y,-u,11]:[u,-y,11],rot:[0,0,r*360],sc:.8+r*.5}); } } return a; };
const boardsF=(v,cs,alt)=>{ const a=[]; for(let r=-1;r<9;r++) for(let q=-1;q<3;q++){ const R=(r+8)%8, Q=(q+2)%2, off=[0,47,86,22][R%4], u=q*TILE+off+64-TILE*0, w=(r+.5)*32, f=(.88+h(R,Q,3)*.24)*(alt?.94:1); const p={m:'b_plank',c:hex(cs[0],f),c2:hex(cs[1],f),pat:'wood',grime:alt?.8:.45,seed:R*3+Q}; a.push(v?{...p,at:[w,-u,0],rot:[0,0,90]}:{...p,at:[u,-w,0]}); } a.push(flat('#2a2018',{at:[130,-130,-6]})); return a; };
const tiles=(c1,c2,alt)=>[...grid(4,4,64,64,(i,j)=>{ const r=h(i,j,alt?8:2); if(alt&&r<.12) return null; return {m:alt&&r<.42?'b_tile_cracked':'b_tile',c:hex((i+j)%2?c1:c2,.94+h(i,j,3)*.1),gloss:.35,grime:.6,rot:[0,0,((i*3+j)%4)*90],seed:i+j*4}; }),flat('#5c5a52',{at:[130,-130,-3]})];
const lino=alt=>[...grid(2,2,TILE,TILE,(i,j)=>({m:alt&&(i+j)%2?'b_tile_cracked':'b_tile',c:hex('#a59d84',.96+h(i,j,3)*.08),gloss:.25,grime:.75,sc:[2.07,2.07,1],seed:i+j*2})),flat('#5c5648',{at:[130,-130,-3]})];
const slab=alt=>[...grid(2,2,TILE,TILE,(i,j)=>({m:'b_paver',c:hex('#77776f',.96+h(i,j,3)*.08),grime:.7,at:[0,0,-6],sc:[1.012,1.012,1],seed:i+j*2})),flat('#4c4c46',{at:[130,-130,-7]}),...(alt?per(2,4,(i,j)=>(i+j)%2?{m:'b_crack',c:'#34342f',at:[0,0,5],rot:[0,0,40+i*90]}:{m:'b_patch',c:'#66655e',at:[0,0,3],rot:[0,0,j*90]}):[])];
const carpet=c=>[...bed(c,hex(c,.72),'cloth',{grime:.55,sc:[1.3,1.3,.4]})];

// ---- walls: 2 x 2 tile sheets of the top; the game shades the south face and the rims
const brick=c=>[...grid(4,8,64,32,(i,j)=>({m:'b_brick',c:hex(c,.86+h(i,j,3)*.28),grime:.4,sc:[2.1,2.2,1],at:[j%2?16:-16,0,0],seed:i*3+j})),flat('#8a8074',{at:[130,-130,3]})];
const block=c=>[...grid(4,8,64,32,(i,j)=>({m:'b_block',c:hex(c,.92+h(i,j,3)*.14),grime:.45,at:[j%2?16:-16,0,0],seed:i+j*2})),flat('#66686a',{at:[130,-130,4]})];
const cast=c=>[...grid(2,2,TILE,TILE,(i,j)=>({m:'b_paver',c:hex(c,.97+h(i,j,3)*.06),grime:.55,sc:[1.015,1.015,1],seed:i+j*2})),flat(c,{at:[130,-130,3]})];
const stucco=c=>bed(c,hex(c,.85),'plain',{grime:.4});
const tin=c=>[0,1,2].flatMap(i=>[0,1,2,3,4].map(j=>({m:'b_corrugated',c,pat:'paint',rust:.42,gloss:.4,metal:.35,grime:.5,at:[i*TILE+64,-j*64-32,0],seed:(i%2)+(j%4)*2})));
const WALLS=[brick('#94584a'),block('#92959a'),cast('#83837d'),boardsF(0,['#6a5238','#4c3a28']),stucco('#a5916c'),stucco('#b0aa9a'),tin('#7a868d'),stucco('#7f7868')];

// ---- openings. The wall's front edge is at y -64; its top reaches the back edge of the tile, so everything stands around y -18.
const DOOR='#8d6a42', leafC={c:DOOR,c2:'#6b4e2e',pat:'wood',grime:.4}, Y=-18;
// Seen end on (v), the opening is kept low, or its height would hide the wall tile behind it.
const LOW=.38, jambs=v=>v?[52,-59].map(y=>({m:'b_jamb',c:'#a39a84',grime:.4,at:[0,y,0],rot:[0,0,90],sc:[.8,2.6,LOW]})):[-58,58].map(x=>({m:'b_jamb',c:'#a39a84',grime:.4,at:[x,Y,0],sc:[1,2,1]}));
const leaf=(at,rz,sc)=>[{m:'b_door',...leafC,at,rot:[0,0,rz],sc},{m:'b_knob',c:'#c9ae62',metal:.6,gloss:.7,at,rot:[0,0,rz],sc}];
const hv=(name,frames,o={})=>({name,s:S,cell:[64,84],expo:.44,...o,frames:frames.map(parts=>({parts}))});
const frame=(v,glass)=>{ const p=[{m:'b_winwall',c:v?'#5e594c':'#8f8876',grime:.5,sc:[1,1.5,1]},{m:'b_winframe',c:v?'#a8a292':'#d6d1c0',grime:.4,sc:[1,1.35,1]},glass?{m:'b_winglass',c:'#7fb0c2',gloss:.95,grime:.2,sc:[1,14,1.02]}:{m:'b_winbroken',c:'#a9cfd9',gloss:.95,sc:[1,3,1]}];
  return [...p.map(q=>({...q,at:[0,v?-6:Y,0],rot:[0,0,v?90:0],sc:v?[q.sc[0]*.92,q.sc[1]*1.5,q.sc[2]*.45]:q.sc})),...jambs(v),...(glass?[]:[{m:'b_shards',c:'#a9cfd9',gloss:.95,noshadow:true,at:v?[34,-6,1]:[0,-54,1],rot:[0,0,v?80:10],sc:.72}])]; };
const board=(rz,k)=>[{m:'b_board',c:['#a5855a','#94764e','#b09064'][k],c2:'#6d5434',pat:'wood',grime:.4,rot:[0,0,rz],seed:k*4},{m:'b_nailhead',c:'#c4c8cc',metal:.8,gloss:.6,rot:[0,0,rz]}];
const spill=(m,rz,c='#6e1a1a')=>[{m,c,c2:'#431012',pat:'skin',gloss:.5,at:[0,0,-.3],rot:[0,0,rz],sc:[1,1,.35],noshadow:true},{m:'b_drops',c,gloss:.5,at:[0,0,-.3],rot:[0,0,rz*2+30],noshadow:true}];
const curb=(x,y,rz)=>[-1,0,1,2].map(i=>({m:'b_curb',c:hex('#90908a',.94+h(i&1,3)*.1),grime:.5,at:rz?[x,i*64-32,0]:[i*64-32,y,0],rot:[0,0,rz],seed:i&1}));
const bank=(dx,dy)=>{ const a=[]; for(let i=-4;i<=4;i++){ const u=i*16, w=56+h((i+8)%8,dx+3,dy+3)*9, at=[dx?dx*w:u,dy?dy*w:u,0]; a.push({m:'b_pebble',c:['#8b8068','#756b56','#979078'][(i+9)%3],at,sc:1.3+h((i+8)%8,2)*.9,rot:[0,0,i*50]}); if(i%2) a.push({m:'b_tuft',c:'#66734a',at:[at[0]+dx*6,at[1]+dy*6,2],sc:1.1,rot:[0,0,i*70]}); } return a; };

export default [{name:'building',width:1240,q:.8,sprites:[
  sheet('g.grass',4,[grass,grassAlt],{psize:13,expo:.27,sat:.6}), sheet('g.road',4,[road,roadAlt],{expo:.33}), sheet('g.lot',4,[lot,[...lot,...worn]],{expo:.36}), sheet('g.path',4,[path,pathAlt],{psize:13,expo:.31,sat:.6}),
  sheet('g.side',2,[paver(0),paver(1)]), sheet('g.field',2,[field(0,0),field(0,1),field(1,0),field(1,1)],{psize:9,expo:.29,sat:.6}), sheet('g.bridge',2,[boardsF(0,['#8a7050','#66513a']),boardsF(1,['#8a7050','#66513a'])]),
  sheet('g.water',4,[bed('#33525c','#29444e','plain',{m:'b_water',gloss:.55,grime:0})],{expo:.24,sat:.7}),
  sheet('f.wood',2,[boardsF(0,['#92754f','#6e5638']),[...boardsF(0,['#92754f','#6e5638'],1),...per(2,6,(i,j,k)=>[{m:'b_crack',c:'#3a2a1a',at:[k*30-15,h(j,i,7)*30-15,6],rot:[0,0,(k-.5)*50],sc:[.7,.35,.5]},{m:'b_splinter',c:'#b08c5c',pat:'wood',at:[h(i,j,8)*50-25,h(j,i,9)*50-25,6],rot:[0,0,k*60-30],sc:.7}])]]), sheet('f.tile',2,[tiles('#b4bab6','#8d9898',0),tiles('#b4bab6','#8d9898',1)]), sheet('f.conc',2,[slab(0),slab(1)]),
  sheet('f.carpet',2,['#7c4e4c','#4c6e6a','#665e84','#80704e'].map(carpet)), sheet('f.lino',2,[lino(0),lino(1)]),
  sheet('wall',2,WALLS,{expo:.40,sat:.72}),
  hv('door',[[...jambs(0),...leaf([0,Y,0],0,[1.0,2,1])],[...jambs(1),...leaf([0,-8,0],90,[.94,2.2,LOW])],[...jambs(0),...leaf([-46,14,0],-84,[.86,1.3,1])],[...jambs(1),...leaf([10,38,0],6,[.86,1.3,LOW])]]),
  hv('doorx',[[...jambs(0),{m:'b_splinter',...leafC,at:[0,-20,0]}],[...jambs(1),{m:'b_splinter',...leafC,at:[0,0,0],rot:[0,0,80]}]]),
  hv('win',[frame(0,1),frame(1,1)]), hv('winx',[frame(0,0),frame(1,0)]),
  {name:'board',s:S,cell:[44,44],ground:true,frames:[[6,0],[-6,1],[3,2],[96,0],[84,1],[93,2]].map(([r,k])=>({parts:board(r,k)}))},
  {name:'curb',expo:.36,sat:.66,s:S,cell:[32,32],raw:true,outline:0,ground:true,frames:[[0,57,0],[0,-57,0],[-57,0,90],[57,0,90]].map(a=>({parts:curb(...a)}))},
  {name:'bank',expo:.34,sat:.6,s:S,cell:[32,32],raw:true,outline:.8,frames:[[0,1],[0,-1],[-1,0],[1,0]].map(a=>({parts:bank(...a)}))},
  {name:'blood',s:S,cell:[40,40],outline:0,expo:.42,frames:[['b_splat_a',0],['b_splat_b',0],['b_splat_c',0],['b_splat_a',140],['b_splat_b',200]].map(([m,r])=>({parts:spill(m,r)}))},
  {name:'manhole',expo:.36,s:S,cell:[32,32],ground:true,frames:[{parts:[{m:'b_manhole',c:'#5e6166',metal:.5,gloss:.4,grime:.6,sc:[1.1,1.1,1]}]}]}
]}];
