// Indoor furniture, one tile each (128 mm). Everything faces -Y, the bottom of the screen, unless a line says otherwise.
const S={s:.25,cell:[60,64],ground:true};
const WOOD={pat:'wood',grime:.5}, CLOTH={pat:'cloth',grime:.5}, STEEL={c:'#8b9092',gloss:.45,metal:.5,grime:.5}, BRASS={c:'#b8923e',gloss:.6,metal:.6,grime:.3};
const oak={...WOOD,c:'#8a6844',c2:'#694b30'}, walnut={...WOOD,c:'#6e4f36',c2:'#523823'}, pine={...WOOD,c:'#a58256',c2:'#83623c'};
// Turns and shifts a set of parts together: about z by r degrees, then to [x, y, z]
const put=(list,x=0,y=0,z=0,r=0)=>{ const a=r*Math.PI/180, c=Math.cos(a), s=Math.sin(a); return list.map(p=>{ const q=p.at||[0,0,0], o=p.rot||[0,0,0]; return {...p,at:[x+q[0]*c-q[1]*s,y+q[0]*s+q[1]*c,z+q[2]],rot:[o[0],o[1],o[2]+r]}; }); };

/* ---------- living room ---------- */
const FAB=[['#7c5a7e','#604562'],['#97553a','#74402c'],['#447068','#34564f'],['#8c7a3c','#6b5c2c']];   // plum, rust, teal, mustard-olive: sofas and blankets
const sofa=(i,extra)=>{ const [c,c2]=FAB[i]; return [{m:'f_sofa_frame',c:c2,c2:'#3c3029',...CLOTH,grime:.6},{m:'f_sofa_cushions',c,c2:'#5a463a',...CLOTH,grime:.6},{m:'f_sofa_feet',...walnut},...extra]; };
const cushion=(c,at,rot)=>({m:'f_cushion',c,c2:'#7a6a50',...CLOTH,at,rot});
const mug=(x,y,z,c,r=0)=>put([{m:'f_mug',c,gloss:.4,grime:.2},{m:'f_disc',c:'#3f2c20',gloss:.7,grime:0,at:[0,0,8.5]}],x,y,z,r);
const table=[{m:'f_table_top',...oak},{m:'f_table_legs',...walnut}];
const ring=(x,y,r,sc=1)=>({m:'f_cupring',c:'#523620',grime:0,at:[x,y,74.9],rot:[0,0,r],sc});
const plate=(x,y,z,r,food)=>put([{m:'f_plate',c:'#c9c3b2',gloss:.35,grime:.3},...(food?[{m:'f_scraps',c:food,grime:.2,at:[0,0,1.2]}]:[])],x,y,z,r);
const bottle=[{m:'f_bottle',c:'#47683f',gloss:.8,grime:.2},{m:'f_bottle_label',c:'#c3b590',grime:.3}];
const paper=[{m:'f_paper',c:'#b9b29c',grime:.4},{m:'f_print',c:'#625e55',grime:0}];
const tv=(()=>{ const t=[-14,0,0], a=[0,-22,26]; return [{m:'f_tv_stand',...walnut},{m:'f_tv_front',c:'#b08a60',c2:'#8f6c48',...WOOD,at:a,rot:t},{m:'f_tv_glass',c:'#3a4a4a',gloss:.95,grime:.1,at:a,rot:t},{m:'f_tv_glint',c:'#8fa3a4',grime:0,at:a,rot:t},{m:'f_tv_knobs',c:'#cfc6ab',gloss:.15,grime:.1,at:a,rot:t},{m:'f_tv_back',c:'#5d574f',grime:.6,at:[0,-20,26]},{m:'f_antenna',c:'#a9a9a2',metal:.4,gloss:.5,grime:.1,at:[2,4,77]},{m:'f_vcr',c:'#4b4d50',grime:.4,at:[-20,-8,6.5]}]; })();
// Leaves fan out from the stalks: rings of [count, height, lift, length, turn]
const fan=(m,rings,cols,c2)=>rings.flatMap(([n,z,up,sc,t0,r=3])=>Array.from({length:n},(_,i)=>{ const j=((i*7+n*3)%5-2)/2, a=t0+i*360/n+j*9, q=a*Math.PI/180; return {m,c:cols[(i*2+n)%cols.length],c2,pat:m==='f_leaf'?'plain':'skin',grime:.12,gloss:.18,at:[Math.cos(q)*r,Math.sin(q)*r,z+j*2],rot:[j*10,-(up+j*7),a],sc:sc*(1+j*.08),seed:i*3+n}; }));
const pot=[{m:'f_planter',c:'#a5674a',grime:.5},{m:'f_soil',c:'#4b392b',grime:.3}];
const GREEN=['#4d7a44','#5f8c50','#41693f','#729c5c'], BROWN=['#8f713f','#7d5f38','#9b8447','#6f6a3c'];
const plant=[[{m:'f_saucer',c:'#935a42'},...pot,{m:'f_stalks',c:'#5c6b3a'},...fan('f_leaf',[[7,42,-4,1,0],[6,54,16,.95,25],[5,64,38,.8,10],[3,68,62,.6,50]],GREEN,'#86a862')],
  [{m:'f_saucer',c:'#935a42'},...pot,{m:'f_stalks',c:'#7a6a42',at:[0,0,2]},...fan('f_leaf_dry',[[5,54,10,1.15,10,9],[4,66,24,1,50,5]],BROWN,'#a8905a'),{m:'f_leaf',c:'#7c8044',c2:'#a39a55',pat:'skin',at:[0,0,62],rot:[0,-8,-60],sc:.8},...[[34,-26,200],[-36,-22,40],[-30,26,100],[26,30,300]].map(([x,y,r],i)=>({m:'f_leaf_dry',c:BROWN[i],c2:'#a8905a',pat:'skin',at:[x,y,2],rot:[180,0,r],sc:.8}))],
  [...pot.map(p=>({...p,at:[-46,16,20],rot:[0,84,-16]})),{m:'f_spill',c:'#5a4433',c2:'#3f2f23',pat:'skin',grime:.2,at:[-14,6,0],rot:[0,0,-24],sc:[1.15,1.15,1]},{m:'f_spill',c:'#5a4433',c2:'#3f2f23',pat:'skin',grime:.2,at:[-8,-14,0],rot:[0,0,-70],sc:[.7,.7,.7]},
    ...[[-22,14,24,-62,1],[-8,9,20,-34,.95],[-6,12,26,-6,1.05],[-10,14,24,22,1],[-20,16,28,52,.9],[-4,10,32,8,.7],[-14,10,30,-46,.7]].map(([x,y,z,a,sc],i)=>({m:'f_leaf',c:['#66803f','#7a8a48','#557038'][i%3],grime:.2,gloss:.18,at:[x,y,z],rot:[(i%3-1)*14,[14,8,4,10,16,-14,-10][i],a],sc,seed:i})),{m:'f_leaf_dry',c:BROWN[2],c2:'#a8905a',pat:'skin',at:[-22,-34,2],rot:[180,0,190],sc:.9}]];

/* ---------- kitchen ---------- */
// A sliver of the next piece, unseen: it keeps light from leaking in at the open left end
const sill=ms=>ms.map(m=>({m,hide:true,at:[-70.4,0,0],sc:[.1,1,1]}));
const cabinet=[...sill(['f_counter_base','f_counter_top']),{m:'f_counter_base',c:'#ccd8b8',c2:'#aebc9c',pat:'paint',grime:.6},{m:'f_counter_pulls',c:'#e0dccb',metal:.5,gloss:.5,grime:.2}], TOP={c:'#aea48c',gloss:.15,grime:.6};
const counter=(...x)=>[...cabinet,{m:'f_counter_top',...TOP},...x];
const canister=(x,y,sc,c)=>({m:'f_canister',c,gloss:.3,grime:.3,at:[x,y,90],sc});
const carton=(c,x,y,z,rot)=>[{m:'f_carton',c,grime:.3,at:[x,y,z],rot}];
const counters=[counter(),[...cabinet,{m:'f_counter_top_sink',...TOP},{m:'f_sink',c:'#9aa1a3',gloss:.55,metal:.45,grime:.4},{m:'f_faucet',c:'#b4b9ba',gloss:.7,metal:.6,grime:.1},{m:'f_disc',c:'#4a4f50',at:[-19,-5,67]},...plate(-28,-12,68,0,'#6a4a2c').map(p=>({...p,rot:[14,-10,0]})),...mug(28,-14,91,'#a8894a',60)],
  counter({m:'f_coffee',c:'#5b4f4a',gloss:.35,grime:.3,at:[-38,10,90]},{m:'f_carafe',c:'#3a2c24',gloss:.8,grime:.1,at:[-38,1,95]},...mug(-14,-14,90,'#a8503a',-20),...mug(-2,-3,90,'#8fa0a0',50),canister(12,20,1.1,'#a88a4e'),canister(34,21,.9,'#8f5a44'),...carton('#a8743c',8,-8,94,[90,0,76]),{m:'f_scraps',c:'#b08a4a',at:[47,-19,90],sc:1.3}),
  counter({m:'f_board',...WOOD,c:'#b48d5a',c2:'#8f6a3e',at:[-32,-8,90],rot:[0,0,8]},{m:'f_bread',c:'#a8793f',c2:'#8a5f30',grime:.3,at:[-28,-7,94],rot:[0,0,24]},{m:'f_pan',c:'#4c4e51',gloss:.4,metal:.3,grime:.4,at:[16,-10,90],rot:[0,0,-32]},{m:'f_scraps',c:'#6a4c2c',at:[16,-10,92],sc:1.4},{m:'f_pot',c:'#9aa0a0',gloss:.5,metal:.5,grime:.4,at:[42,13,90],rot:[0,0,20]},{m:'f_pot_lid',c:'#a5abab',gloss:.5,metal:.5,grime:.3,at:[42,13,108],rot:[4,-6,0]})];

/* ---------- bedroom and bathroom ---------- */
const LINEN={c:'#b9b19c',c2:'#97896c',...CLOTH};
// Blankets lie flat in the sun, so they take a darker dye to match the sofas
const shade=h=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*.84).toString(16).padStart(2,'0')).join('');
const bed=i=>[{m:'f_bed_frame',...[walnut,oak,walnut,oak][i]},{m:'f_mattress',...LINEN,seed:i*5+1},{m:'f_bed_pillow',c:'#c2bcaa',c2:'#a3967a',...CLOTH,at:[[-3,34,51],[4,33,51],[0,35,51],[-5,33,51]][i],rot:[8,0,[4,-6,-2,9][i]]},{m:'f_blanket',c:shade(FAB[i][0]),c2:shade(FAB[i][1]),...CLOTH,mir:i%2===1,seed:i*3+2}];
const drawer=(y,z,tilt=0,r=0)=>[{m:'f_drawer',c:'#b58c62',c2:'#94704a',...WOOD},{m:'f_drawer_knobs',...BRASS}].map(p=>({...p,at:[0,y,z],rot:[tilt,0,r]}));
const chest=[{m:'f_dresser',...walnut,c:'#7a5638'}];
const dresser=[put([...chest,...drawer(-24,10),...drawer(-24,36),...drawer(-24,62),{m:'f_runner',c:'#b5aa8e',c2:'#97896c',...CLOTH,at:[6,-28,95]},{m:'f_lamp_base',c:'#7f9490',gloss:.4,at:[-36,6,95]},{m:'f_lamp_shade',c:'#bfa873',grime:.3,at:[-36,6,95]},...[{m:'f_photo',...BRASS},{m:'f_photo_print',c:'#c9bfa4'}].map(p=>({...p,at:[34,2,95],rot:[-26,0,-14]}))],0,6),
  put([...chest,...drawer(-56,9,7,-2),...drawer(-34,36),...drawer(-46,62,4,2),{m:'f_clothes',c:'#8f4f48',c2:'#6e3a36',...CLOTH,at:[-8,-46,62],rot:[4,0,2]},{m:'f_clothes',c:'#6b7f90',c2:'#51616f',...CLOTH,at:[20,-56,9],rot:[7,0,-2],mir:true},...[{m:'f_photo',...BRASS},{m:'f_photo_print',c:'#c9bfa4'}].map(p=>({...p,at:[24,2,97],rot:[-88,0,-34]}))],0,18)];
const CHINA={c:'#c3c2b8',gloss:.6,grime:.5};
const toilet=[{m:'f_toilet',...CHINA},{m:'f_toilet_seat',c:'#d0cbb9',gloss:.4,grime:.4},{m:'f_toilet_water',c:'#5f6a52',gloss:.9,grime:.4},{m:'f_toilet_lever',c:'#b4b9ba',metal:.6,gloss:.6,grime:.1},{m:'f_paper_roll',c:'#c9c4b6',grime:.3,at:[13,33,90.4],rot:[0,0,12]}];
const tub=[{m:'f_tub',...CHINA,grime:.7},{m:'f_tub_feet',...BRASS},{m:'f_tub_taps',c:'#b5ae94',metal:.5,gloss:.6,grime:.2},{m:'f_tub_water',c:'#5f5a40',c2:'#4a4530',gloss:.9,grime:.6},{m:'f_towel',c:'#7f979a',c2:'#647a7e',...CLOTH,at:[-20,-30.4,52]}];

/* ---------- boxes, hospital, seats ---------- */
const box=(x,y,z,r,sc=1,c='#a07c50')=>put([{m:'f_box',c,c2:'#7f6040',grime:.6,seed:x+z+7},{m:'f_box_tape',c:'#bfae88',grime:.3}].map(p=>({...p,sc})),x,y,z,r);
const boxes=[[...box(-27,-6,0,3,[1.02,1.05,1]),...box(27,-9,0,-5,[.98,1,.84],'#93714a'),...box(-8,2,35.6,13,[.92,.9,.8],'#ab8759')],
  [...box(-6,8,0,-4,[1.45,1.3,1.1],'#93714a'),...box(-4,10,39.4,7,[1.12,1.1,.95]),...box(-10,12,73.4,-12,[.8,.8,.7],'#ab8759'),...box(35,-26,0,24,[.72,.72,.7],'#ab8759')],
  [...box(-20,20,0,-3,[1.25,1.05,1.05],'#93714a'),...put([{m:'f_box_open',c:'#a88356',c2:'#7f6040',grime:.6},{m:'f_clothes',c:'#6d7f6a',c2:'#55644f',...CLOTH,at:[7,-15,8],sc:[.8,.8,.9]},{m:'f_book_cover',c:'#8f4a40',at:[11,-6,26],rot:[14,20,30]},{m:'f_book_pages',c:'#c0b695',at:[11,-6,26],rot:[14,20,30]}],14,-20,0,10),...box(-14,22,37.6,16,[.75,.75,.6])]];
const wheels=[[33,47],[-33,47],[33,-49],[-33,-49]].map(([x,y],i)=>({m:'f_caster',c:'#4f5154',at:[x,y,0],rot:[0,0,i*50]}));
const HB=[{m:'f_hbed_frame',...STEEL},{m:'f_hbed_panels',c:'#a9ae9a',grime:.5,gloss:.2},...wheels], rail=(x,y,z,rot)=>({m:'f_hbed_rail',c:'#aab0b3',metal:.5,gloss:.5,grime:.3,at:[x,y,z],rot});
const hbed=[[...HB,{m:'f_hbed_mattress',c:'#b7b6a8',grime:.4},{m:'f_hbed_sheet',c:'#86a3ab',c2:'#6d8890',...CLOTH},{m:'f_bed_pillow',c:'#c6c2b4',c2:'#a89d84',...CLOTH,at:[0,33,60],rot:[21,0,3],sc:[.92,.86,.9]},rail(-39.5,-2,32),rail(39.5,-2,32)],
  [...HB,{m:'f_hbed_mattress',c:'#84968f',grime:.8,stain:[[8,6,47,15],[-8,-18,46,11],[14,-32,46,8],[-4,34,54,10]]},rail(-39.5,-2,32),rail(44,-4,28,[0,158,0]),{m:'f_clothes',c:'#b7b3a3',c2:'#8f8468',...CLOTH,at:[12,-44,29],rot:[0,0,8],stain:[[-14,6,20,9]]}]];
const chairParts=c=>[{m:'f_chair_frame',...oak,c:'#80603f'},{m:'f_chair_seat',c,c2:'#8a5a48',pat:'skin',gloss:.3,grime:.4}];
const chair=[put(chairParts('#9c5340'),0,-4),put(chairParts('#9c5340'),0,0,0,58),put(chairParts('#9c5340').map(p=>({...p,at:[-44,0,26],rot:[0,75,0]})),0,6,0,-32)];
const bench=[{m:'f_bench_slats',...oak,c:'#93704a',c2:'#6f5133'},{m:'f_bench_legs',c:'#5f6668',metal:.3,gloss:.3,grime:.6}];
const bunk=[{m:'f_bunk_frame',c:'#7f8a90',c2:'#69737a',pat:'paint',rust:.2,gloss:.3,metal:.3},...[[30,'#8b8a68',2],[87,'#747c5c',0]].flatMap(([z,c,k])=>[{m:'f_bunk_mattress',c:'#b0a88e',c2:'#7f8a90',pat:'cloth',at:[0,0,z],seed:k+1},{m:'f_bunk_blanket',c,c2:'#5c6448',...CLOTH,at:[0,0,z],mir:k>0,seed:k+4},{m:'f_bed_pillow',c:'#bdb7a4',c2:'#a3967a',...CLOTH,at:[-4,36,z+16],rot:[4,0,-5],sc:[.94,.86,.8]}])];

/* ---------- school, church, store ---------- */
const DESK=[...put([{m:'f_sdesk_top',...pine,c:'#a8824e'},{m:'f_sdesk_frame',c:'#7f888c',metal:.4,gloss:.4}],0,20)], schair=(x,y,r)=>put([{m:'f_schair_shell',c:'#a85f3a',c2:'#8a4c2c',gloss:.35,grime:.5},{m:'f_schair_legs',c:'#8d9498',metal:.5,gloss:.5}],x,y,0,r);
const book=(c,x,y,z,r,sc=1)=>put([{m:'f_book_cover',c,grime:.4},{m:'f_book_pages',c:'#c0b695'}].map(p=>({...p,sc})),x,y,z,r);
const reader=(x,y,z,r,sc=1)=>put([{m:'f_open_book',c:'#c4bb9f',grime:.3},{m:'f_text_lines',c:'#7a7363',grime:0}].map(p=>({...p,sc})),x,y,z,r);
const sdesk=[[...DESK,...schair(2,-32,-5)],[...DESK,...schair(-5,-34,14),...reader(-8,14,72,6),...book('#7d3f3a',25,20,72,-12),...book('#48687a',24,19,78,10,[.9,.9,.9]),{m:'f_pencil',c:'#b8923e',at:[10,3,73.3],rot:[0,0,32]}]];
const PW={...walnut,c:'#94694a',c2:'#74503a'};
const pew=[...put([{m:'f_pew',...PW},{m:'f_pew_rack',...PW,c:'#c8946a',c2:'#a07450'},...sill(['f_pew','f_pew_rack']),{m:'f_pew_cushion',c:'#7f3f3e',c2:'#653130',...CLOTH},...[[-44,'#ee7468'],[-32,'#8cc0dc'],[10,'#ee7468'],[38,'#e6c672']].flatMap(([x,c],i)=>[['f_book_cover',c],['f_book_pages','#d8cfae']].map(([m,c])=>({m,c,grime:.2,at:[x,-30,68],rot:[-82,0,i*4-6],sc:[.72,.86,.8]})))],0,5)];
const stick=(x,y,sc,h)=>[{m:'f_candlestick',...BRASS,at:[x,y,85],sc},{m:'f_candle',c:'#cfc6aa',grime:.2,at:[x,y,85+22*sc],sc:[1,1,h]}];
const altar=[{m:'f_altar_table',...walnut},{m:'f_altar_cloth',c:'#c9c5b8',c2:'#aaa084',...CLOTH,grime:.4},{m:'f_altar_trim',...BRASS},{m:'f_runner',c:'#6f4a72',c2:'#593a5c',...CLOTH,at:[0,-31.4,85],sc:[1,1.25,1.2]},{m:'f_cross',...BRASS,c:'#c49a42',at:[0,12,86],rot:[-20,0,0]},...stick(-38,12,1,1),...stick(38,12,1,.7),...reader(0,-12,87,0,.8)];
const GOODS={B:c=>[{m:'f_goods_boxes',c,grime:.3},{m:'f_goods_bands',c:'#c4b994',grime:.2}],C:c=>[{m:'f_goods_cans',c,gloss:.35,grime:.2},{m:'f_goods_can_labels',c:'#d2c8a8',grime:.2}],T:c=>[{m:'f_goods_bottles',c,gloss:.6,grime:.2},{m:'f_goods_caps',c:'#c4bda9',grime:.1}],G:c=>[{m:'f_goods_bags',c,gloss:.35,grime:.3}],x:c=>carton(c,-14,6,4,[90,0,70]),o:c=>[{m:'f_goods_boxes',c,grime:.3,at:[-10,0,0],sc:[.45,1,1]},{m:'f_goods_bands',c:'#c4b994',at:[-10,0,0],sc:[.45,1,1]}],_:()=>[]};
const RACK=[{m:'f_rack_frame',c:'#87919a',c2:'#6f7981',pat:'paint',rust:.04,gloss:.25,metal:.2,grime:.6},{m:'f_rack_strips',c:'#b9b08e',grime:.4}], SHELF=[[12,-32],[44,-7],[76,18]];
const rack=(...rows)=>put([...RACK,...rows.flatMap((row,j)=>row.flatMap(([k,c],i)=>put(GOODS[k](c),-36+i*36,SHELF[j][1],SHELF[j][0],((i*5+j*3)%4-1.5)*2)))],0,4);
const R='#9c4f3c',O='#b07d3a',Y='#b09a48',G='#5f7f50',B='#4f7488',P='#7d5877',W='#b3a98c';
const racks=[rack([['B',R],['T',B],['_']],[['C',O],['_'],['G',Y]],[['T',G],['B',P],['x',O]]),rack([['G',O],['C',R],['B',G]],[['_'],['B',Y],['x',B]],[['C',B],['_'],['G',R]]),rack([['C',G],['_'],['T',Y]],[['T',P],['G',B],['_']],[['_'],['o',R],['C',O]]),rack([['x',Y],['B',B],['C',P]],[['B',O],['_'],['_']],[['G',G],['T',R],['_']])];

const sprites={
 sofa:[sofa(0,[cushion('#b39a52',[-26,2,52],[-38,8,14])]),sofa(1,[{m:'f_throw',c:'#b3a68c',c2:'#8b7d66',...CLOTH}]),sofa(2,[cushion('#b06a3e',[26,1,52],[-42,-6,-18]),cushion('#c2b48f',[8,-4,49],[-24,4,20])]),sofa(3,[cushion('#7f4438',[24,-8,48],[-12,4,35])])],
 table:[[...table,ring(-22,8,20),ring(-9,-2,140,.9),ring(26,-22,260,1.05),...mug(18,10,75,'#a8503a',-30)],[...table,...plate(-24,-10,75,0,'#6a4a2c'),...plate(24,14,75,60,'#7c6a34'),{m:'f_fork',c:'#a9a9a4',metal:.4,gloss:.4,grime:.1,at:[-5,-12,75],rot:[0,0,80]},{m:'f_fork',c:'#a9a9a4',metal:.4,gloss:.4,grime:.1,at:[41,10,75],rot:[0,0,115]},...bottle.map(p=>({...p,at:[-12,20,80.6],rot:[0,90,-16]}))],[{m:'f_rtable_top',...pine},{m:'f_rtable_base',...oak},...put(paper,-10,-6,75,18),...mug(22,12,75,'#4f6f7c',30)]],
 tv:[tv],
 plant,counter:counters,bed:[0,1,2,3].map(bed),dresser,toilet:[toilet],tub:[tub],boxes,hbed,chair,bench:[bench],bunk:[bunk],sdesk,pew:[pew],altar:[altar],rack:racks,
};
// Counters and pews are exactly one tile wide. Their cell starts at the tile's left edge, so a run of them shows no seam.
const JOIN={cell:[46,64],org:[16,32]}, OPT={counter:JOIN,pew:JOIN};
// Weathering: every color loses a part of its saturation, so the whole set sits together.
const mute=(h,k)=>{ const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), g=v[0]*.3+v[1]*.59+v[2]*.11; return '#'+v.map(x=>Math.round(x+(g-x)*k).toString(16).padStart(2,'0')).join(''); };
const worn=p=>({...p,c:mute(p.c||'#888888',.26),...(p.c2?{c2:mute(p.c2,.26)}:{})});
export default [{name:'furniture',width:1024,sprites:Object.entries(sprites).map(([n,f])=>({name:'furn.'+n,...S,...OPT[n],frames:f.map(parts=>({parts:parts.map(worn)}))}))}];
