// 可以轉動的立體圖。每張圖 S：view 起始方向 [左右, 上下]（度），ctl 滑桿、seg 擇一按鈕、btn 按鈕、views(s) 另外的觀看方向，draw(g,s) 用 g 畫圖並回傳 {out:[[名稱,數值,公式]…],say}
// flat:1 是平面圖，不能轉動，draw(null,s) 要多回傳 svg 字串
// plain:1 是例題、題目的附圖，只能拖動，沒有按鈕。
// 坐標：x 向右、y 向後、z 向上。遮住的線段由程式判斷，自動改成虛線，不必自己指定。
const D2R=Math.PI/180,V={add:(a,b)=>a.map((x,i)=>x+b[i]),sub:(a,b)=>a.map((x,i)=>x-b[i]),mul:(a,k)=>a.map(x=>x*k),dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(...a),unit:a=>V.mul(a,1/Math.hypot(...a)),mid:(a,b)=>a.map((x,i)=>(x+b[i])/2),lerp:(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),ang:(a,b)=>Math.acos(Math.max(-1,Math.min(1,V.dot(a,b)/V.len(a)/V.len(b))))/D2R};
// 沿著方向 a 看過去的角度（看兩面角的真正大小）
const along=a=>{let u=V.unit(a);if(u[2]<0||(Math.abs(u[2])<1e-9&&u[1]>0))u=V.mul(u,-1);return[Math.atan2(u[1],u[0])/D2R,Math.asin(u[2])/D2R]};
function pen(cam,S){const W=360,H=S.h||270,[y,p]=cam.map(x=>x*D2R),k=S.k||60,o=S.o||[0,0,0],r=[-Math.sin(y),Math.cos(y),0],d=[Math.cos(p)*Math.cos(y),Math.cos(p)*Math.sin(y),Math.sin(p)],u=V.cross(d,r);
 const P=q=>{const v=V.sub(q,o);return[W/2+k*V.dot(v,r),H/2-k*V.dot(v,u)]},n=x=>x.toFixed(1),polys=[],segs=[],top=[],lbs=[];
 const inside=(pts,q)=>{let s=0;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],c=(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]);if(Math.abs(c)<1e-3*Math.hypot(b[0]-a[0],b[1]-a[1]))return false;const g=Math.sign(c);if(s&&g!==s)return false;s=g}return true};
 const blocked=q=>polys.some(f=>{if(!f.occ)return false;const nd=V.dot(f.n,d);if(Math.abs(nd)<.02)return false;return V.dot(f.n,V.sub(f.p[0],q))/nd>1e-3&&inside(f.s,P(q))});
 return{P,
 poly:(pts,c,occ=true)=>polys.push({p:pts,s:pts.map(P),c,occ,n:V.unit(V.cross(V.sub(pts[1],pts[0]),V.sub(pts[2],pts[0]))),z:pts.reduce((a,q)=>a+V.dot(q,d),0)/pts.length}),
 seg:(a,b,c='gl',id)=>segs.push({a,b,c,id}),
 // 向量：線段加箭頭，名稱標在箭頭外側
 vec:(a,b,c='v',t='',off)=>{if(V.len(V.sub(b,a))<1e-6)return;segs.push({a,b:V.lerp(a,b,.985),c:'ln '+c,id:0});const A=P(a),B=P(b),m=Math.hypot(B[0]-A[0],B[1]-A[1]),x=m?(B[0]-A[0])/m:0,y=m?(B[1]-A[1])/m:0,h=Math.min(12,m);if(m>3)top.push(`<path d="M${n(B[0])} ${n(B[1])}L${n(B[0]-h*x-5*y)} ${n(B[1]-h*y+5*x)}L${n(B[0]-h*x+5*y)} ${n(B[1]-h*y-5*x)}z" class="hd ${c}"/>`);if(t)lbs.push({q:b,t,c,v:1,off:off||[x*14,y*14||-12]})},
 // 點：名稱預設往圖中心的外側放；off 指定偏移（畫面方向，像素）
 pt:(q,t,c='',off)=>lbs.push({q,t,c,off,dot:1}),text:(q,t,c='',off=[0,0])=>lbs.push({q,t,c,off}),
 right:(q,a,b,s=.2,c='gl')=>{const A=V.mul(V.unit(a),s),B=V.mul(V.unit(b),s);top.push(`<path d="M${[V.add(q,A),V.add(V.add(q,A),B),V.add(q,B)].map(x=>P(x).map(n).join(' ')).join('L')}" class="${c} sq"/>`)},
 arc:(q,a,b,s,c,t)=>{const A=V.unit(a),w=V.ang(a,b)*D2R,B=V.sub(b,V.mul(A,V.dot(b,A)));if(V.len(B)<1e-6)return;const E=V.unit(B),at=(x,f=1)=>V.add(q,V.add(V.mul(A,s*f*Math.cos(x)),V.mul(E,s*f*Math.sin(x))));let h='';for(let i=0;i<=24;i++)h+=(i?'L':'M')+P(at(w*i/24)).map(n).join(' ');top.push(`<path d="${h}" class="ln ${c}"/>`);if(t){const L=P(at(w/2)),O=P(q),m=Math.hypot(L[0]-O[0],L[1]-O[1])||1;top.push(`<text x="${n(L[0]+(L[0]-O[0])/m*13)}" y="${n(L[1]+(L[1]-O[1])/m*13+5)}" text-anchor="middle" class="lb ${c}">${t}</text>`)}},
 out(){polys.sort((a,b)=>a.z-b.z);let g=polys.map(f=>`<polygon points="${f.s.map(q=>q.map(n).join(',')).join(' ')}" class="pl ${f.c}"/>`).join(''),hid='',vis='',hit='';
  const N=40,line=(a,b,c,x)=>{const[p1,p2]=[P(a),P(b)];return`<line x1="${n(p1[0])}" y1="${n(p1[1])}" x2="${n(p2[0])}" y2="${n(p2[1])}" class="${c}${x}"/>`};
  for(const s of segs){let i=0;while(i<N){const h=blocked(V.lerp(s.a,s.b,(i+.5)/N));let j=i+1;while(j<N&&blocked(V.lerp(s.a,s.b,(j+.5)/N))===h)j++;const l=line(V.lerp(s.a,s.b,i/N),V.lerp(s.a,s.b,j/N),s.c,h?' hid':'');h?hid+=l:vis+=l;i=j}if(s.id)hit+=line(s.a,s.b,'hit','').replace('<line',`<line data-e="${s.id}"`)}
  const dots=lbs.filter(l=>l.dot),c0=dots.length?[0,1].map(i=>dots.reduce((a,l)=>a+P(l.q)[i],0)/dots.length):[W/2,H/2];
  // 從某些方向看，幾個點會疊在一起：名稱合併成「A、D」
  const L2=[];for(const l of lbs){const q=P(l.q),m=l.dot&&l.t&&L2.find(x=>x.dot&&x.t&&Math.hypot(P(x.q)[0]-q[0],P(x.q)[1]-q[1])<7);if(m)m.t+='、'+l.t;else L2.push({...l})}
  const T=L2.map(l=>{const q=P(l.q);let f=l.off;if(!f){const a=q[0]-c0[0],b=q[1]-c0[1],m=Math.hypot(a,b)||1;f=m<6?[12,-8]:[a/m*15,b/m*15]}if(l.v){const w=x=>/[₁₂]/.test(x)?7:/[a-z]/.test(x)?10:x===' '?4:/[、]/.test(x)?14:15,C=[...l.t];let x=q[0]+f[0]-C.reduce((a,c)=>a+w(c),0)/2;const y=q[1]+f[1]+5,X=C.map(c=>{const m=x+w(c)/2;x+=w(c);return m});return`<text x="${X.map(n).join(' ')}" y="${n(y)}" text-anchor="middle" class="lb ${l.c}">${l.t}</text>`+C.map((c,i)=>/[a-jl-z]/.test(c)?`<path d="M${n(X[i]-5)} ${n(y-15)}h10m-3.5 -2.8l3.5 2.8l-3.5 2.8" class="va ${l.c}"/>`:'').join('')}return(l.dot?`<circle cx="${n(q[0])}" cy="${n(q[1])}" r="4" class="dkf"/>`:'')+(l.t?`<text x="${n(q[0]+f[0])}" y="${n(q[1]+f[1]+5)}" text-anchor="middle" class="${l.c?'lb '+l.c:'tx nm'}">${l.t}</text>`:'')}).join('');
  return g+hid+vis+top.join('')+T+hit}}}
const SPACE={},vecs=t=>String(t).replace(/\[([A-Za-z]{1,2})\]/g,(m,x)=>tex(`\\vec{${x}}`));
function mountSpace(el,key){const S=SPACE[key];if(!S)throw Error('沒有這張圖 '+key);if(S.flat)S.view=[0,0];const s={...S.init},id=k=>key+'-'+k,cam=[...S.view],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;(S.ctl||[]).forEach(c=>s[c.k]=c.v);if(S.seg)s[S.seg.k]=S.seg.v;
 el.classList.add('s3','cmp');if(S.plain)el.classList.add('plain');if(!S.ctl&&!S.seg&&!S.btn)el.classList.add('solo');
 el.innerHTML=`<div class="stage"><svg viewBox="0 0 360 ${S.h||270}" role="img" ${S.flat?'':'tabindex="0"'} aria-label="${S.name}${S.flat?'':'。左右拖動可以轉動，也可以用方向鍵'}"></svg><div class="vw"></div></div><div class="ctl">${S.seg?`<div class="seg" role="group">${S.seg.o.map(o=>`<button type="button" data-g="${o[0]}">${vecs(o[1])}</button>`).join('')}</div>`:''}${(S.ctl||[]).map(c=>`<div><label for="${id(c.k)}"><span>${vecs(c.n)}</span><b id="${id(c.k)}-n"></b><input type="range" id="${id(c.k)}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}"></label></div>`).join('')}${S.btn?`<div class="bts"><button type="button" class="play">${S.btn[0]}</button></div>`:''}</div><dl class="out rows"></dl><p class="say" aria-live="polite"></p>`;
 const q=x=>el.querySelector(x),svg=q('svg'),vw=q('.vw');let vh='',raf=0;
 const VS=()=>S.plain||S.flat?[]:[['轉回原位',S.view],['從上面看',[-90,89.9]],...(S.views?S.views(s):[['從正面看',[-90,0]]])];
 const paint=()=>{const g=S.flat?null:pen(cam,S),r=S.draw(g,s);svg.innerHTML=S.flat?r.svg:g.out();q('.out').innerHTML=(r.out||[]).map(a=>`<div><dt><b>${vecs(a[0])}</b>${a[2]?`<span>${tex(a[2])}</span>`:''}</dt><dd>${vecs(a[1])}</dd></div>`).join('');q('.out').hidden=!r.out?.length;q('.say').innerHTML=vecs(r.say||'');q('.say').hidden=!r.say;
  (S.ctl||[]).forEach(c=>{q('#'+id(c.k)).value=s[c.k];q('#'+id(c.k)+'-n').textContent=c.fmt?c.fmt(s[c.k]):s[c.k]+(c.u||'')});el.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===s[S.seg.k]));
  const v=VS().map(x=>x[0]).join();if(v!==vh){vh=v;vw.innerHTML=VS().map((x,i)=>`<button type="button" data-v="${i}">${x[0]}</button>`).join('')}};
 const fly=to=>{cancelAnimationFrame(raf);const a=[...cam],dy=((to[0]-a[0])%360+540)%360-180;if(calm){cam[0]=to[0];cam[1]=to[1];return paint()}const t0=performance.now(),f=t=>{const x=Math.min(1,Math.max(0,(t-t0)/650)),e=x*x*(3-2*x);cam[0]=a[0]+dy*e;cam[1]=a[1]+(to[1]-a[1])*e;paint();if(x<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 const turn=(dx,dy)=>{cancelAnimationFrame(raf);cam[0]-=dx;cam[1]=Math.max(-15,Math.min(89.9,cam[1]+dy));paint()};
 vw.onclick=e=>{const b=e.target.closest('button');if(b)fly(VS()[b.dataset.v][1])};
 if(S.flat){el.classList.add('flat');vw.remove()}let at=null,mv=0;svg.onpointerdown=e=>{at=[e.clientX,e.clientY];mv=0;if(e.pointerType==='mouse')svg.setPointerCapture(e.pointerId)};svg.onpointermove=e=>{if(!at||S.flat)return;const dx=e.clientX-at[0],dy=e.clientY-at[1];mv+=Math.abs(dx)+Math.abs(dy);if(mv<4)return;at=[e.clientX,e.clientY];turn(dx*.6,dy*.5)};svg.onpointercancel=()=>at=null;
 svg.onpointerup=e=>{if(at&&mv<6&&S.hit){const h=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.dataset?.e);if(h){S.hit(s,h.dataset.e);paint()}}at=null};
 svg.onkeydown=e=>{if(S.flat)return;const m={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(m){e.preventDefault();turn(...m)}};
 (S.ctl||[]).forEach(c=>q('#'+id(c.k)).addEventListener('input',e=>{s[c.k]=+e.target.value;paint()}));
 el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{s[S.seg.k]=b.dataset.g;if(S.on)S.on(s);paint()});if(S.btn)q('.play').onclick=()=>{S.btn[1](s);paint()};
 el.turnTo=(a,b)=>{cam[0]=a;cam[1]=b;paint()};paint()}
// ── 各單元共用：正立方體、長方體、例題附圖 pic、坐標軸 axes（右手系，x 朝向讀者左前方）、數字格式 ──
const deg=x=>(Math.abs(x-Math.round(x))<.05?Math.round(x):x.toFixed(1))+'°';
const CUBE={A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],E:[0,0,1],F:[1,0,1],G:[1,1,1],H:[0,1,1]},CE=['AB','BC','CD','DA','EF','FG','GH','HE','AE','BF','CG','DH'],CF=['ABCD','EFGH','ABFE','BCGF','CDHG','DAEH'];
const EG=(g,P,list,c='gl')=>list.split(' ').forEach(e=>g.seg(P[e[0]],P[e[1]],c)),PTS=(g,P,off={})=>{for(const k in P)g.pt(P[k],k,'',off[k])};
const boxP=(a,b,c)=>({A:[0,0,0],B:[a,0,0],C:[a,b,0],D:[0,b,0],E:[0,0,c],F:[a,0,c],G:[a,b,c],H:[0,b,c]}),BE='AB BC CD DA EF FG GH HE AE BF CG DH';
const pic=(name,k,h,o,draw,view=[-66,20])=>({name,k,h,o,view,plain:1,draw:g=>{draw(g);return{}}});
const O3=[0,0,0],axes=(g,L=3.4,neg=0)=>{[['x',[1,0,0]],['y',[0,1,0]],['z',[0,0,1]]].forEach(([n,u],i)=>{const e=V.mul(u,Array.isArray(L)?L[i]:L);g.seg(V.mul(u,-neg),e,'gl lt');const a=g.P(e),b=g.P(O3);if(Math.hypot(a[0]-b[0],a[1]-b[1])>16)g.text(e,n,'',[n==='x'?-8:n==='y'?10:-10,n==='x'?8:0])})},xyz=p=>`(${p.map(x=>(x<0?'−':'')+(Number.isInteger(x)?Math.abs(x):Math.abs(x).toFixed(2).replace(/\.?0+$/,''))).join(', ')})`,num=(x,n=2)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n).replace(/\.0+$/,''),vb=(n,c)=>`<span class="k${c}">${n}</span>`,VW=[28,20];
const inside=()=>[['從正面看',[0,0]]];
// ── 函數圖形共用：PL 建立坐標平面。x、y 是範圍，X(v)、Y(v) 換成畫面坐標；其他方法都回傳自己，可以一直接下去，最後 .out() 取出 svg ──
const PL=({x:[a,b],y:[c,d],w=360,h=250,l=16,r=16,t=18,m=18,eq=0})=>{if(eq){const u=Math.min((w-l-r)/(b-a),(h-t-m)/(d-c)),dx=(w-l-r-u*(b-a))/2,dy=(h-t-m-u*(d-c))/2;l+=dx;r+=dx;t+=dy;m+=dy}const X=v=>l+(v-a)/(b-a)*(w-l-r),Y=v=>h-m-(v-c)/(d-c)*(h-t-m),n=v=>(+v).toFixed(1),P=p=>`${n(X(p[0]))} ${n(Y(p[1]))}`;let s='';
 const T=(x,y,k,cl='',an='middle')=>`<text x="${n(x)}" y="${n(y)}" text-anchor="${an}" class="${cl?'lb '+cl:'tx'}" style="font-size:15px">${k}</text>`;
 const g={X,Y,out:()=>s,add:q=>{s+=q;return g},
 // 坐標軸；xs、ys 是刻度 [[值,文字]…]
 ax:(xs=[],ys=[],xl='x',yl='y')=>{const x0=X(Math.max(a,Math.min(b,0))),y0=Y(Math.max(c,Math.min(d,0)));if(c<=0&&d>=0)s+=`<path d="M${n(l-8)} ${n(y0)}H${n(w-r+6)}m-7 -4l7 4l-7 4" class="gl lt" style="fill:none"/>`+T(w-r+2,y0-9,xl);if(a<=0&&b>=0)s+=`<path d="M${n(x0)} ${n(h-m+8)}V${n(t-6)}m-4 7l4 -7l4 7" class="gl lt" style="fill:none"/>`+T(x0+13,Math.max(t+3,17),yl);
  for(const[v,k]of xs)s+=`<path d="M${n(X(v))} ${n(y0-3)}v6" class="gl lt"/>`+T(X(v),y0+18,k);for(const[v,k]of ys)s+=`<path d="M${n(x0-3)} ${n(Y(v))}h6" class="gl lt"/>`+T(x0-7,Y(v)+5,k,'','end');return g},
 grid:(dx=1,dy=dx)=>{let q='';for(let v=Math.ceil(a/dx)*dx;v<=b+1e-9;v+=dx)q+=`M${n(X(v))} ${n(Y(c))}V${n(Y(d))}`;for(let v=Math.ceil(c/dy)*dy;v<=d+1e-9;v+=dy)q+=`M${n(X(a))} ${n(Y(v))}H${n(X(b))}`;s+=`<path d="${q}" class="gl lt" style="opacity:.16"/>`;return g},
 // 曲線：超出上下範圍的部分不畫
 fn:(f,cl='a',x0=a,x1=b,st='')=>{const N=360,z=(d-c)*1e-6;let q='',on=0;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=f(x),ok=y>=c-z&&y<=d+z;if(ok){if(!on&&i){let u=x-(x1-x0)/N,v=x;for(let k=0;k<30;k++){const e=(u+v)/2,ye=f(e);ye>=c-z&&ye<=d+z?v=e:u=e}if(Math.abs(f(v)-y)<(d-c)*.5)q+='M'+P([v,f(v)])+'L'+P([x,y]);else q+='M'+P([x,y])}else q+=(on?'L':'M')+P([x,y])}else if(on){let u=x-(x1-x0)/N,v=x;for(let k=0;k<30;k++){const e=(u+v)/2,ye=f(e);ye>=c-z&&ye<=d+z?u=e:v=e}q+='L'+P([u,f(u)])}on=ok}s+=`<path d="${q}" class="ln ${cl}" style="fill:none;${st}"/>`;return g},
 seg:(p,q,cl='gl')=>{s+=`<path d="M${P(p)}L${P(q)}" class="${cl}" style="fill:none"/>`;return g},
 poly:(ps,cl='pl e')=>{s+=`<path d="M${ps.map(P).join('L')}z" class="${cl}"/>`;return g},
 // 函數和水平線（預設 x 軸）之間塗色
 area:(f,x0,x1,cl='pl e',y0=0)=>{let q='';for(let i=0;i<=80;i++){const x=x0+(x1-x0)*i/80;q+='L'+P([x,Math.max(c,Math.min(d,f(x)))])}s+=`<path d="M${P([x0,y0])}${q}L${P([x1,y0])}z" class="${cl}"/>`;return g},
 pt:(p,k='',cl='',o=[0,-10],an='middle')=>{s+=`<circle cx="${n(X(p[0]))}" cy="${n(Y(p[1]))}" r="4.5" class="${cl?'hd '+cl:'dkf'}"/>`+(k?T(X(p[0])+o[0],Y(p[1])+o[1]+5,k,cl,an):'');return g},
 hole:(p,cl='a')=>{s+=`<circle cx="${n(X(p[0]))}" cy="${n(Y(p[1]))}" r="4.5" class="ln ${cl}" style="fill:var(--sun);stroke-width:2.2"/>`;return g},
 text:(p,k,cl='',o=[0,0],an='middle')=>{s+=T(X(p[0])+o[0],Y(p[1])+o[1]+5,k,cl,an);return g},
 vec:(p,q,cl='v',k='',o=[0,-12])=>{const A=[X(p[0]),Y(p[1])],B=[X(q[0]),Y(q[1])],L=Math.hypot(B[0]-A[0],B[1]-A[1]);if(L<2)return g;const x=(B[0]-A[0])/L,y=(B[1]-A[1])/L,H=Math.min(12,L);s+=`<path d="M${n(A[0])} ${n(A[1])}L${n(B[0]-6*x)} ${n(B[1]-6*y)}" class="ln ${cl}"/><path d="M${n(B[0])} ${n(B[1])}L${n(B[0]-H*x-5*y)} ${n(B[1]-H*y+5*x)}L${n(B[0]-H*x+5*y)} ${n(B[1]-H*y-5*x)}z" class="hd ${cl}"/>`+(k?T((A[0]+B[0])/2+o[0],(A[1]+B[1])/2+o[1]+5,k,cl):'');return g},
 // 弧：圓心 p、半徑 R（畫面像素）、從 t0 到 t1（弧度，逆時針為正）
 arc:(p,R,t0,t1,cl='f',k='',dR=14)=>{const x=X(p[0]),y=Y(p[1]),at=u=>[x+R*Math.cos(u),y-R*Math.sin(u)],N=Math.max(2,Math.ceil(Math.abs(t1-t0)*14));let q='';for(let i=0;i<=N;i++)q+=(i?'L':'M')+at(t0+(t1-t0)*i/N).map(n).join(' ');const e=(t0+t1)/2;s+=`<path d="${q}" class="ln ${cl}" style="fill:none"/>`+(k?T(x+(R+dR)*Math.cos(e),y-(R+dR)*Math.sin(e)+5,k,cl):'');return g},
 sector:(p,R,t0,t1,cl='pl e')=>{const x=X(p[0]),y=Y(p[1]),N=Math.max(2,Math.ceil(Math.abs(t1-t0)*14));let q=`M${n(x)} ${n(y)}`;for(let i=0;i<=N;i++){const u=t0+(t1-t0)*i/N;q+=`L${n(x+R*Math.cos(u))} ${n(y-R*Math.sin(u))}`}s+=`<path d="${q}z" class="${cl}"/>`;return g},
 circ:(p,R,cl='gl lt')=>{s+=`<circle cx="${n(X(p[0]))}" cy="${n(Y(p[1]))}" r="${n(R)}" class="${cl}" style="fill:none"/>`;return g}};return g};
// n/d 個 π 的寫法；常見的特殊角數值寫成根號
const gcdN=(a,b)=>b?gcdN(b,a%b):Math.abs(a),piS=(n,d=1)=>{if(!n)return'0';const g=gcdN(n,d),p=n/g,q=d/g;return(p<0?'−':'')+(Math.abs(p)===1?'':Math.abs(p))+'π'+(q>1?'/'+q:'')},frS=(n,d)=>{const g=gcdN(n,d)*(d<0?-1:1);return(n/g<0?'−':'')+Math.abs(n/g)+(d/g>1?'/'+d/g:'')},
 rtS=(v,k=3)=>{const T=[[0,'0'],[.5,'1/2'],[Math.SQRT1_2,'√2/2'],[Math.sqrt(3)/2,'√3/2'],[1,'1'],[(Math.sqrt(6)-Math.SQRT2)/4,'(√6 − √2)/4'],[(Math.sqrt(6)+Math.SQRT2)/4,'(√6 + √2)/4'],[Math.sqrt(3),'√3'],[Math.sqrt(3)/3,'√3/3'],[2-Math.sqrt(3),'2 − √3'],[2+Math.sqrt(3),'2 + √3']].find(q=>Math.abs(Math.abs(v)-q[0])<1e-9);return T?(v<-1e-9?/ [+−] /.test(T[1])&&T[1][0]!=='('?`−(${T[1]})`:'−'+T[1]:T[1]):num(v,k)};
