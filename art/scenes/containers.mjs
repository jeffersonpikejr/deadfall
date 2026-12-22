// Things the player searches, and working fixtures. One tile is 128 mm; fronts face -y. See art/README.md.
const T=.25, DARK='#1e2226', R=Math.PI/180;
// g({at, rz}, parts) and h({at, rx}, parts) turn a group of parts about z or x round one point, as a door or a lid on its hinge
const g=(o,ps)=>ps.map(p=>{ const a=(o.rz||0)*R, [x,y,z]=p.at||[0,0,0], [X,Y,Z]=o.at, r=p.rot||[0,0,0]; return {...p,at:[X+x*Math.cos(a)-y*Math.sin(a),Y+x*Math.sin(a)+y*Math.cos(a),Z+z],rot:[r[0],r[1],r[2]+(o.rz||0)]}; });
const h=(o,ps)=>ps.map(p=>{ const a=(o.rx||0)*R, [x,y,z]=p.at||[0,0,0], [X,Y,Z]=o.at, r=p.rot||[0,0,0]; return {...p,at:[X+x,Y+y*Math.cos(a)-z*Math.sin(a),Z+y*Math.sin(a)+z*Math.cos(a)],rot:[r[0]+(o.rx||0),r[1],r[2]]}; });
const box=(w,d,t,at,o={})=>({m:'c_block',c:DARK,grime:0,...o,at,sc:[w/10,d/10,t/10]});
// Scales a whole sprite about the floor under its middle
const zoom=(k,ps)=>ps.flat(9).map(p=>({...p,at:(p.at||[0,0,0]).map(v=>v*k),sc:Array.isArray(p.sc)?p.sc.map(v=>v*k):(p.sc||1)*k}));
const CELL={cell:[76,80],org:[34,42]};
const sp=(name,frames,o={})=>({name,s:T,...CELL,ground:true,frames:frames.map(parts=>({parts:parts.flat(9)})),...o});
const lamp=(at,c,sc=1,rot,on=true)=>[{m:'c_bezel',c:'#5a5e5e',metal:.4,gloss:.4,at,rot,sc},{m:'c_lens',c,gloss:.9,grime:0,emit:on,at,rot,sc}];
const GREEN='#58d070', RED='#e0483a', CHROME={c:'#a6a8a4',metal:.6,gloss:.6,grime:.2}, BRASS={c:'#a88a48',metal:.5,gloss:.6,grime:.2}, IRON={c:'#5a6064',metal:.4,gloss:.4,grime:.5};
const goods=(z,l)=>l.map(([m,x,y,c,rz=0,sc=1])=>{ const p={at:[x,y,z],rot:[0,0,rz],sc,grime:.3}; return {...p,m:'c_'+m,c}; });

const FR={c:'#7d9486',pat:'paint',rust:.12,gloss:.35,grime:.4}, FD={...FR,c:'#9cb4a6',grime:.3,rust:.03};
const fridge=(a,b)=>[{m:'c_fri_body',...FR},box(56,2,59,[0,8,65],{c:'#3a4442'}),box(56,2,27,[0,8,140],{c:'#3a4442'}),{m:'c_fri_wire',c:'#8d9490'},
  g({at:[-33.5,-26.5,65],rz:-a},[{m:'c_fri_door',...FD,seed:21},{m:'c_fri_racks',c:'#b0b6b0'},{m:'c_fri_grip',...CHROME,at:[59,-9,14]}]),
  g({at:[-33.5,-26.5,140],rz:-b},[{m:'c_fri_ice',...FD,seed:33},{m:'c_fri_grip',...CHROME,at:[59,-9,0],sc:[1,1,.55]}])];

const WD={c:'#7a5230',c2:'#5a3a22',pat:'wood',grime:.5}, WE={c:'#8a6038',c2:'#66422a',pat:'wood',grime:.4};
const WF={c:'#a87c4c',c2:'#845a36',pat:'wood',grime:.35};
const cabinet=a=>[{m:'c_cab_top',...WE},{m:'c_cab_body',...WD},box(91,2,64,[0,13,51]),
  g({at:[-50.5,-22.5,49],rz:-a},[{m:'c_cab_door',...WF},{m:'c_knob',...BRASS,at:[43,-5,6]}]),
  g({at:[50.5,-22.5,49],rz:a},[{m:'c_cab_door',...WF,mir:true,seed:9},{m:'c_knob',...BRASS,at:[-43,-5,6]}])];

const STEEL={c:'#66727a',pat:'paint',rust:.3,grime:.5,gloss:.3};
const shelf=full=>[{m:'c_shf_posts',...STEEL},...[14,66,118].map((z,i)=>({m:'c_shf_deck',...STEEL,seed:i*3+2,at:[0,0,z],rot:!full&&i===1?[0,2.5,0]:undefined})),
  full?[goods(118,[['carton',-39,-1,'#a8622e',4],['tin',-18,-8,'#b0a050',0,.95],['tin',-19,10,'#8a3a34',0,.95],['bottle',-2,2,'#4a7a94',10,1.05],['sack',18,1,'#b8a078',-6],['carton',40,2,'#4a7a5a',-7,.95]]),
    goods(66,[['bottle',-42,-10,'#d07a3a',0,1.1],['bottle',-25,-10,'#6aa67a',8,1.1],['carton',-3,-7,'#c04a40',3,1.1],['tin',20,-11,'#d0b850'],['tin',34,-11,'#5a86c0'],['tin',47,-9,'#c04a40']]),
    goods(14,[['sack',-36,-7,'#d0b888',5,1.1],['carton',-8,-9,'#5a86c0',-4,1.1],['carton',20,-8,'#d0a848',5,1.05],['sack',42,-7,'#c0a880',-8]])]
   :[{m:'c_wad',c:'#b8a890',at:[28,3,118],sc:.9}]];

const TR={c:'#93342c',pat:'paint',rust:.2,gloss:.5,grime:.5};
const toolbox=open=>[{m:'c_tch_body',...TR},...[[17.8,34],[31.9,0],[46,24],[60.2,0]].map(([z,o],i)=>g({at:[0,-22-(open?o:0),z],rz:0},[{m:'c_tch_drawer',...TR,c:'#a03a30',seed:i+4},{m:'c_tch_pull',...CHROME,at:[0,-3,9]}])),
  box(74,38,1,[0,2,77.5]),...(open?[box(65,32,1,[0,-25,20.2])]:[]),
  h({at:[0,27,85],rx:open?-103:0},[{m:'c_tch_lid',...TR},{m:'c_tch_mat',c:'#3e4244'}]),{m:'c_tch_rail',...CHROME},[[-34,-15],[34,-15],[-34,19],[34,19]].map(([x,y])=>({m:'c_caster',c:'#2e3032',at:[x,y,0]}))];

const MW={c:'#a4aaa4',pat:'paint',rust:.1,gloss:.3,grime:.35}, CR={c:'#b02c26',grime:.2};
const med=a=>[{m:'c_med_body',...MW},{m:'c_med_shelf',c:'#7c8a8a',gloss:.5},box(61,2,96,[0,13,65],{c:'#2e3838'}),{m:'c_med_cross',...CR,at:[0,3,119.6],sc:[.92,.92,1]},
  g({at:[-36,-19.5,65],rz:-a},[{m:'c_med_door',...MW,c:'#ccd2cc'},{m:'c_med_cross',...CR,at:[35,-4,6],rot:[90,0,0],sc:[1.15,2.3,1]},{m:'c_med_grip',...CHROME,at:[66,-5,0],sc:1.2}])];

const SF={c:'#5a5a5c',pat:'paint',rust:.12,gloss:.4,grime:.5,metal:.15};
const safe=(a,c)=>[{m:'c_saf_body',...SF},box(57,2,69,[0,12,45]),box(57,38,1,[0,-6,11]),{m:'c_saf_lock',c:'#4e5452',at:[22,-14,83.6]},lamp([28,-14,90],c,1.25),
  g({at:[-36,-25,45],rz:-a},[{m:'c_saf_door',...SF,c:'#8e8e8a'},{m:'c_saf_bolts',...CHROME},{m:'c_saf_wheel',...BRASS,c:'#c8b478',at:[36,-10,-2],sc:[1.05,1,1.8]}])];

const LC={c:'#4c5450',grime:.4,gloss:.25}, FOAM={c:'#6c6e72',grime:.2};
const longcase=a=>[{m:'c_lng_base',...LC},{m:'c_lng_foam',...FOAM,at:[0,0,4]},h({at:[0,21,12],rx:-a},[{m:'c_lng_lid',...LC},{m:'c_lng_foam',...FOAM,at:[0,-21,5.4],rot:[180,0,0]}]),
  [-40,40].map(x=>({m:'c_lng_latch',...CHROME,at:[x,-22,a?9:12]})),{m:'c_lng_grip',c:'#34383a',at:[0,-22,8],sc:1.15}];

const WA={c:'#60382a',c2:'#44241c',pat:'wood',grime:.5}, WB={c:'#6c4433',c2:'#4e3024',pat:'wood',grime:.4}, WG={c:'#94644e',c2:'#744a38',pat:'wood',grime:.35};
const wardrobe=a=>[{m:'c_wrd_body',...WA},{m:'c_wrd_crown',...WB},box(85,2,110,[0,13,100]),{m:'c_wrd_rail',...CHROME,at:[0,-9,106]},[[-20,8],[-6,-10],[20,14]].map(([x,r])=>({m:'c_hanger',...CHROME,at:[x,-9,105],rot:[0,0,r+62],sc:1.1})),
  {m:'c_knob',...BRASS,at:[-20,-24,28]},{m:'c_knob',...BRASS,at:[20,-24,28]},
  g({at:[-47,-21.5,100],rz:-a},[{m:'c_wrd_door',...WG},{m:'c_knob',...BRASS,at:[42,-5,-4]}]),g({at:[47,-21.5,100],rz:a},[{m:'c_wrd_door',...WG,mir:true,seed:8},{m:'c_knob',...BRASS,at:[-42,-5,-4]}])];

const OL={c:'#565a3e',c2:'#42462f',pat:'wood',grime:.5}, STEN={c:'#b8b080',grime:.5};
const milcrate=a=>[{m:'c_mil_box',...OL},box(88,46,1,[0,0,7]),h({at:[0,31,35.5],rx:-a},[{m:'c_mil_lid',...OL,seed:7},{m:'c_mil_marks',...STEN,at:[0,-31,5.8]}]),{m:'c_mil_marks',...STEN,at:[0,-28.8,19],rot:[90,0,0],sc:[.9,1.15,1]},
  [-20,20].map(x=>({m:'c_mil_hasp',...IRON,at:[x*2.4,-29,a?28:34]})),{m:'c_mil_rope',c:'#a08a60',at:[50,0,22]},{m:'c_mil_rope',c:'#a08a60',at:[-50,0,22],mir:true}];

const DT={c:'#7c5c3c',c2:'#604428',pat:'wood',grime:.4}, DG={c:'#687270',pat:'paint',rust:.12,grime:.4}, PAP={c:'#b8b4a0',grime:.3};
const desk=open=>[{m:'c_dsk_top',...DT},{m:'c_dsk_body',...DG},[[8.8,30],[30,0],[49.8,22]].map(([z,o],i)=>[{m:'c_dsk_drawer',...DG,c:'#76807c',seed:i+3,at:[35,-25-(open?o:0),z]},...(open&&o?[box(22,26,1,[35,-25-o+18,z+2])]:[])]),
  open?[{m:'c_dsk_crt',c:'#9a917a',at:[-24,8,76],rot:[0,0,24]},{m:'c_dsk_glass',c:'#1c2628',gloss:.9,at:[-24,8,76],rot:[0,0,24]},{m:'c_dsk_keys',c:'#8c8570',at:[-14,-21,76],rot:[0,0,-26]},{m:'c_dsk_lamp',c:'#3f6a50',gloss:.5,at:[30,14,80],rot:[0,-82,30]},
    [[12,-2,76,20],[24,-14,76.6,-34],[44,-8,76.6,62],[-42,-18,76,-18],[-40,-52,0,28],[-12,-46,0,-40],[4,-60,.6,12],[-60,-34,0,75]].map(([x,y,z,r],i)=>({m:'c_paper',...PAP,seed:i,at:[x,y,z],rot:[0,0,r]})),{m:'c_wad',...PAP,at:[14,-42,0]},{m:'c_wad',...PAP,at:[-28,-68,0],sc:.85}]
   :[{m:'c_dsk_crt',c:'#9a917a',at:[-24,8,76],rot:[0,0,6]},{m:'c_dsk_glass',c:'#1c2628',gloss:.9,at:[-24,8,76],rot:[0,0,6]},{m:'c_dsk_keys',c:'#8c8570',at:[-24,-19,76],rot:[0,0,3]},{m:'c_dsk_lamp',c:'#3f6a50',gloss:.5,at:[44,16,76]},{m:'c_dsk_sheets',...PAP,at:[18,-10,76]},{m:'c_dsk_mug',c:'#a04a38',at:[46,-16,76]}]];

const LK={c:'#546c80',pat:'paint',rust:.2,gloss:.3,grime:.45};
const locker=a=>[{m:'c_lkr_body',...LK},box(35,2,142,[-20,14,86]),box(35,2,142,[20,14,86]),
  g({at:[-40.5,-19.5,86],rz:-a},[{m:'c_lkr_door',...LK,c:'#7c98ae'},{m:'c_lkr_latch',...CHROME,at:[34,-4,8]},{m:'c_lkr_plate',...STEN,at:[20,-4,26],sc:1.2}]),
  g({at:[40.5,-19.5,86],rz:a?a-34:0},[{m:'c_lkr_door',...LK,c:'#7c98ae',mir:true,seed:12},{m:'c_lkr_latch',...CHROME,at:[-34,-4,8]},{m:'c_lkr_plate',...STEN,at:[-20,-4,26],sc:1.2}])];

const FL={c:'#3a5652',grime:.55,gloss:.2}, FT={c:'#8c8462',metal:.4,gloss:.4,grime:.4};
const foot=(a,lock)=>[{m:'c_ftl_box',...FL},{m:'c_ftl_trim',...FT},box(92,46,1,[0,0,6]),h({at:[0,29,33],rx:-a},[{m:'c_ftl_lid',...FL},{m:'c_ftl_bands',...FT}]),{m:'c_ftl_hasp',...CHROME,at:[0,-29,a?24:32]},
  lock?[{m:'c_ftl_lock',...BRASS,c:'#c49a34',at:[0,-31,29],sc:1.5},{m:'c_ftl_shackle',...CHROME,at:[0,-31,29],sc:1.5}]:[]];

const AO={c:'#b0561e',pat:'paint',rust:.05,gloss:.3,grime:.45}, CH={c:'#a8a08e',c2:'#8c8472',pat:'cloth',grime:.3};
const airdrop=open=>[{m:'c_air_box',...AO},{m:'c_air_chute',...CH},{m:'c_air_gores',...AO,c:'#a8582a',pat:'cloth',c2:'#8a4420'},{m:'c_air_cords',c:'#9c947c'},box(72,48,1,[0,0,12]),
  open?[{m:'c_air_lid',...AO,at:[7,-46,33],rot:[70,0,3]},{m:'c_air_loose',c:'#3c4040'}]:[{m:'c_air_lid',...AO,at:[0,0,50.5]},{m:'c_air_straps',c:'#3c4040'},{m:'c_air_buckles',...CHROME}]].map(q=>[q].flat(9).map(p=>({...p,at:[(p.at||[0,0,0])[0],(p.at||[0,0,0])[1]-12,(p.at||[0,0,0])[2]]})));

const CW={c:'#8a6a42',c2:'#6a4c2e',pat:'wood',grime:.45};
const crate=open=>[{m:'c_crt_box',...CW},box(78,60,1,[0,0,8]),{m:'c_crt_straw',c:'#665832',c2:'#4a3e24',pat:'leaf',at:[0,0,7]},open?{m:'c_crt_lid',...CW,at:[12,-54,31],rot:[62,0,5]}:{m:'c_crt_lid',...CW,at:[0,0,54.6]}];

// ---------- fixtures ----------
const TL={c:'#8a8e90',metal:.5,gloss:.5,grime:.3};
const bench=[{m:'c_bch_top',...CW,c:'#94704a'},{m:'c_bch_legs',...WD},{m:'c_bch_peg',c:'#c8a878',grime:.4},{m:'c_bch_vise',c:'#3e6076',pat:'paint',rust:.15,gloss:.4,at:[-36,-12,88]},{m:'c_bch_screw',...CHROME,at:[-36,-12,88]},
  {m:'c_tl_wood',c:'#a8783c',at:[6,-14,88],rot:[0,0,24],sc:1.15},{m:'c_tl_head',...TL,at:[6,-14,88],rot:[0,0,24],sc:1.15},{m:'c_tl_wrench',...TL,c:'#a0a4a6',at:[38,-10,88],rot:[0,0,68]},{m:'c_tl_grip',c:'#c06a28',gloss:.5,at:[14,8,88],rot:[0,0,-12]},{m:'c_tl_shank',...TL,at:[14,8,88],rot:[0,0,-12]},
  {m:'c_tin',c:'#7a8a90',metal:.4,gloss:.4,at:[50,9,88],sc:.7},{m:'c_tl_wrench',...TL,at:[-18,21,110],rot:[90,75,0]},{m:'c_tl_pliers',c:'#a83a30',at:[4,21,110],rot:[90,-90,0]},{m:'c_tl_wrench',...TL,at:[-36,21,110],rot:[90,95,0],sc:.8},{m:'c_tl_grip',c:'#3f7a54',at:[22,20,112],rot:[90,90,0]},{m:'c_tl_shank',...TL,at:[22,20,112],rot:[90,90,0]},
  {m:'c_carton',c:'#7a6a4c',at:[-24,-6,19],sc:.95},{m:'c_bottle',c:'#4a7a94',at:[14,-8,19]},{m:'c_tin',c:'#a84038',at:[32,-10,19]}];
const generator=on=>[{m:'c_gen_frame',c:'#3c4246',gloss:.4,metal:.3},{m:'c_gen_motor',c:'#7c8080',metal:.3,gloss:.3,grime:.8},{m:'c_gen_pipe',c:'#7a5240',metal:.3,grime:.6},{m:'c_gen_tank',c:'#b08a22',pat:'paint',rust:.2,gloss:.45,grime:.5},{m:'c_gen_cap',c:'#34383a'},{m:'c_gen_panel',c:'#7a8280'},{m:'c_gen_plugs',c:'#b0ac9c'},lamp([26,-21,66],on?GREEN:'#2c4434',1.2,undefined,on)];
const radio=on=>[{m:'c_rad_table',c:'#8c7850',c2:'#6c5a3a',pat:'wood',grime:.5},{m:'c_rad_legs',...IRON},g({at:[-14,4,63.5],rz:0},[{m:'c_rad_set',c:'#525c38',pat:'paint',rust:.08,grime:.4},{m:'c_rad_face',c:'#b0aa90'},{m:'c_rad_ring',c:'#3c422c',metal:.3,gloss:.4},{m:'c_rad_dial',c:on?'#ffb848':'#6c6a58',emit:on,grime:0,gloss:.6},{m:'c_rad_whip',...CHROME,at:[24,14,28]}]),
  {m:'c_rad_phones',c:'#34383a',at:[36,-12,63.5],rot:[0,0,-20]},{m:'c_rad_book',c:'#b0a684',at:[36,14,63.5],rot:[0,0,8],sc:.8}];
const HZ={c:'#c09a28',c2:'#2c2c2c',pat:'hazard',psize:13,grime:.4,seed:0}, GP={c:'#6a7478',pat:'paint',rust:.25,grime:.4,gloss:.3};
const gate=a=>[{m:'c_gat_post',...GP,at:[-60,0,0]},{m:'c_gat_post',...GP,at:[60,0,0]},g({at:[-55.6,0,0],rz:a},[{m:'c_gat_frame',...GP},{m:'c_gat_plate',...HZ,c:'#e8b830'},{m:'c_gat_cap',...HZ}]),g({at:[55.6,0,0],rz:-a},[{m:'c_gat_frame',...GP,mir:true,seed:4},{m:'c_gat_plate',...HZ,c:'#e8b830',mir:true},{m:'c_gat_cap',...HZ,mir:true}])];
const keypad=c=>[{m:'c_key_post',...GP},{m:'c_key_head',c:'#505a5e',grime:.4},{m:'c_key_keys',c:'#b4b09c',at:[-5,-9.6,87.6],rot:[38,0,0],sc:.82},lamp([14,-9,87],c,.95,[38,0,0])];
const beacon=on=>[{m:'c_bea_legs',...IRON},{m:'c_bea_drum',c:'#5e5a58',pat:'paint',rust:.5,grime:.6},{m:'c_bea_band',c:'#a8322a',pat:'paint',rust:.15},{m:'c_bea_wood',c:on?'#4a3226':'#7a5638',c2:'#4a3222',pat:'wood'},on?[{m:'c_bea_flame',c:'#c8420e',c2:'#f08a24',pat:'skin',emit:true,grime:0,noshadow:true},{m:'c_bea_core',c:'#f8a83a',c2:'#ffdc70',pat:'skin',psize:4,emit:true,grime:0,noshadow:true},{m:'c_bea_spark',c:'#f8a83a',emit:true,grime:0,noshadow:true}]:[]];
const tower=[{m:'c_twr_feet',c:'#8c8a80',grime:.6},{m:'c_twr_red',c:'#a83028',pat:'paint',rust:.2,grime:.3},{m:'c_twr_white',c:'#b0b0a6',pat:'paint',rust:.2,grime:.3},{m:'c_twr_top',...IRON,c:'#6a7276'},{m:'c_twr_dish',c:'#a8a69a',at:[26,-30,150],rot:[0,0,28]},{m:'c_twr_hut',c:'#5c7060',pat:'paint',rust:.2,at:[-34,-10,0]},{m:'c_twr_cable',c:'#34383a'},lamp([0,0,187.5],RED,1.35)];
const cot=[{m:'c_cot_frame',c:'#8a7448',c2:'#6a5636',pat:'wood'},{m:'c_cot_canvas',c:'#5e624a',c2:'#4a4e3a',pat:'cloth'},{m:'c_cot_pillow',c:'#a8a28c',c2:'#8c8670',pat:'cloth',at:[-39,1,29]},{m:'c_cot_blanket',c:'#7c4434',c2:'#5c3428',pat:'cloth'}];
const rain=[{m:'c_rn_barrel',c:'#8a6248',pat:'paint',rust:.3,grime:.5},{m:'c_rn_water',c:'#4a7078',gloss:.9,at:[0,0,66]},{m:'c_rn_tarp',c:'#34648c',c2:'#2a4e6c',pat:'cloth',grime:.3},{m:'c_rn_poles',c:'#7c6242',c2:'#5c462e',pat:'wood'},{m:'c_rn_ties',c:'#b0a074'}].map(p=>({...p,at:[0,-20,(p.at||[0,0,0])[2]]}));
const sag=x=>38+9*(x/52)**2;
const alarm=[{m:'c_alm_stake',c:'#86643e',c2:'#64482c',pat:'wood',at:[-54,0,0]},{m:'c_alm_stake',c:'#86643e',c2:'#64482c',pat:'wood',at:[54,0,0],mir:true,rot:[0,3,0]},{m:'c_alm_string',c:'#b8ac88'},
  [[-37,'#a89c78',9],[-17.5,'#a83c32',-14],[-.6,'#c0a83a',12],[18.5,'#4c7898',-10],[35,'#5c8a5a',14]].map(([x,c,t],i)=>{ const o={at:[x+t*.3,-17,sag(x)-23],rot:[-48,0,t],sc:.84,seed:i}; return [{m:'c_tin',c:'#a4a8a8',metal:.5,gloss:.5,grime:.4,...o},{m:'c_label',c,grime:.4,...o}]; })];

export default [{name:'containers',width:1024,sprites:[
  sp('cont.fridge',[fridge(0,0),fridge(118,0)]), sp('cont.cabinet',[cabinet(0),cabinet(122)]), sp('cont.shelf',[shelf(1),shelf(0)]), sp('cont.toolbox',[toolbox(0),toolbox(1)]),
  sp('cont.med',[med(0),med(118)]), sp('cont.safe',[safe(0,GREEN),safe(112,GREEN),safe(0,RED)]), sp('cont.guncase',[longcase(0),longcase(105)].map(p=>zoom(.94,p))), sp('cont.wardrobe',[wardrobe(0),wardrobe(122)]),
  sp('cont.milcrate',[milcrate(0),milcrate(108)].map(p=>zoom(.94,p))), sp('cont.desk',[desk(0),desk(1)].map(p=>zoom(.96,p))), sp('cont.locker',[locker(0),locker(120)]), sp('cont.footlocker',[foot(0),foot(106),foot(0,1)]),
  sp('cont.airdrop',[airdrop(0),airdrop(1)].map(p=>zoom(.88,p))), sp('cont.crate',[crate(0),crate(1)]),
  sp('fx.bench',[zoom(.95,bench)]), sp('fx.generator',[generator(false),generator(true)]), sp('fx.radio',[radio(false),radio(true)]), sp('fx.gate',[gate(0),gate(82)]), sp('fx.gate.v',[gate(0),gate(82)].map(p=>[g({at:[0,0,0],rz:90},p.flat(9).map(q=>q.m==='c_gat_post'?q:{...q,rot:[(q.rot||[0])[0]+42,0,(q.rot||[0,0,0])[2]]}))])   /* panels lean over, so the stripes show from above */), sp('fx.keypad',[keypad(RED),keypad(GREEN)]),
  sp('fx.beacon',[beacon(false),beacon(true)]), sp('fx.tower',[tower],{cell:[104,120],org:[46,66]}), sp('fx.cot',[zoom(.96,cot)]), sp('fx.rain',[rain]), sp('fx.alarm',[zoom(.92,alarm)]),
]}];
