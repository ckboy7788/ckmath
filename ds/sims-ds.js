// 選修數學甲（下） 第 3 章 機率統計（都是平面圖）
{const num=(v,n=2)=>(+v.toFixed(n)<0?'−':'')+String(+Math.abs(v).toFixed(n)),{sqrt,abs,min,max,ceil}=Math,
 bn=(n,p)=>{const a=[(1-p)**n];if(p===1)return[...Array(n).fill(0),1];for(let k=1;k<=n;k++)a.push(a[k-1]*(n-k+1)/k*p/(1-p));return a},
 // 長條圖：L＝[[x, 機率, 類別]…]
 bar=(L,x,top,o={})=>{const g=PL({x,y:[0,top],h:o.h||230,l:16,r:16,t:o.t||24,m:o.m||30}),w=o.w||.36;for(const[v,p,c]of L)if(p>top*.0015)g.poly([[v-w,0],[v+w,0],[v+w,p],[v-w,p]],'pl '+(c||'e'));g.seg([x[0],0],[x[1],0],'ln gl');return g},
 lab=(g,L)=>{for(const[v,k,c]of L)g.text([v,0],k,c||'',[0,16]);return g},
 // 期望值的三角形
 tri=(g,m,c='a')=>g.add(`<path d="M${g.X(m).toFixed(1)} ${(g.Y(0)+1).toFixed(1)}l9 15h-18z" class="hd ${c}"/>`);
Object.assign(SPACE,{
dic:{name:'兩顆骰子的點數和',flat:1,h:230,ctl:[{k:'x',n:'點數和 x',min:2,max:12,step:1,v:5}],
 draw:(_,s)=>{const c=x=>6-abs(x-7),L=[];for(let x=2;x<=12;x++)L.push([x,c(x)/36,x===s.x?'pk':'e']);const g=bar(L,[1.3,12.7],.18);lab(g,L.map(([x])=>[x,String(x),x===s.x?'a':'']));g.text([s.x,c(s.x)/36],c(s.x)+'/36','a',[0,-11]);
  return{svg:g.out(),out:[['情形',c(s.x)+' 種'],[vb('機率','a'),num(c(s.x)/36,3)]],say:s.x===7?'和是 7 的情形<b>最多</b>。':'36 種情形裡，有 '+c(s.x)+' 種的和是 '+s.x+'。'}}},
bal:{name:'平衡點',flat:1,h:230,ctl:[{k:'v',n:'最大的值',min:3,max:12,step:1,v:6}],
 draw:(_,s)=>{const L=[[1,.5],[2,.3],[s.v,.2,'pk']],m=1.1+.2*s.v,g=bar(L,[0,13],.62,{m:44});for(const[v,p]of L)g.text([v,p],num(p),'',[0,-11]);tri(g,m);lab(g,[[1,'1'],...(abs(m-2)>.55?[[2,'2']]:[]),...(s.v>2?[[s.v,String(s.v),'a']]:[])].filter(e=>abs(e[0]-m)>.6));g.text([m,0],'E(X)','a',[0,30]);
  return{svg:g.out(),out:[[vb('期望值','a'),num(m)]],say:'只有 0.2 的機率，也會把平衡點<b>往右拉</b>。'}}},
spr:{name:'平均一樣，分散不同',flat:1,h:230,ctl:[{k:'d',n:'往外移 d',min:1,max:4,step:1,v:2}],
 draw:(_,s)=>{const d=s.d,L=[[5-d,.25],[5,.5,'n'],[5+d,.25]],g=bar(L,[0,10],.6,{m:44});for(const[v,p]of L)g.text([v,p],num(p),'',[0,-11]);tri(g,5);lab(g,[[5-d,String(5-d)],[5+d,String(5+d)]]);g.text([5,0],'5','a',[0,30]);const q=d/sqrt(2);g.seg([5-q,.02],[5+q,.02],'ln v');
  return{svg:g.out(),out:[[vb('平均','a'),'5'],['變異數',num(d*d/2)],[vb('標準差','v'),num(q)]],say:'平均沒有變，<b>標準差</b>越來越大。'}}},
brn:{name:'成功的機率',flat:1,h:230,ctl:[{k:'p',n:'p',min:.1,max:.9,step:.1,v:.3}],
 draw:(_,s)=>{const p=s.p,g=bar([[0,1-p,'n'],[1,p,'pk']],[-.8,1.8],1.12,{w:.3,m:44});g.text([0,1-p],num(1-p),'',[0,-11]).text([1,p],num(p),'a',[0,-11]);lab(g,[[0,'失敗 0'],[1,'成功 1','a']]);
  return{svg:g.out(),out:[[vb('期望值','a'),num(p)],['變異數',num(p*(1-p))]],say:abs(p-.5)<.01?'成功和失敗一樣多，變異數<b>最大</b>，最難預測。':'越接近 0 或 1，變異數越小，越好預測。'}}},
bnm:{name:'二項分布 B(n, p)',flat:1,h:240,ctl:[{k:'n',n:'次數 n',min:1,max:15,step:1,v:10},{k:'p',n:'成功機率 p',min:.1,max:.9,step:.1,v:.3}],
 draw:(_,s)=>{const P=bn(s.n,s.p),M=max(...P),k=P.findIndex(v=>v>M-1e-9),two=P[k+1]>M-1e-9,g=bar(P.map((v,i)=>[i,v,v>M-1e-9?'pk':'e']),[-.8,15.8],max(.32,M*1.12),{h:240});lab(g,[0,5,10,15].filter(i=>i<=s.n&&i!==k&&abs(i-k)>1&&!(two&&abs(i-k-1)<2)).map(i=>[i,String(i)]));g.text([k,0],String(k),'a',[0,16]);if(two)g.text([k+1,0],String(k+1),'a',[0,16]);
  return{svg:g.out(),out:[[vb('最可能的次數','a'),two?`${k} 和 ${k+1}`:k],[vb('機率','a'),num(M,3)],['(n + 1)p',num((s.n+1)*s.p)]],say:'最高的長條在 <b>(n + 1)p</b> 附近。'}}},
bns:{name:'平均和標準差',flat:1,h:240,ctl:[{k:'n',n:'次數 n',min:5,max:50,step:5,v:20},{k:'p',n:'成功機率 p',min:.1,max:.9,step:.1,v:.5}],
 draw:(_,s)=>{const P=bn(s.n,s.p),m=s.n*s.p,d=sqrt(m*(1-s.p)),g=bar(P.map((v,i)=>[i,v,abs(i-m)<=2*d+1e-9?'e':'n']),[-1.5,51.5],max(.26,max(...P)*1.12),{h:240,m:44,w:.44});lab(g,[0,10,20,30,40,50].filter(v=>abs(v-m)>3).map(v=>[v,String(v)]));tri(g,m);g.text([m,0],'np','a',[0,30]);
  return{svg:g.out(),out:[[vb('期望值','a'),num(m)],['標準差',num(d)]],say:'n 變成 4 倍，標準差只變成 <b>2 倍</b>。'}}},
geo:{name:'第一次成功',flat:1,h:240,ctl:[{k:'p',n:'成功機率 p',min:.1,max:.9,step:.1,v:.3},{k:'k',n:'第 k 次',min:1,max:12,step:1,v:3}],
 draw:(_,s)=>{const f=k=>(1-s.p)**(k-1)*s.p,L=[];for(let k=1;k<=12;k++)L.push([k,f(k),k===s.k?'pk':'e']);const g=bar(L,[.2,12.8],max(.45,s.p*1.14),{h:240,m:44});lab(g,[1,4,8,12].filter(v=>v!==s.k&&abs(v-s.k)>0).map(v=>[v,String(v)]));g.text([s.k,0],String(s.k),'a',[0,16]).text([s.k,f(s.k)],num(f(s.k),3),'a',[s.k===1?8:0,-11]);
  return{svg:g.out(),out:[[vb('第 k 次才成功','a'),num(f(s.k),3)],['k 次內成功',num(1-(1-s.p)**s.k,3)],['平均次數',num(1/s.p)]],say:'每一條都是前一條的 <b>'+num(1-s.p)+' 倍</b>。'}}},
tst:{name:'拒絕域',flat:1,h:240,seg:{k:'a',v:'5',o:[['5','α ＝ 0.05'],['1','α ＝ 0.01']]},ctl:[{k:'x',n:'觀察到的正面次數',min:0,max:20,step:1,v:14}],
 draw:(_,s)=>{const P=bn(20,.5),c=s.a==='1'?3:5,R=i=>i<=c||i>=20-c,x=s.x,g=bar(P.map((v,i)=>[i,v,R(i)?'pk':'e']),[-1,21],.23,{h:240,t:12,w:.4});lab(g,[[c-1,'≤ '+c,'a'],[21-c,'≥ '+(20-c),'a'],[10,'10']].filter(e=>abs(e[0]-x)>1.9));const y=P[x];g.add(`<path d="M${g.X(x).toFixed(1)} ${(g.Y(y)-4).toFixed(1)}l-7 -13h14z" class="hd f"/>`).text([x,0],String(x),'f',[0,16]);const q=P.slice(0,c+1).reduce((a,b)=>a+b);
  return{svg:g.out(),out:[['拒絕域',`≤ ${c} 或 ≥ ${20-c}`],[vb('一邊的機率','a'),num(q,4)],['結論',R(x)?'拒絕':'不拒絕']],say:R(x)?'很不容易發生，懷疑硬幣<b>不公正</b>。':'證據<b>不夠</b>，不能說硬幣不公正。'}}}
});}
