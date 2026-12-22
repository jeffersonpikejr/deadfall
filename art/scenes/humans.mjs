import { legs, torso, arms, head, extra, dead } from '../humans.js';
// A part on a bone, with its paint. pads() makes a left and a right shoulder piece.
const p=(m,on,c,o={})=>({m,on,c,grime:.35,...o});
const pads=(m,c,o={})=>[p(m,'torso',c,{pad:'L',...o}),p(m,'torso',c,{pad:'R',mir:true,...o})];
const cloth=(c2,o={})=>({c2,pat:'cloth',...o}), leather=(o={})=>({pat:'leather',psize:4.6,gloss:.2,...o}), plaid=(c2,o={})=>({c2,pat:'plaid',psize:1.7,...o});
const skin=(c,o={})=>({c,grime:.12,...o});
const hands=c=>p('h_hand','fore',c,{grime:.2});
const bare=c=>[p('h_arm_fore','fore',c,{grime:.15}),hands(c)];

// ---------- the player ----------
const SK='#cf9f7c', HAIR='#5e432f';
const face=[p('h_head_man','head',SK,{grime:.1}),p('h_stubble','head','#a07c64',{grime:0}),p('h_brows','head','#46332a',{grime:0}),p('h_hair_short','head',HAIR,{c2:'#7d5c40',pat:'hair',grime:0})];
const trousers=(c,c2,boot,o={})=>[p('h_pelvis','pelvis',c,cloth(c2)),p(o.thigh||'h_thigh','thigh',c,cloth(c2)),p(o.shin||'h_shin','shin',c,cloth(c2)),p('h_boot','shin',boot,leather({grime:.5}))];
const LEGS={
 player:trousers('#77705f','#5d5648','#7a5a42'),
 jeans:trousers('#5b7090','#48597a','#8a6444'),
 pads:[...trousers('#66685f','#50524a','#6a5a4c'),p('h_shinpad','shin','#8b9094',{gloss:.4,grime:.5}),p('h_pad_straps','shin','#a8935e',{pat:'cloth'})],
 cargo:trousers('#767a50','#5c603e','#7d6248',{thigh:'h_cargo_thigh',shin:'h_cargo_shin'})};
const sleeves=(c,o,u='h_jacket_upper',f='h_jacket_fore')=>[p(u,'upper',c,o),p(f,'fore',c,o)];
const JACKETS={
 shirt:[p('h_shirt_torso','torso','#4f7299',cloth('#3f5c7e')),p('h_henley_trim','torso','#b4bcc0',cloth('#98a2a8')),p('h_buttons','torso','#e0d8c4'),...sleeves('#4f7299',cloth('#3f5c7e'),'h_slim_upper','h_pushed_fore'),...bare(SK)],
 denim:[p('h_denim_torso','torso','#8199b0',cloth('#64798f')),p('h_fleece_collar','torso','#dccdaa',{grime:.3}),p('h_brass_buttons','torso','#c09a52',{metal:.6,gloss:.5}),...sleeves('#8199b0',cloth('#64798f')),hands(SK)],
 leather:[p('h_leather_torso','torso','#69452f',leather({gloss:.28})),...pads('h_leather_shoulder','#75503a',leather({gloss:.28})),p('h_zips','torso','#c8c4b8',{metal:.7,gloss:.6,grime:0}),...sleeves('#69452f',leather({gloss:.28})),hands(SK)],
 turnout:[p('h_turnout_torso','torso','#c0a06a',cloth('#a08250',{grime:.6})),p('h_turnout_bands','torso','#c2c44e',{grime:.2}),p('h_turnout_mid','torso','#d4d8d8',{grime:.1,gloss:.4}),p('h_turnout_clasps','torso','#8f8c84',{metal:.6}),
  ...sleeves('#c0a06a',cloth('#a08250',{grime:.6,sc:[1.08,1.08,1]})),p('h_band_upper','upper','#c2c44e',{grime:.2,sc:[1.1,1.1,1]}),p('h_band_upper_mid','upper','#d4d8d8',{grime:.1,gloss:.4,sc:[1.1,1.1,1]}),p('h_band_fore','fore','#c2c44e',{grime:.2,sc:[1.1,1.1,1]}),p('h_band_fore_mid','fore','#d4d8d8',{grime:.1,gloss:.4,sc:[1.1,1.1,1]}),hands(SK)],
 vest:[p('h_shirt_torso','torso','#8fa0b4',cloth('#75869a')),p('h_vest_torso','torso','#3f5580',cloth('#334668',{grime:.25})),p('h_vest_pouches','torso','#4a5f8a',cloth('#3a4c70',{grime:.25})),p('h_vest_patch','torso','#d4d6d0',{grime:.2}),...sleeves('#8fa0b4',cloth('#75869a'),'h_slim_upper','h_slim_fore'),hands(SK)],
 flak:[p('h_shirt_torso','torso','#9a8f6c',cloth('#80764f')),p('h_flak_torso','torso','#7c7f56',{c2:'#99926a',pat:'camo'}),...pads('h_flak_shoulder','#7c7f56',{c2:'#99926a',pat:'camo'}),...sleeves('#9a8f6c',cloth('#80764f'),'h_slim_upper','h_slim_fore'),hands(SK)]};
const player={parts:[...face,...JACKETS.shirt,...LEGS.player]};
const HATS={
 hardhat:[p('h_hardhat','head','#c9a23c',{gloss:.4,grime:.45})],
 helmet:[p('h_helmet','head','#96382f',{gloss:.6,grime:.25}),p('h_helmet_stripe','head','#e0dac8',{gloss:.6,grime:.25}),p('h_helmet_visor','head','#33404a',{gloss:.9,grime:.1})],
 firehelm:[p('h_firehelm','head','#b03a2e',{gloss:.35,grime:.5}),p('h_firehelm_crest','head','#d0a850',{metal:.5,gloss:.5})],
 riothelm:[p('h_riothelm','head','#4f565e',{gloss:.5,grime:.3}),p('h_riothelm_visor','head','#b4c8d0',{gloss:.95,grime:.1})]};
const BAGS={
 fannypack:[p('h_fanny','torso','#4c7f7a',cloth('#3d6864')),p('h_fanny_belt','torso','#6a6a60')],
 daypack:[p('h_daypack','torso','#b0563a',cloth('#8f442e')),p('h_daypack_straps','torso','#6a625a',{pat:'cloth'})],
 duffel:[p('h_duffel','torso','#70706c',cloth('#585956')),p('h_duffel_straps','torso','#c8ae7a',{pat:'cloth'})],
 rucksack:[p('h_rucksack','torso','#777c50',cloth('#5e633e')),p('h_bedroll','torso','#a89270',cloth('#8c7858')),p('h_ruck_straps','torso','#9a8a5e',{pat:'cloth'})]};
const jacket=(n)=>{ const f={parts:[...face,...JACKETS[n],...LEGS.player]}; return [torso(n,f),...arms(n,f)]; };
const worn=(o,k)=>Object.keys(o).map(n=>extra(n,k,{parts:[...player.parts,...o[n].map(q=>({...q,layer:k}))]}));

// ---------- survivors ----------
const people={
 medic:(s='#7a5238')=>[p('h_head_man','head',s,{grime:.05,sc:[.97,.98,1]}),p('h_brows','head','#2e2622'),p('h_hair_natural','head','#40342e',{grime:0}),
  p('h_medic_torso','torso','#ccccc2',cloth('#b2b1a6')),p('h_medic_red','torso','#a83a32',cloth('#982e28')),p('h_sleeve_cap','upper','#a83a32',cloth('#982e28')),p('h_medic_cross','torso','#a83a32'),p('h_steth','torso','#56616a',{gloss:.3}),
  ...sleeves('#ccccc2',cloth('#b2b1a6')),p('h_band_fore','fore','#a83a32'),hands(s),...trousers('#56647c','#445066','#5e5a56')],
 mechanic:(s='#bd8a62')=>[p('h_head_woman','head',s,{grime:.15}),p('h_brows','head','#4a3428'),p('h_hair_pony','head','#6e4a30',{c2:'#94693f',pat:'hair',grime:0}),p('h_bandana','head','#bb4436',{c2:'#e0d4c0',pat:'cloth'}),
  p('h_coverall_torso','torso','#6d8790',cloth('#566d76',{grime:.9,stain:[]})),p('h_oil_torso','torso','#4c5250',{grime:.2}),p('h_oil_sleeve','upper','#4c5250',{grime:.2}),p('h_rag','torso','#c4b494',{grime:.8}),...sleeves('#6d8790',cloth('#566d76',{grime:.9}),'h_jacket_upper','h_pushed_fore'),...bare(s),...trousers('#6d8790','#566d76','#7a5c44')],
 lookout:(s='#e0b89a')=>[p('h_head_woman','head',s,{grime:.05}),p('h_brows','head','#8a5a34'),p('h_hair_fringe','head','#a8713c',{c2:'#c89452',pat:'hair',grime:0}),p('h_beanie','head','#b58c40',{grime:.3}),
  p('h_parka_torso','torso','#5c6f50',cloth('#4a5a40')),p('h_parka_hood','torso','#5c6f50',cloth('#4a5a40')),p('h_parka_fur','torso','#cdb88e',{grime:.25}),p('h_binoc','torso','#5c5e5a',{gloss:.4}),p('h_binoc_rims','torso','#b4a988',{gloss:.4}),p('h_binoc_strap','torso','#a8713c',leather()),
  ...sleeves('#5c6f50',cloth('#4a5a40'),'h_puffy_upper','h_puffy_fore'),hands(s),...trousers('#7a6a54','#625440','#6a5040')],
 cook:(s='#97694a')=>[p('h_head_heavy','head',s,{gloss:.3,grime:.05}),p('h_brows','head','#3a2c24'),p('h_beard_big','head','#4a382e',{c2:'#6a5242',pat:'hair',grime:0}),
  p('h_check_torso','torso','#b5564a',plaid('#d8cbb4',{psize:1,rot:[-45,0,0]})),p('h_apron','torso','#d2cdbd',cloth('#b8b2a0',{grime:.6})),...sleeves('#b5564a',plaid('#d8cbb4',{psize:1}),'h_jacket_upper','h_pushed_fore'),...bare(s),...trousers('#5c5a58','#4a4846','#6e5644')],
 scavenger:(s='#c89a78')=>[p('h_head_man','head',s,{grime:.45}),p('h_stubble','head','#96745c'),p('h_brows','head','#5a4028'),p('h_hair_messy','head','#6a4630',{c2:'#946844',pat:'hair',grime:0}),p('h_goggles_frame','head','#5e5448',leather()),p('h_goggles_lens','head','#8fc0bc',{gloss:.95,grime:0}),
  p('h_coat_torso','torso','#8c7650',cloth('#6e5b3c',{grime:.8})),p('h_coat_patches','torso','#a8563a',cloth('#8a4430')),p('h_coat_patches2','torso','#6d8a80',cloth('#567068')),p('h_sleeve_patch','upperL','#a8563a',cloth('#8a4430')),p('h_sleeve_patch','upperR','#6d8a80',cloth('#567068')),p('h_scarf','torso','#b08e48',cloth('#8c6e34')),
  ...sleeves('#8c7650',cloth('#6e5b3c',{grime:.8})),p('h_bracer','fore','#6a5a48',{pat:'cloth',sc:1.06}),hands(s),...trousers('#6c6458','#544e44','#7a5e46'),p('h_patch_knee','shin','#a8563a',{pat:'cloth'})],
 hunter:(s='#d0a184')=>[p('h_head_man','head',s,{grime:.1}),p('h_brows','head','#8c8880'),p('h_hair_fringe','head','#9a968e',{c2:'#b8b4aa',pat:'hair',grime:0,sc:[.97,.95,1]}),p('h_beard_trim','head','#aeaaa0',{c2:'#c8c4ba',pat:'hair',grime:0}),p('h_cap','head','#c96c2c',{grime:.3}),p('h_cap_bill','head','#8f5230',{grime:.3}),
  p('h_plaid_torso','torso','#b03c30',plaid('#3c3432',{rot:[-45,0,0]})),...sleeves('#b03c30',plaid('#3c3432')),hands(s),...trousers('#8a7852','#6e5f40','#6e5040')]};
const RED='#a8382e';
const raiders={
 raider1:(s='#c4977a')=>[p('h_head_man','head',s,{grime:.4}),p('h_brows','head','#3e3028'),p('h_mohawk','head','#74883e',{c2:'#98a656',pat:'hair',grime:0}),p('h_mask_bandana','head',RED,cloth('#862a24')),
  p('h_shirt_torso','torso','#77706a',cloth('#5c5650',{grime:.8})),p('h_raider_vest','torso','#6e4a34',leather({grime:.6})),p('h_raider_straps','torso','#a88e5a',leather()),p('h_pads_football','torso','#7d5238',leather({grime:.6})),...pads('h_pad_football','#aaa28a',{pat:'paint',rust:.32,grime:.9,gloss:.3}),...pads('h_pad_stripe',RED,{pat:'paint',rust:.2,grime:.7}),
  p('h_arm_upper','upper',s,{grime:.5}),p('h_arm_fore','fore',s,{grime:.5}),p('h_bracer','fore','#6e4a34',leather()),hands(s),p('h_glove','fore','#5e5046',leather()),...trousers('#5c5a62','#48464e','#66503e'),p('h_shinpad','shin','#a8a08a',{grime:.8,gloss:.3}),p('h_pad_straps','shin','#8a7650',{pat:'cloth'})],
 raider2:(s='#c89c80')=>[p('h_head_man','head',s,{grime:.3}),p('h_hockey_mask','head','#ddd6c0',{grime:.6,gloss:.3}),p('h_skull_paint','head','#2e2a28'),p('h_hood_up','head','#6a6c62',cloth('#54564e',{grime:.7})),
  p('h_hoodie_torso','torso','#6a6c62',cloth('#54564e',{grime:.7})),p('h_pads_hockey','torso','#6e4a34',leather({grime:.6})),...pads('h_pad_hockey','#a89a72',{pat:'paint',rust:.28,grime:.8,gloss:.3}),
  ...sleeves('#6a6c62',cloth('#54564e',{grime:.7})),p('h_elbow_pad','fore','#b8a878',{grime:.7,gloss:.3}),hands(s),p('h_glove','fore','#6e4a34',leather()),...trousers('#7a7458','#625c44','#5e4e42',{thigh:'h_cargo_thigh',shin:'h_cargo_shin'})]};
const whole=(n,parts)=>{ const f={parts:parts.flat()}; return [torso(n,f),...arms(n,f),head(n,f),legs(n,f),dead(n,f)]; };
const scav={parts:people.scavenger()};
const scavBag=[p('h_scav_pack','torso','#94683f',cloth('#75502f',{grime:.7})),p('h_scav_roll','torso','#568078',cloth('#466a63')),p('h_scav_ties','torso','#cdb482',{pat:'cloth'}),
 p('h_pot','torso','#a2a6aa',{metal:.6,gloss:.6,grime:.5,at:[17,24,36],rot:[0,62,18]}),p('h_pan','torso','#6e7072',{metal:.5,gloss:.5,at:[-15.6,27,40],rot:[20,-58,200]}),p('h_pot','torso','#b87a4a',{metal:.6,gloss:.6,at:[6,33.6,34],rot:[66,0,-14],sc:.8})];

const sprites=[
 head('player',player),...Object.keys(LEGS).map(n=>legs(n,{parts:[...face,...JACKETS.shirt,...LEGS[n]]})),dead('player',player,[1]),
 ...Object.keys(JACKETS).flatMap(jacket),...worn(HATS,'hat'),...worn(BAGS,'bag'),
 ...Object.keys(people).flatMap(n=>whole(n,people[n]())),extra('scavenger','bag',{parts:[...scav.parts,...scavBag.map(q=>({...q,layer:'bag'}))]}),
 ...Object.keys(raiders).flatMap(n=>whole(n,raiders[n]()))];
export default [{name:'humans',width:2048,sprites}];
