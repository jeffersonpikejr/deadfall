// The living are drawn in layers, so any jacket goes with any hat, bag and pose:
// legs, then bag, torso, arms, head, hat. Every layer is baked with the rest of the body casting its shadow.
import { cycle, corpse } from './poses.js';
const S=Math.sin, C=Math.cos;
// Upright and alert: the head stays level while the back leans a little
const base={lean:10,nod:-16,aL:[16,8,0],eL:30,aR:[16,8,0],eR:30,lL:[4,3],kL:6,lR:[-6,3],kR:8};
export const stride=p=>({...base,lL:[-S(p)*30,3],kL:8+Math.max(0,C(p))*34,lR:[S(p)*30,3],kR:8+Math.max(0,-C(p))*34});
// Right arm frames: 0 holds a tool, 1 straight out, 2 held close, 3 relaxed, 4 punch, 5 busy at the chest
export const ARM_R=[{aR:[46,8,-4],eR:48},{aR:[84,0,-20],eR:10},{aR:[38,10,-8],eR:78},{aR:[14,8,0],eR:26},{aR:[90,0,-14],eR:2},{aR:[44,8,-30],eR:84}];
// Left arm frames: 0 relaxed, 1 far support, 2 near support, 3 punch, 4 busy at the chest
export const ARM_L=[{aL:[18,8,0],eL:32},{aL:[76,0,-34],eL:14},{aL:[80,0,-26],eL:12},{aL:[90,0,-12],eL:2},{aL:[46,8,-30],eL:82}];
const cell={type:'figure',view:'turn',s:.4,cell:[80,76],org:[36,38]};
// lit: bones whose hidden parts cast no shadow, because the sprite's own part starts inside them and would show a black patch
const layer=(name,k,figure,show,frames,lit=[])=>({...cell,name:name+'.'+k,figure:lit.length?{...figure,parts:figure.parts.map(p=>lit.some(b=>p.on.startsWith(b))&&!p.pad?{...p,noshadow:true}:p)}:figure,frames:frames.map(f=>({...base,...f,show,occlude:true}))});
export const legs=(name,fig)=>layer(name,'legs',fig,['pelvis','thigh','shin'],[...cycle(6,p=>stride(p+Math.PI/6)),{}]);      // frame 6 stands still
export const torso=(name,fig)=>layer(name,'torso',fig,['torso'],[{}],['upper']);
// A shoulder pad or epaulette hangs on the torso, but the arms lie over the torso. Mark it  pad: 'L' or 'R'  and it is drawn again with that arm.
const padded=(fig,side)=>({...fig,parts:fig.parts.map(p=>p.on==='torso'&&p.pad!==side?{...p,hidden:true}:p)});
export const arms=(name,fig)=>[layer(name,'armR',padded(fig,'R'),['upperR','foreR','torso'],ARM_R,['torso']),layer(name,'armL',padded(fig,'L'),['upperL','foreL','torso'],ARM_L,['torso'])];
export const head=(name,fig)=>layer(name,'head',fig,['head'],[{}]);
// A hat or a bag is a figure part marked  layer: 'hat' or 'bag'
export const extra=(name,k,fig)=>({...layer(name,k,{...fig,parts:fig.parts.map(p=>p.layer===k?p:{...p,hidden:true})},null,[{}])});
// The dead, whole figures and not layered: frame 0 lies face down, 1 face up. Pass [1] for one frame. Each has bled a little, on the back or the chest.
const WOUND=[[-6,12,24,9],[5,-11,25,9]], tipped=([x,y,z,r])=>[x,(y-z)*Math.SQRT1_2,(y+z)*Math.SQRT1_2,r];
export const dead=(name,fig,which=[0,1],o={})=>({...cell,cell:[132,112],org:[66,56],name:name+'.x',figure:{...fig,parts:fig.parts.map(p=>p.on==='torso'&&!p.pad?{...p,stain:p.rot&&p.rot[0]===-45?WOUND.map(tipped):WOUND}:p)},frames:which.map(i=>corpse(i,o))});
