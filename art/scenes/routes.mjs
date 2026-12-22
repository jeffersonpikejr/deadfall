// Fixtures of the way out of town (Phase 7): the school bus and the signal bonfire. One tile is 128 mm; the bus covers three by two, nose toward +x.
import { M4 } from '../rig.js';
const S=.25, deg=180/Math.PI;
const euler=m=>{ const b=Math.asin(Math.max(-1,Math.min(1,-m[2]))); return [Math.atan2(m[6],m[10])*deg,b*deg,Math.atan2(m[1],m[0])*deg]; };
// grp() turns and shifts a list of placed parts as one thing
const grp=(ps,at=[0,0,0],rot=[0,0,0])=>{ const G=M4.place(at,rot), T=M4.place(null,rot); return ps.map(p=>({...p,at:M4.pt(G,p.at||[0,0,0]),rot:euler(M4.mul(T,M4.place(null,p.rot||[0,0,0])))})); };

// ---------- the bus: frame 0 parked and dead, frame 1 running with the door open
const YEL=(rust=.4)=>({c:'#a87c26',pat:'paint',rust,gloss:.4,metal:.1,grime:.6}), BLACK={c:'#3c3b3a',gloss:.25,grime:.5}, STEEL={c:'#8e8b82',metal:.3,gloss:.35,grime:.5}, GLASS={c:'#26323a',gloss:.75,grime:.35};
const LITTER={m:'v_litter',c:'#5a4a2e',c2:'#6a6238',pat:'leaf',grime:.4};
const HATCH={c:'#77756c',pat:'paint',rust:.2,grime:.6};
// A pair of warning lamps, red outermost. far: on the far side of the roof
const lampbox=(on,at,rot,far)=>grp([{m:'r_bus_lampbox',...BLACK},...[[on?'#e8362a':'#8e2f28',far?1:-1],[on?'#ffb03a':'#a8702c',far?-1:1]].map(([c,k])=>({m:'r_bus_lens',c,gloss:.6,grime:on?0:.4,emit:on,at:[0,8.6*k,3.4]}))],at,rot);
const stopsign=turn=>[{m:'r_bus_stoparm',...BLACK},{m:'r_bus_stop',c:'#a02a24',gloss:.3,grime:.3},{m:'r_bus_stopmarks',c:'#cfcabb',grime:.3},{m:'r_bus_stopword',c:'#cfcabb',grime:.2,at:[27,0,2.2],rot:[0,0,turn]}];
const door=(x,a,mir)=>[{m:'r_bus_leaf',c:'#8c8878',pat:'paint',rust:.2,grime:.5,at:[x,-70.5,0],rot:[0,0,a],mir},{m:'r_bus_leafglass',...GLASS,at:[x,-70.5,0],rot:[0,0,a],mir}];
const bus=on=>[{m:'r_bus_body',...YEL(.36),seed:4},{m:'r_bus_hood',...YEL(.36),seed:9},{m:'r_bus_roof',c:'#9c998d',pat:'paint',rust:.18,gloss:.2,grime:.75,seed:14},
  {m:'r_bus_glass',...(on?{c:'#dcb676',emit:true,grime:.3}:GLASS)},{m:'r_bus_seats',...(on?{c:'#7c5430',emit:true,grime:.3}:{c:'#46525a',grime:.3})},{m:'r_bus_rails',c:'#454341',pat:'paint',rust:.45,gloss:.2,grime:.4},
  {m:'r_bus_hatch',...HATCH,at:[2,2,141.5],sc:[.95,.95,.7]},{m:'r_bus_hatch',...HATCH,at:[-105,-2,141.5],rot:[0,0,180],sc:[.95,.95,.7],seed:30},{m:'r_bus_words',...BLACK,at:[56,0,136.8],rot:[0,6,0]},
  ...[-45,45].flatMap((y,i)=>[...lampbox(on,[63,y,132],[0,38,0],i),...lampbox(on,[-160,y,131],[0,-32,0],i)]),
  ...[[128,-60],[128,60],[-104,-61],[-104,61]].flatMap(([x,y])=>[{m:'v_wheel',c:'#2a2a2c',grime:.6,at:[x,y,29],sc:[1.7,1.55,1.7]},{m:'v_hub',c:'#8d8c86',metal:.3,gloss:.3,at:[x,y,29],sc:[1.7,1.55,1.7]}]),
  {m:'v_bumper',...BLACK,at:[180,0,32],sc:[1.3,1.45,1.6]},{m:'v_bumper',...BLACK,at:[-180,0,32],rot:[0,0,180],sc:[1.3,1.6,1.6]},{m:'v_grille',...STEEL,at:[172,0,50],rot:[0,-14,0],sc:[1.2,1.3,2.4]},
  ...[-44,44].map(y=>({m:'v_lamp_round',c:on?'#ffeeb0':'#b9b293',emit:on,gloss:.6,grime:on?0:.4,at:[167,y,62],rot:[0,-45,y/6],sc:1.7})),
  {m:'r_bus_mirrors',...BLACK},{m:'r_bus_steps',...(on?{c:'#c98a42',emit:true,grime:.15}:{c:'#4a4640'})},
  ...(on?[...door(54.5,-58),...door(91.5,58,true)]:[...door(54.5,0),...door(91.5,0,true)]),
  ...grp(stopsign(on?90:0),on?[-20,-76,60]:[-46,-77,58],on?[-32,0,-90]:[78,0,0]),
  {...LITTER,at:[-60,-24,142],rot:[0,0,40]},{...LITTER,at:[-134,30,140],rot:[0,0,150],sc:.9},{...LITTER,at:[30,34,139],rot:[-14,0,-60],sc:.75},{...LITTER,at:[118,26,83],rot:[0,6,0],sc:.7},
  // Last, so the parts before it keep their place in the list, and with it their wear, in both frames
  ...(on?[{m:'r_bus_nosing',c:'#fbe0a0',emit:true,grime:0}]:[])];

// ---------- the signal bonfire: 0 the place for it, 1 stacked and ready, 2 burning. The ring is the same in all three
const RD=Math.PI/180, GREYS=['#8b877d','#77756f','#989184','#827c72'];
const RING=[['a',.54],['c',1.2],['b',.72],['a',.5],['b',.76],['c',1.25],['a',.56],['b',.7],['c',1.15],['a',.52],['b',.74],['c',1.2]].map(([n,k],i)=>{ const a=(i*30+[0,3,-2,2,-3,1,2,-1,3,-2,0,-3][i])*RD, r=43.5; return {m:'n_rock_'+n,c:GREYS[i*7%4],grime:.45,seed:i,at:[r*Math.cos(a),r*Math.sin(a),-1],rot:[0,0,a/RD+90+(i*67%40)-20],sc:k}; });
// A plank whose foot stands at angle a and distance r, leaning up at e degrees and turned w degrees past the middle
const lean=(m,L,a,r,e,w=0,roll=0,z=2,x={})=>{ const h=(a+180+w)*RD, c=Math.cos(e*RD); return {m,at:[r*Math.cos(a*RD)+Math.cos(h)*c*L/2,r*Math.sin(a*RD)+Math.sin(h)*c*L/2,z+Math.sin(e*RD)*L/2],rot:[roll,-e,h/RD],...x}; };
const A='r_pyre_plank_a', B='r_pyre_plank_b', W=(c,c2)=>({c,c2,pat:'wood',grime:.4}), CHAR={c:'#5a4a40',c2:'#44372f',pat:'wood',grime:.6};
const FOOT=[{m:'r_pyre_scorch',c:'#4a4440',c2:'#5c544c',pat:'skin',grime:.5},...RING];
const STACK=[lean(A,108,95,33,60,9,6,2,W('#a8855c','#86663f')),lean(B,98,150,35,60,8,-8,2,W('#bd9c70','#9a7a50')),lean(A,108,30,35,58,10,8,2,W('#9a7c5a','#785c3e')),lean(B,98,212,36,58,9,6,2,W('#b08448','#8c6432')),lean(A,108,332,36,60,8,-6,2,W('#c0a682','#9e8662')),lean(B,98,272,36,56,10,4,2,W('#ac865a','#8a6640'))];
// Burnt short and half fallen in: three still lean at the back, three lie across the coals
const FALLEN=[lean(A,86,62,38,50,8,8,2,{sc:[.8,1,1]}),lean(B,82,118,38,54,10,-8,2,{sc:[.84,1,1]}),lean(A,84,176,42,36,-8,-10,3,{sc:[.78,1,1]}),lean(B,64,226,50,14,-16,6,10,{sc:[.66,1,1]}),lean(A,66,318,51,12,20,-8,10,{sc:[.62,1.05,1]}),lean(B,60,8,50,22,14,10,9,{sc:[.62,1,1]})];
const FIRE={emit:true,grime:0,noshadow:true};
const pyre=[[...FOOT,{m:'r_pyre_ash',c:'#7e7a72',grime:.3},{m:'r_pyre_stubs',c:'#453c36',grime:.4}],
  [...FOOT,{m:'r_pyre_sticks',c:'#9a8260',c2:'#786244',pat:'wood',grime:.3,at:[0,-2,4],rot:[0,0,29]},...STACK,{m:'r_pyre_rag',c:'#8c4a40',c2:'#6c3a34',pat:'cloth',at:[-12,-31,5],rot:[14,0,8]},{m:'r_pyre_rag',c:'#4c6a78',c2:'#3c545f',pat:'cloth',at:[22,-24,5],rot:[10,0,48],sc:.9},{m:'r_pyre_rag',c:'#a89c80',c2:'#8c8068',pat:'cloth',at:[-33,-6,5],rot:[0,-10,-70],sc:.85}],
  [...FOOT,{m:'r_pyre_embers',c:'#b8380c',c2:'#f09030',pat:'skin',...FIRE},...FALLEN.flatMap((p,i)=>[{...p,...CHAR,seed:i*5+1},{...p,m:'r_pyre_cracks',c:'#e86a1c',c2:'#ffb84a',pat:'skin',...FIRE}]),{m:'r_pyre_flame',c:'#d04a10',c2:'#f49a2c',pat:'skin',sc:[1.15,1.12,1.05],...FIRE},{m:'r_pyre_core',c:'#fbb040',c2:'#ffe484',pat:'skin',psize:4,at:[0,-3,0],sc:[1.3,1.3,1.1],...FIRE}]];

// ---------- the army column: plain cargo trucks, engines running. 0 the front one, its cover laced shut; 1 the last one, its cover rolled back and its tailgate down; 2 and 3 the same two on a road that runs down the map
const DRAB=(c,rust=.22)=>({c,pat:'paint',rust,gloss:.25,metal:.1,grime:.6}), CLOTH=(c,c2)=>({c,c2,pat:'cloth',grime:.55}), RUBBER={c:'#2a2a2c',grime:.7}, LIT={c:'#ffeeb0',emit:true,gloss:.6,grime:0}, RED={c:'#e8362a',emit:true,gloss:.6,grime:0};
const army=(last,paint=DRAB(last?'#59603a':'#525c3c',last?.16:.1),seed=last?20:3)=>[{m:'r_truck_cab',...paint,seed},{m:'r_truck_glass',...GLASS},{m:'r_truck_bed',...paint,seed:seed+4},{m:'r_truck_guard',...BLACK},{m:'r_truck_planks',c:'#8c7350',c2:'#6e5a3c',pat:'wood',grime:.5},
  {m:last?'r_truck_no07':'r_truck_no12',c:'#c4bf9f',grime:.35,at:[43,0,125.6]},
  ...[[118,-46],[118,46],[-74,-46],[-74,46],[-124,-46],[-124,46]].flatMap(([x,y])=>[{m:'v_wheel',...RUBBER,at:[x,y,27],sc:[1.6,1.5,1.6]},{m:'v_hub',c:'#5b6142',grime:.6,at:[x,y,27],sc:[1.6,1.5,1.6]}]),
  {m:'v_grille',...BLACK,at:[160,0,56],rot:[0,-8,0],sc:[1,1,2]},...[-43,43].flatMap(y=>[{m:'v_lamp_round',...LIT,at:[163,y,60],rot:[0,-30,0],sc:1.5},{m:'v_lamp_round',...RED,at:[-167,y*1.2,50],rot:[0,-20,180],sc:.9}]),
  ...(last?[{m:'r_truck_canvas_b',...CLOTH('#6c7450','#59613f'),seed:7},{m:'r_truck_bows',c:'#9a8058',c2:'#7c6644',pat:'wood',grime:.4},{m:'r_truck_patch',...CLOTH('#84805a','#726e4c'),at:[-55,-17,136.5],rot:[-4,0,9]},{m:'r_truck_patch',...CLOTH('#4f5a3e','#424c33'),at:[-13,24,137],rot:[10,0,84],sc:.9},
      {m:'r_truck_gate',...paint,seed:31,at:[-167,0,56],rot:[0,-96,0]},{m:'v_bundle',c:'#6e6a48',c2:'#5a563a',pat:'cloth',grime:.5,at:[-112,20,60],rot:[0,0,70],sc:.8},{...LITTER,at:[-30,30,140],rot:[0,0,30],sc:.8},{...LITTER,at:[112,16,87],rot:[0,7,120],sc:.7}]
    :[{m:'r_truck_canvas_a',...CLOTH('#7a7650','#666341'),seed:2},{m:'r_truck_gate',...paint,seed:31,at:[-168,0,57]},{m:'v_bundle',...CLOTH('#5c5f46','#4a4d38'),at:[-8,0,142],rot:[0,0,90],sc:.9},{...LITTER,at:[-100,-20,140],rot:[0,0,60],sc:.9},{...LITTER,at:[-140,26,139],rot:[0,0,150],sc:.8}])];
const DOWN=[0,0,-90];

export default [{name:'convoy',width:1024,sprites:[
 {name:'fx.army',s:S,cell:[124,124],ground:true,frames:[{parts:army(false)},{parts:army(true)},{parts:grp(army(false),[0,0,0],DOWN)},{parts:grp(army(true),[0,0,0],DOWN)}]},
]},{name:'routes',width:1024,sprites:[
 {name:'fx.bus',s:S,cell:[140,120],ground:true,frames:[{parts:bus(false)},{parts:bus(true)}]},
 {name:'fx.pyre',s:S,cell:[72,84],org:[34,48],ground:true,frames:pyre.map(parts=>({parts}))},
]}];
