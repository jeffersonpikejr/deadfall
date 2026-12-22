// Clothing, protective gear, hand tools, kitchen and sports things and safehouse builds, as inventory icons; and the same tools as held in the hand (held.*).
const D=Math.PI/180, mm=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j])), mv=(a,v)=>a.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
const X=a=>{ const c=Math.cos(a*D),s=Math.sin(a*D); return [[1,0,0],[0,c,-s],[0,s,c]]; }, Y=a=>{ const c=Math.cos(a*D),s=Math.sin(a*D); return [[c,0,s],[0,1,0],[-s,0,c]]; }, Z=a=>{ const c=Math.cos(a*D),s=Math.sin(a*D); return [[c,-s,0],[s,c,0],[0,0,1]]; };
const euler=m=>[Math.atan2(m[2][1],m[2][2])/D,Math.asin(Math.max(-1,Math.min(1,-m[2][0])))/D,Math.atan2(m[1][0],m[0][0])/D].map(v=>+v.toFixed(3));
// Turns a group of parts as one: spin about z, then tilt about x (38 looks straight down on it, below 0 leans back and shows the front), then roll in the picture (below 0 leans right), then a move.
const pose=(parts,{spin=0,tilt=0,roll=0,at=[0,0,0]}={})=>{ const G=mm(mm(X(38),mm(Z(roll),X(-38))),mm(X(tilt),Z(spin))); return parts.map(p=>{ const r=p.rot||[0,0,0], L=mm(Z(r[2]),mm(Y(r[1]),X(r[0]))); return {...p,rot:euler(mm(G,L)),at:mv(G,p.at||[0,0,0]).map((v,i)=>+(v+at[i]).toFixed(3))}; }); };
const item=(name,parts,o)=>({name:'item.'+name,view:'item',fit:true,cell:[32,32],outline:1.8,frames:[{parts:o?pose(parts,o):parts}]});
// Tools are modeled along +x from the grip, so wood grain runs along the handle; a quarter turn points the head at -y, which the turn view bakes pointing right. reach is the length in game px from the grip to the tip, len the same in mm.
const held=(name,parts,reach,len,o={})=>({name:'held.'+name,view:'turn',s:+(reach/len).toFixed(4),cell:[44,24],org:[8,12],outline:1.2,frames:[{parts:pose(parts,{spin:-90}),...o}]});

const EDGE={c:'#dfe7ec',gloss:.7,metal:.25,grime:.1}, STEEL={c:'#a9b5bd',gloss:.6,metal:.35,grime:.2}, ASH={c:'#dcae68',c2:'#b57f40',pat:'wood',grime:.2}, HICK={c:'#bd8144',c2:'#8c5628',pat:'wood',grime:.2}, RUB={gloss:.2,grime:.15};
const TOOLS={
 hatchet:[20,107,[{m:'g_hatchet_handle',...HICK},{m:'g_hatchet_grip',c:'#f0e2be',grime:.2},{m:'g_hatchet_head',c:'#4f7f92',gloss:.5,metal:.2,grime:.25},{m:'g_hatchet_edge',...EDGE}]],
 axe:[26,108,[{m:'g_axe_handle',...ASH},{m:'g_axe_band',c:'#4a4e54',...RUB},{m:'g_axe_head',c:'#d42e22',gloss:.5,grime:.2},{m:'g_axe_edge',...EDGE}]],
 bat:[26,101,[{m:'g_bat_wood',c:'#e0a45a',c2:'#bd7c3a',pat:'wood',gloss:.35,grime:.15},{m:'g_bat_tape',c:'#3a6ea8',...RUB},{m:'g_bat_mark',c:'#8a4e2a',grime:.1}]],
 crowbar:[25,101,[{m:'g_crowbar_bar',c:'#2f78b8',pat:'paint',rust:.2,gloss:.45,grime:.2},{m:'g_crowbar_tips',...EDGE,grime:.25}]],
 pipe:[23,101,[{m:'g_pipe_body',c:'#93a3b0',gloss:.35,metal:.3,grime:.35},{m:'g_pipe_joint',c:'#d88e38',gloss:.55,metal:.35,grime:.25}]],
 hammer:[16,98,[{m:'g_hammer_handle',...ASH},{m:'g_hammer_grip',c:'#d43c2a',...RUB},{m:'g_hammer_head',...STEEL}]],
 pan:[20,101,[{m:'g_pan_body',c:'#565d66',gloss:.45,metal:.15,grime:.15},{m:'g_pan_sheen',c:'#79828c',gloss:.6,metal:.2,grime:.2},{m:'g_pan_sleeve',c:'#c4502a',grime:.1}]],
 golf:[28,114,[{m:'g_golf_shaft',c:'#cfd8de',gloss:.7,metal:.3,grime:.05},{m:'g_golf_grip',c:'#2a9466',...RUB},{m:'g_golf_head',c:'#8fa2b0',gloss:.6,metal:.3,grime:.15},{m:'g_golf_face',...EDGE},{m:'g_golf_ring',c:'#d43c2a',grime:.1}]],
 shovel:[30,105,[{m:'g_shovel_handle',...HICK},{m:'g_shovel_grip',c:'#dc6428',...RUB},{m:'g_shovel_blade',c:'#7f98a6',gloss:.45,metal:.25,grime:.45},{m:'g_shovel_edge',...EDGE}]],
 sledge:[25,107,[{m:'g_sledge_handle',c:'#f0b41e',gloss:.4,grime:.2},{m:'g_sledge_grip',c:'#4c5056',...RUB},{m:'g_sledge_head',c:'#6c7c88',gloss:.4,metal:.3,grime:.3},{m:'g_sledge_faces',...EDGE,grime:.25}]],
 knife:[13,101,[{m:'g_knife_handle',c:'#7c4c2c',c2:'#5a3218',pat:'wood',gloss:.3,grime:.1},{m:'g_knife_metal',c:'#e8cc84',gloss:.6,metal:.3,grime:0},{m:'g_knife_blade',...STEEL},{m:'g_knife_edge',...EDGE}]],
 cleaver:[13,101,[{m:'g_cleaver_handle',c:'#b0683a',c2:'#844622',pat:'wood',gloss:.3,grime:.1},{m:'g_cleaver_metal',c:'#e8cc84',gloss:.6,metal:.3,grime:0},{m:'g_cleaver_blade',...STEEL},{m:'g_cleaver_edge',...EDGE}]]
};
const flash=[{m:'i_flash_body',c:'#5c7c8c',gloss:.5,metal:.3,grime:.2},{m:'i_flash_trim',c:'#d8ac34',gloss:.5,metal:.3,grime:.1},{m:'i_flash_lens',c:'#ffd84a',emit:true}].map(p=>({...p,at:[24,0,0]}));
const cl=(c,c2,o={})=>({c,c2,pat:'cloth',grime:.2,...o}), BRASS={c:'#f0c658',gloss:.6,metal:.3,grime:0}, DARK={m:'g_jk_lining',c:'#4a4038',grime:.2};
const hardhat=[{m:'g_hh_shell',c:'#fbb818',gloss:.5,grime:.25},{m:'g_hh_badge',c:'#e85a22',gloss:.4,grime:.1}];
const helmet=[{m:'g_hm_shell',c:'#d23226',gloss:.65,grime:.1},{m:'g_hm_stripe',c:'#f6eed8',gloss:.6,grime:.1},{m:'g_hm_visor',c:'#3a6480',gloss:.9,grime:0},{m:'g_hm_pivot',c:'#f0e8d4',gloss:.4,grime:.1},{m:'g_hm_glint',c:'#e4f2f8',grime:0}];
const firehelm=[{m:'g_fh_shell',c:'#d42e20',gloss:.5,grime:.2},{m:'g_fh_band',c:'#dcea48',gloss:.3,grime:.1},{m:'g_fh_shield',c:'#f4c438',gloss:.55,metal:.25,grime:.1},{m:'g_fh_mark',c:'#a8281c',grime:0,at:[0,-35.8,18.5],rot:[-14,0,0]}];
const riothelm=[{m:'g_rh_shell',c:'#44688e',gloss:.55,grime:.2},{m:'g_rh_visor',c:'#a8d4e6',gloss:.9,grime:.05},{m:'g_rh_frame',c:'#50565e',gloss:.3,grime:.1},{m:'g_rh_glint',c:'#f4fbff',grime:0}];
const denim=[DARK,{m:'g_den_body',...cl('#5f90c4','#4a76a8')},{m:'g_den_band',...cl('#446fa2','#365c8a')},{m:'g_den_fleece',c:'#f2e6c8',c2:'#dccba4',pat:'cloth',grime:.15},{m:'g_buttons',...BRASS}];
const LEA={pat:'leather',gloss:.4,grime:.15};
const leather=[DARK,{m:'g_lea_body',c:'#7c4826',...LEA},{m:'g_lea_collar',c:'#9c6036',...LEA},{m:'g_lea_zips',c:'#e4e8ea',gloss:.6,metal:.3,grime:0}];
const turnout=[DARK,{m:'g_trn_body',...cl('#d8a64e','#b88434')},{m:'g_trn_lime',c:'#d4ec3c',gloss:.2,grime:.1},{m:'g_trn_silver',c:'#eef4f6',gloss:.5,grime:.05},{m:'g_trn_trim',c:'#6c5238',grime:.2},{m:'g_trn_clasps',c:'#e8ecee',gloss:.6,metal:.3,grime:0}];
const vest=[{m:'g_vst_back',...cl('#20365f','#182a4c')},{m:'g_vst_body',...cl('#38609e','#2c4c82')},{m:'g_vst_panel',c:'#f4f6f4',grime:.1},{m:'g_vst_pouches',...cl('#5482c4','#426aa6')}];
const CAMO={c:'#82904a',c2:'#aaa868',pat:'camo',grime:.2};
const flak=[DARK,{m:'g_flk_body',...CAMO},{m:'g_flk_guards',...CAMO,seed:7},{m:'g_flk_webbing',c:'#d0b06c',grime:.15},{m:'g_flk_pouches',...cl('#6c7c38','#56642c')},{m:'g_flk_snaps',...BRASS}];
const jeans=[{m:'g_jea_body',...cl('#3f78c0','#6ea0d8')},{m:'g_jea_cuffs',...cl('#a4c8ea','#86aed6')},{m:'g_jea_band',...cl('#305c98','#274c80')},{m:'g_jea_stitch',c:'#f2ac3a',grime:0}];
const cargo=[{m:'g_crg_body',...cl('#848a42','#6a7034')},{m:'g_crg_pockets',...cl('#a8ac5c','#8c9048')},{m:'g_crg_belt',c:'#b46a38',grime:.1},{m:'g_crg_buckle',...BRASS}];
const pad=[{m:'g_pad_straps',c:'#565c66',grime:.1},{m:'g_pad_foam',...cl('#3468b4','#28528f')},{m:'g_pad_shell',c:'#eef2f4',gloss:.4,grime:.2},{m:'g_pad_knee',c:'#dc3c28',gloss:.45,grime:.15}];
const pads=[...pose(pad,{spin:12,at:[-23,0,0]}),...pose(pad.map(p=>({...p,seed:9})),{spin:-9,at:[23,-5,4]})];
const rain=[...pose([{m:'g_rn_barrel',c:'#bc7436',c2:'#8c4e20',pat:'wood',grime:.2},{m:'g_rn_hoops',c:'#8a98a4',gloss:.4,metal:.3,grime:.25}].map(p=>({...p,rot:[0,-90,0]}))),{m:'g_rn_funnel',c:'#2a8cdc',gloss:.5,grime:.05},{m:'g_rn_tap',...BRASS},{m:'g_rn_drop',c:'#6ccaf6',gloss:.8,grime:0,at:[2,0,122]},{m:'g_rn_drop',c:'#6ccaf6',gloss:.8,grime:0,at:[-22,2,118],sc:.7},{m:'g_rn_drop',c:'#6ccaf6',gloss:.8,grime:0,at:[24,4,126],sc:.7}];
const can=(c,at,roll,s)=>[{m:'i_can_open',c:'#c8ced2',gloss:.5,metal:.4,grime:.2,seed:s},{m:'i_can_label',c,gloss:.2,grime:.15},{m:'i_can_band',c:'#f4ead0',gloss:.2,grime:.15}].map(p=>({...p,at,rot:[0,roll,0],sc:[1,1,1.2]}));
const alarm=[{m:'g_al_string',c:'#f0deb0',grime:.1},...can('#dc3226',[-70,0,-68],16,3),...can('#2f9a56',[2,-10,-82],-6,6),...can('#2f7ecc',[68,0,-66],-15,9)];
const bench=[{m:'c_bch_legs',c:'#8a5a30',c2:'#66401f',pat:'wood'},{m:'c_bch_top',c:'#d0934c',c2:'#9c6630',pat:'wood'},...[{m:'g_vise',c:'#2f86d4',gloss:.5,grime:.1},{m:'g_vise_steel',...EDGE}].map(p=>({...p,at:[-31,-9,88],rot:[0,0,-14],sc:1.35})),
  ...TOOLS.hammer[2].map(p=>({...p,at:[12,-14,96],rot:[0,0,18],sc:.56}))];
const cot=[{m:'c_cot_frame',c:'#b67c42',c2:'#8a5a2c',pat:'wood'},{m:'c_cot_canvas',c:'#8a9a54',c2:'#6e7c40',pat:'cloth'},{m:'c_cot_pillow',c:'#f6efdc',c2:'#dccfae',pat:'cloth',at:[-39,1,29],sc:1.1},{m:'c_cot_blanket',c:'#d4442a',c2:'#a83220',pat:'cloth'}];

const LIE={pan:{tilt:14,spin:44},default:{tilt:22,spin:45}};
export default [{name:'items_b',width:1024,sprites:[
 item('hardhat',hardhat,{spin:-32,tilt:-8,roll:4}), item('helmet',helmet,{spin:-34,tilt:-24,roll:4}), item('firehelm',firehelm,{spin:-30,tilt:-14,roll:4}), item('riothelm',riothelm,{spin:-34,tilt:-24,roll:4}),
 item('denim',denim,{tilt:26,roll:7}), item('leather',leather,{tilt:26,roll:-6}), item('turnout',turnout,{tilt:26,roll:7}), item('vest',vest,{tilt:22,roll:-7}), item('flak',flak,{tilt:22,roll:7}),
 item('jeans',jeans,{tilt:26,roll:10}), item('pads',pads,{tilt:20}), item('cargo',cargo,{tilt:26,roll:-10}),
 ...Object.entries(TOOLS).map(([n,[,,p]])=>item(n,p,LIE[n]||LIE.default)),
 item('st_bench',bench,{spin:-20,roll:3}), item('st_cot',cot,{spin:-24,tilt:6}), item('st_rain',rain,{tilt:-16,spin:-24}), item('st_alarm',alarm,{tilt:-34,spin:0}),
 ...Object.entries(TOOLS).map(([n,[r,l,p]])=>held(n,p,r,l)), held('flash',flash,10,70)
]}];
