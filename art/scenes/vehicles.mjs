// Vehicles: the six street cars from two sides, wrecks, containers, gas pumps, the tow truck, the Peddler's van and the rescue helicopter.
// Cars are modeled nose toward +x. grp() turns and shifts a whole list of placed parts, so nothing is modeled twice.
import { M4 } from '../rig.js';
const S=.25, deg=180/Math.PI;
const euler=m=>{ const b=Math.asin(Math.max(-1,Math.min(1,-m[2]))); return [Math.atan2(m[6],m[10])*deg,b*deg,Math.atan2(m[1],m[0])*deg]; };
const grp=(ps,at=[0,0,0],rot=[0,0,0],k=1)=>{ const G=M4.place(at,rot,0,k), T=M4.place(null,rot); return ps.map(p=>({...p,sc:k===1?p.sc:(Array.isArray(p.sc)?p.sc:[p.sc||1,p.sc||1,p.sc||1]).map(v=>v*k),at:M4.pt(G,p.at||[0,0,0]),rot:euler(M4.mul(T,M4.place(null,p.rot||[0,0,0])))})); };

const TIRE='#2a2a2c', HUB='#8d8c86', GLASS={c:'#26323a',gloss:.75,grime:.35}, CHROME={c:'#a09e96',metal:.5,gloss:.5,grime:.5}, GRILLE={c:'#66645f',metal:.3,gloss:.2,grime:.5}, PLASTIC={c:'#4b4a48',gloss:.25,grime:.6};
const HEAD={c:'#b9b293',gloss:.6,grime:.4}, TAIL={c:'#9c2f28',gloss:.7,grime:.3}, PLATE={c:'#d2cba8',grime:.4};
const paint=(c,rust=.35)=>({c,pat:'paint',rust,gloss:.5,metal:.15,grime:.6});
// xs: front and rear axle; y: half track; k: scale; flat: index of a flat one (0 near front, 1 far front, 2 near rear, 3 far rear)
const wheels=(xs,y=37,{k=1,flat=-1,hub=HUB}={})=>[[xs[0],-y],[xs[0],y],[xs[1],-y],[xs[1],y]].flatMap(([x,Y],i)=>[{m:i===flat?'v_wheel_flat':'v_wheel',c:TIRE,grime:.5,at:[x,Y,i===flat?12:17*k],sc:k},{m:'v_hub',c:hub,metal:.4,gloss:.4,at:[x,Y,i===flat?12:17*k],sc:k}]);
const crack=(at,tilt,spin=0,sc=1)=>grp([{m:'v_crack',c:'#84959b',gloss:.3,grime:0,rot:[0,0,spin],sc}],at,[0,tilt,0]);

const LITTER={m:'v_litter',c:'#5a4a2e',c2:'#6a6238',pat:'leaf',grime:.4};
const sedan=()=>[{m:'v_sedan_body',...paint('#66342b',.44)},{m:'v_sedan_glass',...GLASS},...wheels([72,-70]),
 {m:'v_bumper',...PLASTIC,at:[118,0,20]},{m:'v_bumper',...PLASTIC,at:[-118,0,20],rot:[0,0,180]},{m:'v_grille',...GRILLE,at:[114.5,0,32],rot:[0,-20,0]},
 {m:'v_lamp',...HEAD,at:[114,-27,33],rot:[0,-15,-8]},{m:'v_lamp',...HEAD,at:[114,27,33],rot:[0,-15,8]},{m:'v_lamp',...TAIL,at:[-114,-30,35],rot:[0,-10,185]},{m:'v_lamp',...TAIL,at:[-114,30,35],rot:[0,-10,175]},
 {m:'v_plate',...PLATE,at:[117.5,2,19],rot:[0,-25,0]},...crack([31,10,54.5],39,20),{...LITTER,at:[60,-14,44.5],sc:.7},{...LITTER,at:[-92,-18,43.5],rot:[0,0,80],sc:.8}];
const tilt=(ps,roll,pitch=0)=>grp(ps,[0,0,0],[roll,pitch,0]);
const pickup=()=>[...tilt([{m:'v_pickup_body',...paint('#41515f',.46)},{m:'v_pickup_glass',...GLASS},{m:'v_bed',c:'#55565a',pat:'paint',rust:.55,grime:.8,at:[-60,0,28]},
  {m:'v_chrome',...CHROME,at:[118,0,24]},{m:'v_chrome',...CHROME,at:[-117,0,24],rot:[0,0,180],sc:[.7,1,1]},{m:'v_grille',...GRILLE,at:[115,0,39],rot:[0,-12,0],sc:[1,1.15,1.3]},
  {m:'v_lamp',...HEAD,at:[115,-32,39],rot:[0,-10,-6],sc:[1,.8,1.25]},{m:'v_lamp',...HEAD,at:[115,32,39],rot:[0,-10,6],sc:[1,.8,1.25]},{m:'v_lamp',...TAIL,at:[-114.5,-38,37],rot:[0,0,180],sc:[1,.6,1.2]},{m:'v_lamp',...TAIL,at:[-114.5,38,37],rot:[0,0,180],sc:[1,.6,1.2]},
  {m:'v_plate',...PLATE,at:[118,0,26],rot:[0,-25,0]},{m:'v_wheel',c:TIRE,grime:.6,at:[-84,14,37],rot:[90,0,20],sc:1.05},{m:'v_hub',c:'#7d7467',metal:.3,at:[-84,14,37],rot:[90,0,20],sc:1.05},{...LITTER,at:[-30,-20,31]},{...LITTER,at:[-58,24,31],rot:[0,0,120],sc:.8}],1.2,.6),...wheels([78,-66],37,{k:1.15,flat:0})];
const wagon=()=>[{m:'v_wagon_body',...paint('#7b7362',.34)},{m:'v_wagon_glass',...GLASS},...wheels([72,-70],37),
  {m:'v_bumper',...PLASTIC,at:[118,0,20]},{m:'v_bumper',...PLASTIC,at:[-118,0,20],rot:[0,0,180]},{m:'v_grille',...GRILLE,at:[115,0,33],rot:[0,-15,0],sc:[1,1.05,1]},
  {m:'v_lamp',...HEAD,at:[114.5,-29,33.5],rot:[0,-15,-5]},{m:'v_lamp',...HEAD,at:[114.5,29,33.5],rot:[0,-15,5]},{m:'v_lamp',...TAIL,at:[-116,-34,34],rot:[0,0,180],sc:[1,.7,1.6]},{m:'v_lamp',...TAIL,at:[-116,34,34],rot:[0,0,180],sc:[1,.7,1.6]},{m:'v_plate',...PLATE,at:[118,0,19],rot:[0,-25,0]},
  {m:'v_rack',c:'#8f8d86',metal:.5,gloss:.4,at:[-46,0,71]},{m:'v_suitcase',c:'#6b452c',at:[-66,-7,77],rot:[0,0,94]},{m:'v_bundle',c:'#51707a',c2:'#3c545c',pat:'cloth',grime:.5,at:[-30,0,77],rot:[0,0,-4]},{m:'v_suitcase',c:'#4f5644',at:[-7,8,77],rot:[0,0,8],sc:.75}];
const hatch=()=>grp([{m:'v_hatch_body',...paint('#3e553c',.34)},{m:'v_hatch_glass',...GLASS},...wheels([62,-60],35),{m:'v_hatch_door',...paint('#3e553c',.34),at:[32,-37,0],rot:[0,0,17]},{m:'v_seat',c:'#8a7a60',c2:'#5d523f',pat:'cloth',at:[4,-20,12]},
  {m:'v_bumper',...PLASTIC,at:[99,0,20],sc:[1,.93,1]},{m:'v_bumper',...PLASTIC,at:[-99,0,20],rot:[0,0,180],sc:[1,.93,1]},{m:'v_grille',...PLASTIC,at:[96,0,31],rot:[0,-20,0],sc:[1,.7,.8]},
  {m:'v_lamp_round',...HEAD,at:[93,-24,33],rot:[0,-25,-25],sc:1.15},{m:'v_lamp_round',...HEAD,at:[93,24,33],rot:[0,-25,25],sc:1.15},{m:'v_lamp',...TAIL,at:[-93,-29,35],rot:[0,-10,200],sc:[1,.8,1.2]},{m:'v_lamp',...TAIL,at:[-93,29,35],rot:[0,-10,160],sc:[1,.8,1.2]},{m:'v_plate',...PLATE,at:[98,0,19],rot:[0,-25,0]},{...LITTER,at:[44,16,44],rot:[0,8,40],sc:.8}],[0,5,0]);
const coupe=(up=66)=>[{m:'v_coupe_body',...paint('#8a6a2e',.42)},{m:'v_coupe_roof',c:'#4b4038',gloss:.12},{m:'v_coupe_glass',...GLASS,gloss:.15},...wheels([70,-66],36,{hub:'#b5b2a6'}),
  {m:'v_coupe_hood',...paint('#8a6a2e',.48),at:[31,0,45],rot:[0,-up,0]},{m:'v_engine',c:'#77756d',pat:'paint',rust:.4,metal:.3,gloss:.3,grime:.7,at:[66,0,26]},
  {m:'v_chrome',...CHROME,at:[114,0,22]},{m:'v_chrome',...CHROME,at:[-114,0,24],rot:[0,0,180]},{m:'v_grille',...GRILLE,at:[109.5,0,31],sc:[1,1.05,.9]},
  {m:'v_lamp_round',...HEAD,at:[110,-29,33],rot:[0,-10,-4],sc:1.1},{m:'v_lamp_round',...HEAD,at:[110,29,33],rot:[0,-10,4],sc:1.1},{m:'v_lamp_round',...TAIL,at:[-111,-26,34],rot:[0,0,184],sc:.9},{m:'v_lamp_round',...TAIL,at:[-111,26,34],rot:[0,0,176],sc:.9},{m:'v_plate',...PLATE,at:[113,0,23],rot:[0,-25,0]}];
const van=()=>[{m:'v_van_body',...paint('#403d4b',.34)},{m:'v_van_glass',...GLASS},...wheels([76,-72],38,{k:1.05}),{m:'v_van_door',...paint('#403d4b',.34),at:[-48,-43.6,12]},{m:'v_seat',c:'#8d8578',c2:'#5c564c',pat:'cloth',at:[-6,-22,14],sc:1.1},
  {m:'v_bumper',...PLASTIC,at:[118,0,20],sc:[1,1.02,1.1]},{m:'v_bumper',...PLASTIC,at:[-119,0,20],rot:[0,0,180],sc:[1,1.02,1.1]},{m:'v_grille',...PLASTIC,at:[114,0,33],rot:[0,-20,0],sc:[1,.8,.8]},
  {m:'v_lamp',...HEAD,at:[111,-29,37],rot:[0,-25,-18],sc:[1.2,1,1]},{m:'v_lamp',...HEAD,at:[111,29,37],rot:[0,-25,18],sc:[1.2,1,1]},{m:'v_lamp',...TAIL,at:[-115.5,-38,48],rot:[0,0,180],sc:[1,.6,2]},{m:'v_lamp',...TAIL,at:[-115.5,38,48],rot:[0,0,180],sc:[1,.6,2]},{m:'v_plate',...PLATE,at:[117.5,0,19],rot:[0,-25,0]},{...LITTER,at:[-80,-12,91]},{...LITTER,at:[78,14,48.5],rot:[0,10,60],sc:.8}];
const CARS=[sedan(),pickup(),wagon(),hatch(),coupe(),van()];
const north=ps=>grp(ps,[0,0,0],[0,0,-90]);
// ---- one-tile and larger sprites
const spin=(ps,a,k,at=[0,0,0])=>grp(ps,at,[0,0,a],k);
const CHAR={c:'#4a3a30',pat:'paint',rust:.95,gloss:.1,grime:.9};
const burnt=[{m:'v_wreck_burnt',...CHAR},{m:'v_engine',c:'#4d4038',pat:'paint',rust:.8,grime:.8,at:[20,0,22],sc:.86},...[[20,-37],[20,37]].map(([x,y])=>({m:'v_hub',c:'#5b4a3e',grime:.8,at:[x,y,11],sc:1.1})),{m:'v_shards',c:'#3f3a36',at:[-20,-46,0]}];
const crushed=[{m:'v_wreck_crush',...paint('#5d7571',.45)},...wheels([8,-300],36,{flat:0}).slice(0,4),{m:'v_lamp',...TAIL,at:[53,-26,30],rot:[0,-20,-14]},{m:'v_lamp',...TAIL,at:[52,30,27],rot:[30,10,30]},{m:'v_bumper',...PLASTIC,at:[59,3,15],rot:[8,6,7],sc:[1,.92,1]},{m:'v_seat',c:'#6f6252',c2:'#4a4036',pat:'cloth',at:[-40,-17,12]},{m:'v_shards',c:'#93a6aa',gloss:.5,at:[34,-46,0]}];
const crumpled=[{m:'v_wreck_nose',...paint('#8f8570',.4)},{m:'v_wreck_hood',...paint('#8f8570',.5)},{m:'v_wreck_screen',...GLASS,gloss:.3},...crack([-25,-10,57],41,40,.9),...crack([-28,12,56],41,160,.7),...wheels([14,-300],36,{flat:2}).slice(0,4),{m:'v_engine',c:'#6b6a63',pat:'paint',rust:.5,grime:.7,at:[14,0,20],sc:.7},{m:'v_lamp',...HEAD,at:[47,-30,30],rot:[0,-20,-20]},{m:'v_chrome',...CHROME,at:[52,16,18],rot:[0,0,24],sc:[1,.6,1]},{m:'v_chrome',...CHROME,at:[54,-24,14],rot:[20,0,-22],sc:[1,.5,1]},{m:'v_shards',c:'#93a6aa',gloss:.5,at:[36,40,0],rot:[0,0,40]}];
const box=(c,wall,extra=[])=>[{m:'v_container',c,pat:'paint',rust:.45,gloss:.2,metal:.1,grime:.7},{m:'v_cont_wall',c:wall,pat:'paint',rust:.45,grime:.5},{m:'v_plate',c:'#d8d2bc',grime:.5,at:[34,-52.6,60],rot:[0,0,-90],sc:[1,1.1,1.3]},...extra];
const pump=(c,body,down)=>[{m:'v_pump_island',c:'#8a867b',grime:.8},{m:'v_pump_body',...paint(c,.45)},{m:'v_pump_face',c:'#efe6c8',grime:.3,gloss:.2,at:[0,-7.5,72],rot:[-14,0,0],sc:[1.02,1,1.12]},{m:'v_pump_panel',c:'#e6dcc0',grime:.6},{m:'v_pump_badge',c,grime:.2},{m:'v_pump_globe',c:'#cfc6a4',gloss:.5,grime:.4,at:[0,5,97]},{m:down?'v_pump_hose_down':'v_pump_hose',c:'#333335',gloss:.3},{m:'v_post',c:'#a8873a',pat:'paint',rust:.5,grime:.6,at:[-44,-6,8]},{m:'v_post',c:'#a8873a',pat:'paint',rust:.4,grime:.6,at:[46,10,8],rot:[0,down?14:3,0]}];
const MUST=paint('#93702f',.42), STEEL={c:'#5c5c5f',pat:'paint',rust:.5,gloss:.3,metal:.2,grime:.7};
const tow=[{m:'v_tow_cab',...MUST},{m:'v_tow_glass',...GLASS,gloss:.4},{m:'v_tow_deck',...STEEL},{m:'v_tow_boxes',...MUST},{m:'v_tow_tail',c:'#b08a30',c2:'#33312e',pat:'hazard',grime:.4,at:[-177,0,50],rot:[0,0,90]},{m:'v_tow_boom',...paint('#a07a30',.45)},{m:'v_tow_winch',c:'#77756f',metal:.3,gloss:.3,grime:.6},{m:'v_tow_hook',c:'#9a4a2e',gloss:.3,grime:.4,at:[-152,-28,64],rot:[0,0,-40],sc:1.15},
  {m:'v_beacon_base',c:'#5a5a5c',at:[14,0,120]},{m:'v_beacon',c:'#d4791f',gloss:.7,grime:.1,at:[14,0,120]},{m:'v_stack',...CHROME,at:[-6,48,56]},
  ...[-55,55].flatMap(y=>[{m:'v_wheel',c:TIRE,grime:.6,at:[122,y*.9,27],sc:[1.6,1.5,1.6]},{m:'v_hub',c:'#8d8c86',metal:.3,at:[122,y*.9,27],sc:[1.6,1.5,1.6]},{m:'v_wheel',c:TIRE,grime:.6,at:[-104,y*.92,27],sc:[1.6,1.9,1.6]},{m:'v_hub',c:'#8d8c86',metal:.3,at:[-104,y*.92,27],sc:[1.6,1.9,1.6]}]),
  {m:'v_chrome',...CHROME,at:[182,0,28],sc:[1.2,1.08,1.7]},{m:'v_grille',...GRILLE,at:[171,0,48],rot:[0,-8,0],sc:[1.2,1.2,2.2]},{m:'v_lamp_round',...HEAD,at:[166,-42,56],sc:1.5,rot:[0,-15,-6]},{m:'v_lamp_round',...HEAD,at:[166,42,56],sc:1.5,rot:[0,-15,6]},{m:'v_wheel',c:TIRE,grime:.6,at:[-60,30,64],rot:[90,0,0],sc:1.2},{m:'v_hub',c:'#7d7467',at:[-60,30,64],rot:[90,0,0],sc:1.2},{...LITTER,at:[-130,34,58.5]}];
const camper=night=>{ const lit=(c,n)=>night?{c:n,emit:true,grime:.2}:{c,grime:.4}; return [{m:'v_camper_body',...paint('#6b6e44',.3)},{m:'v_camper_top',...paint('#a39a7c',.3)},{m:'v_camper_glass',...GLASS,gloss:.3},
  ...[[38,-13],[38,38],[-38,-13],[-38,38]].flatMap(([x,y])=>[{m:'v_wheel',c:TIRE,at:[x,y,12],sc:.72},{m:'v_hub',c:'#a5a298',metal:.3,at:[x,y,12],sc:.72}]),
  {m:'v_camper_flap',c:'#9a4a3c',c2:'#c9bd9c',pat:'hazard',grime:.4,at:[-12,-16,88],rot:[20,0,0]},{m:'v_camper_inside',pat:'wood',at:[0,-14,0],sc:[1,.45,1],...(night?{c:'#8a5022',c2:'#c98a3c',emit:true,grime:.3}:{c:'#8a6238',c2:'#a87c4a',grime:.3})},
  {m:'v_camper_shelf',pat:'wood',...(night?{c:'#5f3a1c',c2:'#7f5228',emit:true,grime:.4}:{c:'#7a5838',c2:'#93704a',grime:.4})},
  {m:'v_goods_tins',metal:.2,...lit('#a8a498','#a8a08a'),at:[-32,-30,42.4]},{m:'v_goods_sack',...lit('#9c875f','#a87a3e'),at:[-13,-32,42.4]},{m:'v_goods_jar',...lit('#8a3f2a','#a83c22'),at:[1,-28,42.4]},{m:'v_goods_jar',...lit('#6f7a3c','#6f8a34'),at:[-23,-38,42.4],sc:.85},
  {m:'v_lantern',c:'#55534f',metal:.3,at:[11,-32,42.4],sc:night?1.25:1.1},{m:'v_lantern_glass',c:night?'#ffd98a':'#d9983c',emit:true,grime:0,at:[11,-32,42.4],sc:night?1.55:1.15},...(night?[{m:'v_glow',c:'#c08a3e',emit:true,grime:0,at:[11,-31,42.5]}]:[]),{m:'v_bulbs',emit:true,grime:0,c:night?'#f0b858':'#8a7440',at:[-12,-20,84]},
  {m:'v_bundle',c:'#51707a',c2:'#3c545c',pat:'cloth',grime:.5,at:[-38,22,93],sc:.8},{m:'v_suitcase',c:'#6b452c',at:[-14,28,93],rot:[0,0,5],sc:.62},{m:'v_lamp_round',...HEAD,at:[60,0,38],sc:.9},{m:'v_lamp_round',...HEAD,at:[60,26,38],sc:.9},{m:'v_bumper',...CHROME,at:[64,13,16],sc:[.8,.64,.7]}]; };
const OLIVE={c:'#5b6142',gloss:.35,metal:.1,grime:.45}, WHITE={c:'#b5b0a2',gloss:.35,grime:.45};
const heli=[{m:'v_heli_body',...OLIVE},{m:'v_heli_glass',...GLASS,gloss:.6},{m:'v_heli_top',...WHITE},{m:'v_heli_vents',c:'#3b3c3c',grime:.2},{m:'v_heli_band',...WHITE},{m:'v_heli_marks',c:'#b5502c',gloss:.2,grime:.2},{m:'v_heli_skids',c:'#6d6d69',metal:.3,gloss:.3},{m:'v_heli_tailrotor',c:'#4a4a4a',at:[12,322,122],rot:[35,0,0]}];
const rotor=[{m:'v_rotor_blades',c:'#454547',gloss:.2,grime:.4,rot:[0,0,45]},{m:'v_rotor_tips',c:'#bd9a38',grime:.3,rot:[0,0,45]},{m:'v_rotor_hub',c:'#8b8a84',metal:.4,gloss:.4,rot:[0,0,45]}];

export default [{name:'vehicles',width:1536,sprites:[
 {name:'car.h',s:S,cell:[92,66],ground:true,frames:CARS.map(parts=>({parts}))},
 {name:'car.v',s:S,cell:[66,100],ground:true,frames:CARS.map((c,i)=>({parts:north(i===4?coupe(93):c)}))},
 // the same cars facing the other way
 {name:'car.hr',s:S,cell:[92,66],ground:true,frames:CARS.map(c=>({parts:grp(c,[0,0,0],[0,0,180])}))},
 {name:'car.vr',s:S,cell:[66,100],ground:true,frames:CARS.map((c,i)=>({parts:grp(i===4?coupe(93):c,[0,0,0],[0,0,90])}))},
 {name:'furn.wreck',s:S,cell:[56,56],ground:true,frames:[{parts:spin(burnt,-62,.9,[2,-2,0])},{parts:spin(crushed,8,.92,[-2,2,0])},{parts:spin(crumpled,-168,.96,[0,5,0])}]},
 {name:'furn.container',s:S,cell:[80,80],ground:true,outline:0,frames:[{parts:box('#64392e','#c2836e',[{m:'v_cont_dent',c:'#75584a',pat:'paint',rust:.6,at:[14,10,86.6],rot:[0,0,4]}])},{parts:box('#384f64','#7fa6c6')},{parts:box('#42583f','#8fb888',[{...LITTER,at:[-30,16,86],sc:1.2}])}]},
 {name:'furn.pump',s:S,cell:[56,72],ground:true,frames:[{parts:pump('#8a4438')},{parts:pump('#4d716c',0,true)}]},
 {name:'fx.truck',s:S,cell:[130,110],ground:true,frames:[{parts:tow}]},
 {name:'fx.trader',s:S,cell:[56,60],ground:true,frames:[{parts:camper(false)},{parts:camper(true)}]},
 {name:'heli.body',s:S,view:'turn',cell:[156,64],org:[100,32],frames:[{parts:heli}]},
 {name:'heli.rotor',s:S,view:'turn',cell:[124,124],frames:[{parts:rotor}]},
]}];
