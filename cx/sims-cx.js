// 選修數學甲（下） 第 2 章 複數與多項式方程式（都是平面圖）
{const num=(v,n=2)=>(+v.toFixed(n)<0?'−':'')+String(+Math.abs(v).toFixed(n)),fig=(name,h,f)=>({name,h,flat:1,plain:1,draw:()=>({svg:f()})}),
 {cos,sin,sqrt,PI,abs,hypot:H}=Math,D=PI/180,mul=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]],pw=(z,n)=>{let r=[1,0];while(n--)r=mul(r,z);return r},pol=(r,t)=>[r*cos(t*D),r*sin(t*D)],
 cs=([a,b],n=2)=>{a=+a.toFixed(n);b=+b.toFixed(n);if(!b)return num(a,n);const q=abs(b)===1?'':num(abs(b),n);return a?`${num(a,n)} ${b<0?'−':'+'} ${q}i`:`${b<0?'−':''}${q}i`},
 // 複數平面
 cp=(R,h,o={})=>PL({x:[R[0],R[1]],y:[R[2],R[3]],h,l:14,r:14,t:12,m:10,eq:1,...o}),
 // 單位長度換成像素
 px=(g,r)=>g.X(r)-g.X(0),out=(p,k=13)=>{const l=H(...p)||1;return[p[0]/l*k,-p[1]/l*k]};
Object.assign(SPACE,{
ipw:{name:'每乘一次 i，轉 90°',flat:1,h:240,ctl:[{k:'n',n:'次數 n',min:0,max:12,step:1,v:3}],
 draw:(_,s)=>{const g=cp([-1.7,1.7,-1.5,1.5],240);g.ax([],[],'實','虛').circ([0,0],px(g,1));const L=['1','i','−1','−i'],P=[[1,0],[0,1],[-1,0],[0,-1]],m=s.n%4,F=[[15,-12],[15,-10],[-17,-12],[18,10]];P.forEach((p,i)=>{if(i!==m)g.pt(p,L[i],'',F[i])});if(s.n)g.arc([0,0],28,(m||4)*PI/2-PI/2,(m||4)*PI/2,'f');g.vec([0,0],P[m],'a').text(P[m],L[m],'a',F[m]);
  return{svg:g.out(),out:[[vb(`i 的 ${s.n} 次方`,'a'),L[m]],['除以 4 的餘數',m]],say:s.n?'每多乘一個 i，就<b>逆時針轉 90°</b>。':'0 次方是 1。'}}},
cad:{name:'相加和相減',flat:1,h:262,ctl:[{k:'a',n:'w 的實部',min:-3,max:3,step:1,v:3},{k:'b',n:'w 的虛部',min:-2,max:3,step:1,v:1}],
 draw:(_,s)=>{const z=[1,2],w=[s.a,s.b],p=[1+s.a,2+s.b],q=[1-s.a,2-s.b],g=cp([-4.6,5.4,-2.7,5.6],262);g.grid().ax([],[],'實','虛');g.seg(z,p,'gl dash').seg(w,p,'gl dash').vec([0,0],z,'x').vec([0,0],w,'v').vec([0,0],p,'a');if(H(...w))g.seg(w,z,'ln f dash');g.text(z,'z','x',[-11,-8]);if(H(...w))g.text(w,'w','v',[s.a<0?-13:12,s.b<0?12:4]);if(H(...p))g.text(p,'z+w','a',[p[0]>3?0:20,-13]);
  return{svg:g.out(),out:[[vb('z + w','a'),cs(p)],[vb('z − w','f'),cs(q)],[vb('兩點的距離','f'),num(H(...q))]],say:'和向量一樣，z + w 是平行四邊形的<b>對角線</b>。'}}},
mxz:fig('到原點最遠、最近',220,()=>{const g=cp([-1,6.4,-.8,6.4],220);g.ax([],[],'實','虛').circ([3,4],px(g,2),'ln v');return g.seg([0,0],[4.2,5.6],'ln gl dash').seg([3,4],[4.2,5.6],'ln a').seg([0,0],[1.8,2.4],'ln x').pt([3,4],'','v').text([3,4],'3+4i','v',[27,6]).pt([1.8,2.4],'近','x',[-16,-4]).pt([4.2,5.6],'遠','a',[17,-6]).pt([0,0],'').text([.9,1.2],'3','x',[12,8]).text([3.6,4.8],'2','a',[-11,-6]).out()}),
cjg:{name:'上下翻一面',flat:1,h:262,ctl:[{k:'a',n:'實部 a',min:-4,max:4,step:1,v:3},{k:'b',n:'虛部 b',min:-3,max:3,step:1,v:2}],
 draw:(_,s)=>{const z=[s.a,s.b],w=[s.a,-s.b],g=cp([-5.4,5.4,-4,4],262);g.grid().ax([],[],'實','虛');if(s.b)g.seg(z,w,'gl dash');g.vec([0,0],w,'v').vec([0,0],z,'a');const o=s.a<0?-15:15;s.b?g.pt(z,'z','a',[o,s.b>0?-6:6]).pt(w,'z̄','v',[o,s.b>0?6:-6]):g.pt(z,'z ＝ z̄','a',[0,-14]);
  return{svg:g.out(),out:[[vb('z','a'),cs(z)],[vb('z̄','v'),cs(w)],['z + z̄',num(2*s.a)],['z × z̄',num(s.a**2+s.b**2)]],say:s.b?'相加和相乘，都變成<b>實數</b>。':'實數的共軛，就是自己。'}}},
qdr:{name:'x² − 4x + k ＝ 0 的兩個根',flat:1,h:250,ctl:[{k:'k',n:'k',min:0,max:8,step:.5,v:2}],
 draw:(_,s)=>{const d=4-s.k,q=sqrt(abs(d)),P=d>=0?[[2+q,0],[2-q,0]]:[[2,q],[2,-q]],g=cp([-1,5,-2.6,2.6],250);g.grid().ax([[1,''],[2,'2'],[3,''],[4,'']].filter(e=>e[1]&&s.k<4),[],'實','虛');g.seg([0,0],[4,0],'ln x dash').seg([2,-2],[2,2],'ln v dash');for(const p of P)g.pt(p,'','a');
  return{svg:g.out(),out:[['判別式',num(16-4*s.k)],[vb('兩個根','a'),d>0?`${num(2+q)}、${num(2-q)}`:d<0?`2 ± ${q===1?'':num(q)}i`:'2（重根）']],say:d>0?'兩個根在<b>實軸</b>上，慢慢靠近。':d<0?'兩個根上下分開，互為<b>共軛</b>。':'兩個根碰在一起，是<b>重根</b>。'}}},
cub:{name:'y ＝ x³ − 3x + k',flat:1,h:262,ctl:[{k:'k',n:'k',min:-4,max:4,step:1,v:1}],
 draw:(_,s)=>{const f=x=>x**3-3*x+s.k,g=PL({x:[-3.2,3.2],y:[-6.6,6.6],h:262,l:40,r:40,t:12,m:10});g.ax([],[]);g.fn(f,'v');const rs=[];for(let i=0;i<6400;i++){const x=-3.2+i/1000+.0005,y=x+.001;if(f(x)*f(y)<0)rs.push(x+.0005)}const w=abs(s.k)===2?[Math.sign(s.k)]:[];for(const r of rs)g.pt([r,0],'','a');for(const r of w)g.pt([r,0],'','f');const n=abs(s.k)<=2?3:1;
  return{svg:g.out(),out:[[vb('實根','a'),w.length?'3 個（有重根）':n+' 個'],['虛根',3-n+' 個'],['全部','3 個']],say:n===1?'只有一個交點，另外兩個是<b>虛根</b>。':w.length?'碰到 x 軸的地方是重根，要算<b>兩個</b>。':'三個根都是實根。'}}},
plr:{name:'長度和角度',flat:1,h:262,ctl:[{k:'r',n:'長度 r',min:1,max:4,step:1,v:4},{k:'t',n:'角度 θ',min:0,max:345,step:15,v:60,u:'°'}],
 draw:(_,s)=>{const p=pol(s.r,s.t),g=cp([-5,5,-4.6,4.6],262);g.ax([],[],'實','虛').circ([0,0],px(g,s.r));g.seg([0,0],[p[0],0],'ln x').seg([p[0],0],p,'ln f').vec([0,0],p,'a');if(s.t)g.arc([0,0],Math.min(20,px(g,s.r)*.5),0,s.t*D,'v');g.text(p,'z','a',out(p));
  return{svg:g.out(),out:[[vb('實部 r cos θ','x'),num(p[0])],[vb('虛部 r sin θ','f'),num(p[1])]],say:'知道<b>長度</b>和<b>角度</b>，就能找到這個點。'}}},
mul:{name:"乘以一個複數",flat:1,h:276,ctl:[{k:'r',n:'長度 r',min:.5,max:2,step:.5,v:1.5},{k:'t',n:'角度 θ',min:0,max:180,step:15,v:60,u:'°'}],
 draw:(_,s)=>{const w=pol(s.r,s.t),A=[2,0],B=[2,1],p=mul(A,w),q=mul(B,w),g=cp([-5.4,5.4,-2.6,5.7],276,{t:8,m:8});g.ax([],[],'實','虛');g.poly([[0,0],A,B],'pl n').seg([0,0],B,'ln gl').seg([0,0],A,'ln gl').seg(A,B,'ln gl');g.poly([[0,0],p,q],'pl e').seg([0,0],p,'ln v').seg(p,q,'ln v').vec([0,0],q,'a');if(s.t)g.arc([0,0],24,0,s.t*D,'f');if(H(q[0]-2,q[1]-1)>.9)g.text(B,'z','',[11,-6]);g.text(q,'zw','a',out(q,16));
  return{svg:g.out(),out:[[vb('轉了','f'),s.t+'°'],[vb('長度變成','a'),num(s.r)+' 倍']],say:s.r===1?'長度是 1，只有<b>旋轉</b>。':s.t?'先<b>旋轉</b>，再<b>伸縮</b>，形狀不變。':'角度是 0°，只有<b>伸縮</b>。'}}},
rab:fig('繞 A 轉 90°',200,()=>{const g=cp([-1.4,5,-.8,4.7],200);g.grid().ax([],[],'實','虛');return g.seg([1,1],[4,2],'ln v').seg([1,1],[0,4],'ln a').add('').arc([1,1],20,Math.atan2(1,3),Math.atan2(3,-1),'f').pt([1,1],'A','',[-3,15]).pt([4,2],'B','v',[14,0]).pt([0,4],'C','a',[-14,-2]).out()}),
dmv:{name:'一直乘下去',flat:1,h:270,seg:{k:'m',v:'a',o:[['a','長度 1'],['b','長度 1.1']]},ctl:[{k:'t',n:'角度 θ',min:15,max:90,step:15,v:45,u:'°'},{k:'n',n:'次數 n',min:1,max:12,step:1,v:5}],
 draw:(_,s)=>{const r=s.m==='a'?1:1.1,M=s.m==='a'?1.45:3.4,g=cp([-M,M,-M,M],270,{t:8,m:8}),P=[];g.ax([],[],'實','虛').circ([0,0],px(g,1));for(let i=1;i<=s.n;i++)P.push(pol(r**i,s.t*i));P.forEach((p,i)=>{if(i<s.n-1)g.seg([0,0],p,'gl lt').pt(p,'','v')});const p=P[s.n-1];g.vec([0,0],p,'a').text(p,`z${String(s.n).replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c])}`,'a',out(p,17));const a=s.t*s.n;
  return{svg:g.out(),out:[[vb('角度','a'),`${s.t}° × ${s.n} ＝ ${a}°`],['主輻角',a%360+'°'],[vb('長度','v'),num(r**s.n)]],say:s.n===1?'這是 z。':r===1?'長度是 1，所以一直在<b>圓</b>上轉。':'每次都<b>轉同樣的角度</b>，也越來越長。'}}},
rts:{name:'1 的 n 次方根',flat:1,h:262,ctl:[{k:'n',n:'n',min:2,max:8,step:1,v:5},{k:'k',n:'第 k 個',min:0,max:7,step:1,v:1}],
 draw:(_,s)=>{const n=s.n,k=s.k%n,g=cp([-1.6,1.6,-1.4,1.4],262),P=[...Array(n)].map((_,i)=>pol(1,360*i/n));g.ax([],[],'實','虛').circ([0,0],px(g,1));if(n>2)g.poly(P,'pl e');P.forEach((p,i)=>{g.seg(p,P[(i+1)%n],'ln v')});P.forEach((p,i)=>{if(i!==k)g.pt(p,'','v')});g.vec([0,0],P[k],'a');if(k)g.arc([0,0],24,0,2*PI*k/n,'f');g.text([1,0],'1','',[14,13]);
  return{svg:g.out(),out:[['圖形',n===2?'兩個端點':`正 ${n} 邊形`],['每次轉',num(360/n)+'°'],[vb('這個根的角度','a'),num(360*k/n)+'°']],say:'第一個根一定是 <b>1</b>，其他的把圓周等分。'}}},
rt8:fig('8i 的立方根',210,()=>{const g=cp([-2.9,2.9,-2.6,2.6],210),P=[30,150,270].map(t=>pol(2,t));g.ax([],[],'實','虛').circ([0,0],px(g,2)).poly(P,'pl e');for(const p of P)g.vec([0,0],p,'v');return g.arc([0,0],22,0,30*D,'a').text([0,0],'30°','a',[42,-9]).text(P[0],'√3+i','v',[24,-10]).text(P[1],'−√3+i','v',[-28,-10]).text(P[2],'−2i','v',[20,7]).out()})
});}
