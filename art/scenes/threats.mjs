// The two infected of Phase 7: the howler, which drives the dead near it on, and the Brood Mother, a boss that hauls herself along.
import { zombieSet, cycle } from '../poses.js';
const S=Math.sin, C=Math.cos, PH=Math.PI/6, plus=(a,b)=>a.map((v,i)=>v+(b[i]||0));

// ---- howler: 23 px across the shoulders ----
const V={c:'#7c7086',c2:'#584d61',pat:'skin',grime:.35}, COAT={c:'#54303a',c2:'#3a2228',pat:'cloth',grime:.6}, GOLD={c:'#70643f',c2:'#4c422d',grime:.7}, MANE={c:'#a89f8a',c2:'#d8d0bc',pat:'hair',grime:.35}, TROUSER={c:'#4e4a56',c2:'#3c3842',pat:'cloth',grime:.6};
// open: mouth wide and throat full; otherwise half shut and slack
// flat: lying face down, with the mane fallen along the back; hands: laid flat on the ground
const howler=(open,flat,hands)=>{ const k=open?'':'_low'; return {dims:{hip:[8.4,0,55],thigh:25,neck:[0,-5,41],shoulder:[21.4,1,36.5],upper:22,fore:23},parts:[
  {m:'t_howler_torso',on:'torso',...V},{m:'t_howler_jacket',on:'torso',...COAT,stain:[[12,16,30,8]]},{m:'t_howler_braid',on:'torso',...GOLD},{m:'t_howler_ruff',on:'torso',...MANE},
  {m:'t_howler_throat',on:'torso',at:open?[0,-6,36.5]:[0,-5,38],sc:open?1:[.84,.72,.78],c:'#8e7088',c2:'#6e4e68',pat:'skin',gloss:.55,grime:.15},
  {m:'t_howler_head'+k,on:'head',...V,stain:[[0,-10,-4,7]]},{m:'t_howler_maw'+k,on:'head',c:'#34100f',gloss:.4,grime:.2},{m:'t_howler_tongue'+k,on:'head',c:'#74323c',gloss:.5,sc:.84,at:[0,-1.2,0]},{m:'z_screamer_sockets',on:'head',c:'#1e1614',grime:0,sc:1.16,at:[0,-2,-1.9]},{m:'t_howler_teeth'+k,on:'head',c:'#c8bc94',grime:.3},flat?{m:'t_howler_mane_down',on:'head',...MANE}:{m:'t_howler_mane',on:'head',...MANE},
  {m:'t_howler_upper',on:'upper',...V},...['L','R'].map(k=>({m:'t_howler_fore',on:'fore'+k,...V,stain:[[0,-3,-37,6]],rot:[0,0,(k==='L'?-1:1)*(hands?85:open?-24:-60)]})),
  {m:'thigh',on:'thigh',...TROUSER,sc:[1.2,1.2,1.09]},{m:'shin',on:'shin',...TROUSER,sc:[1.15,1.15,1.07]},{m:'shoe',on:'shin',c:'#544638',pat:'leather',sc:[1.2,1.15,1.07]}]}; };
// Bodies on the ground: the angle of each upper arm from straight ahead (0) to down the side (180), then how far the elbow bends. Legs: out, knee
const lie=(back,[al,el,ar,er,ol,kl,or,kr,turn])=>({aL:[back?186:172,-al,0],eL:el,wL:-95,aR:[back?186:172,-ar,0],eR:er,wR:-95,lL:[back?6:0,ol],kL:kl,lR:[back?4:0,or],kR:kr,turn});
const HOW={w:p=>({lean:22,nod:-46,aL:[-40+(p.aL[0]-24)*.8,20,0],aR:[-50+(p.aR[0]-14)*.8,24,0],eL:30,eR:40,wL:20,wR:10}),
  c:(p,i)=>({lean:26,nod:-112+S(i*Math.PI/3)*6,tilt:p.tilt*.8,aL:[-56+(p.aL[0]-72)*1.2,44,0],aR:[-62+(p.aR[0]-62)*1.2,40,0],eL:26,eR:34,wL:60,wR:60}),
  a:p=>({nod:-92,aL:plus(p.aL,[0,10,0]),aR:plus(p.aR,[0,12,0])}),d:()=>lie(0,[40,60,110,70,8,16,14,50,24]),x:(p,i)=>i?lie(1,[70,60,130,20,16,14,8,40,30]):lie(0,[25,60,140,-10,12,30,8,10,-34])};
const pick=(set,fig,mod)=>set.map(s=>{ const k=s.name.split('.').pop(); return {...s,figure:fig(k),frames:s.frames.map((p,i)=>({...p,...mod[k](p,i)}))}; });

// ---- the Brood Mother: 40 px, and low to the ground ----
// She lies on her front (flat), so in her parts z runs forward and y is up. The sac hangs on the left hip bone and the shapes in it on the left shin
// and the right thigh, so lL sways the whole sac, kL and lR stir what is inside it.
const M={c:'#6e5e4d',c2:'#52463a',pat:'skin',gloss:.2,grime:.4}, SAC={c:'#6e5b49',c2:'#6f6a40',pat:'skin',gloss:.45,grime:.3}, GLOW={c:'#94a648',emit:true,grime:0}, GRUB={c:'#cfc79c',c2:'#b0a878',pat:'skin',gloss:.5,grime:0}, VEIN={c:'#6a5638',c2:'#564630',pat:'skin',gloss:.4,grime:0};
const HOUSE={c:'#66777c',c2:'#4f5550',pat:'cloth',grime:1}, PINK={c:'#9c686a',c2:'#7c5050',pat:'cloth',grime:1}, HEART={c:'#9a8a50',c2:'#7c6e40',grime:.8}, NAIL={c:'#b4a878',grime:.4}, SLIME={c:'#a9bf52',c2:'#8aa040',gloss:.8,grime:0};
const print=n=>[{...HOUSE,m:n},{...PINK,m:n+'_flowers'},{...HEART,m:n+'_hearts'}];
const brood=(open,dead)=>{ const k=open?'_open':''; return {dims:{hip:[0,0,13],thigh:0,neck:[0,9,49],shoulder:[27,9,34],upper:23,fore:24,lie:20},parts:[
  ...(dead?[{m:'t_brood_burst',on:'thighL',...SAC,gloss:.3},{m:'t_brood_pool',on:'thighL',...SLIME,c:'#505a2a',c2:'#3e4722',gloss:.6},...print('t_brood_rags_flat').map(p=>({...p,on:'thighL'}))]
    :[{m:'t_brood_sac',on:'thighL',...SAC},{m:'t_brood_glow',on:'thighL',...GLOW},{m:'t_brood_veins',on:'thighL',...VEIN},{m:'t_brood_young',on:'shinL',...GRUB},{m:'t_brood_stir',on:'thighR',mir:true,c:'#7e6c54',c2:'#77714a',pat:'skin',gloss:.45,grime:.2},...print('t_brood_rags').map(p=>({...p,on:'thighL'}))]),
  {m:'t_brood_leg',on:'pelvis',at:[25,-7,-33],rot:[0,-58,0],...M},{m:'t_brood_leg',on:'pelvis',at:[-25,-7,-34],rot:[0,50,0],mir:true,...M},{m:'t_brood_slipper',on:'pelvis',at:[-25,-7,-34],rot:[0,50,0],mir:true,c:'#7c5a5e',c2:'#584042',pat:'cloth',grime:1},
  {m:'t_brood_body',on:'torso',...M},...print('t_brood_coat').map(p=>({...p,on:'torso'})),
  {m:'t_brood_head'+k,on:'head',...M},{m:'t_brood_maw'+k,on:'head',c:'#4a1a18',gloss:.5,grime:.2},{m:'t_brood_teeth'+k,on:'head',...NAIL},{m:'t_brood_drool'+k,on:'head',...SLIME,...(open?{emit:true,c:'#a4b850'}:{c:'#7e9040',c2:'#5e6e30'})},{m:'t_brood_eyes',on:'head',c:'#c8c4a4',gloss:.6,grime:0},{m:'t_brood_hair',on:'head',c:'#544b40',c2:'#857a68',pat:'hair'},{m:'t_brood_rollers',on:'head',c:'#8199a2',c2:'#64777e',grime:.4},
  {m:'t_brood_upper',on:'upper',...M},{m:'t_brood_sleeve',on:'upperL',...HOUSE},...[['L',-85],['R',85]].flatMap(([q,z])=>[{m:'t_brood_fore',on:'fore'+q,...M,rot:[0,0,z],stain:[[0,0,-44,q==='L'?11:8]]},{m:'t_brood_nails',on:'fore'+q,...NAIL,rot:[0,0,z]}])]}; };
// One arm. t 0: planted far ahead; 1: hauled in, with the elbow out behind
const mix=(a,b,t)=>a+(b-a)*t, haul=(t,far=58)=>({a:[166,-mix(far,122,t),0],e:mix(66,126,t),w:-95}), both=(l,r)=>({aL:l.a,eL:l.e,wL:l.w,aR:r.a,eR:r.e,wR:r.w});
const drag=(p,o={})=>({flat:'front',at:[S(p)*1.2,-C(p)*1.4,0],roll:-S(p)*5,yaw:S(p)*4,lean:-8,nod:-112,turn:0,tilt:S(p)*6,...both(haul((1-S(p))/2),haul((1+S(p))/2)),lL:[C(2*p)*1.5,S(p)*3.5],kL:S(2*p)*4,lR:[-C(p)*3.5,S(p)*3.5-C(p)*2],...o});
const BR={type:'figure',view:'turn',s:.368,cell:[100,84],org:[52,42]};
const broodSet=[{...BR,name:'brood.w',figure:brood(),frames:cycle(6,p=>drag(p+PH))},
  {...BR,name:'brood.c',figure:brood(),frames:cycle(6,q=>{ const p=q+PH; return drag(p,{lean:-14,nod:-122,roll:-S(p)*8,at:[S(p)*2,-C(p)*2.4,0],...both(haul((1-S(p))/2,50),haul((1+S(p))/2,50)),lL:[C(2*p)*2,S(p)*5]}); })},
  {...BR,name:'brood.a',figure:brood(true),frames:[drag(0,{lean:-20,nod:-124,at:[0,5,0],...both(haul(.95),haul(.8)),lL:[3,0],kL:4}),drag(0,{lean:-8,nod:-126,at:[0,-5,0],...both(haul(.35),haul(.5)),lL:[-3,2],kL:-4})]},
  {...BR,name:'brood.d',figure:brood(),frames:[drag(0,{lean:4,nod:-60,turn:24,...both(haul(.05,70),haul(.7)),lL:[0,-4],kL:0})]},
  {...BR,name:'brood.x',figure:brood(false,true),frames:[drag(0,{lean:4,nod:-50,turn:-38,...both({a:[172,-34,0],e:20,w:-95},{a:[174,-128,0],e:30,w:-95}),lL:[0,5]}),drag(0,{spin:-24,lean:2,nod:-70,turn:42,roll:10,...both({a:[172,-96,0],e:14,w:-95},{a:[178,-40,0],e:96,w:-95}),lL:[0,-8]})]}];

export default [{name:'threats',width:1536,sprites:[
  ...pick(zombieSet('howler',null,{ph:PH,sprite:{cell:[92,84],org:[46,42]},lie:{cell:[140,120],org:[70,60]}}),k=>howler(k==='c'||k==='a',k==='d'||k==='x',k==='d'||k==='x'),HOW),
  ...broodSet,
]}];
