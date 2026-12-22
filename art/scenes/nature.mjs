// Plants and outdoor things. One tile is 128 mm. Crowns are built here from a few leaf clumps, in layers from dark to light.
const rng=s=>()=>{ s|=0; s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), mix=(a,b,t)=>{ a=hx(a); b=hx(b); return '#'+a.map((v,i)=>Math.max(0,Math.min(255,Math.round(v+(b[i]-v)*t))).toString(16).padStart(2,'0')).join(''); };
const S={s:.25,ground:true}, frames=(...f)=>({frames:f.map(parts=>({parts}))});
const scale=(k,l)=>l.map(p=>({...p,at:(p.at||[0,0,0]).map(v=>v*k),sc:Array.isArray(p.sc)?p.sc.map(v=>v*k):(p.sc||1)*k}));
// moves a list of parts as one: turned about z, then shifted
const grp=(at,rz,list)=>{ const c=Math.cos(rz*Math.PI/180), s=Math.sin(rz*Math.PI/180); return list.map(p=>{ const a=p.at||[0,0,0], r=p.rot||[0,0,0]; return {...p,at:[at[0]+a[0]*c-a[1]*s,at[1]+a[0]*s+a[1]*c,(at[2]||0)+a[2]],rot:[r[0],r[1],r[2]+rz]}; }); };

// stands a part that lies along x upright: L leans its top to +y, t tips it sideways to +x, in degrees
const stand=(L,t=0)=>{ const l=Math.max(.5,Math.hypot(L,t)), d=-Math.atan2(t,L||.5)*57.3; return [-90-d,-(90-l),90+d]; };

// ---------- trees and bushes
const BARK={c:'#66574a',c2:'#463a30',pat:'leather',grime:.4};
const LEAF=['n_leaf_a','n_leaf_b'], SUN='#cdc48c', SHADE='#1e261c';
// four leaf colors: low, middle, top, and a stray one that has turned
const GREEN=['#414c30','#5a673e','#7c8752','#86683a'], RUST=['#533a28','#7a5232','#9c7242','#66643a'], MOSS=['#3a4836','#50623f','#70805a','#85824c'], OLIVE=['#48482e','#646239','#868050','#875a34'], DRY=['#5a4a30','#76613e','#957c50','#875a34'];
function crown(seed,R,H,pal,o={}){ const r=rng(seed), out=[], n0=o.n0||7, n1=o.n1||5, k=o.k||1, a0=o.a0||0, gap=o.gap??-1;
  const put=(a,rad,z,s,l,m)=>{ const c=r()<.07?pal[3]:pal[l], v=(r()-.5)*.24; out.push({m:m||LEAF[r()*2|0],at:[Math.cos(a)*rad,Math.sin(a)*rad,z],rot:[(r()-.5)*16,rad/R*24,a*57.3+(r()-.5)*50],sc:[s,s*(.9+.2*r()),s],c:mix(c,v>0?SUN:SHADE,Math.abs(v)),c2:mix(c,SUN,.12+.12*l),pat:'leaf',grime:.15,seed:seed+out.length*1.3}); };
  for(let i=0;i<n0;i++) if(i!==gap){ const s=(.82+.3*r())*k; put(i*6.2832/n0+r()*.4+a0,R-23*s-r()*5,H*(.48+.12*r()),s,0); }
  for(let i=0;i<n0;i++) if(i!==gap||r()<.5) put((i+.5)*6.2832/n0+r()*.5+a0,R*(.82+.1*r())-5,H*(.50+.12*r()),.75+.3*r(),r()<.5?0:1,'n_leaf_c');
  for(let i=0;i<n1;i++) put(i*6.2832/n1+1+r()*.5+a0,R*(.36+.1*r()),H*(.72+.1*r()),(.68+.22*r())*k,1);
  for(let i=0;i<n1;i++) put((i+.4)*6.2832/n1+r()*.6,R*(.30+.32*r()),H*(.82+.08*r()),.7+.35*r(),r()<.4?1:2,'n_leaf_c');
  for(let i=0;i<(o.n2||2);i++) put(i*3.14+r()*1.5+a0,R*.17*(1+r()*.4),H*(.90+.05*r()),(.56+.2*r())*k,2);
  return [{m:'n_trunk',...BARK,rot:[0,0,r()*360],sc:[R/62,R/62,H/118]},...out]; }
function fir(seed,R,H,c,T){ const r=rng(seed), out=[{m:'n_trunk',...BARK,sc:[.5,.5,.4]}]; for(let i=0;i<T;i++){ const u=i/(T-1), rad=R*(1-u*.84)*(i&&i<T-1?.95+.1*r():1), m=rad>R*.72?['n_fir_low',68]:rad>R*.36?['n_fir_mid',46]:['n_fir_top',24], s=rad/m[1]; out.push({m:m[0],at:[(r()-.5)*2,(r()-.5)*2,24+(H-32)*Math.pow(u,.9)],rot:[(r()-.5)*6,(r()-.5)*6,r()*360],sc:[s,s,s*(1+.3*u)],c:mix(c[0],c[1],Math.pow(u,.8)),c2:mix(mix(c[0],c[1],u),'#c4c890',.12+u*.25),pat:'leaf',grime:.1,seed:seed+i*2.1}); } return out; }
const DEAD={c2:'#5c4f42',pat:'leather',grime:.3}, dead=(k,c,sc,at)=>[{m:'n_dead_'+k,...DEAD,c,sc,at}];
function bush(seed,pal,o={}){ const r=rng(seed), out=[{m:'n_twigs',...BARK,rot:[0,0,seed*40],sc:o.tw||.8}], n=o.n??6, k=o.k||1;
  for(let i=0;i<n;i++){ const a=i*6.2832/(o.of||n)+r()*.6+(o.a0||0), s=(.58+.22*r())*k; out.push({m:LEAF[i&1],at:[Math.cos(a)*(25+5*r()),Math.sin(a)*(21+5*r()),15+7*r()],rot:[(r()-.5)*16,20,a*57.3],sc:s,c:mix(pal[i%3?0:1],SHADE,r()*.2),c2:mix(pal[1],SUN,.15),pat:'leaf',grime:.15,seed:seed+i}); }
  for(let i=0;i<(o.m??5);i++){ const a=i*2.4+r(); out.push({m:'n_leaf_c',at:[Math.cos(a)*(6+14*r()),Math.sin(a)*(5+13*r()),29+8*r()],rot:[(r()-.5)*20,10,a*57.3],sc:(.95+.35*r())*k,c:pal[r()<.6?2:1],c2:mix(pal[2],SUN,.3),pat:'leaf',grime:.1,seed:seed+i+9}); } return out; }
const berries=(seed,n)=>{ const r=rng(seed), out=[]; for(let i=0;i<n;i++){ const a=i*2.4+r()*.5, q=5+27*Math.sqrt((i+.3)/n); out.push({m:'n_berries',at:[Math.cos(a)*q,Math.sin(a)*q*.85,45-q*.62+r()*2],rot:[0,q*.9,a*57.3],sc:.9+.3*r(),c:'#b03a30',c2:'#8a2c28',gloss:.35,grime:.1,seed:i}); } return out; };
// trees stand well over the bushes: a crown is about a tile and a half across
const big=(...f)=>frames(...f.map(l=>scale(1.35,l)));
const trees=[
 {name:'tree.a',...S,cell:[118,118],...big(crown(3,60,92,GREEN,{n0:6,n1:4,gap:4}),crown(14,60,90,RUST,{n0:6,n1:4,gap:1,a0:.5}),fir(4,60,96,['#55694f','#a2b088'],6))},
 {name:'tree.b',...S,cell:[130,130],...big(crown(22,66,102,MOSS,{gap:2}),crown(37,66,100,OLIVE,{gap:5,n0:8}),fir(9,66,106,['#5b6e52','#a8b48a'],7))},
 {name:'tree.c',...S,cell:[146,146],...big(crown(41,74,112,GREEN,{n0:8,n1:6,n2:3,gap:6}),crown(58,74,110,DRY,{n0:8,n1:6,n2:3,gap:3,k:1.05}),fir(12,74,118,['#50654c','#9aab80'],8))},
 {name:'tree.dead',...S,cell:[130,130],...big(dead('a','#8a7c6c',.84,[2,-6,0]),dead('b','#7f7468',.82,[-6,-8,0]),dead('c','#94836c',.86,[4,-4,0]))},
 {name:'bush',...S,cell:[60,60],...frames(bush(2,GREEN),[...bush(5,MOSS,{n:7}),...berries(3,13)],bush(8,OLIVE),bush(11,DRY,{n:3,of:6,m:2,tw:.95,k:.85}))},
];

// ---------- things that stand in a tile
const HAY={c:'#a8966a',c2:'#8c7a50',pat:'leaf',grime:.25,psize:.8}, TWINE={c:'#8f7f5c',grime:.2};
const hay=[{m:'n_hay',...HAY},{m:'n_hay_twine',...TWINE}];
const steel=(c,o)=>({m:'n_barrel',c,pat:'paint',rust:.3,gloss:.4,metal:.2,grime:.6,...o});
const CANVAS={c:'#66674a',c2:'#50523b',pat:'cloth',grime:.5}, ROPE={c:'#b09c74',grime:.3};
const STONE={c:'#a9a9a2',c2:'#85887a',pat:'skin',grime:.5,psize:2.5}, PLOT={m:'n_plot',c:'#625f40',c2:'#74704a',pat:'skin',grime:.5}, TUFT=(k,x,y,rz,c)=>({m:'n_grass_'+k,c,c2:mix(c,SUN,.3),pat:'leaf',grime:.1,at:[x,y,4],rot:[0,0,rz],sc:.62}), foot=o=>({m:'n_stone_foot',...STONE,...o});
const LOGC={c:'#8c7860',c2:'#6a5846',pat:'wood',grime:.4};
const furn=[
 {name:'furn.hay',...S,cell:[56,56],...frames(grp([0,0,46],22,hay.map(p=>({...p,at:[0,44,0],rot:[90,0,0]}))),hay.map(p=>({...p,sc:[1.08,1.08,.72],rot:[0,0,40]})))},
 {name:'furn.barrel',...S,cell:[48,48],...frames([steel('#4a6074')],[steel('#7d553c',{rust:.95,grime:.8,gloss:.1,rot:[0,0,140],seed:9})],
   [{m:'n_spill',c:'#4a4238',gloss:.6,at:[24,-34,0],sc:[1,.8,1],noshadow:true},...grp([0,2,33],-24,[steel('#5d6250',{at:[0,42,0],rot:[90,0,0],seed:5,rust:.45})])])},
 {name:'furn.tent',...S,cell:[72,72],...frames(scale(.92,[{m:'n_tent',...CANVAS},{m:'n_tent_floor',c:'#2f2b24',grime:.3},{m:'n_bedroll',c:'#8c5c4a',c2:'#6a4438',pat:'cloth'},{m:'n_tent_flap',c:'#a09e7a',c2:'#86845f',pat:'cloth'},{m:'n_tent_rig',...ROPE}]),[{m:'n_tent_flat',...CANVAS},{m:'n_pole',...ROPE,at:[8,8,24],rot:[0,-14,34]},{m:'n_pole',...ROPE,at:[-34,-34,4],rot:[0,2,-28],sc:[.6,1,1]}])},
 {name:'furn.grave',...S,cell:[56,60],...frames(
   [{...PLOT,at:[0,-14,0]},TUFT('c',-14,-30,0,'#7a7c4c'),TUFT('c',13,-8,90,'#858050'),TUFT('a',12,-34,30,'#74784a'),foot({at:[0,28,0]}),...grp([0,28,5],-3,[{m:'n_stone_round',...STONE,rot:[-35,0,0]},{m:'n_stone_words',c:'#4d4e47',grime:.2,rot:[-35,0,0]}])],
   [{...PLOT,at:[0,-14,0],seed:9},TUFT('c',10,-32,40,'#7a7c4c'),TUFT('a',-14,-12,200,'#858050'),foot({at:[0,28,0],sc:[.72,1,1.2]}),{m:'n_stone_cross',...STONE,c:'#b8b2a4',c2:'#949080',at:[0,27,7],rot:[-35,4,4]}],
   [{...PLOT,at:[0,-12,0],seed:15},TUFT('a',-16,-36,0,'#7a7c4c'),TUFT('c',17,4,90,'#858050'),foot({at:[0,32,0]}),{m:'n_stone_stub',...STONE,c:'#9c9e94',at:[0,32,5],rot:[-22,0,2]},{m:'n_stone_top',...STONE,c:'#94968c',c2:'#767a6c',at:[-3,-18,4],rot:[6,5,19]}],
   [{m:'n_mound',c:'#775c45',c2:'#8f7257',pat:'skin',grime:.35,at:[0,-8,0]},...grp([0,36,0],0,[{m:'n_picket_a',...LOGC,rot:stand(26,3),at:[0,-6,0],sc:[1.1,1,.9]},{m:'n_picket_b',...LOGC,at:[-20,7,34],rot:[-26,4,0],sc:[.98,1,.85],seed:8},{m:'n_pole',...ROPE,at:[0,4,35],rot:[0,8,42],sc:[.13,.9,1]}])])},
];

// ---------- fences: 0 the post, 1 to +x, 2 to -x, 3 to +y (away), 4 to -y (near). Rails end just past the tile's edge
const PALE=['#b39c82','#a08a72','#bfa88c','#94806a'];
// runs along x show their shaded front, so their paint is lighter
function woodRun(seed,o={}){ const r=rng(seed), w=(i,front)=>({c:mix(PALE[(i+seed)%4],'#fff2dc',front?.62:0),c2:front?'#a48c70':'#5e4e40',pat:'wood',grime:.4,seed:seed*7+i}), out=[{m:'n_rail',...w(1),at:[0,0,13]},{m:'n_rail',...w(0),at:[0,0,35],rot:[0,.8,0]}];
  for(let i=0;i<4;i++){ const bad=(i+seed)%4===2, x=13.5+i*13.7; out.push({m:bad?'n_picket_b':'n_picket_a',...w(i+2,!o.kick),at:[x-1,-4-(o.kick||9),(r()-.5)*2],rot:stand((o.kick||9)*1.1,(r()-.5)*(bad?14:6)),sc:[.92+.16*r(),1,.98]}); } return out; }
const mirX=l=>l.map(p=>{ const a=p.at||[0,0,0], r=p.rot||[0,0,0]; return {...p,at:[-a[0],a[1],a[2]],rot:[r[0],-r[1],-r[2]],mir:!p.mir}; });
const chain=[{m:'n_chain',c:'#c4cac6',gloss:.3,metal:.2,grime:.3}], chainW=[{...chain[0],c:'#8f9592'}];
const fences=[
 {name:'fence.wood',...S,cell:[56,56],...frames([{m:'n_post',c:'#b09a82',c2:'#7c6856',pat:'wood',grime:.4,rot:[0,-90,0]}],woodRun(1),mirX(woodRun(2)),grp([0,0,0],-90,mirX(woodRun(3,{kick:15}))),grp([0,0,0],-90,woodRun(4,{kick:15})))},
 {name:'fence.chain',...S,cell:[56,56],...frames([{m:'n_cpost',c:'#9da19e',gloss:.4,metal:.3,grime:.4}],chain,mirX(chain),grp([0,0,0],-90,mirX(chainW)),grp([0,0,0],-90,chainW))},
];

// ---------- sandbags: 128 mm wide exactly, so that neighbors meet
function bags(seed){ const r=rng(seed), out=[], b=(x,y,z,rz,s=1)=>out.push({m:r()<.5?'n_bag_a':'n_bag_b',c:mix('#a59674','#877a5e',r()),c2:'#7a6a4c',pat:'cloth',grime:.5,psize:1.4,at:[x,y,z],rot:[(r()-.5)*6,(r()-.5)*4,rz+(r()-.5)*8+(r()<.5?180:0)],sc:[s,1,1],seed:seed*5+out.length});
  for(let i=0;i<3;i++) b(-42.7+i*42.7,15,0,0); for(let i=0;i<3;i++) b(-42.7+i*42.7,-15,0,0); b(-50.5,1,14.5,90); b(50.5,-1,14.5,90); b(-19.5,8,14.5,0); b(19.5,7,14.5,0); b(-18,-13,13.5,4,.95); if(seed!==2) b(20,-13,13.5,-3,.95); if(seed===3) b(-2,4,28,12); if(seed===2) b(24,-34,0,-24,.95); return out; }
// ---------- street lamp
const IRON={c:'#6f7a74',c2:'#55605b',pat:'paint',rust:.1,gloss:.3,metal:.2,grime:.5}, arm=[{m:'n_lamp_arm',...IRON},{m:'n_lamp_head',c:'#8f9892',pat:'paint',rust:.05,gloss:.3,metal:.2,grime:.4},{m:'n_lamp_lens',c:'#efe3b4',gloss:.7,grime:.1}];
const street=[
 {name:'sandbags',...S,cell:[60,60],...frames(bags(1),bags(2),bags(3))},
 {name:'lamp',...S,cell:[76,76],...frames([{m:'n_lamp_pad',c:'#98948a',grime:.5},{m:'n_lamp_post',...IRON}],arm,mirX(arm),grp([0,0,0],90,arm),grp([0,0,0],-90,arm))},
];

// ---------- ground scatter
const GR=(k,c,rz=0,sc=1,o)=>({m:'n_grass_'+k,c,c2:mix(c,SUN,.4),pat:'leaf',grime:.1,rot:[0,0,rz],sc,...o});
const bloom=(x,y,z,c,sc,rx=0,ry=0)=>[{m:'n_petals',c,c2:mix(c,'#ffffff',.3),grime:.05,at:[x,y,z],rot:[rx,ry,x*13],sc},{m:'n_flower_eye',c:'#c39a3c',grime:.05,at:[x,y,z],rot:[rx,ry,0],sc}];
const LS=(c,rz=0,sc=1)=>({m:'n_leafset',c,c2:mix(c,SUN,.35),pat:'leaf',grime:.1,rot:[0,0,rz],sc});
const RK=(k,c,at,rz,sc=1)=>({m:'n_rock_'+k,c,c2:mix(c,'#6a6c58',.5),pat:'skin',psize:2.4,grime:.35,at,rot:[0,0,rz],sc});
function fallen(seed,n,R,cs){ const r=rng(seed), out=[]; for(let i=0;i<n;i++){ const a=i*2.4+r(), q=R*Math.sqrt((i+.2)/n), c=cs[r()*cs.length|0]; out.push({m:r()<.5?'n_fall_a':'n_fall_b',c,c2:mix(c,'#5a4030',.35),pat:'skin',grime:.15,at:[Math.cos(a)*q,Math.sin(a)*q*.85,.6+i*.5],rot:[(r()-.5)*24,(r()-.5)*24,r()*360],sc:.85+.35*r(),seed:seed+i}); } return out; }
const FALL=['#94643e','#a5834a','#7d4d36','#927850','#735a42'];
const BR=(at,rot,c='#8d5d4e',sc=1)=>({m:'n_brick',c,c2:mix(c,'#c8b8a8',.4),pat:'skin',grime:.3,at,rot,sc,seed:at[0]}), PL=(at,rot,sc=1,c='#c6beac')=>({m:'n_plaster',c,grime:.4,at,rot,sc,seed:at[1]}), CR=(rz,c='#a89a88',sc=1)=>({m:'n_crumbs',c,grime:.4,rot:[0,0,rz],sc});
const GL=(k,rz,sc=1,c='#8ea6a8')=>({m:'n_glass_'+k,c,gloss:.55,grime:.05,rot:[0,0,rz],sc});
const REED=(rz,sc,c='#8c8c54')=>({m:'n_reed_a',c,c2:mix(c,SUN,.4),pat:'leaf',grime:.1,rot:[0,0,rz],sc}), CAT=(rz,mir)=>[{m:'n_reed_stems',c:'#a0965e',grime:.1,rot:[0,0,rz],sc:.96,mir},{m:'n_reed_heads',c:'#74503a',grime:.1,rot:[0,0,rz],sc:.96,mir}];
const CORN={m:'n_stubble',c:'#c4ab74',c2:'#a08a5a',pat:'skin',grime:.15}, SOIL={m:'n_furrow',c:'#69563f',c2:'#7d6850',pat:'skin',grime:.4}, CAB=(at,sc,rz,c='#8ea274')=>({m:'n_cabbage',c,c2:mix(c,'#d8e0b8',.5),pat:'skin',grime:.15,at,sc,rot:[0,0,rz]});
const LOG=(o)=>[{m:'n_log',c:'#7d6753',c2:'#54443a',pat:'leather',grime:.4,...o},{m:'n_log_ends',c:'#c6a980',c2:'#a2835c',pat:'skin',grime:.15,...o}];
const scat=[
 {name:'scat.grass',...S,cell:[36,36],...frames([GR('a','#7c874e')],[GR('b','#74814a',40)],[GR('c','#6f7d48',10,1.1)],[GR('d','#b5a470'),GR('c','#8a8450',60,.9)],[GR('a','#918c54',130,1.1)],[GR('b','#a39660',200,.95)],[GR('c','#84894e',90,.9,{at:[-9,4,0]}),GR('a','#768249',220,.7,{at:[9,-4,0]})],[GR('b','#7c874e',300,.7,{at:[7,5,0]}),GR('d','#ac9c68',90,.8,{at:[-7,-3,0]})])},
 {name:'scat.flower',...S,cell:[32,32],...frames([LS('#66784a'),...bloom(-7,5,10,'#a590c0',1,10,-14),...bloom(6,8,12,'#9c86b8',.9,-8,10),...bloom(3,-7,11,'#b09cc8',1.05,16,6)],
   [LS('#6e7a48',50),GR('d','#7d8450',0,.6),...[[-6,4,10,150],[5,9,11,70],[7,-5,10,-30],[-3,-8,9,-110]].map(([x,y,z,a])=>({m:'n_spike',c:'#c9a240',c2:'#a07c30',pat:'leaf',grime:.05,at:[x,y,z],rot:[0,-14,a],sc:.95}))],
   [LS('#6a7a4c',100,1.05),...bloom(-8,-2,9,'#d4cfc0',.95,6,-16),...bloom(1,8,12,'#dcd8ca',1,-12,0),...bloom(9,0,10,'#d0cabb',.85,4,18),...bloom(-1,-8,10,'#d8d3c4',.8,20,0)],
   [LS('#80754a',160,.95),...bloom(-5,5,11,'#b8683c',1.05,-8,-10),...bloom(7,2,10,'#a8562f',.95,0,16),...bloom(-2,-8,9,'#c07c46',.8,18,-4)])},
 {name:'scat.rock',...S,cell:[36,36],...frames([RK('a','#94928a',[0,0,0],0,.9)],[RK('b','#8b8980',[-3,2,0],30,.92),RK('c','#99968c',[15,-7,0],0)],[RK('c','#96948b',[-11,4,0],50,1.05),RK('c','#86847c',[8,7,0],200,.8),RK('c','#9c998f',[5,-9,0],120,1.15)],[RK('a','#87837a',[3,2,0],160,.85),RK('b','#959187',[-15,-6,0],100,.62)])},
 {name:'scat.leaf',...S,cell:[40,40],...frames(fallen(2,8,18,FALL),fallen(9,6,15,['#a5834a','#ad9058','#8f764c']),fallen(15,10,20,['#7d4d36','#945f3e','#735a42']),fallen(27,5,15,FALL))},
 {name:'scat.litter',...S,cell:[40,40],...frames(
   [{m:'n_can',c:'#ae4c42',c2:'#d0c8b8',pat:'paint',gloss:.6,metal:.4,grime:.3,rot:[0,0,28]},{m:'n_can_ends',c:'#c2c6c6',gloss:.6,metal:.4,grime:.2,rot:[0,0,28]}],
   [{m:'n_cup',c:'#d2cbb8',grime:.35,rot:[0,0,-36]},{m:'n_cup_band',c:'#86624a',grime:.3,rot:[0,0,-36]}],
   [{m:'n_paper',c:'#d2cbb6',c2:'#b8ae94',grime:.4,rot:[0,0,14]},{m:'n_paper_ink',c:'#77736a',grime:.2,rot:[0,0,14]}],
   [{m:'n_bag_plastic',c:'#cfd1ca',gloss:.4,grime:.3,rot:[0,0,20]},{m:'n_bag_mark',c:'#a2564c',grime:.3,rot:[0,0,20]}],
   [{m:'n_bottle',c:'#5f8250',gloss:.95,grime:.1,rot:[0,0,38]},{m:'n_bottle_label',c:'#d2c6a2',grime:.4,rot:[0,0,38]}],
   [{m:'n_shoe',c:'#6f7c92',c2:'#566076',pat:'cloth',grime:.5,rot:[0,0,-152]},{m:'n_shoe_sole',c:'#cdc7b4',grime:.45,rot:[0,0,-152]}],
   [{m:'n_card',c:'#ab8c64',c2:'#8c7050',pat:'skin',grime:.4,rot:[0,0,-12]},{m:'n_card_tape',c:'#cdbd92',gloss:.4,grime:.2,rot:[0,0,-12]}],
   [{m:'n_tire',c:'#48484b',gloss:.15,grime:.5}])},
 {name:'scat.rubble',...S,cell:[40,40],...frames([BR([-7,5,0],[0,0,24]),BR([9,-8,0],[8,-10,140],'#7d5144',.9),CR(0)],[PL([0,2,0],[0,0,10],1.15),BR([13,-10,0],[0,0,70],'#966754',.7),CR(120)],[BR([-10,-4,0],[0,0,100]),BR([6,7,0],[0,6,-20],'#966754'),PL([5,-10,0],[0,0,60],.7),BR([-2,2,8],[6,-8,40],'#805448',.9),CR(230,'#a88c7c')],[PL([-9,4,0],[0,0,200],.9),PL([10,-3,0],[4,8,80],.8,'#b8b09e'),CR(60,'#beb4a2',1.05)])},
 {name:'scat.glass',...S,cell:[36,36],...frames([GL('a',0)],[GL('b',30)],[GL('a',150,.8),GL('b',250,.75)])},
 {name:'scat.crop',...S,cell:[40,40],...frames([SOIL,{...CORN,sc:.94}],[{...SOIL,rot:[0,0,180],seed:8},{...CORN,rot:[0,0,180],sc:.94,c:'#ac9462'}],[CAB([0,0,0],.98,0)],[CAB([-11,3,0],.74,40),CAB([12,-3,0],.68,100,'#9aa06a')])},
 {name:'scat.reed',...S,cell:[44,44],...frames([REED(0,1),...CAT(0)],[REED(70,.95,'#7f8650'),...CAT(130,true)],[REED(150,.8,'#a09660')])},
 {name:'scat.log',...S,cell:[36,36],...frames([...LOG({rot:[0,0,12]}),{m:'n_log_moss',c:'#74844c',c2:'#8c9a5c',pat:'leaf',grime:.1,rot:[0,0,12]}],LOG({rot:[0,0,-34],sc:[.95,.9,.9],seed:6}))},
];
export default [{name:'nature',width:2048,sprites:[...trees,...furn,...fences,...street,...scat]}];
