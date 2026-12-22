// Matrices and the jointed-figure rig. Shared by the baker (browser) and the .asm writer (node).
const mul=(a,b)=>{ const o=new Array(16); for(let c=0;c<4;c++) for(let r=0;r<4;r++) o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3]; return o; };
const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1], T=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1], d=Math.PI/180;
const RX=a=>{ const c=Math.cos(a*d),s=Math.sin(a*d); return [1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]; }, RY=a=>{ const c=Math.cos(a*d),s=Math.sin(a*d); return [c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]; }, RZ=a=>{ const c=Math.cos(a*d),s=Math.sin(a*d); return [c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]; };
const SC=(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1];
const chain=(...m)=>m.reduce(mul);
const pt=(m,p)=>[0,1,2].map(r=>m[r]*p[0]+m[4+r]*p[1]+m[8+r]*p[2]+m[12+r]);
// rot is [x,y,z] degrees, turned about x, then y, then z
const place=(at,rot,mir,sc)=>{ let m=at?T(...at):I(); if(rot) m=chain(m,RZ(rot[2]||0),RY(rot[1]||0),RX(rot[0]||0)); if(sc) m=mul(m,Array.isArray(sc)?SC(...sc):SC(sc,sc,sc)); if(mir) m=mul(m,SC(-1,1,1)); return m; };
export const M4={mul,I,T,RX,RY,RZ,SC,chain,pt,place};

// A figure hangs its parts on these bones. Angles are degrees.
// pose: at[x,y,z] root shift, lean/roll/yaw of the torso, nod/tilt/turn of the head, aL/aR [raise forward, out to the side, twist], eL/eR elbow, lL/lR [forward, out], kL/kR knee, flat (lie: 'front'|'back')
export const DIMS={hip:[7,0,51],thigh:23,neck:[0,1.5,41],shoulder:[19,1,35.5],upper:18,fore:20};
export function bones(fig,ps){ const D={...DIMS,...(fig.dims||{})}, z=D.hip[2]; let root=T(...(ps.at||[0,0,0]));
  if(ps.flat){ const s=ps.flat==='front'?90:-90; root=chain(root,T(0,ps.flat==='front'?z*.62:-z*.62,D.lie||10),RX(s),T(0,0,-z)); }
  root=chain(root,RZ(ps.spin||0));
  const pelvis=mul(root,T(0,0,z)), torso=chain(pelvis,RZ(ps.yaw||0),RY(ps.roll||0),RX(ps.lean||0)), head=chain(torso,T(...D.neck),RZ(ps.turn||0),RY(ps.tilt||0),RX((ps.nod||0)));
  const o={root,pelvis,torso,head};
  for(const [k,s] of [['L',1],['R',-1]]){ const a=ps['a'+k]||[0,8,0], l=ps['l'+k]||[0,0]; const up=chain(torso,T(D.shoulder[0]*s,D.shoulder[1],D.shoulder[2]),RZ((a[2]||0)*s),RY(-(a[1]||0)*s),RX(-(a[0]||0))); const fo=chain(up,T(0,0,-D.upper),RZ((ps['w'+k]||0)*s),RX(-(ps['e'+k]||0)));
    const th=chain(pelvis,RZ((ps.yaw||0)*.3),T(D.hip[0]*s,D.hip[1],0),RY(-(l[1]||0)*s),RX(-(l[0]||0))), shn=chain(th,T(0,0,-D.thigh),RX(ps['k'+k]||0));
    o['upper'+k]=up; o['fore'+k]=fo; o['hand'+k]=mul(fo,T(0,0,-D.fore)); o['thigh'+k]=th; o['shin'+k]=shn; }
  return o; }
// fig.parts: [{m, on, c, ...paint}]; on is torso, head, pelvis, or upper/fore/thigh/shin/hand with L, R, or neither for both sides (R is the mirror image)
export function figureInstances(fig,ps){ const b=bones(fig,ps), out=[]; const show=ps.show||null; fig.parts.forEach((p,i)=>{ if(ps.drop&&ps.drop.includes(p.on)) return; if(show&&!show.includes(p.on)) { if(!ps.occlude) return; }
    const add=(bone,mir)=>{ if(!b[bone]) throw new Error('no bone '+bone); if(ps.drop&&ps.drop.includes(bone)) return; out.push({...p,seed:p.seed??(i*1.7+(mir?40:3)),M:mul(b[bone],place(p.at,p.rot,mir!==!!p.mir,p.sc)),hide:!!(p.hidden||(show&&!show.includes(p.on)&&!show.includes(bone)))}); };
    if(b[p.on]) add(p.on,/R$/.test(p.on)); else { add(p.on+'L',false); add(p.on+'R',true); } }); return out; }
export function figureAnchors(fig,ps){ const b=bones(fig,ps), o={}; for(const n of ['head','torso','handL','handR']) o[n]=pt(b[n],n==='head'?[0,0,14]:n==='torso'?[0,0,30]:[0,0,0]); return o; }
