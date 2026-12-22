// The seven special infected. Their sizes are built into the parts and the dims; no sprite is scaled up.
import { zombieSet, sprint } from '../poses.js';
// mod: {w, c, a, d, x} each takes a frame (and its number) and returns what to change in it
const set=(name,figure,o={},mod={})=>zombieSet(name,figure,{ph:Math.PI/6,...o}).map(sp=>{ const f=mod[sp.name.split('.').pop()]; return f?{...sp,frames:sp.frames.map((p,i)=>({...p,...f(p,i)}))}:sp; });
const plus=(a,b)=>a.map((v,i)=>v+(b[i]||0));
// bend both legs into a crouch
const crouch=(h,k)=>p=>({lL:plus(p.lL,[h,2]),lR:plus(p.lR,[h,2]),kL:p.kL+k,kR:p.kR+k});

// ---- brute: 30 px across the shoulders ----
const B={c:'#787058',c2:'#594c40',pat:'skin',grime:.5}, BP={c:'#4c4a44',c2:'#3a3834',pat:'cloth',grime:.6}, TH={c:'#4c211d',c2:'#3a1a18',grime:.2};
const brute={dims:{hip:[11,0,58],thigh:27,neck:[0,-8,42],shoulder:[25,1,39],upper:22,fore:21},parts:[
  {m:'z_brute_torso',on:'torso',...B,stain:[[-4,20,30,7],[4,-18,28,9]]},{m:'z_brute_shirt',on:'torso',c:'#6e4635',c2:'#3f322d',pat:'plaid',psize:2.2,grime:.6,stain:[[10,-18,20,8]]},{m:'z_brute_stitch',on:'torso',...TH},
  {m:'z_brute_head',on:'head',...B},{m:'z_brute_headstitch',on:'head',...TH},
  {m:'z_brute_upper',on:'upperL',...B},{m:'z_brute_upper',on:'upperR',...B,sc:[.86,.86,1]},
  {m:'z_brute_fore',on:'foreL',...B,sc:[1.12,1.12,1.05],stain:[[0,-3,-38,8]]},{m:'z_brute_fore',on:'foreR',...B,sc:[.92,.92,1],stain:[[0,-3,-36,9]]},{m:'z_brute_armstitch',on:'foreL',...TH,sc:[1.12,1.12,1.05]},
  {m:'thigh',on:'thigh',...BP,sc:[1.45,1.45,1.17]},{m:'shin',on:'shin',...BP,sc:[1.4,1.4,1.15]},{m:'shoe',on:'shin',c:'#54402f',pat:'leather',sc:[1.45,1.4,1.13]}]};

// ---- bloater: 32 px across the belly ----
const L={c:'#80793a',c2:'#5d6630',pat:'skin',gloss:.5,grime:.3}, LP={c:'#5f5648',c2:'#463f35',pat:'cloth',grime:.7};
const bloater={dims:{hip:[13,2,46],thigh:21,neck:[0,-5,57],shoulder:[27.4,5,47],upper:17,fore:18,lie:26},parts:[
  {m:'z_bloater_body',on:'torso',...L,stain:[[18,-30,10,9]]},{m:'z_bloater_pustules',on:'torso',c:'#b08a48',c2:'#94603c',pat:'skin',gloss:.6,grime:.1},{m:'z_bloater_rim',on:'torso',c:'#7a4a34',c2:'#5e3a2a',pat:'skin',gloss:.4,grime:.1},{m:'z_bloater_glow',on:'torso',c:'#c4e070',emit:true,grime:0},
  {m:'z_bloater_shirt',on:'torso',c:'#706a60',c2:'#4f493f',pat:'cloth',grime:.8,stain:[[-24,-12,56,8]]},
  {m:'z_bloater_head',on:'head',...L,stain:[[0,-11,3,6]]},{m:'z_bloater_hair',on:'head',c:'#4a4232',c2:'#5a503a',pat:'hair'},
  {m:'z_bloater_upper',on:'upper',...L},{m:'z_bloater_fore',on:'fore',...L,stain:[[0,-2,-28,5]]},
  {m:'thigh',on:'thigh',...LP,sc:[1.6,1.6,.92]},{m:'shin',on:'shin',...LP,sc:[1.5,1.5,.9]},{m:'shoe',on:'shin',c:'#5c4a3a',pat:'leather',sc:[1.35,1.3,.9]}]};
const out=(a,b)=>p=>({aL:[p.aL[0]*a,b,0],aR:[p.aR[0]*a,b-4,0],eL:p.eL,eR:p.eR});

// ---- alpha: 40 px, the boss ----
const A={c:'#54332a',c2:'#33211d',pat:'skin',gloss:.2,grime:.35}, BONE={c:'#a89874',c2:'#7c6a4e',pat:'skin',grime:.5,gloss:.15}, AP={c:'#4e4a48',c2:'#3b3836',pat:'cloth',grime:.6};
const alpha={dims:{hip:[13,0,72],thigh:32,neck:[0,-9,50],shoulder:[34,2,46],upper:27,fore:28,lie:22},parts:[
  {m:'z_alpha_torso',on:'torso',...A,stain:[[0,-20,34,10]]},{m:'z_alpha_spines',on:'torso',...BONE},{m:'z_alpha_coat',on:'torso',c:'#48464a',c2:'#353338',pat:'cloth',psize:1.6,grime:.6,stain:[[16,24,8,9]]},
  {m:'z_alpha_head',on:'head',...A},{m:'z_alpha_crown',on:'head',...BONE},{m:'z_alpha_teeth',on:'head',...BONE},{m:'z_alpha_eyes',on:'head',c:'#ff8a2a',emit:true},
  {m:'z_alpha_upper',on:'upperL',...A},{m:'z_alpha_upper',on:'upperR',...A,sc:[.76,.76,1]},
  {m:'z_alpha_fore',on:'foreL',...A,stain:[[0,-6,-48,12]]},{m:'z_alpha_claws',on:'foreL',...BONE,stain:[[0,-20,-66,13]]},{m:'z_alpha_fore',on:'foreR',...A,sc:[.66,.66,.8],stain:[[0,-6,-48,12]]},{m:'z_alpha_claws',on:'foreR',...BONE,sc:[.66,.66,.8]},
  {m:'thigh',on:'thigh',...AP,sc:[1.6,1.6,1.39]},{m:'shin',on:'shin',...AP,sc:[1.5,1.5,1.42]},{m:'shoe',on:'shin',c:'#40342b',pat:'leather',sc:[1.6,1.6,1.42]}]};

// ---- riot officer: 23 px ----
const U={c:'#39435a',c2:'#2c3444',pat:'cloth',grime:.5}, HARD={c:'#3a4046',pat:'paint',rust:.1,gloss:.45,grime:.6}, RS={c:'#7f8a72',c2:'#625f4c',pat:'skin',grime:.5};
// the shield is pushed part way up on its pivots, so the camera sees its front
const UP=(a=>{ const c=Math.cos(a),n=Math.sin(a),y=-2.6,z=15.4; return {rot:[a*180/Math.PI,0,0],at:[0,y-(y*c-z*n),z-(y*n+z*c)]}; })(-.6);
const riot={dims:{shoulder:[19.4,1,36],neck:[0,1,40]},parts:[
  {m:'z_riot_uniform',on:'torso',...U},{m:'z_riot_vest',on:'torso',c:'#4a4e46',c2:'#383b35',pat:'cloth',grime:.6,stain:[[-6,-12,24,9],[10,12,14,7]]},{m:'z_riot_belt',on:'torso',c:'#5a4c3c',pat:'leather',gloss:.2},{m:'z_riot_label',on:'torso',c:'#b4b4a2',rot:[0,0,180],grime:.6},
  {m:'head_walker',on:'head',...RS,sc:[.9,.96,.95],stain:[[0,-9,4,7]]},{m:'z_riot_helmet',on:'head',...HARD},{m:'z_riot_visor',on:'head',...UP,c:'#5f7a88',c2:'#4c6572',gloss:.7,grime:.3,stain:[[-8,-15,10,5]]},{m:'z_riot_crack',on:'head',...UP,c:'#f0f6f6',grime:0},
  {m:'arm_upper_sleeve',on:'upper',...U,sc:[1.12,1.12,1]},{m:'z_riot_pad',on:'upper',...HARD,sc:[.94,.94,.96]},{m:'z_riot_fore',on:'fore',...U},{m:'z_riot_glove',on:'fore',c:'#54483a',c2:'#3e352b',pat:'leather',grime:.4,stain:[[0,-3,-26,5]]},
  {m:'thigh',on:'thigh',...U,sc:[1.12,1.12,1]},{m:'shin',on:'shin',...U,sc:[1.1,1.1,.85]},{m:'z_riot_boot',on:'shin',c:'#4c443c',pat:'leather',gloss:.25}]};

// ---- screamer: 20 px ----
const W={c:'#a89f8e',c2:'#847a74',pat:'skin',grime:.35}, MOUTH={c:'#5a1a1a',gloss:.4,grime:.2}, TOOTH={c:'#c4b890',grime:.3};
const jaw=(open,drop=0)=>{ const at=[0,-3.4,9.4-drop], rot=[open,0,0]; return [{m:'z_screamer_jaw',on:'head',...W,at,rot},{m:'z_screamer_maw',on:'head',...MOUTH,at,rot},{m:'z_screamer_tongue',on:'head',c:'#8a3c3a',gloss:.5,at,rot},{m:'z_screamer_lowteeth',on:'head',...TOOTH,at,rot}]; };
const screamer=(open,drop)=>({dims:{hip:[6,0,53],thigh:23,neck:[0,1,39],shoulder:[20.4,2,35.6],upper:20,fore:22},parts:[
  {m:'z_screamer_torso',on:'torso',...W},{m:'z_screamer_gown',on:'torso',c:'#77707f',c2:'#585260',pat:'cloth',grime:.7,stain:[[2,-8,20,9]]},
  {m:'z_screamer_head',on:'head',...W,stain:[[0,-10,7,5]]},...jaw(open,drop),{m:'z_screamer_sockets',on:'head',c:'#1e1614',grime:0},{m:'z_screamer_teeth',on:'head',...TOOTH},{m:'z_screamer_hair',on:'head',c:'#3a332e',c2:'#5e544a',pat:'hair'},
  {m:'z_screamer_upper',on:'upper',...W},{m:'z_screamer_fore',on:'fore',...W,stain:[[0,-3,-30,4]]},
  {m:'z_stalker_thigh',on:'thigh',...W,sc:[.8,.8,.82]},{m:'z_stalker_shin',on:'shin',...W,sc:[.8,.8,.97]}]});
const back=(h,r)=>p=>({nod:h,aL:[r+(p.aL[0]-24)*.6,56,0],aR:[r-5+(p.aR[0]-14)*.6,52,0],eL:14,eR:18,wL:70,wR:70});

// ---- spitter: 20 px ----
const P={c:'#7f7f4c',c2:'#5f5c3a',pat:'skin',grime:.45}, ACID={c:'#6c9430',c2:'#4e7426',pat:'skin',gloss:.7,grime:.1}, GLOW={c:'#c0ea5e',emit:true,grime:0}, SP={c:'#5e5a4c',c2:'#46433a',pat:'cloth',grime:.6};
const spitter={dims:{hip:[7,2,50],neck:[0,-8,34],shoulder:[15,-1,32],upper:18},parts:[
  {m:'z_spitter_torso',on:'torso',...P},{m:'z_spitter_shirt',on:'torso',c:'#6c6472',c2:'#4f4954',pat:'cloth',grime:.7},{m:'z_spitter_lumps',on:'torso',...ACID},{m:'z_spitter_rims',on:'torso',c:'#75543c',c2:'#5a3c2e',pat:'skin',gloss:.35,grime:.2},{m:'z_spitter_lumpglow',on:'torso',...GLOW},
  {m:'z_spitter_head',on:'head',...P},{m:'z_spitter_hair',on:'head',c:'#3f3a2e',c2:'#544c38',pat:'hair'},{m:'z_spitter_sac',on:'head',...ACID},{m:'z_spitter_veins',on:'head',c:'#46601f',c2:'#38501c',gloss:.4,grime:.1},{m:'z_spitter_sacglow',on:'head',...GLOW},{m:'z_spitter_drool',on:'head',c:'#a0d048',gloss:.8,grime:0},
  {m:'z_spitter_upper',on:'upper',...P},{m:'forearm_claw',on:'fore',...P,stain:[[0,-3,-25,4]]},{m:'thigh',on:'thigh',...SP},{m:'shin',on:'shin',...SP},{m:'shoe',on:'shin',c:'#544638',pat:'leather'}]};

// ---- stalker: 19 px ----
const K={c:'#38424f',c2:'#232a34',pat:'skin',gloss:.35,grime:.25}, RAG={c:'#3b3231',c2:'#282121',pat:'cloth',grime:.6};
const stalker={dims:{hip:[7,4,48],thigh:28,neck:[0,-3,41],shoulder:[18,0,37],upper:25,fore:24},parts:[
  {m:'z_stalker_torso',on:'torso',...K},{m:'z_stalker_rags',on:'torso',...RAG},{m:'z_stalker_strips',on:'torso',...RAG},{m:'z_stalker_head',on:'head',...K},{m:'z_stalker_eyes',on:'head',c:'#e4e09a',emit:true},
  {m:'z_stalker_upper',on:'upper',...K},{m:'z_stalker_fore',on:'fore',...K,stain:[[0,-5,-46,6]]},{m:'z_stalker_wrap',on:'foreL',...RAG},{m:'z_stalker_thigh',on:'thigh',...K},{m:'z_stalker_shin',on:'shin',...K}]};

const scream=(t)=>({lean:-2,yaw:t?5:-4,roll:0,nod:t?-58:-46,tilt:t?-6:5,at:[0,-4,-2],aL:[-50-t*10,60+t*4,0],eL:12,wL:70,aR:[-46-t*12,56+t*6,0],eR:16,wR:70,lL:[14,6],kL:16,lR:[-14,6],kR:12});
const scr=screamer(48,1);
export default [{name:'specials',width:2048,sprites:[
  ...set('brute',brute,{sprite:{cell:[96,92],org:[40,46]},lie:{cell:[150,124],org:[75,62]}}),
  ...set('bloater',bloater,{sprite:{cell:[96,92],org:[44,46]},lie:{cell:[140,124],org:[70,62]}},{w:out(1,58),c:out(.8,50),d:()=>({aL:[96,56,0],aR:[60,70,0]})}),
  ...set('alpha',alpha,{sprite:{cell:[134,124],org:[56,62]},lie:{cell:[190,160],org:[95,80]}}),
  ...set('riot',riot),
  ...set('screamer',screamer(34,0),{},{w:back(-56,-46),c:p=>({...back(-66,-64)(p),aL:[-64+(p.aL[0]-72),54,0],aR:[-68+(p.aR[0]-62),50,0]}),a:p=>({nod:-66})}),
  {...set('screamer',scr)[0],name:'screamer.s',cell:[90,90],org:[45,45],frames:[scream(0),scream(1)]},
  ...set('spitter',spitter,{},{w:p=>({lean:28,nod:-24}),c:p=>({lean:36,nod:-30})}),
  ...set('stalker',stalker,{sprite:{cell:[96,80],org:[42,40]},run:p=>sprint(p,{lean:56,nod:-44})},{w:p=>({lean:44,nod:-34,...crouch(26,34)(p),aL:[56+p.aL[0]*.6,24,12],eL:40,aR:[48+p.aR[0]*.6,22,14],eR:54}),c:crouch(14,20),a:p=>({lean:p.lean+18,nod:-36,...crouch(20,26)(p)})}),
]}];
