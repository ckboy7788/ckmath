// 數學 4A 第 1 章 空間向量：1-1 空間概念的立體圖
const deg=x=>(Math.abs(x-Math.round(x))<.05?Math.round(x):x.toFixed(1))+'°';
const CUBE={A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],E:[0,0,1],F:[1,0,1],G:[1,1,1],H:[0,1,1]},CE=['AB','BC','CD','DA','EF','FG','GH','HE','AE','BF','CG','DH'],CF=['ABCD','EFGH','ABFE','BCGF','CDHG','DAEH'];
const relAB=e=>['CD','EF','GH'].includes(e)?'p':/[AB]/.test(e)?'x':'s',CR=CE.slice(1);
const plane=(x,y,z=0)=>[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]];
Object.assign(SPACE,{
// 一、決定平面：讓平面繞著 AB 轉，看有沒有通過 C
det:{name:'平面繞著直線 AB 轉動',view:[-62,22],k:66,h:280,seg:{k:'m',v:'2',o:[['2','只有兩點'],['3','三點'],['l','一線一點'],['x','相交兩線'],['p','平行兩線']]},ctl:[{k:'t',n:'把平面轉一個角度',u:'°',min:0,max:175,step:5,v:100}],views:()=>[['沿著 AB 看',along([1,0,0])]],
 draw(g,s){const w=[0,Math.cos(s.t*D2R),Math.sin(s.t*D2R)],A=[-1,0,0],B=[1,0,0],C=[.45,1.15*Math.cos(40*D2R),1.15*Math.sin(40*D2R)],q=(x,k)=>V.add([x,0,0],V.mul(w,k)),two=s.m==='2',ok=!two&&s.t===40,dir=V.unit(V.sub(C,A));
  g.poly([q(-2.1,-1.5),q(2.1,-1.5),q(2.1,1.5),q(-2.1,1.5)],ok?'gn':'e');
  if('lxp'.includes(s.m)){g.seg([-2.35,0,0],[2.35,0,0],'ln v');g.text([2.35,0,0],s.m==='l'?'L':'L₁','v',[12,-4])}else g.seg([-2.1,0,0],[2.1,0,0],'gl lt');
  if(s.m==='x'){g.seg(V.add(A,V.mul(dir,-.8)),V.add(A,V.mul(dir,2.7)),'ln a');g.text(V.add(A,V.mul(dir,2.7)),'L₂','a',[14,-4])}
  if(s.m==='p'){g.seg([-1.6,C[1],C[2]],[2.1,C[1],C[2]],'ln a');g.text([2.1,C[1],C[2]],'L₂','a',[14,-4])}
  if('23'.includes(s.m)){g.pt(A,'A','',[-2,16]);g.pt(B,'B','',[4,16])}if(s.m==='x')g.pt(A,'','',[0,0]);if('3l'.includes(s.m))g.pt(C,s.m==='3'?'C':'P','',[2,-15]);
  const who={3:'C 點',l:'P 點',x:'直線 L₂',p:'直線 L₂'}[s.m];
  return{out:two?[]:[[`平面有沒有包含${who}？`,ok?'有':'沒有']],say:two?'平面怎麼轉，都還是通過 A、B 兩點。兩個點不能固定一個平面。':ok?`<b>剛好包含${who}。</b>再轉一點就離開了，所以只有這一個平面。`:`慢慢轉動，找出剛好包含${who}的位置。`}}},
// 二、從上面看會交叉，其實沒有相交
skew:{name:'兩條高度不同的直線',view:[-62,20],k:58,h:270,o:[0,0,.45],ctl:[{k:'h',n:'L₁ 比 L₂ 高多少',min:0,max:1.5,step:.25,v:1}],
 draw(g,s){const u=[Math.cos(.35),Math.sin(.35),0],w=[Math.cos(2.65),Math.sin(2.65),0],z=[0,0,s.h],L=2;g.poly(plane(2.3,1.9),'e');g.seg(V.mul(w,-L),V.mul(w,L),'ln a');g.text(V.mul(w,L),'L₂','a',[-12,-8]);
  g.seg(V.add(z,V.mul(u,-L)),V.add(z,V.mul(u,L)),'ln v');g.text(V.add(z,V.mul(u,L)),'L₁','v',[8,-13]);if(s.h){g.seg([0,0,0],z,'gl lt');g.pt([0,0,0],'');g.pt(z,'')}else g.pt([0,0,0],'');
  return{out:[['兩直線的關係',s.h?'歪斜':'相交於一點']],say:s.h?'按「從上面看」，兩條線看起來會交叉。轉回來就知道，一條在上，一條在下，沒有共同的點。':'高度相同，兩條線落在同一個平面上，真的有一個交點。'}}},
// 二、正立方體的 12 條稜，和 AB 比較
cube:{name:'正立方體 ABCD－EFGH',view:[-66,20],k:128,h:290,o:[.5,.5,.5],init:{e:'',seen:''},views:()=>[['從正面看',[-90,0]]],btn:['換下一條稜',s=>{const l=CR.filter(e=>!s.seen.includes(e));SPACE.cube.hit(s,l[0]||CR[(CR.indexOf(s.e)+1)%11])}],hit(s,e){if(e==='AB')return;s.e=e;if(!s.seen.includes(e))s.seen+=e+' '},
 draw(g,s){for(const f of CF)g.poly([...f].map(x=>CUBE[x]),'n');const C={p:'x',x:'v',s:'a'},R=s.e&&relAB(s.e);
  if(s.e&&R!=='s'){const o=[...s.e].filter(x=>!'AB'.includes(x)),P=R==='p'?[CUBE.A,CUBE.B,...(CUBE[s.e[0]][0]?[CUBE[s.e[0]],CUBE[s.e[1]]]:[CUBE[s.e[1]],CUBE[s.e[0]]])]:null;if(P)g.poly(P,'y',false);else{const c=CUBE[o[0]],d=c[0]?V.sub(c,CUBE.B):V.sub(c,CUBE.A);g.poly([CUBE.A,CUBE.B,V.add(CUBE.B,d),V.add(CUBE.A,d)],'y',false)}}
  for(const e of CE)g.seg(CUBE[e[0]],CUBE[e[1]],e==='AB'?'gl wide':s.seen.includes(e)?`ln ${C[relAB(e)]}${e===s.e?' now':''}`:'gl lt',e);for(const k in CUBE)g.pt(CUBE[k],k);
  const n=k=>CR.filter(e=>s.seen.includes(e)&&relAB(e)===k).length,nm=s.e;
  return{out:[['<span class="kx">平行</span>',n('p')+' 條'],['<span class="kv">相交</span>',n('x')+' 條'],['<span class="ka">歪斜</span>',n('s')+' 條']],say:!s.e?'粗線是 AB。點一條稜，看它和 AB 的關係。':R==='p'?`<b>AB 和 ${nm} 平行。</b>黃色是同時包含兩條線的平面。`:R==='x'?`<b>AB 和 ${nm} 相交於 ${[...nm].find(x=>'AB'.includes(x))}。</b>黃色是同時包含兩條線的平面。`:`<b>AB 和 ${nm} 歪斜。</b>不相交，也不平行，沒有平面能同時包含兩條線。`}}},
// 三、直線與平面的三種關係
lp:{name:'直線 L 與平面 E',view:[-68,16],k:62,h:250,o:[0,0,.35],ctl:[{k:'h',n:'L 的高度',min:0,max:1.25,step:.25,v:.75},{k:'q',n:'L 的傾斜角度',u:'°',min:0,max:60,step:5,v:0}],
 draw(g,s){const q=s.q*D2R,u=[Math.cos(q),0,Math.sin(q)],c=[0,0,s.h];g.poly(plane(2.3,1.5),'e');g.text([-2.3,-1.5,0],'E','',[20,-10]);const l=s.q?Math.min(2.2,1.5/Math.sin(q)):2.2;const a=V.add(c,V.mul(u,-l)),b=V.add(c,V.mul(u,s.q>40?1.6:2.1));g.seg(a,b,'ln v');g.text(b,'L','v',[10,-10]);
  const x=s.q?-s.h/Math.tan(q):0,cut=s.q>0,on=!s.q&&!s.h,seen=cut&&Math.abs(x)<2.2&&s.h/Math.sin(q||1)<=l;if(seen)g.pt([x,0,0],'P','',[-4,17]);
  return{out:[['共同的點',on?'無限多個':cut?'一個':'沒有'],['L 與 E 的關係',on?'L 在 E 上':cut?'交於一點':'平行']],say:cut&&!seen?'圖上還沒碰到，但是直線和平面都可以無限延伸，再畫長一點就會相交。':on?'高度是 0，也沒有傾斜，整條線都落在平面上。':cut?'只要有傾斜，就一定會交於一點。':'沒有傾斜，也不在平面上，永遠碰不到。'}}},
// 三、直線與平面垂直：在平面上轉動 M
perp:{name:'直線 L 與平面 E 交於 P 點，M 是平面上通過 P 點的直線',view:[-64,24],k:66,h:280,o:[0,0,.3],ctl:[{k:'q',n:'L 和平面的傾斜程度',u:'°',min:50,max:90,step:5,v:65},{k:'t',n:'轉動平面上的 M',u:'°',min:0,max:180,step:5,v:30}],
 draw(g,s){const q=s.q*D2R,t=s.t*D2R,L=[Math.cos(q),0,Math.sin(q)],M=[Math.cos(t),Math.sin(t),0],O=[0,0,0];g.poly(plane(2.2,1.6),'e');g.text([-2.2,-1.6,0],'E','',[20,-10]);const r=1.5;g.seg(V.mul(M,-r),V.mul(M,r),'ln a');g.text(V.mul(M,r),'M','a',[10,-8]);g.seg(V.mul(L,-.9),V.mul(L,1.9),'ln v');g.text(V.mul(L,1.9),'L','v',[12,2]);
  let m=V.ang(L,M);const N=m>90.01?V.mul(M,-1):M,a=m>90?180-m:m,R=Math.abs(a-90)<.01;R?g.right(O,L,N,.26,'gl fat'):g.arc(O,L,N,.6,'f','');g.pt(O,'P','',[-12,14]);
  return{out:[['<span class="kf">L 和 M 的夾角</span>',deg(a)],['L 和平面 E',s.q===90?'垂直':'不垂直']],say:s.q===90?'L 沒有傾斜。M 轉到哪裡，夾角都是 90°。':R?'<b>這一條剛好垂直。</b>但是 L 明明是斜的，所以只檢查一條不夠。':'繼續轉動 M，找找看有沒有 90° 的位置。'}}},
// 四、兩面角
dih:{name:'兩個半平面與它們的交線 L',view:[-58,24],k:62,h:296,o:[.3,0,.5],ctl:[{k:'q',n:'把 E₂ 打開',u:'°',min:20,max:160,step:5,v:60},{k:'a',n:'射線和交線 L 的夾角',u:'°',min:30,max:90,step:5,v:90},{k:'p',n:'移動 P 點',min:-1,max:1,step:.25,v:0,fmt:x=>x?'':'中央'}],views:()=>[['沿著交線看',[-90,0]]],
 draw(g,s){const q=s.q*D2R,a=s.a*D2R,e1=[1,0,0],e2=[Math.cos(q),0,Math.sin(q)],y=[0,1,0],P=[0,s.p-(s.a<90?.35:0),0],w=2,Y=1.6,f=e=>[[0,-Y,0],V.add([0,-Y,0],V.mul(e,w)),V.add([0,Y,0],V.mul(e,w)),[0,Y,0]];g.poly(f(e1),'e');g.poly(f(e2),'y');g.text(f(e1)[1],'E₁','',[4,17]);g.text(f(e2)[2],'E₂','',[4,-13]);
  g.seg([0,-Y-.25,0],[0,Y+.25,0],'gl fat');g.text([0,-Y-.25,0],'L','',[-13,6]);const r=e=>V.add(V.mul(y,Math.cos(a)),V.mul(e,Math.sin(a))),A=r(e1),B=r(e2),m=V.ang(A,B),R=1.45;g.seg(P,V.add(P,V.mul(A,R)),'ln v');g.seg(P,V.add(P,V.mul(B,R)),'ln a');if(s.a===90){g.right(P,A,[0,-1,0],.2);g.right(P,B,[0,-1,0],.2)}g.arc(P,A,B,.6,'f','');
  g.pt(P,'P','',[-13,8]);g.pt(V.add(P,V.mul(A,R)),'A','',[13,4]);g.pt(V.add(P,V.mul(B,R)),'B','',[13,-6]);
  return{out:[['兩面角 θ',deg(s.q)],['<span class="kf">量到的 ∠APB</span>',deg(m)]],say:s.a===90?'兩條射線都垂直交線，∠APB 就是兩面角。移動 P 點，角度不會改變。':'射線沒有垂直交線，量到的角度<b>不是</b>兩面角。'}}},
// 五、三垂線定理
three:{name:'PA 垂直平面 E，直線 L 在平面 E 上',view:[-76,24],k:55,h:290,o:[0,0,.6],ctl:[{k:'h',n:'P 點的高度 PA',min:1,max:2.5,step:.5,v:2},{k:'q',n:'在 L 上移動 Q 點',min:-2,max:2,step:.25,v:1.5,fmt:x=>x?'':'在 B 點'}],
 draw(g,s){const A=[0,1,0],P=[0,1,s.h],B=[0,-1,0],Q=[s.q,-1,0],on=!s.q;g.poly(plane(2.7,1.7),'e');g.text([2.7,1.7,0],'E','',[-22,4]);g.poly([P,A,Q],'y',false);g.seg([-2.7,-1,0],[2.7,-1,0],'gl fat');g.text([2.7,-1,0],'L','',[12,4]);g.seg(A,B,'gl lt');g.seg(P,A,'gl');g.seg(A,Q,'ln v');g.seg(P,Q,'ln a');g.right(A,[0,0,1],V.sub(Q,A),.2);const t=[s.q>0?-1:1,0,0];
  if(on){g.right(B,V.sub(A,B),[1,0,0],.24,'gl');g.right(B,V.sub(P,B),[-1,0,0],.24,'gl')}else g.right(B,V.sub(A,B),[s.q>0?-1:1,0,0],.2,'gl lt');
  g.pt(P,'P','',[0,-14]);g.pt(A,'A','',[14,-4]);g.pt(B,on?'B（Q）':'B','',[-6,18]);if(!on)g.pt(Q,'Q','',[6,18]);const aq=Math.hypot(2,s.q),pq=Math.hypot(aq,s.h);
  return{out:[['<span class="kv">AQ 和 L 的夾角</span>',deg(on?90:Math.atan2(2,Math.abs(s.q))/D2R)],['<span class="ka">PQ 和 L 的夾角</span>',deg(on?90:Math.atan2(Math.hypot(2,s.h),Math.abs(s.q))/D2R)],['PQ 的長度',pq.toFixed(2)]],say:on?'<b>兩個角同時變成 90°。</b>PQ 也在這時最短，就是 P 點到直線 L 的距離。改變 P 的高度，結果一樣。':'兩個角都不是 90°。把 Q 點移到 B 點看看。'}}},
// 六、角錐的兩面角
solid:{name:'正四面體與正四角錐',view:[-76,18],k:84,h:290,o:[0,0,.62],seg:{k:'m',v:'t',o:[['t','正四面體'],['s','四角錐：兩個側面'],['b','四角錐：側面和底面']]},
 views:s=>[['沿著交線看',s.m==='t'?along([0,1,0]):s.m==='s'?along([-1,1,Math.SQRT2]):along([1,0,0])]],
 draw(g,s){const r=Math.sqrt(3);if(s.m==='t'){const C=[1/r,-1,0],D=[1/r,1,0],B=[-2/r,0,0],A=[0,0,2*Math.sqrt(6)/3],M=[1/r,0,0],H=[0,0,0];g.poly([A,C,D],'y');g.poly([B,C,D],'e');g.poly([A,B,C],'n');g.poly([A,B,D],'n');for(const[x,y]of[[A,B],[A,D],[A,C],[B,C],[B,D]])g.seg(x,y);g.seg(C,D,'gl fat');g.seg(A,M,'ln a');g.seg(B,M,'ln v');g.seg(A,H,'gl lt');g.right(H,[0,0,1],[1,0,0],.15);g.arc(M,V.sub(A,M),V.sub(B,M),.36,'f','θ');g.pt(A,'A','',[0,-14]);g.pt(B,'B');g.pt(C,'C');g.pt(D,'D');g.pt(M,'M','',[13,12]);g.pt(H,'H','',[-9,14]);
   return{out:[['cos θ','1/3','\\frac{HM}{AM}'],['兩面角 θ','約 70.5°']],say:'粗線 CD 是交線，M 是 CD 的中點。AM、BM 都垂直 CD。'}}
  const q=Math.SQRT2,A=[-1,-1,0],B=[1,-1,0],C=[1,1,0],D=[-1,1,0],P=[0,0,q],b=s.m==='b';g.poly([A,B,C,D],b?'e':'n');g.poly([P,A,B],'y');g.poly([P,B,C],b?'n':'pk');g.poly([P,C,D],'n');g.poly([P,D,A],'n');for(const[x,y]of[[P,A],[P,C],[P,D],[B,C],[C,D],[D,A]])g.seg(x,y);g.seg(P,B,b?'gl':'gl fat');g.seg(A,B,b?'gl fat':'gl');
  if(b){const N=[0,-1,0],H=[0,0,0];g.seg(P,N,'ln a');g.seg(H,N,'ln v');g.seg(P,H,'gl lt');g.right(H,[0,0,1],[0,-1,0],.15);g.arc(N,V.sub(P,N),V.sub(H,N),.4,'f','θ');g.pt(N,'N','',[0,17]);g.pt(H,'H','',[13,3])}else{const M=V.mid(P,B);g.seg(A,M,'ln a');g.seg(C,M,'ln v');g.seg(A,C,'gl lt');g.arc(M,V.sub(A,M),V.sub(C,M),.3,'f','');g.pt(M,'M','',[14,-6])}
  g.pt(P,'P','',[0,-14]);g.pt(A,'A');g.pt(B,'B');g.pt(C,'C');g.pt(D,'D');
  return b?{out:[['cos θ','1/√3','\\frac{HN}{PN}'],['兩面角 θ','約 54.7°']],say:'粗線 AB 是交線，N 是 AB 的中點，H 是底面的中心。'}:{out:[['cos θ','−1/3'],['兩面角 θ','約 109.5°']],say:'粗線 PB 是交線，M 是 PB 的中點。AM、CM 都垂直 PB，θ＝∠AMC。'}}},
// 六、折紙
fold:{name:'正方形紙片沿著對角線 BD 折起',view:[-70,24],k:74,h:276,o:[0,0,.45],ctl:[{k:'q',n:'兩面角 θ',u:'°',min:10,max:180,step:5,v:110}],views:()=>[['沿著摺線看',[-90,0]]],
 draw(g,s){const r=Math.SQRT2,q=s.q*D2R,B=[0,-r,0],D=[0,r,0],C=[r,0,0],A=[r*Math.cos(q),0,r*Math.sin(q)],M=[0,0,0],k=r*Math.sin(q/2),ab=Math.acos(Math.cos(q/2)**2)/D2R;g.poly([B,C,D],'e');g.poly([A,B,D],'y');for(const[x,y]of[[B,C],[C,D],[D,A],[A,B]])g.seg(x,y);g.seg(B,D,'gl fat');g.seg(M,A,'ln a');g.seg(M,C,'ln v');g.seg(A,C,'gl lt dash');if(s.q<180)g.arc(M,V.sub(C,M),V.sub(A,M),.36,'f','θ');
  g.pt(A,'A','',[-6,-14]);g.pt(C,'C','',[14,6]);g.pt(B,'B','',[-4,17]);g.pt(D,'D','',[8,-13]);g.pt(M,'M','',[-13,10]);
  return{out:[['AC 是邊長的',k.toFixed(2)+' 倍'],['∠ABC',deg(ab)]],say:s.q===180?'紙還是平的，∠ABC 就是正方形的 90°。':'AB、BC 的長度不變，A、C 兩點靠近了，所以 ∠ABC 變小。'}}}
});
// ── 例題和題目的附圖（只能拖動） ──
const EG=(g,P,list,c='gl')=>list.split(' ').forEach(e=>g.seg(P[e[0]],P[e[1]],c)),PTS=(g,P,off={})=>{for(const k in P)g.pt(P[k],k,'',off[k])};
const boxP=(a,b,c)=>({A:[0,0,0],B:[a,0,0],C:[a,b,0],D:[0,b,0],E:[0,0,c],F:[a,0,c],G:[a,b,c],H:[0,b,c]}),BE='AB BC CD DA EF FG GH HE AE BF CG DH';
const pic=(name,k,h,o,draw,view=[-66,20])=>({name,k,h,o,view,plain:1,draw:g=>{draw(g);return{}}});
Object.assign(SPACE,{
qcube:pic('正立方體 ABCD－EFGH',100,215,[.5,.5,.5],g=>{for(const f of CF)g.poly([...f].map(x=>CUBE[x]),'n');EG(g,CUBE,BE);PTS(g,CUBE)}),
xpyr:pic('正四角錐 P－ABCD',72,215,[0,0,.6],g=>{const P={P:[0,0,1.45],A:[-1,-1,0],B:[1,-1,0],C:[1,1,0],D:[-1,1,0]};for(const f of['PAB','PBC','PCD','PDA','ABCD'])g.poly([...f].map(x=>P[x]),'n');EG(g,P,'PB PC PD AB BC CD DA');g.seg(P.P,P.A,'gl fat');PTS(g,P)}),
xbox:pic('長方體，AB＝3、BC＝4、AE＝12，圖沒有照比例',26,235,[1.5,2,2.5],g=>{const P=boxP(3,4,5);g.poly([P.E,P.A,P.C],'y',false);for(const f of CF)g.poly([...f].map(x=>P[x]),'n');EG(g,P,BE);g.seg(P.A,P.C,'ln v');g.seg(P.C,P.E,'ln a');PTS(g,P);g.text(V.mid(P.A,P.B),'3','',[-3,14]);g.text(V.mid(P.B,P.C),'4','',[12,9]);g.text(V.mid(P.A,P.E),'12','',[-15,0])}),
xcut:pic('長方體中的平面 ABGH 與底面 ABCD',46,200,[2.5,.87,.5],g=>{const P=boxP(5,Math.sqrt(3),1);g.poly([P.A,P.B,P.C,P.D],'e');g.poly([P.A,P.B,P.G,P.H],'y');EG(g,P,'BC CD DA EF FG GH HE AE BF CG DH AH');g.seg(P.A,P.B,'gl fat');g.seg(P.B,P.G,'ln a');g.seg(P.B,P.C,'ln v');g.arc(P.B,V.sub(P.C,P.B),V.sub(P.G,P.B),.75,'f','');PTS(g,P)},[-38,22]),
xdist:pic('PA 垂直平面 ABC，D 是 BC 的中點',17,225,[0,5.5,1.6],g=>{const P={P:[0,12,5],A:[0,12,0],B:[-5,0,0],C:[5,0,0],D:[0,0,0]};g.poly([P.A,P.B,P.C],'e');g.poly([P.P,P.A,P.D],'y',false);EG(g,P,'AB AC BC PA PB PC');g.seg(P.A,P.D,'ln v');g.seg(P.P,P.D,'ln a');g.right(P.D,V.sub(P.A,P.D),[1,0,0],1);PTS(g,P)},[-28,24]),
xpath:pic('山坡上的步道 SP，A 在 P 的正下方，B 在交線上',86,215,[.55,.45,.25],g=>{const c=Math.cos(30*D2R),P={S:[0,0,0],B:[1,0,0],A:[1,c,0],P:[1,c,.5]};g.poly([[-.35,0,0],[1.5,0,0],[1.5,1.2,0],[-.35,1.2,0]],'e');g.poly([[-.35,0,0],[1.5,0,0],[1.5,1.2,1.2*.57735],[-.35,1.2,1.2*.57735]],'y',false);g.seg([-.35,0,0],[1.5,0,0],'gl fat');g.seg(P.S,P.P,'gl fat');EG(g,P,'PA');g.seg(P.A,P.B,'ln v');g.seg(P.P,P.B,'ln a');g.right(P.B,V.sub(P.A,P.B),[-1,0,0],.1);g.arc(P.B,V.sub(P.A,P.B),V.sub(P.P,P.B),.4,'f','');PTS(g,P,{B:[3,17],S:[-3,17]})},[-48,20]),
xtri:pic('沿著 AD 折起的正三角形',46,225,[.8,.5,1.6],g=>{const P={A:[0,0,2*Math.sqrt(3)],D:[0,0,0],B:[2,0,0],C:[1,Math.sqrt(3),0]};g.poly([P.A,P.D,P.B],'e');g.poly([P.A,P.D,P.C],'y');EG(g,P,'AB AC');g.seg(P.A,P.D,'gl fat');g.seg(P.D,P.B,'ln v');g.seg(P.D,P.C,'ln a');g.seg(P.B,P.C,'gl lt dash');g.arc(P.D,P.B,P.C,.6,'f','');PTS(g,P)},[-75,18]),
qth:pic('PA 垂直平面 E，AB 垂直直線 L',8.8,215,[9,3,2],g=>{const P={P:[0,6,8],A:[0,6,0],B:[0,0,0],Q:[24,0,0]};g.poly([[-5,-3,0],[28,-3,0],[28,10,0],[-5,10,0]],'e');g.seg([-5,0,0],[28,0,0],'gl fat');g.text([28,0,0],'L','',[12,4]);EG(g,P,'PA AB');g.seg(P.P,P.B,'ln v');g.seg(P.P,P.Q,'ln a');g.right(P.A,[0,0,1],[0,-1,0],1.3);g.right(P.B,[0,1,0],[1,0,0],1.3);PTS(g,P)},[-70,30]),
qrh:pic('菱形沿著 BD 折成直角',62,215,[.4,0,.6],g=>{const r=Math.sqrt(3),P={A:[0,0,r],B:[0,-1,0],C:[r,0,0],D:[0,1,0],M:[0,0,0]};g.poly([P.A,P.B,P.D],'y');g.poly([P.C,P.B,P.D],'e');EG(g,P,'AB BC CD DA');g.seg(P.B,P.D,'gl fat');g.seg(P.A,P.M,'ln a');g.seg(P.C,P.M,'ln v');g.seg(P.A,P.C,'gl lt dash');g.right(P.M,[0,0,1],[1,0,0],.2);PTS(g,P)},[-55,22])
});
// ── 1-2 到 1-4：坐標軸 x 朝向讀者左前方、y 向右、z 向上（右手系） ──
const O3=[0,0,0],axes=(g,L=3.4,neg=0)=>{[['x',[1,0,0]],['y',[0,1,0]],['z',[0,0,1]]].forEach(([n,u],i)=>{const e=V.mul(u,Array.isArray(L)?L[i]:L);g.seg(V.mul(u,-neg),e,'gl lt');const a=g.P(e),b=g.P(O3);if(Math.hypot(a[0]-b[0],a[1]-b[1])>16)g.text(e,n,'',[n==='x'?-8:n==='y'?10:-10,n==='x'?8:0])})},xyz=p=>`(${p.map(x=>(x<0?'−':'')+(Number.isInteger(x)?Math.abs(x):Math.abs(x).toFixed(2).replace(/\.?0+$/,''))).join(', ')})`,num=(x,n=2)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n).replace(/\.0+$/,''),vb=(n,c)=>`<span class="k${c}">${n}</span>`,VW=[28,20];
const inside=()=>[['從正面看',[0,0]]];
Object.assign(SPACE,{
// 1-2 坐標與長方體
pt3:{name:'空間坐標系中的 P 點',view:VW,k:33,h:310,o:[0,0,0],views:inside,ctl:[{k:'a',n:'x 坐標',min:-3,max:3,step:1,v:3},{k:'b',n:'y 坐標',min:-3,max:3,step:1,v:3},{k:'c',n:'z 坐標',min:-3,max:3,step:1,v:2}],
 draw(g,s){const{a,b,c}=s,P=[a,b,c],Q=[a,b,0];axes(g,3.6,3.2);g.poly([O3,[a,0,0],Q,[0,b,0]].every((p,i,l)=>i<1||V.len(V.sub(p,l[i-1]))>0)?[O3,[a,0,0],Q,[0,b,0]]:[[0,0,0],[.01,0,0],[.01,.01,0],[0,.01,0]],'e',false);for(const[x,y]of[[[a,0,0],Q],[[0,b,0],Q],[Q,P],[[0,0,c],P]])if(V.len(V.sub(x,y)))g.seg(x,y,'gl lt dash');g.seg(O3,Q,'ln v');g.seg(O3,P,'ln a');g.pt(O3,'O','',[-12,12]);if(c)g.pt(Q,'Q','',[10,14]);g.pt(P,'P','',[12,-10]);
  const z=[a,b,c].filter(x=>!x).length;return{out:[['P 點坐標',xyz(P)],[vb('OP 的長','a'),'√'+(a*a+b*b+c*c)+' ≈ '+Math.hypot(a,b,c).toFixed(2),'\\sqrt{a^2+b^2+c^2}']],say:z===3?'三個坐標都是 0，就是原點 O。':z===2?'兩個坐標是 0，P 點在坐標軸上。':z===1?`一個坐標是 0，P 點在 ${!c?'xy':!b?'xz':'yz'} 平面上。`:a>0&&b>0&&c>0?'三個坐標都是正的，P 點在第一卦限。':'藍線 OQ 在 xy 平面上。Q 是 P 點在 xy 平面的投影點。'}}},
// 1-2 投影點與對稱點
refl:{name:'P 點的投影點與對稱點',view:[38,20],k:33,h:300,o:[0,0,0],views:inside,seg:{k:'m',v:'xy',o:[['xy','對 xy 平面'],['yz','對 yz 平面'],['xz','對 xz 平面'],['x','對 x 軸'],['y','對 y 軸'],['z','對 z 軸']]},
 draw(g,s){const P=[2,3,2],keep=[...'xyz'].map(c=>s.m.includes(c)),H=P.map((x,i)=>keep[i]?x:0),R=P.map((x,i)=>keep[i]?x:-x);axes(g,3.9,3.4);if(s.m.length===2){const[i,j]=[0,1,2].filter(i=>keep[i]),q=(a,b)=>{const p=[0,0,0];p[i]=a;p[j]=b;return p};g.poly([q(-3.2,-3.2),q(3.2,-3.2),q(3.2,3.2),q(-3.2,3.2)],'e')}else g.seg(V.mul([0,1,2].map(i=>+keep[i]),-3.4),V.mul([0,1,2].map(i=>+keep[i]),3.9),'ln v');
  g.seg(P,H,'ln a');g.seg(H,R,'ln a dash');g.pt(P,'P','',[10,-11]);g.pt(H,'H','',[13,12]);g.pt(R,'P′','',[4,17]);
  return{out:[['P 點',xyz(P)],['投影點 H',xyz(H)],['對稱點 P′',xyz(R)]],say:s.m.length===2?`${s.m[0]}、${s.m[1]} 坐標不變。另一個坐標：投影變成 0，對稱變號。`:`只有 ${s.m} 坐標不變。另外兩個坐標：投影變成 0，對稱變號。`}}},
abx:pic('以 AB 為對角線的長方體',30,215,[2,2,1.3],g=>{const A=[.6,1.3,.6],B=[3.2,4.3,2.6],q=(i,j,k)=>[i?B[0]:A[0],j?B[1]:A[1],k?B[2]:A[2]];axes(g,[4.4,5,3.4]);for(const[a,b]of[[[0,0,0],[1,0,0]],[[1,0,0],[1,1,0]],[[1,1,0],[1,1,1]]])g.seg(q(...a),q(...b),'ln v');for(const[a,b]of[[[0,0,0],[0,1,0]],[[0,1,0],[1,1,0]],[[0,0,0],[0,0,1]],[[1,0,0],[1,0,1]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[1,0,1],[1,1,1]],[[1,1,1],[0,1,1]],[[0,1,1],[0,0,1]]])g.seg(q(...a),q(...b),'gl lt dash');g.seg(A,B,'ln a');g.pt(A,'A','',[-10,-10]);g.pt(B,'B','',[13,-6])},[28,18]),
xoab:pic('長方體 OABC－DEFG',33,225,[1.5,-2,1],g=>{const P={O:[0,0,0],A:[3,0,0],B:[3,-4,0],C:[0,-4,0],D:[0,0,2],E:[3,0,2],F:[3,-4,2],G:[0,-4,2]};for(const f of['OABC','DEFG','OAED','ABFE','BCGF','CODG'])g.poly([...f].map(x=>P[x]),'n');axes(g,[4.4,1.6,3.2]);EG(g,P,'OA AB BC CO DE EF FG GD OD AE BF CG');PTS(g,P)},[36,20]),
// 1-2 向量的運算
vadd:{name:'空間向量的運算',view:VW,k:33,h:300,o:[.3,.9,1],views:inside,seg:{k:'m',v:'+',o:[['+','相加'],['-','相減'],['k','係數積']]},ctl:[{k:'k',n:'係數積的 k',min:-1.5,max:1.5,step:.5,v:1.5}],
 draw(g,s){const a=[1,3,1],b=[2,-1,2];axes(g,[3.6,4,3.6]);g.vec(O3,a,'v','a');if(s.m==='k'){const r=V.mul(a,s.k);g.vec(O3,r,'x',s.k===1||!s.k?'':'k a',[s.k<0?-14:18,s.k<0?-8:-12]);return{out:[[vb('[a]','v'),xyz(a)],[vb('k[a]','x'),xyz(r)]],say:!s.k?'k 是 0，得到零向量，長度是 0。':s.k<0?'k 是負的，方向相反，長度變成 |k| 倍。':'k 是正的，方向相同，長度變成 k 倍。'}}
  g.vec(O3,b,'a','b');if(s.m==='+'){const c=V.add(a,b);g.seg(a,c,'ln a dash');g.seg(b,c,'ln v dash');g.vec(O3,c,'x','a＋b',[6,-14])}else g.vec(b,a,'x','a−b',[14,18]);
  return{out:[[vb('[a]','v'),xyz(a)],[vb('[b]','a'),xyz(b)],s.m==='+'?[vb('[a]＋[b]','x'),xyz(V.add(a,b))]:[vb('[a]−[b]','x'),xyz(V.sub(a,b))]],say:s.m==='+'?'平行四邊形的對角線就是兩向量的和。':'始點相同時，[a]−[b] 由 [b] 的終點指向 [a] 的終點。'}}},
// 1-2 分點
ratio:{name:'P 點在直線 AB 上移動',view:VW,k:29,h:290,o:[1,2.2,1.3],views:inside,ctl:[{k:'t',n:'P 點的位置 t',min:-.25,max:1.25,step:.05,v:.4,fmt:x=>x.toFixed(2)}],
 draw(g,s){const A=[3,0,1],B=[0,5,3],P=V.lerp(A,B,s.t);axes(g,[4,6,4]);g.seg(V.lerp(A,B,-.3),V.lerp(A,B,1.3),'gl lt');g.vec(O3,A,'v');g.vec(O3,B,'a');g.vec(O3,P,'x');g.pt(O3,'O','',[-12,12]);g.pt(A,'A','',[-13,-7]);g.pt(B,'B','',[8,-13]);const e=s.t===0||s.t===1;if(!e)g.pt(P,'P','',[2,-15]);const n=+(1-s.t).toFixed(2);
  return{out:[[vb('[OP]','x'),xyz(P.map(x=>+x.toFixed(2)))],['係數相加',`${num(n)} ＋ ${num(s.t)} ＝ 1`]],say:s.t<0||s.t>1?'P 點在線段外面，有一個係數是負的，但是兩個係數相加仍然是 1。':e?`P 點和 ${s.t?'B':'A'} 重合。`:`AP：PB ＝ ${num(s.t)}：${num(n)}，[OP] ＝ ${num(n)}[OA] ＋ ${num(s.t)}[OB]。`}}},
// 1-2 線性組合：沿著三個方向走
comb:{name:'正立方體中，沿著三個方向走到 P 點',view:[-62,20],k:118,h:300,o:[.5,.5,.5],ctl:[{k:'x',n:'x（沿 AB）',min:0,max:1,step:.25,v:.5},{k:'y',n:'y（沿 AD）',min:0,max:1,step:.25,v:.75},{k:'z',n:'z（沿 AE）',min:0,max:1,step:.25,v:.5}],
 draw(g,s){for(const f of CF)g.poly([...f].map(x=>CUBE[x]),'n');EG(g,CUBE,BE,'gl lt');const a=[s.x,0,0],b=[s.x,s.y,0],P=[s.x,s.y,s.z];g.vec(O3,a,'v');g.vec(a,b,'a');g.vec(b,P,'f');if(V.len(P))g.vec(O3,P,'x');const at=Object.keys(CUBE).find(k=>CUBE[k].every((v,i)=>v===P[i]));for(const k in CUBE)g.pt(CUBE[k],k===at&&k!=='A'?k+'（P）':k);if(!at)g.pt(P,'P','',[14,9]);
  return{out:[[vb('[AP]','x'),`${num(s.x)}[AB] ＋ ${num(s.y)}[AD] ＋ ${num(s.z)}[AE]`]],say:at&&at!=='A'?`P 點剛好走到頂點 ${at}。`:P.join()==='0.5,0.5,0.5'?'P 點在正立方體的中心。':P.join()==='0.5,0.5,1'?'P 點在上面 EFGH 的中心。':'先走藍色，再走紅色，最後往上走紫色。換個順序走，終點也一樣。'}}},
// 1-3 內積
dotp:{name:'兩個向量的夾角與內積',view:VW,k:52,h:280,o:[.4,.9,.6],views:()=>[['正對著兩個向量',along([.7071,0,.7071])]],ctl:[{k:'t',n:'夾角 θ',u:'°',min:0,max:180,step:10,v:50}],
 draw(g,s){const u=[0,1,0],w=[-.7071,0,.7071],t=s.t*D2R,a=V.mul(u,2.4),b=V.mul(V.add(V.mul(u,Math.cos(t)),V.mul(w,Math.sin(t))),2),q=(x,y)=>V.add(V.mul(u,x),V.mul(w,y));g.poly([q(-2.3,-.5),q(2.8,-.5),q(2.8,2.3),q(-2.3,2.3)],'e');g.vec(O3,a,'v','a');g.vec(O3,b,'a','b');if(s.t===90)g.right(O3,a,b,.25);else if(s.t%180)g.arc(O3,a,b,.6,'f','θ');const d=4.8*Math.cos(t);
  return{out:[['[a] • [b]',num(d),'|\\vec{a}||\\vec{b}|\\cos\\theta']],say:'兩個向量的長度固定是 2.4 和 2。'+(s.t<90?'銳角或 0°，內積是<b>正的</b>。':s.t===90?'剛好垂直，內積是 <b>0</b>。':'鈍角或 180°，內積是<b>負的</b>。')}}},
cang:{name:'選一個向量，看它和 AG 的夾角',view:[-66,20],k:122,h:290,o:[.5,.5,.5],seg:{k:'m',v:'AC',o:[['AB','[AB]'],['AC','[AC]'],['BH','[BH]'],['BD','[BD]']]},
 draw(g,s){for(const f of CF)g.poly([...f].map(x=>CUBE[x]),'n');EG(g,CUBE,BE,'gl lt');const u=V.sub(CUBE.G,CUBE.A),w=V.sub(CUBE[s.m[1]],CUBE[s.m[0]]);g.vec(CUBE.A,CUBE.G,'v');g.vec(CUBE[s.m[0]],CUBE[s.m[1]],'a');PTS(g,CUBE);const d=V.dot(u,w),c={AB:'1/√3',AC:'√6/3',BH:'1/3',BD:'0'}[s.m];
  return{out:[[vb('[AG]','v'),xyz(u)],[vb(`[${s.m}]`,'a'),xyz(w)],['內積',d],['cos θ',c],['夾角',deg(V.ang(u,w))]],say:s.m==='BD'?'兩條直線歪斜，但是兩個<b>向量</b>的方向垂直，內積是 0。':s.m==='BH'?'兩條空間對角線在正立方體的中心相交。':'把 A 當成原點，邊長是 1，坐標就能直接寫出來。'}}},
cbde:pic('平面 BDE 與對角線 AG',100,215,[.5,.5,.5],g=>{for(const f of CF)g.poly([...f].map(x=>CUBE[x]),'n');g.poly([CUBE.B,CUBE.D,CUBE.E],'y');EG(g,CUBE,BE,'gl lt');EG(g,CUBE,'BD DE BE');g.seg(CUBE.A,CUBE.G,'ln a');PTS(g,CUBE)},[-112,16]),
// 1-3 正射影
proj:{name:'向量 a 在向量 b 上的正射影',view:VW,k:50,h:280,o:[.4,.8,.7],views:()=>[['正對著兩個向量',along([.7071,0,.7071])]],ctl:[{k:'t',n:'夾角 θ',u:'°',min:0,max:180,step:10,v:50}],
 draw(g,s){const u=[0,1,0],w=[-.7071,0,.7071],t=s.t*D2R,a=V.mul(V.add(V.mul(u,Math.cos(t)),V.mul(w,Math.sin(t))),2.5),H=V.mul(u,2.5*Math.cos(t));g.seg(V.mul(u,-2.7),V.mul(u,3),'gl lt');g.vec(O3,V.mul(u,2.8),'a','b');g.vec(O3,a,'v','a');if(s.t!==90)g.vec(O3,H,'x wide2');if(s.t%180){g.vec(H,a,'f');g.right(H,a.map((x,i)=>x-H[i]),V.mul(u,Math.cos(t)>0?-1:1),.18)}if(s.t%180&&s.t!==90)g.arc(O3,V.mul(u,1),a,.5,'k','θ');g.pt(O3,'O','',[-4,17]);
  return{out:[[vb('正射影','x'),s.t===90?'零向量':s.t<90?'和 [b] 同方向':'和 [b] 反方向'],['正射影的長',num(Math.abs(2.5*Math.cos(t))),'|\\vec{a}||\\cos\\theta|'],[vb('垂直部分','f')+'的長',num(2.5*Math.sin(t))]],say:'[a] 的長度固定是 2.5。綠色加紫色，合起來就是原來的 [a]。'}}},
// 1-3 柯西：長度固定的向量繞著固定方向轉
cau:{name:'長度固定的向量 u 與固定的向量 n',view:VW,k:40,h:290,o:[.2,.6,.6],views:inside,ctl:[{k:'t',n:'[u] 和 [n] 的夾角 θ',u:'°',min:0,max:180,step:10,v:60}],
 draw(g,s){const n=[1,2,2],e=V.unit(n),w=V.unit([2,1,-2].map(x=>-x)),t=s.t*D2R,u=V.add(V.mul(e,3*Math.cos(t)),V.mul(w,3*Math.sin(t)));axes(g,[3.6,3.4,3.4]);let L=null;for(let i=0;i<=36;i++){const x=i*10*D2R,p=V.add(V.mul(e,3*Math.cos(x)),V.mul(w,3*Math.sin(x)));if(L)g.seg(L,p,'gl lt dash');L=p}g.vec(O3,V.mul(n,1),'a',s.t?'n':'n、u');g.vec(O3,u,'v',s.t?'u':'');const p=u.map(x=>+x.toFixed(2)+0),d=9*Math.cos(t);
  return{out:[[vb('[u]＝(x, y, z)','v'),xyz(p)],['x＋2y＋2z',num(d),'\\vec{u}\\cdot\\vec{n}']],say:s.t===0?'<b>方向相同，達到最大值 9。</b>這時 [u] 是 [n] 的正數倍。':s.t===180?'<b>方向相反，達到最小值 −9。</b>這時 [u] 是 [n] 的負數倍。':'[u] 的長度固定是 3，[n]＝(1, 2, 2) 的長度也是 3，內積介於 −9 和 9 之間。'}}},
// 1-4 外積
crs:{name:'兩個向量與它們的外積',view:[34,24],k:43,h:310,o:[.6,.8,.5],seg:{k:'m',v:'ab',o:[['ab','[a] × [b]'],['ba','[b] × [a]']]},views:()=>[['從上面看',[-90,89.9]]].slice(1),ctl:[{k:'t',n:'夾角 θ',u:'°',min:0,max:180,step:10,v:70}],
 draw(g,s){const t=s.t*D2R,a=[2,0,0],b=[1.5*Math.cos(t),1.5*Math.sin(t),0],m=3*Math.sin(t),z=(s.m==='ab'?1:-1)*m*.85;g.poly([[-2,-1,0],[3,-1,0],[3,2.4,0],[-2,2.4,0]],'n');if(m>.01)g.poly([O3,a,V.add(a,b),b],'y');g.vec(O3,a,'v','a');g.vec(O3,b,'a','b');if(m>.01){g.vec(O3,[0,0,z],'x',s.m==='ab'?'a × b':'b × a',[24,z>0?-6:10]);g.arc(O3,...(s.m==='ab'?[a,b]:[b,a]),.55,'f','')}
  return{out:[['外積的長',num(m),'|\\vec{a}||\\vec{b}|\\sin\\theta'],['平行四邊形面積',num(m)]],say:m<.01?'兩個向量平行，外積是零向量，圍不出面積。':s.m==='ab'?'右手四指由 [a] 彎向 [b]，大拇指的方向就是 [a] × [b]。':'改成由 [b] 彎向 [a]，方向剛好相反，長度相同。'}}},
xtr:pic('三角形 ABC',34,225,[1.2,1.2,1.9],g=>{const A=[1,0,2],B=[3,1,1],C=[2,3,4];axes(g,[4,3.6,4.4]);g.poly([A,B,C],'y',false);g.seg(A,B,'ln v');g.seg(A,C,'ln a');g.seg(B,C);g.pt(A,'A','',[-12,-6]);g.pt(B,'B','',[-6,16]);g.pt(C,'C','',[14,-4])},[30,18]),
// 1-4 平行六面體
para:{name:'三個向量張成的平行六面體',view:[34,20],k:54,h:300,o:[1.2,1.3,.9],views:inside,ctl:[{k:'p',n:'[c] 往旁邊推多少',min:-1,max:1.5,step:.5,v:.5},{k:'h',n:'[c] 的高度',min:0,max:2,step:.5,v:1.5}],
 draw(g,s){const a=[2,0,0],b=[.5,2,0],c=[.5,s.p,s.h],S=(...v)=>v.reduce(V.add,O3),f=(p,u,v)=>s.h||(u!==c&&v!==c)?g.poly([p,S(p,u),S(p,u,v),S(p,v)],p===O3&&u===a&&v===b?'e':'n'):0;f(O3,a,b);f(c,a,b);f(O3,a,c);f(b,a,c);f(O3,b,c);f(a,b,c);for(const[p,q]of[[a,S(a,b)],[b,S(a,b)],[c,S(c,a)],[c,S(c,b)],[S(c,a),S(a,b,c)],[S(c,b),S(a,b,c)],[a,S(a,c)],[b,S(b,c)],[S(a,b),S(a,b,c)]])g.seg(p,q,'gl lt');g.vec(O3,a,'v','a',[-12,8]);g.vec(O3,b,'a','b',[14,4]);g.vec(O3,c,'f','c',[-10,-10]);const D=4*s.h;
  return{out:[[vb('[c]','f'),xyz(c)],['底面積',4],['體積',num(D),'|(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|']],say:s.h?'只往旁邊推，高度不變，體積也不變。':'高度是 0，三個向量在同一個平面上，體積是 0。'}}}
});
