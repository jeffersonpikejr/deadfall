// Inventory icons, which also lie on the ground: food, drink, medicine, tools, supplies and bags. Also the alarm radio as it lies in the world.
const D=Math.PI/180, mm=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j])), mv=(a,v)=>a.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
const X=a=>{ const c=Math.cos(a*D),s=Math.sin(a*D); return [[1,0,0],[0,c,-s],[0,s,c]]; }, Y=a=>{ const c=Math.cos(a*D),s=Math.sin(a*D); return [[c,0,s],[0,1,0],[-s,0,c]]; }, Z=a=>{ const c=Math.cos(a*D),s=Math.sin(a*D); return [[c,-s,0],[s,c,0],[0,0,1]]; };
const euler=m=>[Math.atan2(m[2][1],m[2][2])/D,Math.asin(Math.max(-1,Math.min(1,-m[2][0])))/D,Math.atan2(m[1][0],m[0][0])/D].map(v=>+v.toFixed(3));
// Turns a group of parts as one: spin about z, then tilt about x (below 0 leans back and shows the front), then roll in the picture (below 0 leans right), then a move. The item camera looks down at 52 degrees.
const pose=(parts,{spin=0,tilt=0,roll=0,at=[0,0,0]}={})=>{ const G=mm(mm(X(38),mm(Z(roll),X(-38))),mm(X(tilt),Z(spin))); return parts.map(p=>{ const r=p.rot||[0,0,0], L=mm(Z(r[2]),mm(Y(r[1]),X(r[0]))); return {...p,rot:euler(mm(G,L)),at:mv(G,p.at||[0,0,0]).map((v,i)=>+(v+at[i]).toFixed(3))}; }); };
const item=(name,parts,o)=>({name:'item.'+name,view:'item',fit:true,cell:[32,32],outline:1.8,frames:[{parts:o?pose(parts,o):parts}]});

const TIN={c:'#bcc1c5',gloss:.5,metal:.45,grime:.3}, STEEL={c:'#c4cbd1',gloss:.6,metal:.4,grime:.2}, LBL={gloss:.15,grime:.2};
const capsule=(at,rot,a,b)=>pose([{m:'i_capsule_half',c:a,gloss:.5,grime:0},{m:'i_capsule_half',c:b,gloss:.5,grime:0,rot:[0,0,180]}],{spin:rot,at});

const chips=[{m:'i_chips_bag',c:'#eaa81e',gloss:.45,grime:.15},{m:'i_chips_crimp',c:'#d23a2e',gloss:.3,grime:.1},{m:'i_chips_badge',c:'#d23a2e',gloss:.4,grime:.1},{m:'i_chip',c:'#ffdc7a',grime:.1,at:[0,-19.5,0],rot:[0,-14,0]}];
const beans=[{m:'i_can_open',...TIN},{m:'i_can_label',c:'#2f8a7a',...LBL},{m:'i_can_band',c:'#eadfbe',...LBL},{m:'i_beans_fill',c:'#c8652a',gloss:.5,grime:.1},{m:'i_can_lid',...TIN}];
const soup=[{m:'i_can',...TIN},{m:'i_can_label',c:'#c8322a',...LBL},{m:'i_can_band',c:'#f0e2bc',...LBL},{m:'i_can_pull',c:'#8b9298',gloss:.5,metal:.4,grime:.2}];
const jerky=[{m:'i_jerky_pouch',c:'#d8bd8c',c2:'#b89a68',grime:.2},{m:'i_jerky_band',c:'#b8382a',...LBL},{m:'i_jerky_strips',c:'#983c26',c2:'#c06a42',pat:'wood',gloss:.35,grime:.2}];
const mre=[{m:'i_mre_pouch',c:'#c0a46a',grime:.25},{m:'i_mre_marks',c:'#6a4c2a',grime:.1}];
const water=[{m:'i_water_body',c:'#4fb0ea',gloss:.8,grime:0},{m:'i_water_label',c:'#f2f6f8',...LBL},{m:'i_water_wave',c:'#2a6cc0',...LBL},{m:'i_bottle_cap',c:'#2a5fb0',gloss:.4,grime:.1,at:[0,0,86]}];
const soda=[{m:'i_soda_body',c:'#9a3fae',gloss:.6,metal:.2,grime:.1},{m:'i_soda_wave',c:'#f6e2b0',...LBL},{m:'i_soda_bubbles',c:'#f08ac8',...LBL},{m:'i_soda_top',...STEEL}];
const energy=[{m:'i_energy_body',c:'#2c479c',gloss:.6,metal:.2,grime:.1},{m:'i_energy_band',...STEEL},{m:'i_energy_bolt',c:'#ffdc22',gloss:.3,grime:0},{m:'i_soda_top',...STEEL,at:[0,0,36],sc:.7}];
const bandage=[{m:'i_gauze',c:'#efe6d0',c2:'#d8ccb0',pat:'cloth',grime:.2},{m:'i_gauze_cross',c:'#d03428',grime:.1}];
const pills=[...pose([{m:'i_pill_bottle',c:'#f07e1e',gloss:.7,grime:.05},{m:'i_pill_label',c:'#f4f0e6',...LBL},{m:'i_pill_label_bar',c:'#4470b0',...LBL},{m:'i_pill_cap',c:'#f4f1e8',gloss:.3,grime:.15}],{tilt:-22,roll:-16}),
  ...capsule([-22,-30,7],35,'#d8342c','#f4f0e6'),...capsule([14,-34,7],-25,'#2f78c0','#f4f0e6'),{m:'i_tablet',c:'#f4f1e8',grime:.05,at:[-3,-40,0],rot:[12,0,40]},{m:'i_tablet',c:'#f4f1e8',grime:.05,at:[-32,-12,0],rot:[0,14,-20]}];
const antiseptic=[{m:'i_squirt_body',c:'#9a4e20',gloss:.6,grime:.1},{m:'i_squirt_label',c:'#f0e9d6',...LBL},{m:'i_squirt_cross',c:'#1f9488',...LBL},{m:'i_squirt_nozzle',c:'#f2efe6',gloss:.3,grime:.1}];
const WOOD={c:'#cc9552',c2:'#9a6430',pat:'wood',grime:.2}, RAG={c:'#efe5cc',c2:'#d4c6a4',pat:'cloth',grime:.2};
const splint=[{m:'i_slat',...WOOD,at:[0,14,0]},{m:'i_slat',...WOOD,at:[2,-14,0],rot:[0,0,180]},{m:'i_splint_wrap',...RAG,at:[-29,0,0]},{m:'i_splint_wrap',...RAG,at:[27,0,0]},{m:'i_splint_knot',...RAG,at:[27,0,0]}];
const medkit=[{m:'i_medkit_case',c:'#d02c24',gloss:.35,grime:.2},{m:'i_medkit_cross',c:'#f8f4ea',grime:.1},{m:'i_medkit_trim',c:'#d9d6cc',gloss:.4,metal:.3,grime:.2}];
const antibiotics=[{m:'i_abx_box',c:'#f4f2ea',grime:.15},{m:'i_abx_stripe',c:'#2f9e58',...LBL},...pose([{m:'i_blister_foil',c:'#b8c0c8',gloss:.6,metal:.35,grime:.1},{m:'i_blister_pills',c:'#e0402e',gloss:.5,grime:0}],{tilt:-24,roll:14,at:[24,-26,30]})];
const stim=[{m:'i_stim_body',c:'#f4c81c',gloss:.45,grime:.1},{m:'i_stim_cap',c:'#e0541e',gloss:.4,grime:.1},{m:'i_stim_label',c:'#f6f2e6',...LBL},{m:'i_stim_window',c:'#2f6cb4',...LBL}];
const flash=[{m:'i_flash_body',c:'#5c7c8c',gloss:.5,metal:.3,grime:.2},{m:'i_flash_trim',c:'#d8ac34',gloss:.5,metal:.3,grime:.1},{m:'i_flash_lens',c:'#ffd84a',emit:true},{m:'i_flash_lens',c:'#fffbe0',emit:true,at:[20,0,0],sc:[.62,.66,.66]}];
const cell=[{m:'i_battery',c:'#1f9478',gloss:.5,grime:.1},{m:'i_battery_band',c:'#ecb634',gloss:.6,metal:.35,grime:.1},{m:'i_battery_nub',...STEEL}];
const battery=[...pose(cell,{at:[-12,10,0],tilt:-14}),...pose(cell.map(p=>({...p,seed:9})),{tilt:-60,roll:-52,at:[2,-20,14]})];
const lockpick=[{m:'i_ring',c:'#dcae3c',gloss:.6,metal:.4,grime:.1,at:[0,13,3]},{m:'i_pick_hook',...STEEL,rot:[0,0,-32],at:[-3,0,0]},{m:'i_pick_wave',...STEEL,at:[0,-1,4]},{m:'i_tension',c:'#8fa4b4',gloss:.5,metal:.3,grime:.1,rot:[0,0,34],at:[3,0,8]}];
const repairkit=[{m:'i_tin_box',c:'#3f86a4',pat:'paint',rust:.25,gloss:.4,grime:.3},{m:'i_tin_lid',c:'#3f86a4',pat:'paint',rust:.25,gloss:.4,grime:.3,at:[0,27,22],rot:[-14,0,0]},{m:'i_tin_liner',c:'#7c6a50',grime:.3},{m:'i_wrench',...STEEL,at:[2,-4,30],rot:[0,-24,14],sc:1.15},{m:'i_driver_handle',c:'#e0442c',gloss:.5,grime:.1,at:[-12,10,25],rot:[0,-16,-18]}];
const patchkit=[{m:'i_patch',c:'#4f7ec0',c2:'#35588c',pat:'cloth',grime:.15,at:[-14,-12,0],rot:[0,0,10]},{m:'i_patch_stitch',c:'#fbeec8',grime:0,at:[-14,-12,0],rot:[0,0,10]},...pose([{m:'i_spool',c:'#d8a864',c2:'#a87840',grime:.1},{m:'i_spool_thread',c:'#d42e34',grime:.1}],{at:[24,18,0],tilt:-8,roll:-8}),{m:'i_needle',c:'#e2e7ea',gloss:.7,metal:.3,grime:0,at:[4,-34,12],rot:[0,0,24]},{m:'i_needle_thread',c:'#d42e34',grime:.1,at:[4,-34,12],rot:[0,0,24]}];
const townmap=[{m:'i_map_paper',c:'#efe0b4',grime:.25},{m:'i_map_land',c:'#8cba6a',grime:.1},{m:'i_map_water',c:'#6fb4d8',grime:.1},{m:'i_map_route',c:'#d8281f',grime:0}];
const BOARD={c:'#c48d52',c2:'#8f5f32',pat:'wood',grime:.35}, NAILS={c:'#6f757a',grime:.2};
const planks=[[[0,16,4],[0,0,10]],[[2,-14,5],[0,0,-6]],[[0,2,14],[0,3,56]]].flatMap(([at,rot],i)=>[{m:'i_plank',...BOARD,c:['#c48d52','#b27c46','#d49e62'][i],seed:4+i*5,at,rot},{m:'i_plank_nails',...NAILS,at,rot}]);
const NL={c:'#b9c1c8',gloss:.6,metal:.35,grime:.2};
const nails=[[0,8,4,20],[4,-10,4,-28],[-10,2,6,75],[10,2,9,130],[-6,-6,12,-8],[6,6,15,55],[0,-14,8,165]].map(([x,y,z,r],i)=>({m:'i_nail',...NL,c:i%3===1?'#a8927c':'#bdc5cc',at:[x,y,z],rot:[0,[-6,5,-8,9,-10,12,-5][i],r],sc:.9}));
const scrap=[{m:'i_scrap_plate',c:'#8fa0ac',pat:'paint',rust:.55,gloss:.4,metal:.2,grime:.3,at:[0,6,0],rot:[0,0,8]},...pose([{m:'i_gear',c:'#c8743a',gloss:.35,metal:.25,grime:.3}],{tilt:-4,at:[-12,-20,9],spin:9})];
const cloth=[{m:'i_rag',c:'#4f86a8',c2:'#3c6886',pat:'cloth',grime:.2},{m:'i_rag',c:'#d8402c',c2:'#eeb49a',pat:'plaid',grime:.15,at:[3,-2,15],rot:[0,0,-8],seed:8},{m:'i_rag',c:'#eadfc4',c2:'#cbbd98',pat:'cloth',grime:.3,at:[-1,0,30],rot:[0,0,4],seed:12},{m:'i_rag_corner',c:'#eadfc4',c2:'#cbbd98',pat:'cloth',grime:.2,at:[-1,0,30],rot:[0,0,4],seed:12}];
const tape=[{m:'i_tape_roll',c:'#b4bcc4',gloss:.45,metal:.2,grime:.15},{m:'i_tape_core',c:'#c08f58',grime:.15}];
const alcohol=[{m:'i_flask_body',c:'#b2dbea',gloss:.95,grime:0},{m:'i_flask_label',c:'#2a62bc',...LBL},{m:'i_flask_mark',c:'#f6f4ec',...LBL},{m:'i_bottle_cap',c:'#2458b4',gloss:.4,grime:.1,at:[0,0,64],sc:[1.12,1.12,1.1]}];
const parts=[{m:'i_pcb',c:'#2f9a50',gloss:.3,grime:.2},{m:'i_pcb_chips',c:'#50555c',gloss:.3,grime:.1},{m:'i_pcb_pins',c:'#ecc04a',gloss:.5,metal:.3,grime:0},{m:'i_coil',c:'#e07c34',gloss:.6,metal:.35,grime:.1,at:[2,8,16]},{m:'i_coil_core',c:'#5c6066',grime:.1,at:[18,8,16]},{m:'i_wire',c:'#e02f26',gloss:.4,grime:0,at:[-34,8,5],rot:[0,0,22]},{m:'i_wire',c:'#f0c828',gloss:.4,grime:0,at:[-28,-16,5],rot:[0,0,-76]}];
const flare=[{m:'i_flare_stick',c:'#d82a22',gloss:.3,grime:.15},{m:'i_flare_bands',c:'#f2dfb0',grime:.15},{m:'i_flare_glow',c:'#ff7038',emit:true,noshadow:true},{m:'i_flare_core',c:'#fff4c4',emit:true,noshadow:true}];
const radio=(lit,big)=>[{m:'i_radio_body',c:'#5cb498',gloss:.35,grime:.2},{m:'i_radio_speaker',c:'#f0e2bc',grime:.15},{m:'i_radio_dial',c:'#faf2da',grime:.05},{m:'i_radio_hands',c:'#5a4038',grime:0},{m:'i_radio_metal',...STEEL},{m:'i_radio_lamp',c:lit?'#ff4a2c':'#571f1c',gloss:.3,grime:0,emit:lit,...(big?{sc:1.5,at:[7,0,-26]}:{})}];
const fannypack=[{m:'i_fanny_pouch',c:'#d05c34',c2:'#a84624',pat:'cloth',grime:.2},{m:'i_fanny_strap',c:'#5c6470',pat:'cloth',grime:.2},{m:'i_fanny_zip',c:'#f0cc58',gloss:.5,grime:0}];
const daypack=[{m:'i_day_body',c:'#3a78bc',c2:'#2c5c94',pat:'cloth',grime:.2},{m:'i_day_pocket',c:'#ecac34',c2:'#c88a24',pat:'cloth',grime:.15},{m:'i_day_trim',c:'#566476',grime:.1}];
const duffel=[{m:'i_duffel_body',c:'#8a5a8c',c2:'#6c446e',pat:'cloth',grime:.25},{m:'i_duffel_straps',c:'#d8a860',grime:.15},{m:'i_duffel_ends',c:'#664468',grime:.2}];
const rucksack=[{m:'i_ruck_body',c:'#7a8646',c2:'#626c38',pat:'cloth',grime:.3},{m:'i_ruck_lid',c:'#8f9c56',c2:'#76823f',pat:'cloth',grime:.2},{m:'i_ruck_straps',c:'#94582c',pat:'leather',grime:.2},{m:'i_ruck_buckles',c:'#e0bc5c',gloss:.5,metal:.3,grime:0},{m:'i_ruck_roll',c:'#c4a66e',c2:'#a08450',pat:'cloth',grime:.2,at:[0,2,84]},{m:'i_ruck_ties',c:'#94582c',grime:.2,at:[0,2,84]}];

export default [{name:'items_a',width:1024,sprites:[
 item('chips',chips,{tilt:-34,roll:-14}), item('beans',beans,{tilt:-2,roll:-10}), item('soup',soup,{tilt:-12,roll:-14}), item('jerky',jerky,{tilt:-26,roll:-12}), item('mre',mre,{tilt:-36,roll:14}),
 item('water',water,{tilt:-34,roll:-28}), item('soda',soda,{tilt:-16,roll:-16}), item('energy',energy,{tilt:-26,roll:-24}),
 item('bandage',bandage,{spin:-34}), item('pills',pills), item('antiseptic',antiseptic,{tilt:-26,roll:-18,spin:-8}), item('splint',splint,{tilt:14,spin:36}), item('medkit',medkit,{tilt:-30,roll:-8,spin:-10}), item('antibiotics',antibiotics,{tilt:-20,roll:-8,spin:-8}), item('stim',stim,{tilt:20,spin:138}),
 item('flash',pose(pose(flash,{spin:90,tilt:24}),{spin:130}),{roll:22}), item('battery',battery), item('lockpick',lockpick,{tilt:24,roll:-32}), item('repairkit',repairkit,{spin:-18}), item('patchkit',patchkit,{tilt:10}), item('townmap',townmap,{tilt:12,roll:12}),
 item('planks',planks,{tilt:8,roll:14}), item('nails',nails,{tilt:10}), item('scrap',scrap,{tilt:6}), item('cloth',cloth,{spin:-26,tilt:-16}), item('tape',tape,{spin:-24,tilt:-24,roll:10}), item('alcohol',alcohol,{tilt:-22,roll:-18}), item('parts',parts,{tilt:12,roll:14}),
 item('flare',flare,{tilt:24,spin:42}), item('decoy',radio(true),{tilt:-24,roll:-6,spin:-10}),
 item('fannypack',fannypack,{spin:-12,roll:-8}), item('daypack',daypack,{tilt:-24,roll:-10,spin:-12}), item('duffel',duffel,{spin:-20,roll:8}), item('rucksack',rucksack,{tilt:-16,roll:-8,spin:-14}),
 {name:'decoy.world',s:.25,cell:[20,20],ground:true,frames:[false,true].map(on=>({parts:pose(radio(on,true).map(p=>({...p,sc:(p.sc||1)*.44,at:(p.at||[0,0,0]).map(v=>v*.44)})),{tilt:-68,spin:0,at:[-1,-16,8]})}))}
]}];
