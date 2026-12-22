// Shared pose cycles. p runs 0 to 2 pi over one stride. See rig.js for what each angle does.
const S=Math.sin, C=Math.cos;
export const cycle=(n,f)=>Array.from({length:n},(_,i)=>f(i/n*Math.PI*2));
const legs=(p,a,k=14)=>({lL:[-S(p)*a,3],kL:k+Math.max(0,C(p))*a*.9,lR:[S(p)*a,3],kR:k+Math.max(0,-C(p))*a*.9});
export const shamble=(p,o={})=>({lean:16,yaw:S(p)*7,roll:S(p)*4,nod:-6,tilt:C(p)*5,at:[0,2,Math.abs(C(p))*1.5-2],aL:[24+S(p)*14,16,0],eL:26,aR:[14-S(p)*14,14,0],eR:34,...legs(p,24),...o});
export const chase=(p,o={})=>({...shamble(p),lean:24,nod:-16,aL:[72+S(p)*10,16,-8],eL:42,aR:[62-S(p)*10,18,-8],eR:52,...o});
export const sprint=(p,o={})=>({lean:34,yaw:S(p)*12,nod:-26,at:[0,4,Math.abs(C(p))*3-3],aL:[50+S(p)*46,14,0],eL:62,aR:[50-S(p)*46,14,0],eR:62,...legs(p,42,20),...o});
export const strike=(t,o={})=>({lean:26+t*8,yaw:-18+t*36,nod:-18,at:[0,-2*t,-2],aL:[96-t*40,30-t*34,-10],eL:30+t*20,aR:[60+t*20,26-t*20,-10],eR:40-t*20,lL:[14,4],kL:20,lR:[-18,4],kR:16,...o});
export const downed=(o={})=>({flat:'front',lean:-4,nod:-30,turn:20,aL:[120,30,0],eL:40,aR:[70,60,0],eR:70,lL:[8,8],kL:20,lR:[-4,12],kR:50,...o});
export const corpse=(i,o={})=>i?{flat:'back',turn:38,aL:[30,70,0],eL:30,aR:[10,48,0],eR:12,lL:[6,14],kL:12,lR:[2,22],kR:40,...o}:{flat:'front',turn:-50,nod:-8,aL:[140,40,0],eL:60,aR:[20,30,0],eR:20,lL:[2,10],kL:8,lR:[0,20],kR:46,...o};
// o.ph shifts where in the stride the six frames fall; at 30 degrees no two neighbors look alike.
// Every zombie bakes the same set: NAME.w wander, NAME.c chase, NAME.a strike, NAME.d knocked down, NAME.x two corpses
export function zombieSet(name,figure,o={}){ const LIE={cell:[132,112],org:[66,56],...(o.lie||{})}; const base={type:'figure',figure,view:'turn',s:.4,cell:[76,72],org:[34,36],...(o.sprite||{})}, m=o.pose||{}, run=o.run||chase, ph=o.ph||0; const add=(k,f)=>({...base,name:name+'.'+k,frames:f});
  return [add('w',cycle(6,p=>shamble(p+ph,m))),add('c',cycle(6,p=>run(p+ph,m))),add('a',[0,1].map(t=>strike(t,m))),{...add('d',[downed(o.down)]),...LIE},{...add('x',[corpse(0,o.dead),corpse(1,o.dead)]),...LIE}]; }
