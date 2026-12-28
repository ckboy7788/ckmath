// 數學 4A 第 2 章 空間中的平面與直線。共用的坐標軸、附圖工具在 ../common/space.js
// 以 q 為中心、n 為法向量，畫一塊正方形代表平面
const patch=(g,q,n,r,c='e',occ=true)=>{const a=Math.abs(n[0])+Math.abs(n[1])<1e-9?[0,1,0]:V.unit(V.cross([0,0,1],n)),b=V.unit(V.cross(n,a)),p=(x,y)=>V.add(q,V.add(V.mul(a,x*r),V.mul(b,y*r)));g.poly([p(-1,-1),p(1,-1),p(1,1),p(-1,1)],c,occ);return[a,b]},
 eqn=(n,d)=>{let o='';['x','y','z'].forEach((k,i)=>{const a=n[i];if(a)o+=(a<0?'−':o?'＋':'')+(Math.abs(a)===1?'':Math.abs(a))+k});return o+'＝'+(d<0?'−':'')+Math.abs(d)},
 rt=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return n===1?k:(k===1?'':k)+'√'+n};
Object.assign(SPACE,{
// 一、法向量與平面
nor:{name:'通過 A 點的平面與法向量',view:[34,22],k:48,h:310,o:[1,1,.9],views:inside,ctl:[{k:'a',n:'[n] 的 x 分量 a',min:-2,max:2,step:1,v:1},{k:'b',n:'[n] 的 y 分量 b',min:-2,max:2,step:1,v:1},{k:'c',n:'[n] 的 z 分量 c',min:-2,max:2,step:1,v:2}],
 draw(g,s){const A=[1,1,1],n=[s.a,s.b,s.c],L=V.len(n);axes(g,[3,3,3]);if(L){patch(g,A,n,1.35);g.vec(A,V.add(A,V.mul(n,1.45/L)),'a','n')}g.pt(A,'A','',[-13,10]);
  return{out:[[vb('[n]','a'),xyz(n)],['平面方程式',L?eqn(n,s.a+s.b+s.c):'—']],say:!L?'法向量不能是零向量，請至少讓一個分量不是 0。':[s.a,s.b,s.c].filter(x=>!x).length===2?`只剩一個分量，平面和 ${s.a?'yz':s.b?'xz':'xy'} 平面平行。`:!(s.a*s.b*s.c)?`${!s.a?'x':!s.b?'y':'z'} 的係數是 0，平面和 ${!s.a?'x':!s.b?'y':'z'} 軸平行${s.a+s.b+s.c?'':'，或包含這個軸'}。`:'方程式的三個係數，就是法向量的三個分量。'}}},
// 二、三點決定平面（例題附圖）
ptri:pic('通過 A、B、C 三點的平面',34,235,[1.2,1.2,2.1],g=>{const A=[1,0,2],B=[3,1,1],C=[2,3,4];axes(g,[4,3.6,4.4]);patch(g,[2,1.33,2.33],[1,-1,1],2.3,'e',false);g.vec(A,B,'v');g.vec(A,C,'f');g.vec(A,[1.9,-.9,2.9],'a','n',[-12,-4]);g.pt(A,'A','',[-6,17]);g.pt(B,'B','',[-6,16]);g.pt(C,'C','',[14,-4])},[4,24]),
// 二、截距式
icp:{name:'平面和三個坐標軸的交點',view:[34,22],k:35,h:310,o:[1.1,1.1,1.7],views:inside,ctl:[['a','x'],['b','y'],['c','z']].map(([k,x],i)=>({k,n:x+' 截距 '+k,min:1,max:4,step:1,v:[2,3,3][i]})),
 draw(g,s){const A=[s.a,0,0],B=[0,s.b,0],C=[0,0,s.c];axes(g,[4.7,4.7,4.7]);g.poly([A,B,C],'y');g.seg(A,B);g.seg(B,C);g.seg(C,A);g.pt(A,'','');g.pt(B,'','');g.pt(C,'','');g.text(A,'a','',[-4,17]);g.text(B,'b','',[2,17]);g.text(C,'c','',[-14,2]);const m=(x,y)=>y?m(y,x%y):x,l=(x,y)=>x*y/m(x,y),d=l(l(s.a,s.b),s.c);
  return{out:[['截距式',`x/${s.a}＋y/${s.b}＋z/${s.c}＝1`],['一般式',eqn([d/s.a,d/s.b,d/s.c],d)]],say:'截距越大，那個方向的係數反而越小。'}}},
// 三、兩平面的夾角
dpl:{name:'兩個相交的平面與法向量',view:[-30,24],k:54,h:310,o:[0,0,.35],views:()=>[['沿著交線看',[0,0]]],ctl:[{k:'t',n:'法向量的夾角 θ',u:'°',min:0,max:180,step:10,v:50}],
 draw(g,s){const t=s.t*D2R,n=[0,-Math.sin(t),Math.cos(t)],w=[0,Math.cos(t),Math.sin(t)],q=(x,k)=>V.add([x,0,0],V.mul(w,k));g.poly([[-1.5,-2,0],[1.5,-2,0],[1.5,2,0],[-1.5,2,0]],'e');if(s.t%180)g.poly([q(-1.5,-1.9),q(1.5,-1.9),q(1.5,1.9),q(-1.5,1.9)],'y');g.seg([-1.7,0,0],[1.7,0,0],'gl fat');g.vec(O3,[0,0,1.5],'v',s.t===0?'':'n₁',[14,-6]);g.vec(O3,V.mul(n,1.5),'a',s.t===0?'n₁、n₂':'n₂',s.t===0?[0,-14]:undefined);if(s.t%180)g.arc(O3,[0,0,1],n,.55,'f','θ');
  return{out:[['法向量的夾角',s.t+'°'],['兩平面的夾角',s.t%180?(s.t===90?'90°':`${s.t}° 和 ${180-s.t}°`):'—']],say:s.t%180===0?'兩個法向量平行，兩個平面重合或平行，沒有張開。':s.t===90?'法向量垂直，兩個平面也垂直。':'法向量轉多少度，平面就轉多少度。'}}},
// 四、點到平面的距離
dis:{name:'P 點到平面的距離',view:[-14,18],k:35,h:310,o:[1.2,1.4,1.5],views:()=>[['從正面看',[0,0]]],ctl:[{k:'s',n:'Q 點的位置',min:-2,max:2,step:.5,v:1.5}],
 draw(g,s){const P=[2,3,3],H=[1,1,1],Q=[1,1+s.s,1-s.s],n=[1,2,2];patch(g,H,n,3);g.vec(H,P,'a','n',[16,14]);if(s.s){g.seg(H,Q,'gl lt dash');g.right(H,V.sub(P,H),V.sub(Q,H),.28)}g.vec(Q,P,'v');g.pt(P,'P','',[-4,-15]);g.pt(H,s.s?'H':'H、Q','',[-4,18]);if(s.s)g.pt(Q,'Q','',[12,14]);
  return{out:[[vb('QP 的長','v'),num(Math.hypot(1,2-s.s,2+s.s))],[vb('正射影長 PH','a'),'3']],say:s.s?'Q 點怎麼移動，[QP] 在法向量上的正射影長都是 3。':'Q 點和垂足 H 重合，這時 QP 最短，就是距離。'}}},
pcub:pic('正立方體與平面 BDE',52,225,[1,1,1],g=>{const P=boxP(2,2,2);for(const f of CF)g.poly([...f].map(x=>P[x]),'n');g.poly([P.B,P.D,P.E],'y');EG(g,P,BE,'gl lt');EG(g,P,'BD DE BE');g.seg(P.A,P.G,'ln a');PTS(g,P)},[-112,16]),
// 五、直線的參數式
par:{name:'P 點沿著直線移動',view:VW,k:31,h:310,o:[1,1.3,1.5],views:inside,ctl:[{k:'t',n:'參數 t',min:-1,max:2,step:.5,v:1.5}],
 draw(g,s){const A=[2,0,1],v=[-1,2,1],at=t=>V.add(A,V.mul(v,t)),P=at(s.t);axes(g,[4,5,4.4]);g.seg(at(-1.4),at(2.4),'ln v');g.vec(A,at(1),'a','v',[4,18]);g.pt(A,s.t?'A':'A、P','',[-12,-12]);if(s.t)g.pt(P,'P','',[2,-16]);
  return{out:[['P 點坐標',xyz(P)],['參數式','(2−t, 2t, 1＋t)']],say:!s.t?'t＝0，P 點就在 A 點。':s.t<0?'t 是負的，往 [v] 的反方向走。':`從 A 點走了 ${s.t} 個 [v]。`}}},
// 六、直線與平面的三種關係
lpl:{name:'直線與平面的關係',view:[30,20],k:50,h:300,o:[0,0,.5],views:inside,seg:{k:'m',v:'x',o:[['x','交於一點'],['p','平行'],['i','在平面上']]},
 draw(g,s){g.poly([[-1.8,-2.2,0],[1.8,-2.2,0],[1.8,2.2,0],[-1.8,2.2,0]],'e');const v=s.m==='x'?[0,1,1]:[0,1,0],A=s.m==='p'?[0,-.6,1.2]:[0,-.0,0],at=t=>V.add(A,V.mul(v,t)),z=s.m==='x'?1.5:2;g.seg(at(s.m==='p'?-1.2:-z),at(z+(s.m==='p'?.6:0)),'gl fat');const B=at(s.m==='x'?.4:.5);g.vec(B,V.add(B,V.mul(v,s.m==='x'?.75:1)),'a','v',[14,s.m==='x'?10:-12]);g.vec([.9,-1.2,0],[.9,-1.2,1.3],'x','n');if(s.m==='x')g.pt(O3,'交點','',[24,16]);
  return{out:[[`${vb('[v]','a')} • ${vb('[n]','x')}`,s.m==='x'?'不是 0':'0']],say:s.m==='x'?'[v] 和 [n] 不垂直，直線一定會穿過平面。':s.m==='p'?'[v] 和 [n] 垂直，而且直線上的點都不在平面上。':'[v] 和 [n] 垂直，而且直線上有一點在平面上，整條直線就都在平面上。'}}},
// 六、直線與平面的夾角
lan:{name:'直線與平面的夾角',view:[18,16],k:58,h:300,o:[0,.2,.8],views:inside,ctl:[{k:'t',n:'直線和平面的夾角 φ',u:'°',min:0,max:90,step:10,v:40}],
 draw(g,s){const t=s.t*D2R,v=[0,Math.cos(t),Math.sin(t)],e=V.mul(v,2);g.poly([[-1.5,-2,0],[1.5,-2,0],[1.5,2.4,0],[-1.5,2.4,0]],'e');g.vec(O3,[0,0,1.9],'x',s.t===90?'':'n',[-13,-4]);if(s.t&&s.t<90){g.seg(e,[0,e[1],0],'gl lt dash');g.seg(O3,[0,e[1],0],'ln v');g.arc(O3,[0,1,0],v,.7,'f','φ')}if(s.t<90)g.arc(O3,[0,0,1],v,.45,'k','');g.vec(O3,e,'a',s.t===90?'n、v':'v',s.t===90?[0,-14]:undefined);
  return{out:[[vb('φ','f'),s.t+'°'],['[v] 和 [n] 的夾角',90-s.t+'°'],['sin φ',num(Math.sin(t))]],say:s.t===90?'直線垂直平面，[v] 和 [n] 平行。':!s.t?'直線和平面平行，或在平面上。':'兩個角相加是 90°，所以 [v]、[n] 夾角的餘弦值，就是 φ 的正弦值。'}}},
// 七、兩直線的關係
two:{name:'空間中的兩條直線',view:[34,22],k:40,h:300,o:[1.2,1.2,1.2],views:inside,seg:{k:'m',v:'s',o:[['p','平行'],['c','重合'],['x','相交'],['s','歪斜']]},
 draw(g,s){axes(g,[3.8,3.8,3.8]);const A=[1,1,1],a=[-1,1,0],B={p:[1.7,1.7,2],c:A,x:A,s:[1,1,2.2]}[s.m],b=s.m==='p'||s.m==='c'?a:[1,1,.4],q=(P,v,t)=>V.add(P,V.mul(v,t));g.seg(q(A,a,-1.6),q(A,a,1.9),'ln v');g.seg(q(B,b,s.m==='c'?-.7:-1.2),q(B,b,s.m==='c'?.8:1.6),'ln a');g.text(q(A,a,1.9),'L₁','v',[14,8]);g.text(q(B,b,s.m==='c'?.8:1.6),'L₂','a',s.m==='c'?[0,-14]:s.m==='p'?[4,-14]:[14,16]);if(s.m==='x')g.pt(A,'','');
  return{out:[['方向向量',s.m==='p'||s.m==='c'?'平行':'不平行'],['共同的點',{p:'沒有',c:'無限多個',x:'1 個',s:'沒有'}[s.m]]],say:s.m==='s'?'從上面看會交叉，從正面看卻有高低差，所以沒有相交。':s.m==='x'?'兩條直線在同一個平面上，有一個共同的點。':s.m==='p'?'兩條直線在同一個平面上，永遠不會相遇。':'方向平行，又有共同的點，其實是同一條直線。'}}},
// 八、點到直線（例題附圖）
pld:pic('P 點到直線 L 的距離',36,215,[3,1.4,.3],g=>{const P=[4,3,2],Q=[3,1,0],v=[2,1,-2],q=t=>V.add(Q,V.mul(v,t));g.seg(q(-1.1),q(.8),'ln v');g.seg(P,Q,'ln a');g.right(Q,V.sub(P,Q),V.mul(v,-1),.3);g.text(q(-1.1),'L','v',[-6,-12]);g.vec(q(.25),q(.75),'f','v',[18,-4]);g.pt(P,'P','',[12,-8]);g.pt(Q,'Q','',[-4,18])},[-35,20]),
// 八、兩歪斜線的距離
skd:{name:'兩條歪斜線上的 P 點和 Q 點',view:[-62,18],k:50,h:300,o:[1,1,1],views:()=>[['從正面看',[-90,0]]],ctl:[{k:'s',n:'P 點在 L₁ 上的位置',min:-1.5,max:1.5,step:.5,v:-1},{k:'t',n:'Q 點在 L₂ 上的位置',min:-1.5,max:1.5,step:.5,v:1}],
 draw(g,s){const P=[1+s.s,1,0],Q=[1+s.t*.8,1+s.t,2],e=!s.s&&!s.t;g.seg([-1,1,0],[3,1,0],'ln v');g.seg([1-1.5,1-1.9,2],[1+1.5,1+1.9,2],'ln x');g.seg(P,Q,'ln a');if(e){g.right(P,[0,0,1],[1,0,0],.22);g.right(Q,[0,0,-1],[.8,1,0],.22)}g.text([3,1,0],'L₁','v',[14,6]);g.text([2.5,2.9,2],'L₂','x',[14,-6]);g.pt(P,'P','',[-4,18]);g.pt(Q,'Q','',[-4,-15]);
  return{out:[[vb('PQ 的長','a'),num(V.len(V.sub(P,Q)))]],say:e?'<b>PQ 最短。</b>這時 PQ 和兩條直線都相交而且垂直，是公垂線段。':'還可以更短。讓 PQ 和兩條直線都垂直看看。'}}}
});
