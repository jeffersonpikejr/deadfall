// Deadfall sprite baker: renders posed 3D models to trimmed, packed 2D sprites. Runs in headless Chrome, driven by bake.mjs.
// World: x right, y back, z up; every model's front looks toward -y. Units are mm of the models.
import { M4, figureInstances, figureAnchors } from '/art/rig.js';

const cv=document.createElement('canvas'); document.body.append(cv);
const gl=cv.getContext('webgl2',{antialias:false,alpha:true});
for(const e of ['EXT_color_buffer_float','EXT_float_blend','OES_texture_float_linear']) gl.getExtension(e);
const SM=1024;

const sh=(t,s)=>{ const o=gl.createShader(t); gl.shaderSource(o,'#version 300 es\nprecision highp float; precision highp int; precision highp sampler2DShadow;\n'+s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)+'\n'+s); return o; };
const prog=(v,f)=>{ const p=gl.createProgram(); gl.attachShader(p,sh(gl.VERTEX_SHADER,v)); gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f)); gl.bindAttribLocation(p,0,'p'); gl.bindAttribLocation(p,1,'n'); gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u={}; const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS); for(let i=0;i<n;i++){ const a=gl.getActiveUniform(p,i); u[a.name.replace('[0]','')]=gl.getUniformLocation(p,a.name); } return {p,u}; };

const NOISE=`
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+7.1; a*=.5; } return s/.9375; }
`;
// The painter: every pattern is worked out in the part's own space, so it sticks to the part as it moves.
const G=prog(`
in vec3 p; in vec3 n; uniform mat4 M; uniform vec3 R,U,D; uniform vec4 view; out vec3 wp,wn,op;
void main(){ vec4 w=M*vec4(p,1.); wp=w.xyz; op=p; wn=transpose(inverse(mat3(M)))*n; gl_Position=vec4((dot(R,wp)-view.x)*view.z,(dot(U,wp)-view.y)*view.w,(dot(D,wp))/900.,1.); }`,`
in vec3 wp,wn,op; uniform vec3 col,col2,D,seed; uniform float pat,grime,blood,gloss,metal,rust,id,psize,emit; uniform vec4 stain[4];
layout(location=0) out vec4 oPos; layout(location=1) out vec4 oNor; layout(location=2) out vec4 oAlb;
${NOISE}
void main(){
  vec3 N=normalize(wn); if(dot(N,D)>0.) N=-N;
  vec3 q=op/psize+seed, c=col; float g=gloss, m=metal; int k=int(pat+.5);
  float mott=fbm(q*.35);
  if(k==1){ float r=fbm(vec3(q.x*.12,q.y*2.2,q.z*2.2)); float ring=sin(r*22.+q.y*.6); c=mix(col,col2,.35+.35*ring*r); c*=.86+.28*vn(vec3(q.x*.25,q.y*5.,q.z*5.)); }        // wood, grain along x
  else if(k==2){ float w=.5+.25*sin(q.x*9.)*sin(q.z*9.)+.25*sin(q.y*9.); c=mix(col*.88,col*1.1,w); c=mix(c,col2,smoothstep(.45,.95,mott)*.5); }                                 // worn cloth
  else if(k==3){ float a=smoothstep(.4,.6,.5+.5*sin(q.x*1.5)), b=smoothstep(.4,.6,.5+.5*sin(q.z*1.5)); c=mix(col,col2,(a+b)*.5); c*=.9+.2*vn(q*3.); }                          // plaid
  else if(k==4){ float a=fbm(q*.34), b=fbm(q*.34+31.); c=mix(col,col2,smoothstep(.5,.53,a)); c=mix(c,col*.52,smoothstep(.56,.59,b)); }                                         // camouflage
  else if(k==5){ float a=fbm(q*.5+3.); c=mix(col,col*1.12,vn(q*.4)); float s=smoothstep(.60,.66,a+(rust-.5)*.26+(vn(q*1.9)-.5)*.10); c=mix(c,mix(vec3(.22,.13,.09),vec3(.40,.24,.14),vn(q*2.)),s*step(.001,rust)); g*=1.-s; m*=1.-s; } // painted metal, chipped to rust
  else if(k==6){ c=mix(col,col2,smoothstep(.45,.55,.5+.5*sin(q.z*2.4))); }                                                                                                     // stripes round z
  else if(k==7){ float s=vn(vec3(q.x*3.2,q.y*.5,q.z*.8)); c=mix(col*.62,col2,s); c*=.85+.3*vn(q*1.5); }                                                                          // hair
  else if(k==8){ float v=fbm(q*.55); c=mix(col,col2,smoothstep(.42,.72,v)); c=mix(c,col*.62,smoothstep(.62,.8,fbm(q*.9+17.))*.7); }                                              // mottled skin
  else if(k==9){ float v=abs(fbm(q*.8)-.5); c=mix(col*.72,col*1.12,smoothstep(0.,.10,v)); }                                                                                     // creased leather
  else if(k==10){ c=mix(col,col2,step(.5,fract(q.x*.5+q.z*.5))); }                                                                                                             // hazard stripes
  else if(k==11){ c=mix(col*.55,mix(col,col2,vn(q*2.7)),smoothstep(.25,.6,vn(q*1.4))); }                                                                                        // leaves, straw
  else if(k==12){ vec3 t=fract(q*.5); c=mix(col2,col,step(.08,t.x)*step(.08,t.y)); }                                                                                           // tiles
  else c*=.92+.16*mott;
  c=mix(c,c*vec3(.50,.45,.38),smoothstep(.40,.85,fbm(q*.16+9.)*.65+fbm(q*.6+4.)*.35)*grime);
  float bl=0.; for(int i=0;i<4;i++) if(stain[i].w>0.) bl=max(bl,smoothstep(1.,.55,length(op-stain[i].xyz)/stain[i].w+(fbm(op*.35+seed)-.5)*1.3));
  bl=max(bl,smoothstep(.66,.72,fbm(op*.24+seed+51.)+blood*.18)*step(.001,blood));
  c=mix(c,mix(vec3(.20,.022,.018),vec3(.34,.04,.03),vn(op*.9)),bl*.92); g=mix(g,.55,bl);
  oPos=vec4(wp,id); oNor=vec4(N,g); oAlb=vec4(pow(c,vec3(2.2)),m+(emit>0.?2.:0.));
}`);
const S=prog(`in vec3 p; uniform mat4 M; uniform mat4 L; void main(){ gl_Position=L*(M*vec4(p,1.)); }`,`void main(){}`);
const FS=`out vec2 uv; void main(){ vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2); uv=v; gl_Position=vec4(v*2.-1.,0,1); }`;
const A=prog(FS,`
in vec2 uv; uniform sampler2D tP,tN,tA; uniform sampler2DShadow tS; uniform mat4 L; uniform vec3 dir,lc,V; uniform float bias;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){ vec4 P=texture(tP,uv); if(P.w==0.) discard; vec4 N=texture(tN,uv); float nl=dot(N.xyz,dir); if(nl<=0.){ o0=o1=vec4(0); return; }
  vec4 s=L*vec4(P.xyz+N.xyz*bias,1.); vec3 c=s.xyz*.5+.5; float v=0.; if(c.x<.002||c.y<.002||c.x>.998||c.y>.998||c.z>.999) v=1.; else for(int i=0;i<4;i++) v+=texture(tS,vec3(c.xy+vec2(float(i&1)-.5,float(i>>1)-.5)/${SM}.,c.z-.0006))*.25;
  vec3 H=normalize(dir+V); float e=mix(8.,140.,N.w); float sp=pow(max(dot(N.xyz,H),0.),e)*N.w*(e+8.)/25.;
  o0=vec4(lc*nl*v,1.); o1=vec4(lc*sp*v*nl,1.); }`);
const F=prog(FS,`
in vec2 uv; uniform sampler2D tP,tN,tA,t0,t1; uniform vec2 px; uniform vec3 D; uniform float ground,expo,ink,sat; out vec4 o;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec4 P=texture(tP,uv); if(P.w==0.){ o=vec4(0); return; }
  vec3 E=texture(t0,uv).rgb, Sx=texture(t1,uv).rgb; vec4 Al=texture(tA,uv);
  if(P.w<0.){ float a=clamp(1.-E.g/ground,0.,1.); o=vec4(0,0,0,pow(a,1.15)*.62); return; }
  float em=step(1.5,Al.a), m=Al.a-em*2.; vec3 c=Al.rgb*E*(1.-m*.6)+Sx*mix(vec3(.18),Al.rgb*2.2,m); c=mix(c,Al.rgb*1.6,em);
  float d0=dot(D,P.xyz), e=0.; for(int i=0;i<4;i++){ vec2 f=vec2(i<2?float(i*2-1):0.,i<2?0.:float(i*2-5))*px*1.5; vec4 Q=texture(tP,uv+f); if(Q.w>0.){ float dd=dot(D,Q.xyz)-d0; e=max(e,smoothstep(1.6,5.,dd)*.8); if(Q.w!=P.w) e=max(e,.45); } }
  c*=1.-e*ink; vec3 t=pow(aces(c*expo),vec3(1./2.2)); o=vec4(mix(vec3(dot(t,vec3(.3,.59,.11))),t,sat),1.); }`);
const DS=prog(FS,`uniform sampler2D t; uniform int ss; out vec4 o; void main(){ ivec2 b=ivec2(gl_FragCoord.xy)*ss; vec4 a=vec4(0); for(int y=0;y<ss;y++) for(int x=0;x<ss;x++){ vec4 c=texelFetch(t,b+ivec2(x,y),0); a+=vec4(c.rgb*c.a,c.a); } o=a/float(ss*ss); }`);

const tex=(w,h,f,ty,fl)=>{ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h); for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,k,fl||gl.NEAREST); for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE); return t; };
const fbo=(cols,dep)=>{ const f=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,f); cols.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0)); if(dep) gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dep,0); gl.drawBuffers(cols.length?cols.map((_,i)=>gl.COLOR_ATTACHMENT0+i):[gl.NONE]); const s=gl.checkFramebufferStatus(gl.FRAMEBUFFER); if(s!==gl.FRAMEBUFFER_COMPLETE) throw new Error('fbo '+s); return f; };
const smT=tex(SM,SM,gl.DEPTH_COMPONENT24,0,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE); const smF=fbo([],smT);
let T=null;
function targets(w,h,ss){ const W=w*ss,H=h*ss; if(T&&T.W===W&&T.H===H&&T.ss===ss) return T; if(T) for(const t of T.all) gl.deleteTexture(t);
  const P=tex(W,H,gl.RGBA32F),N=tex(W,H,gl.RGBA16F),Al=tex(W,H,gl.RGBA16F),D=tex(W,H,gl.DEPTH_COMPONENT24),a0=tex(W,H,gl.RGBA16F),a1=tex(W,H,gl.RGBA16F),c=tex(W,H,gl.RGBA8),o=tex(w,h,gl.RGBA8);
  return T={W,H,w,h,ss,P,N,Al,D,a0,a1,c,o,all:[P,N,Al,D,a0,a1,c,o],g:fbo([P,N,Al],D),acc:fbo([a0,a1]),fin:fbo([c]),out:fbo([o])}; }

const meshes={};
async function mesh(name){ if(meshes[name]) return meshes[name]; const r=await fetch('/mesh/'+name); if(!r.ok) throw new Error('no mesh '+name+': '+await r.text()); const b=await r.arrayBuffer(); const f=new Float32Array(b); const vao=gl.createVertexArray(), vb=gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
  let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]; for(let i=0;i<f.length;i+=6) for(let k=0;k<3;k++){ lo[k]=Math.min(lo[k],f[i+k]); hi[k]=Math.max(hi[k],f[i+k]); }
  return meshes[name]={vao,n:f.length/6,lo,hi,pos:f}; }
{ const f=new Float32Array([-1,-1,0,0,0,1, 1,-1,0,0,0,1, 1,1,0,0,0,1, -1,-1,0,0,0,1, 1,1,0,0,0,1, -1,1,0,0,0,1]); const vao=gl.createVertexArray(), vb=gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12); meshes._plane={vao,n:6,lo:[-1,-1,0],hi:[1,1,0]}; }

const hex=h=>{ h=h.replace('#',''); return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255); };
const norm=v=>{ const l=Math.hypot(...v)||1; return v.map(x=>x/l); }, cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const PATS={plain:0,wood:1,cloth:2,plaid:3,camo:4,paint:5,stripes:6,hair:7,skin:8,leather:9,hazard:10,leaf:11,tile:12};

// Light rigs. 'turn' suits sprites the game rotates (light from overhead, a little from the figure's front); 'fixed' suits world props (sun from the north-west).
function lights(kind){ const out=[], n=kind==='fixed'?56:48; for(let i=0;i<n;i++){ const z=Math.sqrt(1-(i+.5)/n), r=Math.sqrt(1-z*z), a=i*2.399963; const d=[r*Math.cos(a),r*Math.sin(a),z]; const w=1.15/n; out.push({d,c:[.80*w,.90*w,1.0*w]}); }
  const key=kind==='fixed'?[-.50,.42,.76]:[.10,-.40,.92]; const k=norm(key), t=norm(cross(k,[0,0,1])), b=cross(k,t), kn=12, soft=kind==='fixed'?.10:.16; for(let i=0;i<kn;i++){ const r=soft*Math.sqrt((i+.5)/kn), a=i*2.399963; out.push({d:norm([0,1,2].map(j=>k[j]+t[j]*r*Math.cos(a)+b[j]*r*Math.sin(a))),c:[2.5/kn,2.3/kn,1.95/kn]}); }
  return out; }

// Renders one view. opts: R,U screen axes; s px per mm; w,h cell px; cx,cy anchor px in the cell; ground: adds baked contact shadow
function render(inst,o){ const ss=o.ss||4, t=targets(o.w,o.h,ss); const D=norm(cross(o.U,o.R)); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.FRAMEBUFFER,t.g); gl.viewport(0,0,t.W,t.H); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.useProgram(G.p);
  gl.uniform3fv(G.u.R,o.R); gl.uniform3fv(G.u.U,o.U); gl.uniform3fv(G.u.D,D); const vx=(o.w/2-o.cx)/o.s, vy=-(o.h/2-o.cy)/o.s; gl.uniform4f(G.u.view,vx,vy,2*o.s/o.w,2*o.s/o.h);
  let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  inst.forEach((it,i)=>{ const m=meshes[it.m], a=it; for(let c=0;c<8;c++){ const p=M4.pt(it.M,[c&1?m.hi[0]:m.lo[0],c&2?m.hi[1]:m.lo[1],c&4?m.hi[2]:m.lo[2]]); for(let k=0;k<3;k++){ lo[k]=Math.min(lo[k],p[k]); hi[k]=Math.max(hi[k],p[k]); } }
    if(a.hide) return;
    gl.uniformMatrix4fv(G.u.M,false,it.M); const c=hex(a.c||'#888888'); gl.uniform3fv(G.u.col,c); gl.uniform3fv(G.u.col2,a.c2?hex(a.c2):c.map(x=>x*.7)); gl.uniform1f(G.u.pat,PATS[a.pat||'plain']||0); gl.uniform1f(G.u.grime,a.grime??.35); gl.uniform1f(G.u.blood,a.blood||0); gl.uniform1f(G.u.gloss,a.gloss||0); gl.uniform1f(G.u.metal,a.metal||0); gl.uniform1f(G.u.rust,a.rust||0); gl.uniform1f(G.u.psize,a.psize||o.psize||1); gl.uniform1f(G.u.emit,a.emit?1:0); const sd=a.seed??(i*1.7+3); gl.uniform3f(G.u.seed,sd*3.1,sd*7.7,sd*5.3); gl.uniform1f(G.u.id,i+1);
    const st=new Float32Array(16); (a.stain||[]).slice(0,4).forEach((q,j)=>st.set(q,j*4)); gl.uniform4fv(G.u.stain,st);
    gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES,0,m.n); });
  if(o.ground){ gl.uniformMatrix4fv(G.u.M,false,[9e3,0,0,0,0,9e3,0,0,0,0,1,0,0,0,o.gz||0,1]); gl.uniform1f(G.u.id,-1); gl.uniform1f(G.u.gloss,0); gl.uniform1f(G.u.blood,0); gl.uniform4fv(G.u.stain,new Float32Array(16)); gl.bindVertexArray(meshes._plane.vao); gl.drawArrays(gl.TRIANGLES,0,6); }
  const cen=lo.map((v,k)=>(v+hi[k])/2), rad=Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2*1.02+1;
  gl.bindFramebuffer(gl.FRAMEBUFFER,t.acc); gl.clear(gl.COLOR_BUFFER_BIT); let gsum=0;
  for(const l of lights(o.light||'turn')){ gsum+=l.d[2]*l.c[1]; const f=l.d.map(x=>-x), x=norm(cross(Math.abs(f[2])>.99?[0,1,0]:[0,0,1],f)), y=cross(f,x), k=1/rad;
    const L=[x[0]*k,y[0]*k,f[0]*k,0,x[1]*k,y[1]*k,f[1]*k,0,x[2]*k,y[2]*k,f[2]*k,0,-dot(x,cen)*k,-dot(y,cen)*k,-dot(f,cen)*k,1];
    gl.bindFramebuffer(gl.FRAMEBUFFER,smF); gl.viewport(0,0,SM,SM); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(S.p); gl.uniformMatrix4fv(S.u.L,false,L);
    for(const it of inst){ if(it.noshadow) continue; const m=meshes[it.m]; gl.uniformMatrix4fv(S.u.M,false,it.M); gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES,0,m.n); }
    gl.bindFramebuffer(gl.FRAMEBUFFER,t.acc); gl.viewport(0,0,t.W,t.H); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE); gl.useProgram(A.p);
    [[t.P,'tP'],[t.N,'tN'],[t.Al,'tA'],[smT,'tS']].forEach(([x,n],i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,x); gl.uniform1i(A.u[n],i); });
    gl.uniformMatrix4fv(A.u.L,false,L); gl.uniform3fv(A.u.dir,l.d); gl.uniform3fv(A.u.lc,l.c); gl.uniform3fv(A.u.V,D.map(v=>-v)); gl.uniform1f(A.u.bias,rad*.006+.12); gl.bindVertexArray(meshes._plane.vao); gl.drawArrays(gl.TRIANGLES,0,3); }
  gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER,t.fin); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(F.p);
  [[t.P,'tP'],[t.N,'tN'],[t.Al,'tA'],[t.a0,'t0'],[t.a1,'t1']].forEach(([x,n],i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,x); gl.uniform1i(F.u[n],i); });
  gl.uniform2f(F.u.px,1/t.W,1/t.H); gl.uniform3fv(F.u.D,D); gl.uniform1f(F.u.ground,gsum); gl.uniform1f(F.u.expo,o.expo||.56); gl.uniform1f(F.u.ink,o.ink??.75); gl.uniform1f(F.u.sat,o.sat??.80); gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindFramebuffer(gl.FRAMEBUFFER,t.out); gl.viewport(0,0,o.w,o.h); gl.useProgram(DS.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,t.c); gl.uniform1i(DS.u.t,0); gl.uniform1i(DS.u.ss,ss); gl.drawArrays(gl.TRIANGLES,0,3);
  const raw=new Uint8Array(o.w*o.h*4); gl.readPixels(0,0,o.w,o.h,gl.RGBA,gl.UNSIGNED_BYTE,raw); return finish(raw,o); }

// Flips to top-down, adds a dark outline outside the shape (so figures read against dark ground), and trims.
// wrap: [W, H, M] makes a seamless W x H tile from a (W+M) x (H+M) cell by fading the spare margin into the far side. raw: keep the whole cell.
function finish(raw,o){ let w=o.w,h=o.h,a=new Float32Array(w*h*4); for(let y=0;y<h;y++) for(let x=0;x<w*4;x++) a[y*w*4+x]=raw[(h-1-y)*w*4+x]/255;
  if(o.wrap){ const [W,H,M]=o.wrap, b=new Float32Array(W*H*4), at=(x,y,k)=>a[(Math.min(h-1,y)*w+Math.min(w-1,x))*4+k]; for(let y=0;y<H;y++) for(let x=0;x<W;x++) for(let k=0;k<4;k++){ const fx=x<M?(x+.5)/M:1, fy=y<M?(y+.5)/M:1; b[(y*W+x)*4+k]=(at(x,y,k)*fx+at(x+W,y,k)*(1-fx))*fy+(at(x,y+H,k)*fx+at(x+W,y+H,k)*(1-fx))*(1-fy); } a=b; w=W; h=H; }
  if(o.wrap||o.raw){ const im=new ImageData(w,h); for(let i=0;i<w*h;i++){ const al=a[i*4+3]; for(let k=0;k<3;k++) im.data[i*4+k]=al>0?Math.min(255,a[i*4+k]/al*255):0; im.data[i*4+3]=al*255; } return {w,h,ox:o.wrap?0:-o.cx,oy:o.wrap?0:-o.cy,d:im}; }
  const ol=o.outline??1.4, src=a.slice(), R=Math.ceil(ol); if(ol>0) for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i=(y*w+x)*4; if(src[i+3]>.995) continue; let m=0; for(let dy=-R;dy<=R;dy++) for(let dx=-R;dx<=R;dx++){ const X=x+dx,Y=y+dy; if(X<0||Y<0||X>=w||Y>=h) continue; const f=ol+.5-Math.hypot(dx,dy); if(f<=0) continue; const j=(Y*w+X)*4, solid=src[j+3]>.7&&(src[j]+src[j+1]+src[j+2]>.02)?src[j+3]:0; m=Math.max(m,solid*Math.min(1,f)); }
      const add=m*.72*(1-src[i+3]); a[i]+=add*.035; a[i+1]+=add*.035; a[i+2]+=add*.05; a[i+3]+=add; }
  let x0=w,y0=h,x1=-1,y1=-1; for(let y=0;y<h;y++) for(let x=0;x<w;x++) if(a[(y*w+x)*4+3]>.02){ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); }
  if(x1<0) return {w:1,h:1,ox:0,oy:0,d:new ImageData(1,1)};
  if(x0===0||y0===0||x1===w-1||y1===h-1) console.warn('CLIPPED '+(o.name||''));
  const W=x1-x0+1,H=y1-y0+1,im=new ImageData(W,H); for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const i=((y+y0)*w+x+x0)*4,j=(y*W+x)*4,al=a[i+3]; if(al>0) for(let k=0;k<3;k++) im.data[j+k]=Math.min(255,a[i+k]/al*255); im.data[j+3]=al*255; }
  return {w:W,h:H,ox:x0-o.cx,oy:y0-o.cy,d:im}; }

function pack(items,maxW){ const it=items.slice().sort((a,b)=>b.h-a.h||b.w-a.w); let sky=[{x:0,y:0,w:maxW}], H=0; for(const r of it){ const w=r.w+2,h=r.h+2; let best=null; for(let i=0;i<sky.length;i++){ let x=sky[i].x; if(x+w>maxW) break; let y=0,rem=w,j=i; while(rem>0){ y=Math.max(y,sky[j].y); rem-=sky[j].w; j++; } if(!best||y<best.y) best={x,y}; } r.x=best.x; r.y=best.y; H=Math.max(H,best.y+h);
    const ns=[]; for(const s of sky){ const e=s.x+s.w, be=best.x+w; if(e<=best.x||s.x>=be){ ns.push(s); continue; } if(s.x<best.x) ns.push({x:s.x,y:s.y,w:best.x-s.x}); if(e>be) ns.push({x:be,y:s.y,w:e-be}); } ns.push({x:best.x,y:best.y+h,w}); ns.sort((a,b)=>a.x-b.x); sky=[]; for(const s of ns){ const l=sky[sky.length-1]; if(l&&l.y===s.y) l.w+=s.w; else sky.push(s); } }
  return H; }

const instOf=async(sc)=>{ for(const p of sc) await mesh(p.m); return sc; };
async function run(job){ const out=[], meta={};
  for(const sp of job.sprites){ const frames=[], anch=[]; const B=sp.scale||3;
    for(const fr of sp.frames){ let list, extra=null; if(sp.type==='figure'){ for(const n of figureInstances(sp.figure,fr)) await mesh(n.m); list=figureInstances(sp.figure,fr); extra=figureAnchors(sp.figure,fr); } else list=(fr.parts||sp.parts).map(p=>({...p,M:M4.place(p.at,p.rot,p.mir,p.sc)}));
      await instOf(list); const turn=sp.view==='turn', k=sp.tilt??(turn?.16:.36); const item=sp.view==='item', el=(sp.elev??52)*Math.PI/180; const R=turn?[0,-1,-k]:[1,0,0], U=turn?[1,0,0]:item?[0,Math.sin(el),Math.cos(el)]:[0,1,k]; let s=(sp.s||1)*B; const w=Math.ceil(sp.cell[0]*B), h=Math.ceil(sp.cell[1]*B), cx=(sp.org?sp.org[0]:sp.cell[0]/2)*B, cy=(sp.org?sp.org[1]:sp.cell[1]/2)*B;
      let ox=cx, oy=cy; if(sp.fit){ let a=[1e9,1e9],b=[-1e9,-1e9]; for(const it of list){ const f=meshes[it.m].pos, st=Math.max(6,Math.floor(f.length/6/4000)*6); for(let i=0;i<f.length;i+=st){ const q=M4.pt(it.M,[f[i],f[i+1],f[i+2]]), u=dot(R,q), v=dot(U,q); a[0]=Math.min(a[0],u); b[0]=Math.max(b[0],u); a[1]=Math.min(a[1],v); b[1]=Math.max(b[1],v); } } const pad=2.5*B/3+1; s=Math.min((w-2*pad)/(b[0]-a[0]),(h-2*pad)/(b[1]-a[1])); ox=w/2-(a[0]+b[0])/2*s; oy=h/2+(a[1]+b[1])/2*s; }
      const f=render(list,{wrap:sp.wrap&&sp.wrap.map(v=>Math.round(v*B)),raw:sp.raw,R,U,s,w,h,cx:ox,cy:oy,light:sp.light||(turn?'turn':'fixed'),ground:sp.ground,outline:sp.outline,ink:sp.ink,expo:sp.expo,ss:sp.ss,name:sp.name,psize:sp.psize||1.2*B/3/s*3}); if(sp.fit){ f.ox+=ox-w/2; f.oy+=oy-h/2; } frames.push(f); out.push(f);
      if(extra){ const pr={}; for(const n in extra){ const p=extra[n]; pr[n]=[+(dot(R,p)*sp.s).toFixed(1),+(-dot(U,p)*sp.s).toFixed(1)]; } anch.push(pr); } }
    meta[sp.name]={b:B,frames,a:anch.length?anch:undefined}; }
  const maxW=job.width||1024, H=pack(out,maxW); const c=document.createElement('canvas'); c.width=maxW; c.height=H; const g=c.getContext('2d'); for(const f of out) g.putImageData(f.d,f.x,f.y);
  const m={}; for(const n in meta){ const e=meta[n]; m[n]={b:e.b,f:e.frames.map(f=>[f.x,f.y,f.w,f.h,Math.round(f.ox*10)/10,Math.round(f.oy*10)/10])}; if(e.a) m[n].a=e.a; }
  const blob=await new Promise(r=>c.toBlob(r,job.png?'image/png':'image/webp',job.q||.82)); let sheet=null; if(job.png){ const z=job.zoom||2, pad=10, W=1500; let x=pad,y=pad,row=0; const pos=[]; for(const n in meta) meta[n].frames.forEach((f,i)=>{ const w=Math.max(f.w*z,i?0:n.length*7)+pad, h=f.h*z+22; if(x+w>W){ x=pad; y+=row; row=0; } pos.push([f,x,y,i?String(i):n]); x+=w; row=Math.max(row,h+pad); });
    const k=document.createElement('canvas'); k.width=W; k.height=y+row+pad; const q=k.getContext('2d'); q.fillStyle=job.bg||'#46523a'; q.fillRect(0,0,W,k.height); q.font='11px monospace'; q.imageSmoothingQuality='high'; for(const [f,X,Y,t] of pos){ q.fillStyle='#fff'; q.fillText(t,X,Y+9); const o=document.createElement('canvas'); o.width=f.w; o.height=f.h; o.getContext('2d').putImageData(f.d,0,0); q.drawImage(o,X,Y+14,f.w*z,f.h*z); } sheet=await new Promise(r=>k.toBlob(r,'image/png')); }
  return {blob,meta:m,W:maxW,H,sheet}; }

const post=(u,b)=>fetch(u,{method:'POST',body:b});
const warn=console.warn; console.warn=(...a)=>{ warn(...a); post('/log','WARN '+a.join(' ')); };
try{ const jobs=await (await fetch('/jobs')).json(); for(const j of jobs){ const t=performance.now(); const r=await run(j); await post('/out/'+j.name+(j.png?'.png':'.webp'),r.blob); if(r.sheet) await post('/out/'+j.name+'.sheet.png',r.sheet); await post('/out/'+j.name+'.json',JSON.stringify({w:r.W,h:r.H,s:r.meta})); await post('/log',`${j.name}: ${j.sprites.length} sprites, ${r.W}x${r.H}, ${(r.blob.size/1024).toFixed(0)} KB, ${((performance.now()-t)/1000).toFixed(1)}s`); } await post('/done','ok'); }
catch(e){ await post('/done','ERROR '+(e.stack||e)); }
