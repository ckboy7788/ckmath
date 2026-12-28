// 數學一 第 3 章 多項式函數（都是平面圖）
{const num=(v,n=2)=>(+v.toFixed(n)<0?'−':'')+String(+Math.abs(v).toFixed(n)),fig=(name,h,f)=>({name,h,flat:1,plain:1,draw:()=>({svg:f()})}),
 T=(x,y,k,c='tx',z=17,an='middle')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${an}" class="${c}" style="font-size:${z}px">${k}</text>`,
 tk=(...v)=>v.map(n=>[n,num(n)]),
 // 寫成多項式的樣子
 pl=(C,x='x')=>{const n=C.length-1,E=['','','²','³'];let o='';C.forEach((c,i)=>{if(Math.abs(c)<1e-9)return;const d=n-i,a=Math.abs(c),k=(a===1&&d?'':num(a,3))+(d?x+E[d]:'');o+=o?(c<0?' − ':' + ')+k:(c<0?'−':'')+k});return o||'0'},
 lin2=(a,h)=>h?`(x ${h>0?'−':'+'} ${num(Math.abs(h))})`:'x',sg=v=>v?(v<0?' − ':' + ')+num(Math.abs(v)):'',
 fr=v=>Math.abs(v*2-Math.round(v*2))<1e-9&&Math.abs(v%1)===.5?(v<0?'−':'')+Math.abs(v*2)+'/2':num(v,2),
 // 綜合除法的格子：C 係數、k、做幾次、已經寫出幾格（每一欄先寫乘的、再寫加的）
 syn=(C,k,R=1,j=999,y0=30)=>{const n=C.length,dx=62,x0=48,X=i=>x0+i*dx,rh=30;let o='',row=C,y=y0,xr=X(n-1)+34;C.forEach((c,i)=>o+=T(X(i),y,num(c)));o+=`<path d="M${xr} ${y-20}V${y+10}H${xr+42}" class="gl"/>`+T(xr+22,y,fr(k),'lb f');let last=null;
  for(let r=0;r<R;r++){const m=row.length,S=[row[0]];const yp=y+rh,ys=y+rh*2+4;for(let i=1;i<m;i++)S[i]=row[i]+S[i-1]*k;if(!r||j>0)o+=`<path d="M${X(0)-26} ${yp+10}H${X(m-1)+26}" class="gl"/>`;if(j>0)o+=T(X(0),ys,num(S[0]),'lb v');j--;
   for(let i=1;i<m;i++){if(j>0)o+=T(X(i),yp,num(S[i-1]*k),'lb x');j--;if(j>0){const e=i===m-1;if(e)o+=`<rect x="${X(i)-23}" y="${ys-20}" width="46" height="27" rx="4" class="pl pk"/>`;o+=T(X(i),ys,num(S[i]),e?'lb a':'lb v')}j--}
   last=S;row=S.slice(0,-1);y=ys}return{svg:o,S:last}};
const F=x=>x**3-4*x*x+x+6,CH=[[[2,0,-7,5],-2,1],[[1,-2,3,1],1,3],[[2,-12,19,-3],2,3],[[1,0,-3,1],2,2]];
Object.assign(SPACE,{
cof:{name:'代入 x，每一項變成多少',flat:1,h:176,ctl:[{k:'x',n:'x',min:-1,max:1,step:1,v:1}],
 draw:(_,s)=>{const C=[2,0,-5,7],K=['2x³','0x²','−5x','7'],V=C.map((c,i)=>c*s.x**(3-i)),dx=84,X=i=>54+i*dx;let o=T(16,24,'f(x) ＝ 2x³ − 5x + 7','lb v',16,'start');C.forEach((c,i)=>{o+=`<rect x="${X(i)-34}" y="42" width="68" height="42" rx="6" class="pl ${c?'e':'n'}"/>`+T(X(i),69,K[i])+T(X(i),116,'↓','tx',16)+T(X(i),146,num(V[i]),V[i]?'lb a':'tx',19)+(i?T(X(i)-dx/2,146,'+','tx',16):'')});
  return{svg:o,out:[[`f(${num(s.x)})`,num(V.reduce((a,b)=>a+b))]],say:s.x===1?'每一項只剩下係數，加起來就是<b>係數的和</b>。':s.x===0?'只剩下<b>常數項</b>。':'奇數次的項變號，偶數次的項不變。'}}},
syn:{name:'綜合除法',flat:1,h:130,ctl:[{k:'k',n:'k',min:-3,max:4,step:1,v:1}],
 draw:(_,s)=>{const r=syn([1,-4,1,6],s.k,1,s.j),q=r.S;return{svg:r.svg,out:[[vb('商式','v'),pl(q.slice(0,3))],[vb('餘式','a'),num(q[3])]],say:q[3]?`除以 ${s.k?`x ${s.k>0?'−':'+'} ${Math.abs(s.k)}`:'x'}，沒有整除。`:`餘式是 0，剛好整除，所以 x ${s.k>0?'−':'+'} ${Math.abs(s.k)} 是<b>因式</b>。`}}},
chn:{name:'連續綜合除法',flat:1,h:240,ctl:[{k:'c',n:'第幾題',min:0,max:3,step:1,v:1}],draw:(_,s)=>({svg:syn(...CH[s.c],s.j).svg,out:[],say:''})},
synA:fig('k ＝ −2 的綜合除法',130,()=>syn(...CH[0]).svg),synB:fig('k ＝ 1/2 的綜合除法',130,()=>syn([6,1,-4,5],.5).svg),
synC:fig('連續三次，k ＝ 1',252,()=>syn(...CH[1]).svg),synD:fig('連續三次，k ＝ 2',252,()=>syn(...CH[2]).svg),synE:fig('連續兩次，k ＝ 2',190,()=>syn(...CH[3]).svg),
rmd:{name:'餘式就是曲線的高度',flat:1,h:262,ctl:[{k:'k',n:'k',min:-1.5,max:4,step:.5,v:1}],
 draw:(_,s)=>{const y=F(s.k),g=PL({x:[-2.2,4.7],y:[-9,12],h:262,t:14,m:6});g.ax(tk(-1,2,3),[[6,'6']]).fn(F,'v');if(Math.abs(y)>1e-6)g.seg([s.k,0],[s.k,y],'ln a').pt([s.k,0]);g.pt([s.k,y],'','a');
  return{svg:g.out(),out:[[vb('除以','f'),s.k?`x ${s.k>0?'−':'+'} ${num(Math.abs(s.k))}`:'x'],[vb('餘式 ＝ f(k)','a'),num(y,3)]],say:Math.abs(y)<1e-9?'曲線在這裡碰到 x 軸，餘式是 0，剛好是<b>因式</b>。':`曲線在 x 軸${y>0?'上':'下'}方，餘式是${y>0?'正':'負'}的。`}}},
vlt:{name:'鉛直線檢查',flat:1,h:240,seg:{k:'m',v:'p',o:[['p','拋物線'],['c','圓']]},ctl:[{k:'x',n:'鉛直線的位置',min:-2.5,max:2.5,step:.5,v:1.5}],
 draw:(_,s)=>{const g=PL({x:[-4,4],y:[-2.7,2.7],h:240,t:14,m:8,eq:1}),p=s.m==='p';g.ax();const f=x=>x*x/2-1.5;if(p)g.fn(f,'v');else g.circ([0,0],g.X(2)-g.X(0),'ln v');g.seg([s.x,-2.7],[s.x,2.7],'ln f dash');const d=4-s.x*s.x,Y=p?[f(s.x)]:d<0?[]:d<1e-9?[0]:[Math.sqrt(d),-Math.sqrt(d)];Y.forEach(y=>g.pt([s.x,y],'','a'));
  return{svg:g.out(),out:[[vb('交點','a'),Y.length+' 個']],say:p?'不管移到哪裡，都只有一個交點，<b>是函數</b>的圖形。':'有的位置有兩個交點，一個 x 對到兩個 y，<b>不是函數</b>。'}}},
lin:{name:'一次函數 y ＝ ax + b',flat:1,h:262,ctl:[{k:'a',n:'a（斜率）',min:-3,max:3,step:.5,v:2},{k:'b',n:'b',min:-3,max:3,step:1,v:1}],
 draw:(_,s)=>{const{a,b}=s,f=x=>a*x+b,g=PL({x:[-5,5],y:[-5,6],h:262,t:14,m:6,eq:1});g.grid().ax(tk(-4,4),tk(4)).fn(f,'v');if(a)g.seg([0,b],[1,b],'ln x').seg([1,b],[1,a+b],'ln a').text([1,b+a/2],num(a),'a',[16,0]);g.pt([0,b],'','f');
  return{svg:g.out(),out:[['函數','y ＝ '+pl([a,b])],[vb('x 增加 1，y 增加','a'),num(a)],[vb('和 y 軸的交點','f'),`(0, ${num(b)})`]],say:a>0?'向右上方<b>上升</b>。':a<0?'向右下方<b>下降</b>。':'變成<b>水平線</b>，是常數函數。'}}},
par:{name:'拋物線的平移與開口',flat:1,h:270,ctl:[{k:'a',n:'a',min:-2,max:2,step:.5,v:1},{k:'h',n:'h（左右）',min:-3,max:3,step:1,v:2},{k:'k',n:'k（上下）',min:-3,max:3,step:1,v:1}],
 draw:(_,s)=>{const{a,h,k}=s,g=PL({x:[-6,6],y:[-5,6],h:270,t:14,m:6,eq:1});g.grid().ax(tk(-4,-2,2,4),tk(4)).fn(x=>a*x*x,'v dash',-6,6,'stroke-width:1.8;opacity:.6');if(a)g.seg([h,-5],[h,6],'gl lt dash');g.fn(x=>a*(x-h)**2+k,'v').pt([h,k],'','a');
  return{svg:g.out(),out:[['函數','y ＝ '+(a?`${Math.abs(a)===1?(a<0?'−':''):num(a)}${h?lin2(1,h):'x'}²${sg(k)}`:num(k))],[vb('頂點','a'),a?`(${num(h)}, ${num(k)})`:'沒有'],['對稱軸',a?'x ＝ '+num(h):'—']],say:a?`開口向${a>0?'上':'下'}。${Math.abs(a)>1?'a 離 0 比較遠，開口比較小。':Math.abs(a)<1?'a 接近 0，開口比較大。':''}`:'a 是 0，變成水平線，不是二次函數。'}}},
rng:{name:'有範圍的最大值和最小值',flat:1,h:262,ctl:[{k:'p',n:'左端',min:-2,max:3,step:.5,v:0},{k:'q',n:'右端',min:-1,max:4,step:.5,v:3}],
 draw:(_,s)=>{const f=x=>(x-1)**2-2,p=Math.min(s.p,s.q),q=Math.max(s.p,s.q),I=p<=1&&q>=1,A=f(p),B=f(q),mx=Math.max(A,B),mn=I?-2:Math.min(A,B),g=PL({x:[-3,5],y:[-3.2,8],h:262,t:14,m:6});g.ax(tk(-2,1,4),[]);g.poly([[p,-3.2],[q,-3.2],[q,8],[p,8]],'pl y').fn(f,'gl dash').fn(f,'v',p,q);
  [[p,A],[q,B],...(I?[[1,-2]]:[])].forEach(e=>g.pt(e,'',e[1]===mx?'a':e[1]===mn?'x':''));const w=[];if(A===mx)w.push(num(p));if(B===mx&&q!==p)w.push(num(q));
  return{svg:g.out(),out:[['範圍',`${num(p)} ≤ x ≤ ${num(q)}`],[vb('最大值','a'),`${num(mx)}（x ＝ ${w.join('、')}）`],[vb('最小值','x'),`${num(mn)}（x ＝ ${I?1:num(A<B?p:q)}）`]],say:I?'頂點 x ＝ 1 在範圍裡，最小值在<b>頂點</b>。':'頂點不在範圍裡，最大、最小都在<b>端點</b>。'}}},
dsc:{name:'判別式和圖形的位置',flat:1,h:262,ctl:[{k:'a',n:'a',min:-2,max:2,step:.5,v:.5},{k:'c',n:'c',min:-3,max:3,step:1,v:1}],
 draw:(_,s)=>{const{a,c}=s,D=4-4*a*c,g=PL({x:[-6,6],y:[-5,6],h:262,t:14,m:6});g.ax(tk(-4,-2,2,4),[]).fn(x=>a*x*x+2*x+c,a&&D<0?'x':'v');const R=a?D<-1e-9?[]:D<1e-9?[-1/a]:[(-2-Math.sqrt(D))/2/a,(-2+Math.sqrt(D))/2/a]:[-c/2];R.filter(r=>Math.abs(r)<=6).forEach(r=>g.pt([r,0],'','a'));
  return{svg:g.out(),out:[['函數','y ＝ '+pl([a,2,c])],['D ＝ 4 − 4ac',num(D)],[vb('和 x 軸的交點','a'),R.length+' 個']],say:!a?'a 是 0，變成直線，不能用判別式。':D<0?`碰不到 x 軸，而且開口向${a>0?'上，所以<b>恆正</b>':'下，所以<b>恆負</b>'}。`:Math.abs(D)<1e-9?'剛好碰到 x 軸一個點。':'穿過 x 軸，有正也有負。'}}},
cub:{name:'y ＝ ax³ + px 的圖形',flat:1,h:262,ctl:[{k:'a',n:'a',min:-2,max:2,step:1,v:1},{k:'p',n:'p',min:-4,max:4,step:1,v:0}],
 draw:(_,s)=>{const{a,p}=s,f=x=>a*x**3+p*x,g=PL({x:[-3.2,3.2],y:[-8,8],h:262,t:14,m:6});g.ax(tk(-2,-1,1,2),[]);if(a&&p)g.fn(x=>a*x**3,'gl dash');g.fn(f,'v').pt([0,0],'','a');if(a*p<0){const x=Math.sqrt(-p/3/a);g.pt([x,f(x)],'','f').pt([-x,f(-x)],'','f')}
  return{svg:g.out(),out:[['函數','y ＝ '+pl([a,0,p,0])],['左右兩端',a>0?'左下到右上':a<0?'左上到右下':'—']],say:!a?'a 是 0，變成直線。':a*p<0?'a、p 異號，有一個高處和一個低處。':`一直${a>0?'上升':'下降'}，沒有起伏。`}}},
ctr:{name:'三次函數的對稱中心',flat:1,h:270,ctl:[{k:'h',n:'h',min:-2,max:2,step:1,v:1},{k:'k',n:'k',min:-3,max:3,step:1,v:2},{k:'p',n:'p',min:-3,max:3,step:1,v:-3}],
 draw:(_,s)=>{const{h,k,p}=s,f=x=>(x-h)**3+p*(x-h)+k,g=PL({x:[-5,5],y:[-8,8],h:270,t:14,m:6});g.ax(tk(-4,-2,2,4),tk(-4,4)).fn(x=>x**3+p*x,'v dash',-5,5,'stroke-width:1.8;opacity:.55').fn(f,'v');const d=1.4;g.seg([h-d,f(h-d)],[h+d,f(h+d)],'ln f dash').pt([h-d,f(h-d)],'','f').pt([h+d,f(h+d)],'','f').pt([h,k],'','a');
  return{svg:g.out(),out:[[vb('對稱中心','a'),`(${num(h)}, ${num(k)})`],['函數',`y ＝ ${h?lin2(1,h):'x'}³${p?(p<0?' − ':' + ')+(Math.abs(p)===1?'':Math.abs(p))+(h?lin2(1,h):'x'):''}${sg(k)}`]],say:'紫色兩點的正中間，剛好就是對稱中心。'}}},
zoom:{name:'放大以後像直線',flat:1,h:262,ctl:[{k:'z',n:'放大倍率',min:0,max:5,step:1,v:0,fmt:z=>2**z+' 倍'}],
 draw:(_,s)=>{const m=2**s.z,w=2/m,H=18/m,f=x=>x**3-3*x+1,L=x=>9*(x-2)+3,g=PL({x:[2-w,2+w],y:[3-H,3+H],h:262,l:18,r:18,t:14,m:26}),e=2+w/2;g.poly([[2-w,3-H],[2+w,3-H],[2+w,3+H],[2-w,3+H]],'pl n').fn(L,'a').fn(f,'v').pt([2,3],'(2, 3)','',[34,8]).seg([e,3-H],[e,3+H],'gl lt dash').text([e,3-H],'x ＝ '+num(e,4),'',[0,14]);
  return{svg:g.out(),out:[['x',num(e,4)],[vb('曲線的高度','v'),num(f(e),4)],[vb('直線的高度','a'),num(L(e),4)]],say:s.z<2?'離中心比較遠的地方，曲線和直線差很多。':'只看中心附近，曲線和直線幾乎<b>重疊</b>。'}}},
qin:{name:'二次不等式的解',flat:1,h:262,seg:{k:'m',v:'g',o:[['g','大於 0'],['l','小於 0']]},ctl:[{k:'a',n:'第一個交點',min:-4,max:4,step:1,v:-2},{k:'b',n:'第二個交點',min:-4,max:4,step:1,v:3}],
 draw:(_,s)=>{const p=Math.min(s.a,s.b),q=Math.max(s.a,s.b),f=x=>(x-p)*(x-q),G=s.m==='g',g=PL({x:[-6,6],y:[-17,22],h:262,t:14,m:6});g.ax([],[]);if(G)g.area(f,-6,p,'pl gn').area(f,q,6,'pl gn');else g.area(f,p,q,'pl pk');g.fn(f,'v');const c=G?'x':'a',W=(u,v)=>g.add(`<path d="M${g.X(u).toFixed(1)} ${g.Y(0)}H${g.X(v).toFixed(1)}" class="ln ${c}" style="stroke-width:6"/>`);if(G){W(-6,p);W(q,6)}else if(q>p)W(p,q);g.hole([p,0],c).hole([q,0],c);if(p===q)g.text([p,0],num(p),'',[0,20]);else g.text([p,0],num(p),'',[-12,20]).text([q,0],num(q),'',[12,20]);
  const t=v=>v?`(x ${v>0?'−':'+'} ${Math.abs(v)})`:'x';return{svg:g.out(),out:[['不等式',(p===q?(p?t(p)+'²':'x²'):t(p)+t(q))+(G?' &gt; 0':' &lt; 0')],[vb('解',c),p===q?(G?`x ≠ ${num(p)}`:'沒有解'):G?`x &lt; ${num(p)} 或 x &gt; ${num(q)}`:`${num(p)} &lt; x &lt; ${num(q)}`]],say:p===q?'兩個交點重合，圖形只碰到 x 軸一個點。':G?'在 x 軸上方的是<b>兩邊</b>。':'在 x 軸下方的是<b>中間</b>。'}}},
sgn:{name:'每一段的正負',flat:1,h:270,ctl:[{k:'m',n:'(x + 2) 的次數 m',min:1,max:3,step:1,v:1},{k:'n',n:'(x − 1) 的次數 n',min:1,max:3,step:1,v:2}],
 draw:(_,s)=>{const f=x=>(x+2)**s.m*(x-1)**s.n*(x-3),A=x=>Math.asinh(f(x)/2),g=PL({x:[-3.4,4.4],y:[-8,5],h:270,t:14,m:6});g.ax([],[]).fn(A,'v');for(const[u,v]of[[-3.4,-2],[-2,1],[1,3],[3,4.4]]){const P=f((u+v)/2)>0,x=g.X((u+v)/2),y=250;g.add(`<rect x="${(g.X(u)+3).toFixed(1)}" y="${y-19}" width="${(g.X(v)-g.X(u)-6).toFixed(1)}" height="26" rx="5" class="pl ${P?'gn':'pk'}"/>`+T(x,y,P?'正':'負','lb '+(P?'x':'a'),16))}g.pt([-2,0],'−2',s.m%2?'f':'a',[-15,14]).pt([1,0],'1',s.n%2?'f':'a',[13,14]).pt([3,0],'3','f',[14,14]);
  const w=k=>k%2?'奇數次，穿過去':'偶數次，碰到就彈回';return{svg:g.out(),out:[['x ＝ −2',w(s.m)],['x ＝ 1',w(s.n)]],say:'從最右邊的正開始往左看。高度有縮小，請看上下就好。'}}}
});}
