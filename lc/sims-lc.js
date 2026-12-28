// 數學一 第 4 章 直線與圓（都是平面圖）
{const num=(v,n=2)=>(+v.toFixed(n)<0?'−':'')+String(+Math.abs(v).toFixed(n)),fig=(name,h,f)=>({name,h,flat:1,plain:1,draw:()=>({svg:f()})}),H=Math.hypot,isI=v=>Math.abs(v-Math.round(v))<1e-9,
 tk=(...v)=>v.map(n=>[n,num(n)]),fr=(a,b)=>isI(a)&&isI(b)?frS(Math.round(a),Math.round(b)):num(a/b),P2=p=>`(${num(p[0])}, ${num(p[1])})`,
 // ax + by ＝ c 的寫法
 ln=(a,b,c)=>{const t=(k,x,f)=>!k?'':(f?(k<0?'−':''):(k<0?' − ':' + '))+(Math.abs(k)===1?'':num(Math.abs(k)))+x;return(t(a,'x',1)+t(b,'y',!a)||'0')+' ＝ '+num(c)},
 sq=n=>{n=Math.round(n);for(let k=Math.floor(Math.sqrt(n));k>1;k--)if(n%(k*k)===0)return n/k/k===1?String(k):k+'√'+n/k/k;return n<2?String(n):'√'+n},
 sqS=v=>isI(v)&&v>=0?sq(v):num(Math.sqrt(v)),tm=(x,h)=>h?`(${x} ${h>0?'−':'+'} ${num(Math.abs(h))})²`:x+'²',
 // 直線在畫面方框內的兩端：ax+by=c
 clip=(a,b,c,X,Y)=>{const o=[];const add=p=>{if(p.every(isFinite)&&!o.some(q=>H(q[0]-p[0],q[1]-p[1])<1e-6))o.push(p)};if(b)for(const x of X){const y=(c-a*x)/b;if(y>=Y[0]-1e-9&&y<=Y[1]+1e-9)add([x,y])}if(a)for(const y of Y){const x=(c-b*y)/a;if(x>=X[0]-1e-9&&x<=X[1]+1e-9)add([x,y])}return o.slice(0,2)},
 // 帶直線功能的坐標圖
 G=(X,Y,h=262)=>{const g=PL({x:X,y:Y,h,t:14,m:8,eq:1});g.L=(a,b,c,cl='ln v')=>{const q=clip(a,b,c,X,Y);if(q.length>1)g.seg(q[0],q[1],cl);return g};g.C=(p,r,cl='ln v')=>g.circ(p,g.X(r)-g.X(0),cl);
  // 直角記號：頂點 p、兩個方向
  g.ra=(p,u,v,s=.35)=>{const n=w=>{const l=H(...w)||1;return[w[0]/l*s,w[1]/l*s]},a=n(u),b=n(v);const A=[p[0]+a[0],p[1]+a[1]],B=[p[0]+a[0]+b[0],p[1]+a[1]+b[1]],C=[p[0]+b[0],p[1]+b[1]];return g.seg(A,B,'gl lt').seg(B,C,'gl lt')};return g},
 // 多邊形被 ax+by<=c 切過
 cut=(P,a,b,c)=>{const o=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],u=a*p[0]+b*p[1]-c,v=a*q[0]+b*q[1]-c;if(u<=1e-9)o.push(p);if((u<-1e-9&&v>1e-9)||(u>1e-9&&v<-1e-9)){const t=u/(u-v);o.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}});return o},
 AR=P=>Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-p[1]*q[0]},0))/2,uq=P=>P.filter((p,i)=>H(p[0]-P[(i+1)%P.length][0],p[1]-P[(i+1)%P.length][1])>1e-6);
Object.assign(SPACE,{
slo:{name:'斜率 ＝ 上升 ÷ 前進',flat:1,h:262,ctl:[{k:'p',n:'終點往右',min:-4,max:4,step:1,v:3},{k:'q',n:'終點往上',min:-4,max:4,step:1,v:2}],
 draw:(_,s)=>{const{p,q}=s,g=G([-6,6],[-4.6,4.6]);g.grid();if(p||q)g.L(q,-p,0,'ln v');if(p&&q)g.seg([0,0],[p,0],'ln x').seg([p,0],[p,q],'ln a').text([p/2,0],num(p),'x',[0,q>0?14:-12]).text([p,q/2],num(q),'a',[p>0?15:-15,0]);g.pt([0,0]).pt([p,q],'','f');
  return{svg:g.out(),out:[[vb('前進','x'),num(p)],[vb('上升','a'),num(q)],[vb('斜率','v'),p?fr(q,p):q?'沒有斜率':'兩點重合']],say:!p?(q?'鉛直線，沒有前進，<b>沒有斜率</b>。':'兩點重合，畫不出一條確定的直線。'):!q?'水平線，斜率是 <b>0</b>。':q/p>0?'往右<b>上升</b>，斜率是正的。':'往右<b>下降</b>，斜率是負的。'}}},
lne:{name:'一個點加上斜率',flat:1,h:262,ctl:[{k:'m',n:'斜率 m',min:-3,max:3,step:.5,v:-1},{k:'p',n:'點的 x 坐標',min:-3,max:3,step:1,v:1},{k:'q',n:'點的 y 坐標',min:-3,max:3,step:1,v:2}],
 draw:(_,s)=>{const{m,p,q}=s,b=q-m*p,g=G([-6,6],[-4.6,4.6]);g.grid().ax(tk(-4,4),[]).L(m,-1,-b,'ln v');if(m&&Math.abs(b/m)<=6)g.pt([-b/m,0],'','x');if(Math.abs(b)<=4.6)g.pt([0,b],'','f');g.pt([p,q],'','a');
  return{svg:g.out(),out:[['方程式','y ＝ '+(m?`${Math.abs(m)===1?(m<0?'−':''):num(m)}x${b?(b<0?' − ':' + ')+num(Math.abs(b)):''}`:num(b))],[vb('x 截距','x'),m?fr(-b*2,m*2):b?'沒有':'整條 x 軸'],[vb('y 截距','f'),num(b)]],say:`紅點是通過的點 ${P2([p,q])}。${m?'':'水平線的斜率是 0。'}`}}},
prp:{name:'轉 90° 的直線',flat:1,h:270,ctl:[{k:'p',n:'前進 p',min:-3,max:3,step:1,v:3},{k:'q',n:'上升 q',min:-3,max:3,step:1,v:1}],
 draw:(_,s)=>{const{p,q}=s,g=G([-5.4,5.4],[-4.2,4.2],270);g.grid();if(p||q){g.L(q,-p,0,'ln a').L(p,q,0,'ln v');if(p&&q){g.poly([[0,0],[p,0],[p,q]],'pl pk').poly([[0,0],[-q,0],[-q,p]],'pl e')}g.ra([0,0],[p,q],[-q,p],.45).pt([p,q],'','a').pt([-q,p],'','v')}g.pt([0,0]);
  const f=(a,b)=>b?fr(a,b):'沒有斜率';return{svg:g.out(),out:[[vb('紅線斜率','a'),p||q?f(q,p):'—'],[vb('藍線斜率','v'),p||q?f(p,-q):'—'],['相乘',p&&q?'−1':'不能用']],say:!p&&!q?'請至少讓一個數不是 0。':p&&q?'兩條線相交成 90°，斜率相乘等於 <b>−1</b>。':'一條水平、一條鉛直，也相交成 90°。鉛直線沒有斜率，不能相乘。'}}},
sym:{name:'投影點和對稱點',flat:1,h:270,ctl:[{k:'x',n:'P 的 x 坐標',min:-2,max:6,step:1,v:5},{k:'y',n:'P 的 y 坐標',min:-2,max:5,step:1,v:5}],
 draw:(_,s)=>{const v=s.x+2*s.y-5,h=[s.x-v/5,s.y-2*v/5],q=[s.x-2*v/5,s.y-4*v/5],g=G([-6.5,8.5],[-6.4,6],270);g.ax().L(1,2,5,'ln v');if(v){g.seg([s.x,s.y],q,'ln a dash').ra(h,[1,2].map(t=>t*Math.sign(v)),[2,-1],.5);g.pt(q,'Q','f',[14,4]).pt(h,'H','x',[-13,8])}g.pt([s.x,s.y],'P','a',[14,-6]);
  return{svg:g.out(),out:[[vb('P','a'),P2([s.x,s.y])],[vb('投影點 H','x'),P2(h)],[vb('對稱點 Q','f'),P2(q)]],say:v?'H 是 P 和 Q 的正中間。':'P 剛好在直線上，三個點是同一點。'}}},
rot:{name:'繞著定點旋轉',flat:1,h:262,ctl:[{k:'m',n:'斜率 m',min:-3,max:3,step:.25,v:.25}],
 draw:(_,s)=>{const m=s.m,A=[-2,3],B=[5,4],k=m>=1-1e-9||m<=-.5+1e-9,g=G([-5,8],[-3.5,6.5]);g.ax().seg([2,1],A,'gl dash').seg([2,1],B,'gl dash').seg(A,B,'ln x').L(m,-1,2*m-1,'ln '+(k?'a':'v')).pt(A,'A','x',[-13,-4]).pt(B,'B','x',[13,-4]).pt([2,1],'P','',[4,17]);if(k){const t=(2+4*m)/(7*m-1);g.pt([7*t-2,3+t],'','a')}
  return{svg:g.out(),out:[['斜率 m',num(m)],['PA 的斜率','−1/2'],['PB 的斜率','1']],say:k?'直線<b>碰到</b>線段 AB。':'直線沒有碰到線段 AB。'}}},
two:{name:'兩條直線有幾個交點',flat:1,h:262,ctl:[{k:'a',n:'a',min:-3,max:3,step:1,v:-1},{k:'c',n:'c',min:-4,max:6,step:1,v:2}],
 draw:(_,s)=>{const{a,c}=s,g=G([-6,6],[-4.6,4.6]);g.grid().ax(tk(-4,4),[]).L(1,2,4,'ln a');const e=a===1&&c===4;g.L(a,2,c,'ln v'+(e?' dash':''));let p=null;if(a!==1){p=[(c-4)/(a-1),0];p[1]=(4-p[0])/2;if(Math.abs(p[0])<=6&&Math.abs(p[1])<=4.6)g.pt(p,'','f')}
  return{svg:g.out(),out:[[vb('紅線','a'),'x + 2y ＝ 4'],[vb('藍線','v'),ln(a,2,c)],[vb('解','f'),p?P2(p):e?'無限多組':'沒有解']],say:p?'係數不成比例，<b>剛好一個</b>交點。'+(Math.abs(p[0])>6||Math.abs(p[1])>4.6?'交點在圖的外面。':''):e?'兩條線<b>重合</b>，每一點都是解。':'x、y 的係數成比例，常數不一樣，<b>平行</b>。'}}},
dst:{name:'點到直線的距離',flat:1,h:262,ctl:[{k:'x',n:'P 的 x 坐標',min:-3,max:6,step:1,v:5},{k:'y',n:'P 的 y 坐標',min:-3,max:5,step:1,v:3}],
 draw:(_,s)=>{const v=3*s.x+4*s.y-12,h=[s.x-3*v/25,s.y-4*v/25],g=G([-6,8.5],[-4.4,6.4]);g.ax().L(3,4,12,'ln v');if(v)g.seg([s.x,s.y],h,'ln a').ra(h,[3,4].map(t=>t*Math.sign(v)),[4,-3],.45);g.pt(h,'','x').pt([s.x,s.y],'P','a',[14,-6]);
  return{svg:g.out(),out:[['代入 3x + 4y − 12',num(v)],['根號裡面','3² + 4² ＝ 25'],[vb('距離','a'),`${num(Math.abs(v))} ÷ 5 ＝ ${num(Math.abs(v)/5)}`]],say:v?`代入是${v>0?'正':'負'}的，P 在直線的${v>0?'右':'左'}側。距離要取絕對值。`:'P 在直線上，距離是 0。'}}},
hlf:{name:'代入以後是正還是負',flat:1,h:262,ctl:[{k:'x',n:'測試點 x',min:-4,max:5,step:1,v:0},{k:'y',n:'測試點 y',min:-4,max:4,step:1,v:0}],
 draw:(_,s)=>{const X=[-6,6],Y=[-4.6,4.6],v=2*s.x-s.y-2,g=G(X,Y),B=[[-6,-4.6],[6,-4.6],[6,4.6],[-6,4.6]];g.poly(cut(B,-2,1,-2),'pl gn').poly(cut(B,2,-1,2),'pl pk').ax(tk(-4,4),[]).L(2,-1,2,'ln v').text([4.6,-3.3],'正','x').text([-4.6,3.3],'負','a').pt([s.x,s.y],'',v>0?'x':v<0?'a':'v');
  return{svg:g.out(),out:[['測試點',P2([s.x,s.y])],['代入 2x − y − 2',num(v)]],say:v>0?'正的，在直線的<b>右側</b>。':v<0?'負的，在直線的<b>左側</b>。':'剛好是 0，在<b>直線上</b>。'}}},
reg:{name:'重疊的區域',flat:1,h:270,ctl:[{k:'k',n:'k',min:2,max:14,step:1,v:8}],draw:(_,s)=>{const P=uq(cut(cut([[0,0],[9,0],[9,9],[0,9]],1,1,6),1,2,s.k)),g=G([-1.2,9.4],[-1,7.4],270);g.poly(P,'pl gn').ax(tk(2,4,6,8),tk(2,4,6)).L(1,1,6,'ln a').L(1,2,s.k,'ln v');P.forEach(p=>g.pt(p,'','x'));
  return{svg:g.out(),out:[['頂點',P.map(P2).join('、')],[vb('面積','x'),num(AR(P))]],say:`重疊的區域是${['','','','三','四','五'][P.length]}邊形。${s.k<=6?'藍線以下全部符合紅線的條件。':s.k>=12?'藍線太高了，對區域沒有影響。':''}`}}},
regA:fig('四個不等式重疊的區域',250,()=>{const g=G([-1.2,9.4],[-1,7],250);g.poly([[0,0],[6,0],[4,2],[0,4]],'pl gn').ax(tk(4),[]).L(1,1,6,'ln a').L(1,2,8,'ln v').seg([4,0],[4,2],'gl dash').pt([6,0],'6','a',[0,18]).pt([4,2],'(4, 2)','',[30,-6]).pt([0,4],'4','v',[-14,4]).pt([0,0]);return g.out()}),
crc:{name:'圓的標準式和一般式',flat:1,h:262,ctl:[{k:'h',n:'圓心 x',min:-3,max:3,step:1,v:2},{k:'k',n:'圓心 y',min:-2,max:2,step:1,v:1},{k:'r',n:'半徑 r',min:1,max:4,step:1,v:3}],
 draw:(_,s)=>{const{h,k,r}=s,g=G([-8.4,8.4],[-6.3,6.3]),f=h*h+k*k-r*r,c=(v,x)=>v?(v<0?' − ':' + ')+num(Math.abs(v))+x:'';g.ax(tk(-6,6),[]).C([h,k],r).seg([h,k],[h+r*.8,k+r*.6],'ln a').text([h+r*.4,k+r*.3],num(r),'a',[-6,-10]).pt([h,k],'','x');
  return{svg:g.out(),out:[['標準式',`${tm('x',h)} + ${tm('y',k)} ＝ ${num(r*r)}`],['一般式',`x² + y²${c(-2*h,'x')}${c(-2*k,'y')}${c(f,'')} ＝ 0`]],say:'一般式裡 x、y 的係數除以 −2，就是圓心。'}}},
cpt:{name:'最近的點和最遠的點',flat:1,h:262,ctl:[{k:'x',n:'P 的 x 坐標',min:-6,max:6,step:1,v:4},{k:'y',n:'P 的 y 坐標',min:-4,max:4,step:1,v:3}],
 draw:(_,s)=>{const d=H(s.x,s.y),g=G([-7,7],[-5,5]),u=d?[s.x/d*3,s.y/d*3]:null;g.ax().C([0,0],3);if(u){const w=[-u[0],-u[1]];g.seg([s.x,s.y],w,'ln f dash').seg([s.x,s.y],u,'ln x').pt(u,'','x').pt(w,'','f')}g.pt([0,0]).pt([s.x,s.y],'P','a',[14,-6]);
  return{svg:g.out(),out:[['P 到圓心 d',sqS(d*d)],[vb('最短','x'),isI(d)?num(Math.abs(d-3)):num(Math.abs(d-3),3)],[vb('最長','f'),isI(d)?num(d+3):num(d+3,3)]],say:!d?'P 就是圓心，到圓上每一點都是 3。':Math.abs(d-3)<1e-9?'P 在圓上，最短距離是 0。':`P 在圓<b>${d<3?'內':'外'}</b>，${d<3?'d 比 3 小':'d 比 3 大'}。`}}},
cln:{name:'圓心到直線的距離',flat:1,h:262,ctl:[{k:'k',n:'k',min:-20,max:20,step:1,v:10}],
 draw:(_,s)=>{const c=s.k/5,d=Math.abs(c),w=[c*.6,c*.8],L=Math.sqrt(Math.max(0,9-d*d)),g=G([-7,7],[-5,5]),A=[w[0]+.8*L,w[1]-.6*L],B=[w[0]-.8*L,w[1]+.6*L],q=d<3-1e-9;g.ax().C([0,0],3,'ln gl').L(3,4,s.k,'ln v');if(q){g.seg(A,B,'ln x').seg([0,0],A,'ln f');if(d>.3)g.ra(w,[-c*.6,-c*.8],[.8,-.6],.4)}if(d)g.seg([0,0],w,'ln a');if(q)g.pt(A,'','x').pt(B,'','x');else if(d<=3+1e-9)g.pt(w,'','x');g.pt([0,0]);
  return{svg:g.out(),out:[[vb('距離 d','a'),num(d)],['半徑 r','3'],q?[vb('弦長','x'),isI(4*L*L)?sqS(4*L*L):num(2*L)]:['交點',d<=3+1e-9?'1 個':'0 個']],say:q?'d 比 r 小，相交於<b>兩點</b>。':d<=3+1e-9?'d 等於 r，剛好<b>相切</b>。':'d 比 r 大，<b>不相交</b>。'}}},
tan:{name:'切線和半徑成直角',flat:1,h:262,ctl:[{k:'t',n:'切點',min:0,max:11,step:1,v:1,fmt:t=>P2([[5,0],[4,3],[3,4],[0,5],[-3,4],[-4,3],[-5,0],[-4,-3],[-3,-4],[0,-5],[3,-4],[4,-3]][t])}],
 draw:(_,s)=>{const[x,y]=[[5,0],[4,3],[3,4],[0,5],[-3,4],[-4,3],[-5,0],[-4,-3],[-3,-4],[0,-5],[3,-4],[4,-3]][s.t],g=G([-9.4,9.4],[-7,7]);g.ax().C([0,0],5,'ln gl').L(x,y,25,'ln v').seg([0,0],[x,y],'ln a').ra([x,y],[-x,-y],[-y,x],.8).pt([0,0]).pt([x,y],'','a');
  return{svg:g.out(),out:[[vb('半徑的斜率','a'),x?fr(y,x):'沒有'],[vb('切線的斜率','v'),y?fr(-x,y):'沒有'],['切線方程式',ln(x,y,25)]],say:x&&y?'兩個斜率相乘等於 −1。':'一條水平、一條鉛直，也成直角。'}}},
ext:{name:'圓外一點的兩條切線段',flat:1,h:262,ctl:[{k:'d',n:'P 到圓心的距離 d',min:3,max:9,step:.5,v:5}],
 draw:(_,s)=>{const d=s.d,L=Math.sqrt(d*d-9),x=9/d,y=3*L/d,g=G([-3.8,9.8],[-4.4,4.4]);g.C([0,0],3,'ln gl').seg([0,0],[d,0],'gl dash');if(L>1e-6)for(const e of[1,-1])g.seg([d,0],[x,e*y],'ln v').seg([0,0],[x,e*y],'ln a').ra([x,e*y],[-x,-e*y],[d-x,-e*y],.45).pt([x,e*y],'','x');g.text([x/2,y/2],'3','a',[-9,-8]).pt([0,0]).pt([d,0],'P','f',[4,17]);
  return{svg:g.out(),out:[['斜邊 d',num(d)],[vb('半徑','a'),'3'],[vb('切線段長','v'),sqS(d*d-9)]],say:L<1e-6?'P 在圓上，只有一條切線，切線段長是 0。':'上下兩個直角三角形一模一樣，所以兩條切線段一樣長。'}}}
});}
