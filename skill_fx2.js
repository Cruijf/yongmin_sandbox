// skill_fx2.js — 스킬 이펙트 모티프. 각 모티프 M.x(K)는 '타격 순간'에 resolve되는 Promise를 돌려준다.
// K: {S, a(시전), t(대상), c(팔레트), o(옵션), A/T(위치), d(시전→대상 방향), z(보스 배율), field/ts(전체기 대상), n(연타 번째)}
(()=>{'use strict';
const X=SKFX,{M,run,shp,OPQ,PAL,RB,dash,moon}=X,{H,EZ}=BTL,R=Math.random,rr=(a,b)=>a+R()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
const B=()=>BFX._,gl=(K,fa,fn,sh)=>(K.dk||OPQ.has(sh))?fn:fa,ad=K=>K.dk?0:1,TS=K=>K.field?K.ts:[K.t];
// ---- 보조 ----
function crack(K,x,y,b=1,glow){const{S}=K,L=[];for(let i=0;i<4;i++){let px=x,py=y,an=(i<2?0:Math.PI)+rr(-.5,.5);const pts=[[px,py]];
 for(let j=0;j<5;j++){px+=Math.cos(an)*rr(3,6)*b;py+=Math.sin(an)*rr(.4,1.2)*b;an+=rr(-.6,.6);pts.push([px,py])}L.push(pts)}
 return run(S,800,(fa,fn,p)=>{const q=Math.min(1,p*4);fn.globalAlpha=p>.6?1-(p-.6)/.4:1;for(const pts of L){const m=Math.max(1,Math.round((pts.length-1)*q));
  for(let j=0;j<m;j++){H.line(fn,pts[j][0],pts[j][1],pts[j+1][0],pts[j+1][1],'#1a1008');if(glow)H.px(fa,pts[j][0],pts[j][1]-1,glow)}}fn.globalAlpha=1})}
function spikes(K,x,y,b=1){const{S,c}=K,P=[...Array(5)].map((_,i)=>({x:x+(i-2)*5*b+rr(-1,1),h:rr(7,12)*b,dl:i*.05}));
 return run(S,650,(fa,fn,p)=>{for(const s of P){const e=cl((p-s.dl)/.25,0,1),h=s.h*EZ.back(e)*(p>.7?1-(p-.7)/.3:1);for(let yy=0;yy<h;yy++){const w=Math.round((1-yy/h)*2.2);fn.fillStyle=yy>h*.75?c[0]:c[2];fn.fillRect(Math.round(s.x-w),Math.round(y-yy),w*2+1,1)}}})}
function dust(K,x,y,n=8,b=1){for(let i=0;i<n;i++)K.S.emit({x:x+rr(-8,8)*b,y,vx:rr(-1.4,1.4),vy:-rr(.8,2.4),ay:.15,life:500,cols:['#8a6a4a','#5a4030'],sz:2,add:0})}
function splash(K,x,y){for(let i=0;i<10;i++)K.S.emit({x,y,vx:rr(-1.6,1.6),vy:-rr(.5,2),ay:.16,life:rr(350,600),cols:K.c.slice(2,5),sz:2,add:0})}
function fist(K,x,y,b){const{S,c}=K;B().ringFx(S,x,y,12*b,[c[0],c[1],c[2]],240,.8,b>1.2?2:1);B().burst(S,x,y,10*b|0,c.slice(0,4),3*b,{add:ad(K)});
 run(S,240,(fa,fn,p)=>{const q=EZ.out(p);for(let i=0;i<10;i++){const an=i/10*TAU+.3,r0=3+q*12*b,r1=r0+(i%2?4:7)*b*(1-p);H.line(fa,x+Math.cos(an)*r0,y+Math.sin(an)*r0*.8,x+Math.cos(an)*r1,y+Math.sin(an)*r1*.8,i%2?c[1]:c[0])}})}
// ---- 기본 ----
M.burst=K=>{const{S,c,T}=K;B().burst(S,T.x,T.y,24*K.z|0,c.slice(0,4),3.5,{add:ad(K)});B().ringFx(S,T.x,T.y,18*K.z,[c[0],c[1],c[2]],260,.6,2);return S.wait(40)};
// ---- 접촉기 ----
M.tackle=async K=>{const{S,c,o,a}=K;if(o.aura)a.aura=c[2];if(o.sq&&!K.n){await S.tw(a,{sx:1.35,sy:.65},120,'out')}
 await dash(K,o.big?110:140);const T=S.at(K.t),z=K.z*(o.big?1.6:1);S.tw(a,{sx:.78,sy:1.18},60,'out').then(()=>S.tw(a,{sx:1,sy:1},180,'back'));
 if(o.big){S.flash('#ffffff',140,.6);S.hit(110)}S.shake(o.big?7:3);
 B().ringFx(S,T.x,T.y,14*z,[c[0],c[1],c[2]],280,.7,o.big?2:1);if(o.big)S.wait(70).then(()=>B().ringFx(S,T.x,T.y,24*z,[c[1],c[2],c[3]],320,.7,1));
 B().burst(S,T.x,T.y,12*z|0,c.slice(0,4),3*z,{a:K.d>0?0:Math.PI,spread:.9,add:ad(K)});if(o.metal)B().star(S,T.x,T.y,14,'#ffffff',200);
 if(o.aura)S.wait(300).then(()=>{if(a.aura===c[2])a.aura=null});return S.wait(30)};
function xs(K,b){const{S,c,t}=K,T=S.at(t),L=Math.max(14,T.h*1.1)*b;S.hit(60);
 return run(S,360,(fa,fn,p)=>{for(const[i,s0]of[[0,0],[1,.22]]){const q=cl((p-s0)/.3,0,1);if(q<=0)continue;const d=i?1:-1,x0=T.x-L*d,y0=T.y-L,x1=lerp(x0,T.x+L*d,EZ.out(q)),y1=lerp(y0,T.y+L,EZ.out(q)),w=p>.7?Math.max(1,Math.round(5*(1-(p-.7)/.3))):5;
  H.line(fa,x0,y0,x1,y1,c[3],w+2);H.line(fa,x0,y0,x1,y1,c[1],Math.max(1,w-1));H.line(fa,x0,y0,x1,y1,c[0],1)}},null,.45)}
function spin(K){const{S,c,t}=K,T=S.at(t),r=Math.max(12,T.w*.8)*K.z;
 return run(S,300,(fa,fn,p)=>{const q=EZ.out(Math.min(1,p*1.6)),fd=p>.6?1-(p-.6)/.4:1,N=48,m=N*q;for(let i=0;i<m;i++){const an=i/N*TAU*(K.d>0?1:-1)-1.5,f=i/m;H.px(fa,T.x+Math.cos(an)*r,T.y+Math.sin(an)*r*.45,f>.8?c[0]:f>.4?c[1]:c[3],fd>.5&&f>.6?2:1)}},null,.4)}
M.slash=async K=>{const{S,c,o,t}=K;await dash(K);const big=(o.big?1.4:1)*K.z;if(o.x)return xs(K,big);if(o.spin)return spin(K);
 const cols=[c[3],c[1],c[0]],n=o.n||1;for(let i=0;i<n;i++){const dir=(K.n+i)%2?-1:1;B().slashArc(S,t,dir,cols,o.cres?260:190,o.cres?big*1.5:big);
  if(o.cres){const T=S.at(t);B().burst(S,T.x,T.y,10,c.slice(0,3),3,{a:dir>0?.5:2.6,spread:1})}await S.wait(i<n-1?90:70)}};
M.claw=async K=>{const{S,c,o,t}=K;await dash(K);const T=S.at(t),n=o.n||3,L=Math.max(12,T.h*.85)*(o.big?1.35:1)*K.z,sd=K.n%2?-1:1;S.hit(o.big?90:50);
 return run(S,320,(fa,fn,p)=>{const g=K.dk?fn:fa,q=EZ.out(cl(p*2.4,0,1)),fd=p>.55?1-(p-.55)/.45:1,w=Math.max(1,Math.round((o.big?3:2)*fd));
  for(let i=0;i<n;i++){const of=(i-(n-1)/2)*4.5*K.z,x0=T.x-sd*L*.45+of,y0=T.y-L*.5,x1=T.x+sd*L*.45+of,y1=T.y+L*.5,xe=lerp(x0,x1,q),ye=lerp(y0,y1,q);
   H.line(g,x0,y0,xe,ye,c[3],w+1);H.line(g,x0,y0,xe,ye,c[1],w);H.line(g,lerp(x0,xe,.3),lerp(y0,ye,.3),xe,ye,c[0])}},
  p=>{if(p<.4&&R()<.6)S.emit({x:T.x+rr(-6,6),y:T.y+rr(-6,6),vx:sd*rr(.5,2),vy:rr(.5,2),ay:.1,life:300,cols:c.slice(1,4),ln:1.5,add:ad(K)})},.3)};
M.bite=async K=>{const{S,c,o,t}=K;await dash(K);const T=S.at(t),r=Math.max(9,T.w*.6)*(o.big?1.35:1)*K.z,fc=o.k==='fire'?PAL.불꽃:o.k==='ice'?PAL.얼음:o.k==='psn'?PAL.독:null;let dn=0;
 return run(S,360,(fa,fn,p)=>{const q=EZ.in(cl(p/.4,0,1)),gap=r*.9*(1-q)+1,fd=p>.75?(1-p)/.25:1;if(fd<=0)return;fn.globalAlpha=fa.globalAlpha=fd;
  for(const s of[-1,1]){const yb=T.y+s*gap;for(let k=-3;k<=3;k++){const x=T.x+k*r/3.6,cv=(1-(k/3.5)**2)*3*s,ln=(k%2?3:4.5)*K.z*(o.big?1.3:1);
   H.line(fn,x-r/7,yb+cv,x+r/7,yb+cv,'#30202a',2);H.line(fn,x-1,yb+cv,x,yb+cv-s*ln,'#ffffff');H.line(fn,x+1,yb+cv,x,yb+cv-s*ln,'#d8d8e0');if(fc&&(S.clock/70|0)%2)H.px(fa,x,yb+cv-s*ln,fc[2],2)}}
  fn.globalAlpha=fa.globalAlpha=1},
  p=>{if(p>=.4&&!dn){dn=1;S.hit(o.big?100:60);S.shake(o.big?5:3);B().burst(S,T.x,T.y,14,(fc||c).slice(0,4),3,{add:1});B().star(S,T.x,T.y,10,'#ffffff');
   if(o.gulp){t.al=0;S.wait(320).then(()=>S.tw(t,{al:1},160))}}},()=>dn)};
M.thrust=async K=>{const{S,c,o,t}=K;await dash(K);const T=S.at(t),n=o.n||1,L=(o.long?30:o.short?14:22)*K.z*(o.big?1.3:1),dur=150+n*70;let hit=0;
 return run(S,dur,(fa,fn,p)=>{const g=K.dk?fn:fa;for(let i=0;i<n;i++){const q=cl((p*(n+1)-i)/1.6,0,1);if(q<=0||q>=1)continue;const y=T.y+(n>1?(i-(n-1)/2)*4:0),xs=T.x-K.d*L,xe=lerp(xs,T.x+K.d*L*.55,EZ.out(Math.min(1,q*1.8))),f=q>.55?1-(q-.55)/.45:1;
   H.line(g,xs,y,xe,y,c[3],Math.max(1,Math.round((o.big?4:3)*f)));H.line(g,lerp(xs,xe,.4),y,xe,y,c[1],Math.max(1,Math.round(2*f)));H.px(g,xe,y,c[0],2)}},
  p=>{if(p>.25)hit=1;if(R()<.5)S.emit({x:T.x+K.d*T.w*.4,y:T.y+rr(-3,3),vx:K.d*rr(1.5,3.5),vy:rr(-.6,.6),ay:0,life:200,cols:c.slice(0,3),ln:2,add:ad(K)})},()=>hit)};
M.punch=async K=>{const{S,o,t,a}=K;await dash(K);const n=o.n||1,b=(o.big?1.5:1)*K.z;
 for(let i=0;i<n;i++){const T=S.at(t),jx=n>1?rr(-5,5):0,jy=n>1?rr(-6,6):0;if(n>1)S.tw(a,{sx:.85},35).then(()=>S.tw(a,{sx:1},45));
  S.hit(o.big?100:n>1?25:50);S.shake(o.big?6:2.5);fist(K,T.x+jx,T.y+jy,b);if(o.deb)dust(K,T.x,T.y,8);if(i<n-1)await S.wait(70)}return S.wait(40)};
M.smash=async K=>{const{S,c,o,a,t}=K;await dash(K);const oy=a.oy,b=(o.big?1.4:1)*K.z;
 await S.tw(a,{oy:oy-14*b,sy:1.15},150,'out');await S.tw(a,{oy:oy+2,sy:.82},70,'in');S.tw(a,{oy,sy:1},160,'back');
 const T=S.at(t);S.shake(o.big?8:5);S.hit(o.big?120:70);S.tw(t,{sy:.78},50).then(()=>S.tw(t,{sy:1},220,'back'));
 run(S,260,(fa,fn,p)=>{const w=Math.max(1,Math.round(4*(1-p)*b));H.line(fa,T.x,T.top-18*b,T.x,T.feet,c[1],w);H.line(fa,T.x,T.top-18*b,T.x,T.feet,c[0],1)});
 B().ringFx(S,T.fx,t.hy,16*b,[c[0],c[2],c[3]],320,.3,2);crack(K,T.fx,t.hy,b,o.glow?c[2]:null);dust(K,T.fx,t.hy,10*b|0,b);return S.wait(30)};
M.dive=async K=>{const{S,c,o,a,t,v}=K,k=o.k||'sky',f=B().frontOf(S,a,t,2),kk=a.big>1?.25:1;a.ghC=c[2];if(o.aura)a.aura=c[2];
 if(k==='sky'){await S.tw(a,{oy:-S.H},200,'in');a.ox=f.dx*kk;await S.tw(a,{oy:f.dy*kk},140,'in')}
 else if(k==='leap'){const x0=a.ox,y0=a.oy;await S.fx(320,null,p=>{a.ox=lerp(x0,f.dx*kk,p);a.oy=lerp(y0,f.dy*kk,p)-Math.sin(Math.PI*p)*30})}
 else{const A=S.at(a);B().ringFx(S,A.fx,a.hy,12,c,240,.3);if(k==='ground')dust(K,A.fx,a.hy,10);await S.tw(a,{al:0,sy:k==='ground'?.4:1},160,'in');a.ox=f.dx*kk;a.oy=f.dy*kk;const T=S.at(t);
  if(k==='ground'){for(let i=0;i<14;i++)S.emit({x:T.fx+rr(-6,6),y:t.hy,vx:rr(-1.2,1.2),vy:-rr(1.5,3),ay:.18,life:550,cols:['#e0c890','#a07840'],sz:2,add:0})}
  else run(S,320,(fa,fn,p)=>H.disc(fn,T.fx,t.hy,10*Math.sin(Math.PI*p),3*Math.sin(Math.PI*p),'#100818'));await S.tw(a,{al:1,sy:1},110,'out')}
 v.dashed=1;v.tgt=t;const T=S.at(t);S.shake(o.big?7:4);S.hit(o.big?110:70);B().ringFx(S,T.fx,t.hy,(o.big?22:14)*K.z,[c[0],c[1],c[2]],300,.35,2);B().burst(S,T.x,T.y,16,c.slice(0,4),3.5,{add:ad(K)});
 if(o.big){S.flash('#ffffff',120,.5);S.tw(t,{sy:.75},60).then(()=>S.tw(t,{sy:1},240,'back'))}S.wait(250).then(()=>{if(a.aura===c[2])a.aura=null});return S.wait(30)};
// ---- 원거리 ----
M.proj=K=>{const{S,c,o,A,T}=K,n=o.n||1,sh=o.sh||'orb',z=(o.z||1)*K.z,ms=K.k(o.ms||320),gap=o.gap||70,spr=o.spr||0,arc=(o.arc??(OPQ.has(sh)?14:4))*(K.n%2?-1:1),gd=o.gnd;
 const x0=A.x+K.d*A.w*.35,y0=gd?K.a.hy-3:A.y-2,tx=T.x,ty=gd?K.t.hy-3:T.y,P=[...Array(n)].map((_,i)=>({dl:i*gap,ox:spr?rr(-spr,spr):0,oy:spr?rr(-spr,spr):0,d:0})),tot=ms+(n-1)*gap+120;let hit=0;
 const pos=(q,e)=>{const ee=o.acc?EZ.in(e):e;return[lerp(x0,tx+q.ox,ee),lerp(y0,ty+q.oy,ee)-Math.sin(Math.PI*e)*arc]};
 return run(S,tot,(fa,fn,p)=>{const g=gl(K,fa,fn,sh),now=p*tot;for(const q of P){const e=(now-q.dl)/ms;if(e<=0||e>=1)continue;const[x,y]=pos(q,e),[x2,y2]=pos(q,Math.min(1,e+.05));shp(g,sh,x,y,Math.atan2(y2-y,x2-x),z,c,S.clock)}},
  p=>{const now=p*tot;for(const q of P){const e=(now-q.dl)/ms;if(e>0&&e<1&&o.tr!==0&&R()<.7){const[x,y]=pos(q,e);S.emit({x:x+rr(-1,1),y:y+rr(-1,1),vx:0,vy:o.fl?-.4:0,ay:0,life:rr(150,280),cols:c.slice(1,4),sz:OPQ.has(sh)?1:2,shr:1,add:K.dk||OPQ.has(sh)?0:1})}
   if(e>=1&&!q.d){q.d=1;hit=1;const[x,y]=pos(q,1);K.pop(x,y,o.big?1.6:z>1.5?1.3:.8);if(o.spl)splash(K,x,y);if(z>1.8)S.shake(3)}}},()=>hit)};
M.beam=K=>{const{S,c,o,A,T}=K,x0=A.x+K.d*A.w*.4,y0=A.y-1,w=(o.w||2)*K.z;let hit=0;
 return run(S,K.k(o.ms||520),(fa,fn,p)=>{const g=K.dk?fn:fa,gr=EZ.out(Math.min(1,p/.28)),fd=p>.72?1-(p-.72)/.28:1,x1=lerp(x0,T.x,gr),y1=lerp(y0,T.y,gr),N=Math.max(2,Math.hypot(x1-x0,y1-y0)|0),ww=Math.max(1,Math.round(w*fd*(1+.2*Math.sin(S.clock/30))));
  for(let i=0;i<=N;i++){const f=i/N,x=Math.round(lerp(x0,x1,f));let y=lerp(y0,y1,f);if(o.zig)y+=((i>>2)%2?1:-1)*rr(0,2.5)*Math.min(2,ww);if(o.wob)y+=Math.sin(f*10-S.clock/35)*o.wob;y=Math.round(y);
   g.fillStyle=c[3];g.fillRect(x,y-ww,1,ww*2+1);g.fillStyle=o.rb?RB[((i>>1)+(S.clock/50|0))%6]:c[2];g.fillRect(x,y-ww+1,1,Math.max(1,ww*2-1));g.fillStyle=c[0];g.fillRect(x,y,1,1)}
  if(o.rings)for(let k=0;k<4;k++){const f=((S.clock/320+k/4)%1)*gr;H.ring(g,lerp(x0,x1,f),lerp(y0,y1,f),1.5,ww+3,c[1])}
  H.disc(g,x0,y0,ww+1.5,ww+1.5,c[1]);if(gr>=1)H.disc(g,T.x,T.y,ww+2+Math.sin(S.clock/25)*1.5,ww+2,c[0])},
  p=>{if(p>.28){if(!hit){hit=1;S.shake(2)}if(R()<.8)S.emit({x:T.x,y:T.y,vx:-K.d*rr(.3,2.2)+rr(-1,1),vy:rr(-2,1),ay:o.k==='water'?.15:0,life:rr(160,320),cols:c.slice(0,3),ln:o.zig?2.5:0,sz:o.zig?1:2,shr:1,add:ad(K)})}},()=>hit)};
function bp(x0,y0,x1,y1){let pts=[[x0,y0],[x1,y1]];for(let d=14;d>1.5;d/=2){const o=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];o.push(a,[(a[0]+b[0])/2+rr(-d,d),(a[1]+b[1])/2])}o.push(pts[pts.length-1]);pts=o}return pts}
M.bolt=K=>{const{S,c,o}=K,ts=TS(K),n=o.n||1;let tick=-1,P=[];const reg=()=>{P=[];for(const t of ts){const T=S.at(t);for(let i=0;i<n;i++)P.push(bp(T.x+rr(-16,16),-4,T.x+rr(-3,3),T.y))}};
 S.flash(c[0],110,.8);S.shake(5);ts.forEach(t=>{const T=S.at(t);B().ringFx(S,T.fx,t.hy,20,c,260,.35,2);B().burst(S,T.x,t.hy,14,c,3.2,{ay:.1,ln:2.5})});
 return run(S,K.k(o.ms||440),(fa,fn,p)=>{const k=S.clock/55|0;if(k!==tick){tick=k;reg()}if(p>.7&&k%2)return;
  for(const pt of P)for(let i=0;i<pt.length-1;i++){H.line(fa,pt[i][0],pt[i][1],pt[i+1][0],pt[i+1][1],c[3],3);H.line(fa,pt[i][0],pt[i][1],pt[i+1][0],pt[i+1][1],c[0],1)}},null,.1)};
M.erupt=K=>{const{S,c,o}=K,ts=TS(K),k=o.k||'flame',cc=k==='steam'?PAL.증기:k==='lava'?PAL.불꽃:c,op=k==='sand'||k==='spike'||k==='mud'||K.dk;let hit=0;
 return run(S,K.k(o.ms||620),(fa,fn,p)=>{const g=op?fn:fa;for(const t of ts){const T=S.at(t),fx=T.fx,fy=t.hy,W=Math.max(6,T.w*.35)*(o.w||1)*K.z,Hh=(T.h+12)*(o.h||1)*K.z;
  if(p<.22){const q=p/.22;H.ring(fa,fx,fy,W*1.6*q,W*.5*q,cc[2]);H.ring(fa,fx,fy,W*q,W*.3*q,cc[1]);continue}
  const q=(p-.22)/.78,hh=Hh*Math.sin(Math.PI*Math.min(1,q*1.25))**.6;
  if(k==='spike'){for(let i=-2;i<=2;i++){const sx=fx+i*W*.55,sh=hh*(1-Math.abs(i)*.25)*(i%2?.8:1);for(let y=0;y<sh;y++){const wd=Math.max(0,Math.round((1-y/sh)*W*.32));g.fillStyle=y>sh*.8?cc[1]:i%2?cc[3]:cc[2];g.fillRect(Math.round(sx-wd),Math.round(fy-y),wd*2+1,1)}}continue}
  const cn=Math.max(2,W|0),wob=k==='flame'||k==='lava'?1.2:k==='water'?.4:.8;for(let i=-cn;i<=cn;i++){const hk=hh*(1-(Math.abs(i)/(cn+1))**2*.7)*(.8+.2*Math.sin(i*1.9+S.clock/45));
   for(let y=0;y<hk;y+=2){const f=y/hk,ci=Math.min(4,(Math.abs(i)>cn*.6?1:0)+(f<.15?0:f<.5?1:f<.8?2:3));g.fillStyle=cc[ci];g.fillRect(Math.round(fx+i+Math.sin(y*.45+S.clock/50)*wob),Math.round(fy-y),1,2)}}
  if(o.x5&&q>.15){const r=Math.min(1,(q-.15)*3)*(T.h*.7+6)*(1-Math.max(0,q-.8)*3);for(const an of[-1.57,-.4,-2.74,.75,2.39]){H.line(fa,T.x,T.y,T.x+Math.cos(an)*r,T.y+Math.sin(an)*r,cc[2],3);H.line(fa,T.x,T.y,T.x+Math.cos(an)*r,T.y+Math.sin(an)*r,cc[0])}}}},
  p=>{if(p<.25)return;if(!hit){hit=1;S.shake(3)}const fall=k==='water'||k==='spike'||k==='sand'||k==='mud';for(const t of ts){const T=S.at(t);if(R()<.7)S.emit({x:T.fx+rr(-6,6),y:t.hy-rr(T.h*.5,T.h+10),vx:rr(-.6,.6),vy:fall?rr(-1.5,-.5):-rr(.4,1.1),ay:fall?.12:-.02,life:rr(300,600),cols:cc.slice(0,4),sz:2,shr:1,add:op?0:1})}},()=>hit)};
M.pillar=K=>{const{S,c,o}=K,ts=TS(K);let hit=0;S.flash(c[1],150,.35);
 return run(S,K.k(o.ms||640),(fa,fn,p)=>{for(const t of ts){const T=S.at(t),w=Math.sin(Math.PI*p)*(T.w*.5+5)*(o.w||1)*K.z;
  fa.fillStyle=c[3];fa.fillRect(Math.round(T.x-w),0,Math.round(w*2),T.feet);fa.fillStyle=c[2];fa.fillRect(Math.round(T.x-w*.6),0,Math.round(w*1.2),T.feet);fa.fillStyle=c[0];fa.fillRect(Math.round(T.x-w*.22),0,Math.max(1,Math.round(w*.44)),T.feet);H.ring(fa,T.x,T.feet,w*1.8,w*.5,c[1])}},
  p=>{if(p>.3)hit=1;for(const t of ts){const T=S.at(t);if(R()<.6)S.emit({x:T.x+rr(-10,10),y:rr(0,T.feet),vx:0,vy:-rr(.5,1.2),ay:0,life:400,cols:c,ln:0})}},()=>hit)};
M.rain=K=>{const{S,c,o}=K,sh=o.sh||'rock',z=(o.z||1)*K.z,n=o.n||5,ang=o.ang??.35,sl=o.slow,D=[];
 for(const t of TS(K)){const T=S.at(t);for(let i=0;i<n;i++)D.push({x:T.x+(n>1?rr(-T.w*.7,T.w*.7):0),y:T.y+(n>1?rr(-T.h*.35,T.h*.3):0),dl:n>1?rr(0,.4):0,sp:sl?rr(.45,.6):rr(.16,.24),d:0,ph:rr(0,6)})}
 let hit=0;return run(S,K.k(o.ms||(sl?1100:720)),(fa,fn,p)=>{const g=gl(K,fa,fn,sh);for(const d of D){const e=(p-d.dl)/d.sp;if(e<=0||e>=1)continue;const h=90*(1-(sl?e:EZ.in(e)));
   shp(g,sh,d.x-K.d*h*ang+(sl?Math.sin(S.clock/150+d.ph)*6:0),d.y-h,Math.atan2(1,K.d*ang),z,c,S.clock)}},
  p=>{for(const d of D){const e=(p-d.dl)/d.sp;if(e>=1&&!d.d){d.d=1;hit=1;if(!sl){K.pop(d.x,d.y,z>1.6?1.4:.8);S.shake(z>1.6?4:1.5);if(OPQ.has(sh))dust(K,d.x,d.y,4)}}}},()=>hit)};
M.quake=K=>{const{S,c,o,a}=K,ts=TS(K),b=(o.big?1.4:1)*K.z;S.tw(a,{oy:a.oy-8},120,'out').then(()=>S.tw(a,{oy:0},90,'in'));
 return S.wait(200).then(()=>{S.shake(o.big?8:5);S.hit(80);S.flash(c[1],120,.2);run(S,700,null,p=>S.shake(3*b*(1-p)));
  ts.forEach((t,i)=>S.wait(i*50).then(()=>{const T=S.at(t);S.tw(t,{oy:-7*b},90,'out').then(()=>S.tw(t,{oy:0},180,'in'));crack(K,T.fx,t.hy,b*1.2,o.k==='lava'?PAL.불꽃[2]:null);
   if(o.k==='ice'||o.k==='spike')spikes(K,T.fx,t.hy,b);for(let j=0;j<8;j++)S.emit({x:T.fx+rr(-10,10)*b,y:t.hy,vx:rr(-1,1),vy:-rr(.8,2.2),ay:.15,life:550,cols:o.k==='ice'?[c[1],c[2]]:o.k==='sand'?[PAL.땅[2],PAL.땅[3]]:['#8a6a4a','#5a4030'],sz:2,add:0})}));return S.wait(60)})};
M.wave=K=>{const{S,c,o}=K,ts=TS(K),Y=Math.max(...ts.map(t=>t.hy))+3,hh=(o.h||34)*K.z,L=46,x0=K.d>0?-20:S.W+20,x1=K.d>0?S.W+60:-60,done=new Set(),fire=o.k==='fire';let hit=0;
 return run(S,K.k(o.ms||950),(fa,fn,p)=>{const X0=lerp(x0,x1,EZ.io(p)),g=fire?fa:fn;for(let dx=0;dx<L;dx++){const x=Math.round(X0-K.d*dx),f=dx/L,ht=hh*Math.sin(Math.min(1,dx/10)*Math.PI/2)*Math.sqrt(1-f)*(1+.08*Math.sin(dx*.7+S.clock/60));
   if(ht<1)continue;const yt=Y-ht;g.fillStyle=c[3];g.fillRect(x,Math.round(yt+ht*.35),1,Math.round(ht*.65));g.fillStyle=c[2];g.fillRect(x,Math.round(yt+2),1,Math.max(1,Math.round(ht*.35)));fa.fillStyle=c[0];fa.fillRect(x,Math.round(yt),1,2);if(dx<6&&dx>1)H.px(fa,x+K.d*rr(0,3),yt-rr(0,3),c[1])}},
  p=>{const X0=lerp(x0,x1,EZ.io(p));if(R()<.8)S.emit({x:X0+rr(-2,2),y:Y-hh*rr(.6,1),vx:K.d*rr(1,2.5),vy:-rr(.5,1.5),ay:.12,life:400,cols:c.slice(0,3),sz:2,add:1});
   for(const t of ts){const T=S.at(t);if(!done.has(t)&&K.d*(X0-T.x)>0){done.add(t);hit=1;S.tw(t,{oy:-6},100,'out').then(()=>S.tw(t,{oy:0},220,'in'));S.shake(3)}}},()=>hit)};
M.vortex=K=>{const{S,c,o}=K,ts=TS(K),k=o.k||'wind',pit=k==='pit',op=k==='sand'||K.dk||pit;let hit=0;
 return run(S,K.k(o.ms||650),(fa,fn,p)=>{const g=op?fn:fa;for(const t of ts){const T=S.at(t),fd=p>.8?(1-p)/.2:1;
  if(pit){const r=(T.w*.8+6)*EZ.out(Math.min(1,p*2));for(let i=0;i<70;i++){const an=i*.3-S.clock/90,r2=r*(1-i/70);H.px(g,T.fx+Math.cos(an)*r2,t.hy+Math.sin(an)*r2*.3,i%7<3?c[3]:c[2])}continue}
  const top=(T.h+16)*(o.r||1),hh=top*EZ.out(Math.min(1,p*1.6));for(let h=0;h<hh;h+=1.5){const r=(3+h*.42)*(o.r||1),an=S.clock/(k==='water'?55:38)+h*.3;if((h|0)%3===0||R()>fd)continue;
   if(k==='leaf'&&(h|0)%5===1)shp(g,'leaf',T.fx+Math.cos(an)*r,t.hy-h+Math.sin(an)*r*.28,an,.7,c,S.clock);else H.px(g,T.fx+Math.cos(an)*r,t.hy-h+Math.sin(an)*r*.28,h%6<3?c[0]:c[2],k==='water'?2:1)}}},
  p=>{if(p>.3&&!hit){hit=1;if(pit)ts.forEach(t=>S.tw(t,{oy:3},200,'out').then(()=>S.tw(t,{oy:0},250)))}
   for(const t of ts){const T=S.at(t);if(R()<.5){const q=rr(0,TAU);S.emit({x:T.fx+Math.cos(q)*6,y:t.hy-rr(0,T.h+10),vx:Math.cos(q)*1.6,vy:-rr(.3,1),ay:.02,life:500,cols:c.slice(1,4),sz:2,add:op?0:1})}}},()=>hit)};
M.breath=K=>{const{S,c,o,a,A}=K,ts=TS(K),n=o.n||1,big=o.big?1.4:1,k=o.k,cols=k==='bone'?PAL.뼈:k==='rock'?PAL.바위:k==='sand'?PAL.땅:k==='bubble'?PAL.독:c,op=k==='rock'||k==='sand'||K.dk;let hit=0;
 const mx=A.x+K.d*A.w*.42,my=A.top+A.h*.32;S.tw(a,{sx:.9,sy:1.1},120).then(()=>S.tw(a,{sx:1,sy:1},200));
 return run(S,K.k(o.ms||680),(fa,fn,p)=>{if(p<.8)H.disc(fa,mx,my,2.5+Math.sin(S.clock/30),2.5,cols[1])},
  p=>{if(p<.75)for(let j=0;j<(3*big*n|0);j++){const t=ts[R()*ts.length|0],T=S.at(t),hd=n>1?((j%n)-(n-1)/2)*.2:0,an=Math.atan2(T.y-my,T.x-mx)+rr(-.15,.15)+hd,v=rr(2.4,3.6),dist=Math.hypot(T.x-mx,T.y-my);
    S.emit({x:mx,y:my,vx:Math.cos(an)*v,vy:Math.sin(an)*v,ay:k==='ice'||k==='bubble'?0:-.02,dr:.99,life:dist/v*17*rr(1,1.25),cols:cols.slice(0,4),sz:op?2:R()<.5?3:2,shr:k==='bubble'?0:1,add:op?0:1})}
   if(p>.3&&!hit){hit=1;S.shake(2*big)}},()=>hit)};
M.pulse=K=>{const{S,c,o,A}=K,k=o.k||'sound',n=o.n||3,R0=Math.hypot(S.W,S.H)*.75,arc=/sound|song|roar|howl|scream|sonic/.test(k);let hit=0;
 if(k==='roar'||k==='dark')S.dimTo(.4,150,k==='dark'?'#100008':'#000');if(k==='roar'||k==='scream')S.shake(4);
 const cx=A.x+K.d*A.w*.3,cy=A.top+A.h*.35,face=K.d>0?0:Math.PI,spn=k==='sonic'?.3:.95;
 return run(S,K.k(o.ms||760),(fa,fn,p)=>{for(let i=0;i<n;i++){const q=p*1.35-i*.17;if(q<=0||q>=1)continue;const r=R0*EZ.out(q),col=c[i%2?1:2],N=Math.max(8,r*1.5|0);
   if(arc){for(let j=0;j<=N;j++){const an=face+(j/N*2-1)*spn;H.px(fa,cx+Math.cos(an)*r,cy+Math.sin(an)*r*.6,col,k==='roar'?2:1)}}
   else{H.ring(fa,cx,cy,r,r*.55,col,k==='dark'?2:1);if(k==='dark')H.ring(fn,cx,cy,r-2,(r-2)*.55,'#100810',2)}}
  if(k==='song')for(let i=0;i<5;i++){const q=(p*1.2+i*.2)%1;shp(fa,'note',lerp(cx,cx+K.d*S.W*.6,q),cy-8+Math.sin(q*8+i)*8,0,1,c,0)}},p=>{if(p>.3)hit=1},()=>hit)};
M.explode=K=>{const{S,c,o}=K,ts=TS(K),b=(o.big?1.6:1)*K.z,cc=o.own?c:PAL.불꽃;S.flash(cc[1],120,.5);S.shake(6*b);S.hit(90);
 for(const t of ts){const T=S.at(t);B().burst(S,T.x,T.y,30*b|0,cc,4*b,{ln:0,sz:2,shr:1,ay:-.03,l0:300,l1:600});B().ringFx(S,T.x,T.y,20*b,cc,300,.7,2);
  for(let i=0;i<8;i++)S.emit({x:T.x+rr(-6,6),y:T.y+rr(-6,6),vx:rr(-.4,.4),vy:-rr(.3,.8),ay:0,dr:.98,life:900,cols:['rgba(60,50,50,.6)','rgba(40,36,36,.4)'],sz:3,add:0})}
 return run(S,360,(fa,fn,p)=>{if(p>.8)return;for(const t of ts){const T=S.at(t),r=(6+14*EZ.out(p))*b*(1-p*.3);H.disc(fa,T.x,T.y,r,r*.85,cc[3]);H.disc(fa,T.x,T.y,r*.7,r*.6,cc[2]);H.disc(fa,T.x,T.y,r*.4,r*.35,cc[0])}},null,.1)};
M.nova=K=>{const{S,c,o}=K,ts=TS(K),cx=ts.reduce((s,t)=>s+S.at(t).x,0)/ts.length,cy=ts.reduce((s,t)=>s+S.at(t).y,0)/ts.length,b=o.big?1.5:1;S.dimTo(.5,150);let hit=0;
 return run(S,K.k(o.ms||820),(fa,fn,p)=>{if(p<.3){const r=8*(p/.3)*b;H.disc(fa,cx,cy-20,r,r,c[2]);H.disc(fa,cx,cy-20,r*.5,r*.5,c[0]);return}
  const q=EZ.out(Math.min(1,(p-.3)*1.6)),r=S.W*.6*q*b;fa.globalAlpha=1-(p-.3)/.7;H.ring(fa,cx,cy,r,r*.5,c[1],2);H.ring(fa,cx,cy,r*.8,r*.4,c[2]);
  for(let i=0;i<16;i+=2){const an=i/16*TAU+S.clock/400;H.line(fa,cx+Math.cos(an)*r*.2,cy+Math.sin(an)*r*.1,cx+Math.cos(an)*r*.9,cy+Math.sin(an)*r*.45,c[0])}fa.globalAlpha=1},
  p=>{if(p>.3&&!hit){hit=1;S.flash(c[0],200,.6);S.shake(5)}},()=>hit)};
M.eclipse=K=>{const{S,c}=K,ts=TS(K),cx=S.W*.35,cy=S.H*.18;S.dimTo(.65,300,'#0a0006');let hit=0;
 return run(S,1100,(fa,fn,p)=>{const q=EZ.out(Math.min(1,p*2)),r=12*q;for(let i=0;i<24;i++){const an=i/24*TAU+S.clock/600,l=r+4+(i%2?3:6)*q;H.line(fa,cx+Math.cos(an)*(r+1),cy+Math.sin(an)*(r+1),cx+Math.cos(an)*l,cy+Math.sin(an)*l,c[i%3?2:1])}
  H.disc(fn,cx,cy,r,r,'#000000');H.ring(fa,cx,cy,r+1,r+1,c[1]);if(p>.5&&p<.8)for(const t of ts){const T=S.at(t);H.line(fa,cx,cy,T.x,T.y,c[2],2);H.line(fn,cx,cy,T.x,T.y,'#100008')}},
  p=>{if(p>.55&&!hit){hit=1;S.flash(c[2],150,.5);S.shake(6)}},()=>hit)};
M.drain=K=>{const{S,c,o,a,t}=K,n=o.big?2:1,T0=S.at(t);B().ringFx(S,T0.x,T0.y,14,[c[0],c[2]],260,.7);if(o.k==='soul')t.tint='#a080e0',t.ta=1;
 return run(S,K.k(720),null,p=>{if(p<.7)for(let j=0;j<n;j++)if(R()<.8){const T=S.at(t),A=S.at(a),x=T.x+rr(-T.w*.4,T.w*.4),y=T.y+rr(-T.h*.3,T.h*.3),f=rr(18,26);
   S.emit({x,y,vx:(A.x-x)/f,vy:(A.y-y)/f+rr(-.3,.3),ay:0,dr:1,life:f*16,cols:o.k==='soul'?['#ffffff','#e0d0ff','#a080e0']:[c[0],c[1],'#90ff90','#40c060'],sz:2,shr:1,add:1})}
  if(p>.75&&a.ta<.5){a.tint='#90ff90';a.ta=1}},.08)};
M.whip=K=>{const{S,c,o,A,T}=K,k=o.k,cc=k==='tongue'?PAL.혀:c,x0=A.x+K.d*A.w*.35,y0=A.y;let hit=0;
 return run(S,K.k(380),(fa,fn,p)=>{const g=k==='tongue'?fn:fa,q=p<.5?EZ.out(p/.5):1-EZ.in((p-.5)/.5),x1=lerp(x0,T.x,q),y1=lerp(y0,T.y,q),cx=(x0+x1)/2,cy=Math.min(y0,y1)-14*(1-q)-4;let px=x0,py=y0;
  for(let i=1;i<=24;i++){const f=i/24,x=(1-f)**2*x0+2*(1-f)*f*cx+f*f*x1,y=(1-f)**2*y0+2*(1-f)*f*cy+f*f*y1;H.line(g,px,py,x,y,cc[3],2);H.line(g,px,py,x,y,cc[1]);px=x;py=y}
  if(k==='elec'&&R()<.6)H.line(fa,x1,y1,x1+rr(-5,5),y1+rr(-5,5),PAL.전기[0]);H.disc(g,x1,y1,1.5,1.5,cc[2])},
  p=>{if(p>=.5&&!hit){hit=1;S.hit(50);B().star(S,T.x,T.y,10,cc[1],160);if(k==='elec')S.flash('#fff8a0',80,.3)}},()=>hit)};
M.wrap=K=>{const{S,c,o,t}=K,T=S.at(t),k=o.k||'vine',cc=k==='web'?PAL.거미:k==='bandage'?PAL.붕대:c;let hit=0;
 S.tw(t,{sx:.86},260,'out').then(()=>S.wait(200)).then(()=>S.tw(t,{sx:1},200,'back'));
 return run(S,K.k(720),(fa,fn,p)=>{const g=k==='web'||k==='elec'?fa:fn,q=EZ.out(Math.min(1,p*2)),sq=1+.7*(1-q),fd=p>.8?(1-p)/.2:1;if(fd<=0)return;g.globalAlpha=fd;
  for(let i=0;i<4;i++){const y=T.top+T.h*(i+.5)/4,rx=(T.w*.5+2)*sq,tilt=(i%2?1:-1)*1.2;let lx=null,ly=0;
   for(let s=0;s<=16;s++){const an=s/16*Math.PI,x=T.x+Math.cos(an)*rx,yy=y+Math.sin(an)*2.2+Math.cos(an)*tilt;if(lx!=null){H.line(g,lx,ly,x,yy,cc[3],2);H.line(g,lx,ly,x,yy,cc[1])}lx=x;ly=yy}}
  if(k==='web')for(let i=0;i<4;i++){const an=i/4*TAU+.4;H.line(fa,T.x,T.y,T.x+Math.cos(an)*T.w*.6*sq,T.y+Math.sin(an)*T.h*.5*sq,cc[2])}g.globalAlpha=1},
  p=>{if(p>.45)hit=1;if(k==='elec'&&R()<.4)S.emit({x:T.x+rr(-T.w*.5,T.w*.5),y:T.y+rr(-T.h*.4,T.h*.4),vx:rr(-1,1),vy:rr(-1,1),ay:0,life:120,cols:PAL.전기.slice(0,3),ln:3})},()=>hit)};
M.spore=K=>{const{S,c,o,A}=K,ts=TS(K),k=o.k||'psn',cc=k==='sleep'?PAL.잠:k==='ink'?PAL.먹:k==='pollen'?PAL.전기:k==='gold'?PAL.금:k==='mud'?PAL.땅:c,op=k==='ink'||k==='psn'||k==='mud';let hit=0;
 B().burst(S,A.x,A.top,10,cc.slice(0,4),2,{ay:-.02,add:op?0:1});const bb=k==='bubble'?ts.flatMap(t=>[...Array(7)].map(()=>({t,x:rr(-1,1),dl:rr(0,.4),r:rr(1.5,3.2)}))):null;
 return run(S,K.k(o.ms||860),bb?(fa,fn,p)=>{for(const b of bb){const e=(p-b.dl)/.55;if(e<=0||e>=1)continue;const T=S.at(b.t);H.ring(fa,T.x+b.x*T.w*.6+Math.sin(e*9)*2,T.feet-e*(T.h+10),b.r,b.r,cc[1]);H.px(fa,T.x+b.x*T.w*.6-1,T.feet-e*(T.h+10)-1,cc[0])}}:null,
  p=>{if(p<.7&&!bb)for(const t of ts){const T=S.at(t);for(let j=0;j<2;j++)if(R()<.7)S.emit({x:T.x+rr(-T.w*.8,T.w*.8),y:T.top-rr(2,18),vx:rr(-.25,.25),vy:rr(.15,.5),ay:.004,dr:.98,life:rr(500,900),cols:cc.slice(0,4),sz:R()<.4?2:1,add:op?0:1})}
   if(p>.35&&!hit){hit=1;ts.forEach(t=>{t.tint=cc[2];t.ta=1})}},()=>hit)};
M.hypno=K=>{const{S,c,o,t}=K,T=S.at(t),k=o.k||'spiral';let hit=0;if(k==='riddle')for(let i=0;i<3;i++)S.wait(i*140).then(()=>S.txt(T.x+rr(-10,10),T.top-rr(0,8),'?',c[1],800,.8));
 return run(S,K.k(o.ms||760),(fa,fn,p)=>{const fd=p>.8?(1-p)/.2:1;if(fd<=0)return;fa.globalAlpha=fd;
  if(k==='spiral'){const q=Math.min(1,p*2);for(let i=0;i<70*q;i++){const an=i*.32-S.clock/50,r=i*.2;H.px(fa,T.x+Math.cos(an)*r,T.y+Math.sin(an)*r*.85,(i>>2)%2?c[1]:c[3])}}
  else if(k==='light'){for(let i=0;i<5;i++){const an=i/5*TAU+S.clock/160,r=12-6*Math.min(1,p*1.5)+2*Math.sin(S.clock/90+i),x=T.x+Math.cos(an)*r,y=T.y-4+Math.sin(an)*r*.55;H.disc(fa,x,y,2,2,c[2]);H.px(fa,x,y,c[0],2)}}
  else if(k==='heart'){for(let i=0;i<3;i++){const e=(p*1.4+i*.25)%1;shp(fa,'heart',T.x+(i-1)*8+Math.sin(e*8)*2,T.top-e*14,0,1,PAL.페어리,0)}}
  fa.globalAlpha=1},p=>{if(p>.4&&!hit){hit=1;t.tint=c[2];t.ta=1.2;S.tw(t,{ox:2},80).then(()=>S.tw(t,{ox:-2},80)).then(()=>S.tw(t,{ox:0},80))}},()=>hit)};
M.glare=K=>{const{S,c,o,a,t}=K,A=S.at(a),T=S.at(t),ex=A.x+K.d*A.w*.25,ey=A.top+A.h*.3;S.dimTo(.5,120);let hit=0;
 return run(S,K.k(580),(fa,fn,p)=>{const s=6*Math.min(1,p*3)*(p<.4?1:1-(p-.4)/.6);H.line(fa,ex-s,ey,ex+s,ey,c[1]);H.line(fa,ex,ey-s*.5,ex,ey+s*.5,c[1]);H.px(fa,ex,ey,c[0],2);
  if(p>.3&&p<.75)for(let i=-1;i<=1;i++)H.line(fa,ex,ey,T.x,T.y+i*3,i?c[2]:c[0])},p=>{if(p>.35&&!hit){hit=1;t.tint=o.k==='stone'?'#a0a0a8':c[2];t.ta=1.6;S.flash(c[1],90,.25)}},()=>hit)};
const SKULL=['01110','11111','10101','11111','01010'];
function skull(g,x,y,s,c1,c2){for(let yy=0;yy<5;yy++)for(let xx=0;xx<5;xx++)if(SKULL[yy][xx]==='1')H.px(g,x+xx*s,y+yy*s,yy===2?c2:c1,s)}
M.curse=K=>{const{S,c,o}=K,ts=TS(K),k=o.k||'sigil';S.dimTo(.4,200,'#0c0014');let hit=0;
 return run(S,K.k(o.ms||840),(fa,fn,p)=>{for(const t of ts){const T=S.at(t),r=Math.max(10,T.w*.75),q=EZ.out(Math.min(1,p*2));fa.globalAlpha=p>.8?(1-p)/.2:1;
  H.ring(fa,T.fx,t.hy,r*q,r*q*.3,c[2]);H.ring(fa,T.fx,t.hy,r*q*.7,r*q*.21,c[3]);for(let i=0;i<6;i++){const an=i/6*TAU+S.clock/350;H.px(fa,T.fx+Math.cos(an)*r*q*.85,t.hy+Math.sin(an)*r*q*.26,c[1],2)}
  if(k==='skull'&&p>.15)skull(fa,T.x-5,T.top-6-(p-.15)*12,2,c[2],c[0]);
  if(k==='doll'&&p>.2){const e=Math.min(1,(p-.2)*3);for(let i=0;i<3;i++){const an=-2.2+i*.7,x0=T.x+Math.cos(an)*18,y0=T.y+Math.sin(an)*18;H.line(fa,x0,y0,lerp(x0,T.x,e),lerp(y0,T.y,e),'#d8d8e0')}}
  if(k==='chain'&&p>.2){const e=Math.min(1,(p-.2)*2.5);for(const s of[-1,1])for(let i=0;i<8*e;i++)H.ring(fa,T.x+s*(T.w*.7-i*T.w*.08),T.y+s*(i*.6)-3,1.5,1,c[1])}
  fa.globalAlpha=1}},p=>{for(const t of ts){const T=S.at(t);if(R()<.5)S.emit({x:T.fx+rr(-8,8),y:t.hy-rr(0,4),vx:rr(-.2,.2),vy:-rr(.4,1),ay:0,life:600,cols:['#302040','#201030','#100818'],sz:2,shr:1,add:0})}
  if(p>.4&&!hit){hit=1;ts.forEach(t=>{t.tint=c[3];t.ta=1.2})}},()=>hit)};
M.sigil=K=>{const{S,c,o}=K,ts=TS(K);S.dimTo(.45,200,K.dk||o.dark?'#100018':'#000010');let hit=0;
 return run(S,K.k(o.ms||900),(fa,fn,p)=>{for(const t of ts){const T=S.at(t),r=Math.max(12,T.w*.9),q=EZ.out(Math.min(1,p*2.5));
  H.ring(fa,T.fx,t.hy,r*q,r*q*.3,c[2]);H.ring(fa,T.fx,t.hy,r*q*.75,r*q*.22,c[1]);for(let i=0;i<8;i++){const an=i/8*TAU-S.clock/300;H.px(fa,T.fx+Math.cos(an)*r*q*.88,t.hy+Math.sin(an)*r*q*.26,c[0],2)}
  for(let i=0;i<3;i++){const an=i/3*TAU+S.clock/500;H.line(fa,T.fx+Math.cos(an)*r*q*.75,t.hy+Math.sin(an)*r*q*.22,T.fx+Math.cos(an+2.09)*r*q*.75,t.hy+Math.sin(an+2.09)*r*q*.22,c[3])}
  if(p>.45){const e=(p-.45)/.55,w=(T.w*.5+4)*Math.sin(Math.PI*e)*(o.w||1);fa.fillStyle=c[3];fa.fillRect(Math.round(T.x-w),0,Math.round(w*2),t.hy);fa.fillStyle=c[1];fa.fillRect(Math.round(T.x-w*.4),0,Math.max(1,Math.round(w*.8)),t.hy);
   if(o.dark){fn.fillStyle='#0a0010';fn.fillRect(Math.round(T.x-w*.2),0,Math.max(1,Math.round(w*.4)),t.hy)}}}},
  p=>{if(p>.5&&!hit){hit=1;S.flash(c[1],120,.35);S.shake(4)}if(p>.45)for(const t of ts){const T=S.at(t);if(R()<.6)S.emit({x:T.x+rr(-8,8),y:t.hy-rr(0,T.h),vx:0,vy:-rr(1,2),ay:0,life:400,cols:c.slice(0,3),ln:2})}},()=>hit)};
// ---- 자신·아군 ----
M.buff=K=>{const{S,c,o,t:u}=K,T=S.at(u),k=o.k||'up';u.aura=c[2];if(K.a!==u)S.wait(900).then(()=>{if(u.aura===c[2])u.aura=null});S.dimTo(.25,150);let hit=0;
 if(k==='muscle'||k==='rage'||k==='roar'){S.tw(u,{sx:1.22,sy:1.22},160,'out').then(()=>S.tw(u,{sx:1,sy:1},260,'back'));S.shake(k==='rage'?4:2)}
 if(k==='roar')B().ringFx(S,T.x,T.y,30,c,400,.6,2);if(k==='stone'||k==='iron'||k==='gold'||k==='ice'){u.tint=k==='stone'?'#909098':k==='gold'?'#ffd84a':k==='ice'?'#a0e8ff':'#e0e8ff';u.ta=2}
 return run(S,K.k(820),(fa,fn,p)=>{const fd=p>.8?(1-p)/.2:1;fa.globalAlpha=fd;const q=EZ.out(Math.min(1,p*2));
  if(k==='sword')for(let i=0;i<3;i++){const an=i/3*TAU+S.clock/140,x=T.x+Math.cos(an)*(T.w*.6+6),y=T.y+Math.sin(an)*5;H.line(fa,x,y-5,x,y+3,c[1]);H.line(fa,x-2,y+1,x+2,y+1,c[2]);H.px(fa,x,y-5,c[0])}
  else if(k==='dragon'||k==='flame')for(let i=0;i<30;i++){const h=i/30*(T.h+10)*q,an=S.clock/60+i*.5,r=T.w*.5+3;H.px(fa,T.fx+Math.cos(an)*r,u.hy-h+Math.sin(an)*2,i%3?c[2]:c[0],2)}
  else if(k==='iron'||k==='gold'){const sx=T.x-T.w/2-5+(T.w+10)*((p*1.8)%1);H.line(fa,sx,T.top,sx-6,T.feet,'#ffffff',2)}
  else if(k==='shell'||k==='bubble'||k==='ice'){H.ring(fa,T.x,T.y,(T.w*.6+4)*q,(T.h*.6+3)*q,c[1]);if(k==='bubble')for(let i=0;i<5;i++){const an=i*1.3+S.clock/300;H.ring(fa,T.x+Math.cos(an)*T.w*.5,T.y+Math.sin(an)*T.h*.4,2,2,c[0])}}
  else if(k==='spike'){const e=EZ.back(Math.min(1,p*2.5));for(let i=0;i<10;i++){const an=i/10*TAU,r0=T.w*.4,r1=r0+5*e;H.line(fa,T.x+Math.cos(an)*r0,T.y+Math.sin(an)*r0*.8,T.x+Math.cos(an)*r1,T.y+Math.sin(an)*r1*.8,c[1])}}
  else if(k==='root'){fn.globalAlpha=fd;for(let i=0;i<5;i++){const x0=T.fx+(i-2)*3,l=10*q;H.line(fn,x0,u.hy,x0+(i-2)*2.5*q,u.hy+l*.35,'#6a4a20')}fn.globalAlpha=1}
  else if(k==='skull')for(let i=0;i<3;i++){const an=i/3*TAU+S.clock/200;skull(fa,T.x+Math.cos(an)*(T.w*.6+6)-2,T.y+Math.sin(an)*4-2,1,c[1],c[3])}
  else if(k==='stone'){for(let i=0;i<6;i++){const y=T.feet-(T.h*q)*(i/6);H.line(fa,T.x-T.w*.45,y,T.x+T.w*.45,y,'#b0b0b8')}}
  fa.globalAlpha=1},
  p=>{if(p>.5)hit=1;if(R()<.6)S.emit({x:T.x+rr(-T.w*.5,T.w*.5),y:u.hy-rr(0,4),vx:0,vy:-rr(.6,1.3),ay:0,life:500,cols:c.slice(0,3),ln:k==='dragon'||k==='rage'||k==='up'?1.5:0,sz:1,add:1})},()=>hit)};
M.shield=K=>{const{S,c,o,t}=K,us=K.field?K.ts:[t],k=o.k;let hit=0;
 return run(S,K.k(900),(fa,fn,p)=>{const q=EZ.back(Math.min(1,p*2.2)),fd=p>.75?(1-p)/.25:1;fa.globalAlpha=fd*.9;
  for(const u of us){const T=S.at(u),rx=(T.w*.55+5)*q,ry=(T.h*.55+5)*q;for(let i=0;i<40;i++){const an=i/40*TAU;H.px(fa,T.x+Math.cos(an)*rx,T.y+Math.sin(an)*ry,k==='aurora'?RB[(i+(S.clock/60|0))%6]:(i+(S.clock/50|0))%5?c[2]:c[0])}
   for(let i=0;i<6;i++){const an=i/6*TAU+S.clock/900;if(k==='bone')H.line(fa,T.x+Math.cos(an)*rx*.55-2,T.y+Math.sin(an)*ry*.55,T.x+Math.cos(an)*rx*.55+2,T.y+Math.sin(an)*ry*.55,'#f0e8d8');
    else H.ring(fa,T.x+Math.cos(an)*rx*.55,T.y+Math.sin(an)*ry*.55,2.5*q,2.5*q,k==='aurora'?RB[i]:c[1])}}fa.globalAlpha=1},p=>{if(p>.4)hit=1},()=>hit)};
M.heal=K=>{const{S,c,o,t}=K,T=S.at(t),k=o.k||'ring',big=o.big?1.4:1,G=PAL.풀;t.tint=c[1];t.ta=1.3;let hit=0;
 return run(S,K.k(780),(fa,fn,p)=>{const w=Math.sin(Math.PI*p)*(T.w*.4+3)*big;fa.globalAlpha=.4;fa.fillStyle=c[2];fa.fillRect(Math.round(T.x-w),T.top-12,Math.round(w*2),T.feet-T.top+12);fa.globalAlpha=1;
  if(k==='moon'){const my=T.top-14-4*(1-Math.min(1,p*2));moon(fa,T.x,my,5,c[1])}const r=(T.w*.6+6)*EZ.out(p);H.ring(fa,T.fx,t.hy,r,r*.3,c[1])},
  p=>{if(p>.45)hit=1;if(R()>.7)return;const x=T.x+rr(-T.w*.6,T.w*.6);
   if(k==='bubble'||k==='fountain')S.emit({x,y:T.feet-rr(0,6),vx:rr(-.2,.2),vy:-rr(.5,1)*(k==='fountain'?1.8:1),ay:k==='fountain'?.05:0,life:600,cols:c.slice(0,3),sz:2,add:1});
   else if(k==='petal'||k==='leaf')S.emit({x,y:T.top-rr(6,16),vx:rr(-.5,.5),vy:rr(.3,.7),ay:0,life:700,cols:k==='leaf'?[G[1],G[2]]:['#ffd0e0','#ff90b8','#ffffff'],sz:2,add:1});
   else if(k==='flame')S.emit({x,y:T.feet-rr(0,4),vx:0,vy:-rr(.6,1.2),ay:-.02,life:500,cols:PAL.불꽃.slice(0,4),sz:2,shr:1,add:1});
   else if(k==='wish')S.emit({x,y:T.top-rr(10,20),vx:rr(-.3,.3),vy:rr(.6,1),ay:0,life:500,cols:['#ffffff','#fff8a0','#ffe060'],ln:2,add:1});
   else for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])S.emit({x:x+dx,y:T.feet-4+dy,vx:0,vy:-.6,ay:0,life:520,cols:c.slice(0,4),add:1})},()=>hit)};
// ---- 기타 ----
M.steal=K=>{const{S,a,t}=K,T=S.at(t),A=S.at(a);for(let i=0;i<5;i++){const f=rr(22,30),vy=-rr(2,3),x=T.x+rr(-3,3),y=T.y-4;S.emit({x,y,vx:(A.x-x)/f,vy,ay:2*(A.y-4-y-vy*f)/(f*f),dr:1,life:f*16,cols:['#fff6a0','#ffd84a','#e09020'],sz:2,add:1})}
 S.txt(T.x,T.top-4,'G','#ffd84a',700,.8);return S.wait(150)};
M.sprout=K=>{const{S,t}=K,T=S.at(t),G=PAL.풀;return run(S,760,(fa,fn,p)=>{const q=EZ.back(Math.min(1,p*2.5));for(let i=-1;i<=1;i++){const x=T.fx+i*5,h=(5+3*(i===0))*q;H.line(fn,x,t.hy,x,t.hy-h,G[3]);H.px(fn,x-1,t.hy-h,G[2],2);H.px(fn,x+1,t.hy-h+1,G[2],2)}},null,.3)};
})();
