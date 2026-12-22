// The common dead. Every figure bakes NAME.w (6 wander), .c (6 chase), .a (2 strike), .d (1 knocked down), .x (2 corpses)
import { zombieSet, shamble, chase, sprint, cycle } from '../poses.js';
// Skin tones: each figure has its own
const GREEN={c:'#8b9a76',c2:'#6e6a52',pat:'skin',grime:.5}, ASH={c:'#a3a196',c2:'#7d7a72',pat:'skin',grime:.4}, OCHRE={c:'#ae9a70',c2:'#846c50',pat:'skin',grime:.45}, BRUISE={c:'#9b8b9c',c2:'#6d5a74',pat:'skin',grime:.35},
  OLIVE={c:'#7f8a68',c2:'#5e5c48',pat:'skin',grime:.6}, CLAY={c:'#ad8a72',c2:'#80604f',pat:'skin',grime:.45}, PALE={c:'#9aa18e',c2:'#747c6a',pat:'skin',grime:.35}, SLATE={c:'#7e8784',c2:'#5b6363',pat:'skin',grime:.5}, SALLOW={c:'#a8a472',c2:'#7c7250',pat:'skin',grime:.6};
const MOUTH={stain:[[0,-10,4,6.5]]};
// Two hands, one bloodier than the other
const hands=(m,skin,a,b,sc)=>[['L',a],['R',b]].map(([k,r])=>({m,on:'fore'+k,...skin,sc,stain:r?[[k==='L'?1:-1,-3,-25,r]]:undefined}));
const UNDER={sc:[.93,.86,.7],at:[0,0,-9]};
const cloth=(c,c2,grime=.6)=>({c,c2,pat:'cloth',grime}), hide=(c,grime=.3)=>({c,pat:'leather',grime});

const walker1={parts:[{m:'head_walker',on:'head',...GREEN,stain:[[0,-10,4,6],[6,-4,25,5]]},{m:'hair_patchy',on:'head',c:'#5a4030',c2:'#8a6844',pat:'hair'},
  {m:'w_torso_bare',on:'torso',...GREEN,stain:[[-6,9,29,7]]},{m:'torso_tee',on:'torso',...cloth('#5f7690','#46566a',.7),stain:[[-4,-8,28,11],[-7,10,29,8],[20,2,38,5]]},
  {m:'arm_upper_sleeve',on:'upper',...GREEN},...hands('forearm_claw',GREEN,6,4),
  {m:'w_seat',on:'pelvis',...cloth('#4a5468','#39404f'),...UNDER},{m:'thigh',on:'thigh',...cloth('#4a5468','#39404f')},{m:'shin',on:'shin',...cloth('#4a5468','#39404f')},{m:'shoe',on:'shin',...hide('#6a5644')}]};

const DRESS=cloth('#bcab80','#948564',.6), ROSE={c:'#ab6a72',c2:'#c99a92',pat:'leaf'}, LEAF={c:'#76805a',pat:'plain'};
const w2=(flat)=>({dims:{shoulder:[17.2,1,35],hip:[6.4,0,51]},parts:[{m:'w_head_woman',on:'head',...ASH,...MOUTH},{m:'w_hair_long',on:'head',c:'#54382f',c2:'#7c5442',pat:'hair',grime:.3},
  {m:'w_torso_woman',on:'torso',...ASH,stain:[[-10,2,38,6]]},{m:'w_dress_top',on:'torso',...DRESS,stain:[[2,-9,26,9],[-9,2,38,7]]},{m:'w_dress_top_flowers',on:'torso',...ROSE},{m:'w_dress_top_leaves',on:'torso',...LEAF},
  {m:'w_dress_skirt',on:'pelvis',...DRESS,stain:[[12,-12,-16,9],[-14,10,-20,7]],sc:flat},{m:'w_dress_skirt_flowers',on:'pelvis',...ROSE,sc:flat},{m:'w_dress_skirt_leaves',on:'pelvis',...LEAF,sc:flat},
  {m:'arm_upper_sleeve',on:'upper',...ASH,sc:[.86,.86,1]},...hands('forearm_claw',ASH,4,6.4,[.9,.9,1]),{m:'w_thigh_bare',on:'thigh',...ASH},{m:'w_shin_bare',on:'shin',...ASH},{m:'w_foot_bare',on:'shinL',...ASH,stain:[[0,-8,-25,5]]},{m:'shoe',on:'shinR',...hide('#8e5a5a'),sc:[.9,.92,1]}]});

const SHIRT=cloth('#c2bca6','#9a947e',.6), SLACKS=cloth('#75654f','#584c3e',.5);
const walker3={parts:[{m:'head_walker',on:'head',...OCHRE,...MOUTH},{m:'w_hair_ring',on:'head',c:'#6e665c',c2:'#a89e8e',pat:'hair'},
  {m:'w_torso_shirt',on:'torso',...SHIRT,stain:[[3,-9,30,9],[-12,6,34,6]]},{m:'w_suspenders',on:'torso',...hide('#5e4a42')},{m:'w_tie',on:'torso',...cloth('#8a3a40','#5f2a34',.3)},
  {m:'w_upper_sleeve',on:'upper',...SHIRT},{m:'w_rolled_cuff',on:'fore',...SHIRT},...hands('forearm_claw',OCHRE,3.6,6),
  {m:'w_seat',on:'pelvis',...SLACKS},{m:'w_thigh_loose',on:'thigh',...SLACKS},{m:'w_shin_loose',on:'shin',...SLACKS},{m:'shoe',on:'shin',...hide('#5a4438')}]};

const GREY=cloth('#7f8586','#5f6466',.6), KHAKI=cloth('#6f6a56','#524e42',.6);
const walker4={parts:[{m:'head_walker',on:'head',...OLIVE,...MOUTH},{m:'w_hair_shaggy',on:'head',c:'#43332a',c2:'#6e5340',pat:'hair'},{m:'w_beard',on:'head',c:'#4c382c',c2:'#7a5a42',pat:'hair',stain:[[0,-16,0,7]]},
  {m:'w_torso_shirt',on:'torso',...GREY},{m:'w_vest',on:'torso',...cloth('#c4672f','#985028',.5),stain:[[-6,-9,24,9],[9,9,26,7]]},{m:'w_vest_bands',on:'torso',c:'#d3d6b8',c2:'#a9ad92',pat:'cloth',grime:.45},
  {m:'w_upper_sleeve',on:'upper',...GREY},{m:'w_fore_sleeve',on:'fore',...GREY},...hands('forearm_claw',OLIVE,0,5.6),{m:'w_work_glove',on:'foreL',...hide('#b48c50'),stain:[[0,-4,-26,5]]},
  {m:'w_seat',on:'pelvis',...KHAKI,...UNDER},{m:'w_thigh_loose',on:'thigh',...KHAKI},{m:'w_shin_loose',on:'shin',...KHAKI},{m:'w_boot',on:'shin',...hide('#7c6248')}]};

const TEAL=cloth('#527e7c','#3c5e60',.45);
const walker5={dims:{shoulder:[18.2,1,35.2]},parts:[{m:'w_head_woman',on:'head',...BRUISE,...MOUTH},{m:'w_hair_bun',on:'head',c:'#8f6838',c2:'#c79f62',pat:'hair'},{m:'w_hair_tie',on:'head',c:'#8d4a62',c2:'#6a3448',pat:'cloth'},
  {m:'w_torso_scrubs',on:'torso',...TEAL,stain:[[4,-9,24,11],[-12,5,36,5]]},{m:'w_torso_woman',on:'torso',...BRUISE},{m:'w_lanyard',on:'torso',c:'#c8b262',c2:'#9c884a',pat:'cloth'},{m:'w_badge',on:'torso',c:'#dcd8c8',pat:'plain'},{m:'w_badge_photo',on:'torso',c:'#3f5f8c',pat:'plain'},
  {m:'arm_upper_sleeve',on:'upper',...BRUISE,sc:[.9,.9,1]},{m:'w_upper_short',on:'upper',...TEAL},...hands('forearm_claw',BRUISE,5.6,4,[.93,.93,1]),
  {m:'w_seat',on:'pelvis',...TEAL},{m:'w_thigh_loose',on:'thigh',...TEAL},{m:'w_shin_loose',on:'shin',...TEAL},{m:'w_sneaker',on:'shin',...hide('#c4c0b4')},{m:'w_sneaker_sole',on:'shin',c:'#b9b4a6',pat:'plain',grime:.8}]};

const FLANNEL={c:'#94493c',c2:'#54393a',pat:'plaid',grime:.45}, DENIM=cloth('#566b84','#40526a',.55);
const walker6={dims:{shoulder:[22.4,1,36],hip:[8.6,0,51],neck:[0,1.5,41.5]},parts:[{m:'head_walker',on:'head',...CLAY,...MOUTH,sc:1.05},{m:'w_hair_ring',on:'head',c:'#77705f',c2:'#aaa08c',pat:'hair',sc:1.03},{m:'w_cap',on:'head',...cloth('#656f50','#4a533c',.5),sc:1.04},{m:'w_cap_brim',on:'head',...cloth('#545f43','#3f4833',.4),sc:1.04},{m:'w_cap_patch',on:'head',c:'#d0b87c',pat:'plain',grime:.5,sc:1.04},
  {m:'w_torso_farmer',on:'torso',...FLANNEL},{m:'w_overalls',on:'torso',...DENIM,stain:[[-5,-17,16,10],[8,13,14,6]]},{m:'w_buckles',on:'torso',c:'#b89c56',pat:'plain',metal:.5,gloss:.5},
  {m:'w_upper_sleeve',on:'upper',...FLANNEL,sc:[1.16,1.16,1]},{m:'w_rolled_cuff',on:'fore',...FLANNEL,sc:[1.12,1.12,1]},...hands('forearm_claw',CLAY,6.4,4,[1.2,1.2,1.04]),
  {m:'w_thigh_loose',on:'thigh',...DENIM,sc:[1.18,1.18,1]},{m:'w_shin_loose',on:'shin',...DENIM,sc:[1.1,1.1,1]},{m:'w_boot',on:'shin',...hide('#7a5a42')}]};

const NAVY=cloth('#4b5a78','#38445c',.35);
const runner1={dims:{shoulder:[18.4,1,35.5]},parts:[{m:'w_head_gaunt',on:'head',...PALE,...MOUTH},{m:'w_hair_crop',on:'head',c:'#4a3a30',c2:'#6a5442',pat:'hair'},{m:'w_headband',on:'head',...cloth('#bf9844','#967234',.3)},
  {m:'w_torso_bare',on:'torso',...PALE},{m:'w_torso_singlet',on:'torso',...cloth('#735078','#553c5c',.4),stain:[[5,-8,30,8]]},{m:'w_bib',on:'torso',c:'#dcd8c8',pat:'plain',grime:.4,stain:[[7,-9,22,5]]},{m:'w_bib_digits',on:'torso',c:'#3c4a6a',pat:'plain'},
  {m:'arm_upper_sleeve',on:'upper',...PALE,sc:[.86,.86,1]},...hands('w_fore_raking',PALE,5,7),
  {m:'w_seat',on:'pelvis',...NAVY},{m:'w_shorts_leg',on:'thigh',...NAVY},{m:'w_thigh_bare',on:'thigh',...PALE},{m:'w_shin_bare',on:'shin',...PALE},{m:'w_sneaker',on:'shin',...hide('#a4604c')},{m:'w_sneaker_sole',on:'shin',c:'#b4afa2',pat:'plain',grime:.8}]};

const HOOD=cloth('#76434a','#54303a',.6), SWEATS=cloth('#80838a','#5f626a',.5);
const runner2={parts:[{m:'w_head_gaunt',on:'head',...SALLOW,...MOUTH},{m:'w_hood',on:'head',...HOOD},{m:'w_drawstrings',on:'head',c:'#d2cab4',pat:'plain'},
  {m:'w_torso_hoodie',on:'torso',...HOOD,stain:[[-3,-10,26,10],[12,8,34,6]]},{m:'w_upper_sleeve',on:'upper',...HOOD,sc:[1.06,1.06,1]},{m:'w_fore_sleeve',on:'fore',...HOOD,sc:[1.06,1.06,1]},...hands('forearm_claw',SALLOW,6,4.4),
  {m:'w_seat',on:'pelvis',...SWEATS,...UNDER},{m:'w_thigh_loose',on:'thigh',...SWEATS},{m:'w_shin_loose',on:'shin',...SWEATS},{m:'w_sneaker',on:'shin',...hide('#54606c')},{m:'w_sneaker_sole',on:'shin',c:'#b4afa2',pat:'plain',grime:.8}]};

// The crawler lies on its front, so it has its own cycles: the arms reach ahead and pull in turn, the head up, the broken legs dragging.
// Each lower leg hangs off its thigh at a wrong angle, and the hands are turned palm down.
const STRIPE={c:'#b2a991',c2:'#54617a',pat:'stripes',grime:.6}, RAGS=cloth('#6d6a72','#4e4c54',.6), GONE=[['L',[0,-4,0]],['R',[0,32,0]]];
const crawler1={dims:{shoulder:[18.4,1,35.5],upper:19,fore:21,lie:9},parts:[{m:'w_head_gaunt',on:'head',...SLATE,...MOUTH},{m:'w_hair_strands',on:'head',c:'#4e463e',c2:'#7c7060',pat:'hair'},
  {m:'w_torso_bare',on:'torso',...SLATE,stain:[[0,9,8,9]]},{m:'w_torso_ripped',on:'torso',...STRIPE,stain:[[9,10,28,8],[-6,10,14,7]]},
  {m:'arm_upper_sleeve',on:'upper',...SLATE,sc:[.88,.88,1.06]},...[['L',-85],['R',85]].map(([k,z])=>({m:'w_fore_raking',on:'fore'+k,...SLATE,rot:[0,0,z],stain:[[0,-1,-28,k==='L'?7.5:5]],sc:[1.05,1.05,1.08]})),
  {m:'w_seat',on:'pelvis',...RAGS},{m:'w_thigh_loose',on:'thigh',...RAGS,sc:[.95,.95,.72]},...GONE.flatMap(([k,rot])=>[{m:'w_leg_broken',on:'thigh'+k,at:[0,0,-16],rot,...RAGS,stain:[[3,3,-13,6]]},{m:'w_shin_broken',on:'thigh'+k,at:[0,0,-16],rot,...SLATE,stain:[[3,1,-13,5]]}])]};
// Six steps taken from a twelfth of the way in, so that no two neighboring frames share a stride
const PH=Math.PI/6;
const S=Math.sin, C=Math.cos, mix=(a,b,t)=>a+(b-a)*t;
// t 0: the arm lies stretched ahead; 1: the elbow is out to the side and the hand beside the head
const arm=(t,far=10)=>({a:[172,-mix(far,104,t),0],e:mix(12,104,t),w:-95});
const both=(l,r)=>({aL:l.a,eL:l.e,wL:l.w,aR:r.a,eR:r.e,wR:r.w});
const drag=(p,o={})=>({flat:'front',at:[S(p)*1.5,-9-C(p)*1.5,0],yaw:S(p)*8,lean:-10,nod:-40,turn:-S(p)*10,tilt:C(p)*4,...both(arm((1-S(p))/2),arm((1+S(p))/2)),lL:[-2,7+S(p)*6],lR:[2,12-S(p)*6],...o});
const crawl={type:'figure',figure:crawler1,view:'turn',s:.36,cell:[104,92],org:[50,46]};
const crawlSet=[{...crawl,name:'crawler1.w',frames:cycle(6,p=>drag(p+PH))},{...crawl,name:'crawler1.c',frames:cycle(6,q=>{ const p=q+PH; return drag(p,{lean:-16,nod:-48,yaw:S(p)*13,turn:-S(p)*16,...both(arm((1-S(p))/2,2),arm((1+S(p))/2,2))}); })},
  {...crawl,name:'crawler1.a',frames:[drag(0,{lean:-18,nod:-48,yaw:-10,...both(arm(.95),arm(.45))}),drag(0,{lean:-22,nod:-54,yaw:12,at:[0,-13,0],...both(arm(0,-6),arm(.6))})]},
  {...crawl,name:'crawler1.d',frames:[drag(0,{lean:0,nod:-8,turn:34,...both(arm(.75),arm(.3,30))})]},
  {...crawl,name:'crawler1.x',frames:[drag(0,{lean:2,nod:-4,turn:-46,...both(arm(.1,26),{a:[14,34,0],e:20,w:-95})}),{flat:'back',at:[0,11,0],turn:32,aL:[172,-62,0],eL:50,wL:-80,aR:[14,56,0],eR:20,lL:[4,12],lR:[0,18]}]}];

// Each has its own way of moving: offsets on the shared cycles
const gait=(set,by,run=chase)=>set.map(s=>{ const k=s.name.split('.')[1], step={w:shamble,c:run}[k]; if(!step) return s; const f=by[k]||(()=>({})); return {...s,frames:cycle(6,q=>{ const p=q+PH, o=f(p), r=step(p); for(const n in o) r[n]=Array.isArray(o[n])?(r[n]||[0,0,0]).map((v,j)=>v+(o[n][j]||0)):(r[n]||0)+o[n]; return r; })}; });

// Bodies on the ground, each laid out its own way. Arms: the angle of the upper arm from straight ahead (0) to down the side (180), then how far the elbow bends back toward ahead. Legs: out, knee.
const lie=(back,[al,el,ar,er,ol,kl,or,kr,turn])=>({aL:[back?186:172,-al,0],eL:el,wL:-95,aR:[back?186:172,-ar,0],eR:er,wR:-95,lL:[back?6:0,ol],kL:kl,lR:[back?4:0,or],kR:kr,turn});
// On the ground the hands lie flat
const flat=f=>({...f,parts:f.parts.map(p=>/^fore[LR]$/.test(p.on)?{...p,rot:[0,0,p.on==='foreL'?-85:85]}:p)});
const laid=(set,d,x0,x1)=>set.map(s=>/\.[dx]$/.test(s.name)?{...s,figure:flat(s.figure)}:s).map(s=>/\.d$/.test(s.name)?{...s,frames:[{...s.frames[0],...lie(0,d)}]}:/\.x$/.test(s.name)?{...s,frames:s.frames.map((q,i)=>({...q,...lie(i,i?x1:x0)}))}:s);

export default [{name:'walkers',width:2048,sprites:[
  ...gait(laid(zombieSet('walker1',walker1),[35,40,95,85,8,16,14,50,20],[20,50,150,-20,10,8,22,46,-50],[62,50,148,10,14,10,24,40,38]),{w:p=>({tilt:8,turn:-8,aL:[14,0,0]}),c:p=>({aR:[-12,4,0],tilt:6})}),
  ...gait(laid(zombieSet('walker2',w2()).map(s=>/\.[dx]$/.test(s.name)?{...s,figure:w2([1.02,.62,1])}:s),[80,75,30,20,6,40,12,10,-30],[150,15,50,80,16,50,6,6,40],[30,60,120,-30,8,10,20,30,-30]),{w:p=>({tilt:12,turn:10,aL:[-12,-4,0],aR:[14,0,0]}),c:p=>({tilt:-8,aL:[10,-4,0]})}),
  ...gait(laid(zombieSet('walker3',walker3),[100,90,100,90,10,10,10,10,10],[165,0,160,0,6,6,9,6,-60],[128,90,150,20,10,50,12,8,-40]),{w:p=>({roll:5,turn:12,aR:[-12,-2,0],eR:-20,aL:[16,2,0]}),c:p=>({turn:-6,aL:[8,0,0],aR:[-18,2,0]})}),
  ...gait(laid(zombieSet('walker4',walker4),[50,20,120,60,18,8,10,30,-24],[70,60,25,20,22,10,12,60,46],[95,10,95,-10,18,6,20,10,20]),{w:p=>({lean:5,aL:[4,10,0],aR:[8,10,0]}),c:p=>({aL:[0,8,0],aR:[8,8,0],lean:3})}),
  ...gait(laid(zombieSet('walker5',walker5),[15,10,110,90,4,30,16,6,30],[35,70,80,100,6,60,10,20,-36],[165,-10,40,50,10,16,4,50,50]),{w:p=>({tilt:-16,turn:14,aL:[26,-2,0],aR:[-14,0,0]}),c:p=>({tilt:-12,turn:8,aL:[12,0,0]})}),
  ...gait(laid(zombieSet('walker6',walker6),[110,60,60,60,14,6,16,20,-18],[130,30,130,40,16,6,18,30,54],[75,30,110,40,20,10,22,8,-34]),{w:p=>({roll:Math.sin(p)*5,at:[Math.sin(p)*2,0,0],aL:[-4,10,0],aR:[6,10,0]}),c:p=>({roll:Math.sin(p)*5,aL:[-6,6,0],aR:[-6,6,0]})}),
  ...gait(laid(zombieSet('runner1',runner1,{run:sprint}),[10,0,140,-20,10,70,4,6,16],[8,14,100,90,24,60,4,4,-44],[40,80,20,40,26,50,6,60,30]),{w:p=>({lean:10,turn:-16,tilt:10,aR:[22,4,0],aL:[-10,2,0]})},sprint),
  ...gait(laid(zombieSet('runner2',runner2,{run:sprint}),[60,100,20,30,6,8,20,60,-26],[120,110,160,-10,8,16,26,70,30],[130,-30,60,90,4,50,24,10,-42]),{w:p=>({lean:12,turn:14,aL:[-8,4,0],aR:[4,4,0]})},sprint),
  ...crawlSet]}];
