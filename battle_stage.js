// battle_stage.js — 전투 무대 렌더러.
// 저해상도 캔버스 한 장에 배경·유닛·이펙트를 같은 픽셀 격자로 그린 뒤 정수 배율로 확대한다.
// 게임 로직과 독립: 스프라이트(canvas/img)와 연출 명령만 받는다. 연출 시퀀스는 battle_fx.js, 배경은 battle_bg.js.
(()=>{'use strict';
const R=Math.random,rr=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(rr(a,b+1)),cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const EZ={lin:t=>t,out:t=>1-(1-t)**2,in:t=>t*t,io:t=>t<.5?2*t*t:1-2*(1-t)**2,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2};
function cv(w,h){const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]}
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function recolor(src,f){const[c,g]=cv(src.width,src.height);g.drawImage(src,0,0);const d=g.getImageData(0,0,c.width,c.height),a=d.data,o=new Uint8ClampedArray(a);
 for(let i=0;i<a.length;i+=4)if(a[i+3])f(o,i,a,c.width);d.data.set(o);g.putImageData(d,0,0);return c}
const sil=(s,col)=>{const[r,g,b]=hex(col);return recolor(s,(o,i)=>{o[i]=r;o[i+1]=g;o[i+2]=b})};
const grayC=s=>recolor(s,(o,i)=>{const v=(o[i]*.3+o[i+1]*.59+o[i+2]*.11)*.7;o[i]=o[i+1]=v;o[i+2]=v*1.1});
// 림라이트: 외곽선 바로 안쪽 윗줄을 밝혀 입체감
const rimC=s=>recolor(s,(o,i,a,w)=>{const p=i/4,x=p%w,y=p/w|0,A=(xx,yy)=>xx<0||yy<0||xx>=w||yy>=a.length/4/w?0:a[(yy*w+xx)*4+3];
 if(A(x,y-1)&&!A(x,y-2)&&a[i]+a[i+1]+a[i+2]>150){o[i]=lerp(a[i],255,.38);o[i+1]=lerp(a[i+1],244,.38);o[i+2]=lerp(a[i+2],214,.38)}});
function toC(img){const[c,g]=cv(img.width,img.height);g.drawImage(img,0,0);return c}
// 픽셀 도형
const H={
 px(g,x,y,c,s=1){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),s,s)},
 line(g,x0,y0,x1,y1,c,s=1){g.fillStyle=c;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1,o=s>>1;for(let i=0;i<=n;i++)g.fillRect(Math.round(x0+(x1-x0)*i/n)-o,Math.round(y0+(y1-y0)*i/n)-o,s,s)},
 ring(g,cx,cy,rx,ry,c,s=1){g.fillStyle=c;const n=Math.ceil(Math.max(rx,ry)*6.3)+4;for(let i=0;i<n;i++){const a=i/n*6.283;g.fillRect(Math.round(cx+Math.cos(a)*rx),Math.round(cy+Math.sin(a)*ry),s,s)}},
 disc(g,cx,cy,rx,ry,c){g.fillStyle=c;ry=Math.max(.5,ry??rx);for(let y=-Math.floor(ry);y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y/ry)**2)));g.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}},
};
// 3×5 숫자 글꼴
const FONT={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001010010',8:'111101111101111',9:'111101111001111','+':'000010111010000'};
const NUMC={dmg:'#ffffff',hurt:'#ff6060',crit:'#ffe040',heal:'#7dff8a',mp:'#80c8ff'};

function create(host,opt={}){
 const D=document.createElement('canvas');D.className='btl-cv';host.appendChild(D);const dg=D.getContext('2d');
 const S={host,D,W:0,H:0,s:2,hy:0,units:[],parts:[],fxs:[],nums:[],texts:[],waits:[],tws:[],amb:[],flashes:[],clock:0,rt:0,dt:0,stop:0,shk:0,
  cam:{z:1,x:0,y:0,tz:1,tx:0,ty:0,sp:.12},dim:{a:0,c:'#000'},cut:null,wipe:null,theme:opt.theme||'plain',night:!!opt.night,
  G:H,EZ,R,rr,ri,cl,lerp,cv,sil};
 let alive=true,last=performance.now(),vig=null;
 // ---- 크기 ----
 S.resize=()=>{const r=host.getBoundingClientRect();if(r.width<20||r.height<20)return;// 기기 픽셀 기준 정수 배율(고해상도 화면에서 흐려지지 않게), 논리 높이 128 = 캐릭터 약 20% 축소
  const dp=Math.min(3,Math.max(1,window.devicePixelRatio||1)),rw=r.width*dp,rh=r.height*dp,s=Math.max(2,Math.round(Math.min(rh/(opt.lh||128),rw/140)));
  const W=Math.floor(rw/s),Hh=Math.floor(rh/s);if(W===S.W&&Hh===S.H&&s===S.s)return;
  Object.assign(S,{s,W,H:Hh,hy:Math.round(Hh*.4)});D.width=W*s;D.height=Hh*s;D.style.width=W*s/dp+'px';D.style.height=Hh*s/dp+'px';D.style.imageRendering='pixelated';
  [S.L,S.lg]=cv(W,Hh);[S.FA,S.fa]=cv(W,Hh);[S.FN,S.fn]=cv(W,Hh);[S.B,S.bb]=cv(W/4,Hh/4);S.bb.imageSmoothingEnabled=true;
  [vig]=cv(D.width,D.height);const vg=vig.getContext('2d'),gr=vg.createRadialGradient(D.width/2,D.height*.55,D.height*.35,D.width/2,D.height*.55,D.width*.72);
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.5)');vg.fillStyle=gr;vg.fillRect(0,0,D.width,D.height);
  const c=S.cam;c.x=c.tx=W/2;c.y=c.ty=Hh/2;S.setBg(S.theme,S.night);S.layout()};
 const ro=new ResizeObserver(()=>S.resize());ro.observe(host);
 S.setBg=(theme,night)=>{S.theme=theme;S.night=!!night;if(S.W&&window.BTL_BG)S.bg=BTL_BG.build(S)};
 // ---- 시간: clock은 게임 시간(히트스톱 중 멈춤), rt는 실제 시간 ----
 S.wait=ms=>new Promise(res=>S.waits.push([S.clock+ms,res]));
 S.hit=ms=>{S.stop=Math.max(S.stop,ms)};
 S.shake=m=>{S.shk=Math.max(S.shk,m)};
 S.flash=(c,ms=180,a=.8)=>S.flashes.push({c,t:S.rt,d:ms,a});
 S.tw=(o,to,d,ez='out')=>new Promise(res=>{const from={};for(const k in to)from[k]=o[k];
  S.tws=S.tws.filter(w=>{if(w.o===o&&Object.keys(to).some(k=>k in w.to)){w.res();return false}return true});
  S.tws.push({o,from,to,t0:S.clock,d:Math.max(1,d),ez:EZ[ez]||ez,res})});
 S.dimTo=(a,ms=200,c='#000')=>{S.dim.c=c;return S.tw(S.dim,{a},ms,'lin')};
 S.focus=(x,y,z=1.12,sp=.14)=>Object.assign(S.cam,{tx:x,ty:y,tz:Math.max(1,z),sp});
 S.camReset=(sp=.08)=>S.focus(S.W/2,S.H/2,1,sp);
 S.fx=(d,draw,upd)=>new Promise(res=>S.fxs.push({t0:S.clock,d,draw,upd,res}));
 S.emit=o=>{S.parts.push(Object.assign({x:0,y:0,vx:0,vy:0,ay:0,dr:1,age:0,life:500,cols:['#fff'],sz:1,add:1,ln:0,shr:0},o))};
 S.num=(u,v,kind='dmg')=>{const n=S.nums.filter(q=>q.u===u&&S.clock-q.t<600).length;S.nums.push({u,v:String(v),kind,t:S.clock,st:n})};
 S.txt=(x,y,str,col='#fff',ms=900,sz=1)=>S.texts.push({x,y,str,col,t:S.clock,d:ms,sz});
 S.cutin=(u,col,txt,ms=700)=>{S.cut={u,col,txt,t:S.clock,d:ms};return S.wait(ms)};
 S.pick=(cx,cy)=>{const r=D.getBoundingClientRect(),v=S._v;if(!v||!r.width)return null;const x=v.sx0+(cx-r.left)*D.width/r.width/v.k,y=v.sy0+(cy-r.top)*D.height/r.height/v.k;
  let best=null,bd=1e9;for(const u of S.units){if(u.side!=='E'||u.gone)continue;const a=S.at(u);if(x<a.x-a.w/2-4||x>a.x+a.w/2+4||y<a.top-4||y>a.feet+3)continue;const d=Math.abs(x-a.x)+Math.abs(y-a.y);if(d<bd){bd=d;best=u}}return best};
 S.destroy=()=>{alive=false;ro.disconnect();D.remove()};
 // ---- 유닛 ----
 S.add=d=>{const fr=(d.frames||[d.img]).map(toC),f0=fr[0],w=f0.width,h=f0.height,a=f0.getContext('2d').getImageData(0,0,w,h).data;
  let x0=w,x1=0,y0=h,y1=0;const pix=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(a[i+3]>40){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);pix.push([x,y,`rgb(${a[i]},${a[i+1]},${a[i+2]})`])}}
  const u={id:d.id,name:d.name,side:d.side,big:d.big||1,fr:fr.map(rimC),src:f0,wh:sil(f0,'#ffffff'),gy:grayC(f0),sc:{},w,h,feet:y1+1,bw:x1-x0+1,bh:y1-y0+1,cxo:(x0+x1+1)/2-w/2,
   pix:pix.map(([x,y,c])=>[x-w/2,y-y1-1,c]),hx:0,hy:0,ox:0,oy:0,sx:1,sy:1,ax:0,al:1,fl:0,tint:null,ta:0,hp:1,dead:false,gone:false,gh:[],ghC:null,ghT:0,aura:null,act:false,cur:false,hop:false};
  u.flip=u.side==='E'?-1:1;S.units.push(u);S.layout();return u};
 S.clear=()=>{S.units=[];S.parts=[];S.fxs.forEach(f=>f.res());S.fxs=[];S.nums=[];S.texts=[];S.cut=null};
 S.unit=id=>S.units.find(u=>u.id===id);
 S.silC=(u,c)=>u.sc[c]||(u.sc[c]=sil(u.src,c));
 // 몸 중심·머리·발 위치(현재 연출 오프셋 포함)
 S.at=u=>{const b=u.big,x=u.hx+u.ox+u.ax,y=u.hy+u.oy;return{x:x+u.cxo*u.flip*b,y:y-u.bh*b/2,top:y-u.bh*b,feet:y,fx:x,w:u.bw*b,h:u.bh*b}};
 // 사선 배치: 아군은 오른쪽 위(뒤)→오른쪽 아래(앞), 적은 거울 대칭. 둘 다 화면 중앙 깊숙이 모이는 V자 원근
 S.layout=()=>{const{W,H}=S;if(!W)return;const P=S.units.filter(u=>u.side==='P'),E=S.units.filter(u=>u.side==='E');
  const sl=W<170?.07:.15,lineP=y=>W*(.73+.15*(y/H-.52)/.38),lineE=y=>W*(.29-sl*(y/H-.52)/.38);
  const np=P.length,sp=Math.min(.42,.14*(np-1)),px=W<170?.78:.80,dx=W<170?.08:.06;P.forEach((u,i)=>{const t=np<2?.5:i/(np-1),y=H*(.71-sp/2+sp*t);u.hx=Math.round(W*(px-dx*t));u.hy=Math.round(y)});
  E.filter(u=>u.big>1).forEach(u=>{u.hx=Math.round(W*.27);u.hy=Math.round(H*.88)});
  const nb=E.filter(u=>u.big===1),ne=nb.length,two=ne>=4;
  const bigE=E.some(u=>u.big>1&&!u.gone);
  if(bigE)nb.forEach((u,i)=>{const cols=ne<=2?1:2,rows=Math.ceil(ne/cols),c=i%cols,j=i/cols|0;u.hx=Math.round(W*(cols<2?.42:.40+.08*c));u.hy=Math.round(H*(rows<2?.78:.64+.26*j/(rows-1)))});else
  nb.forEach((u,i)=>{const c=two?i%2:0,j=two?i>>1:i,cnt=two?(c?ne>>1:Math.ceil(ne/2)):ne,sp2=Math.min(.36,.13*(cnt-1)),y=H*(.71-sp2/2+sp2*(cnt<2?.5:j/(cnt-1))+(c?.07:0));
   u.hx=Math.round(Math.max(10,lineE(y)+(two?(c?-14:7):0)));u.hy=Math.round(y)})};
 // ---- 갱신 ----
 function update(dt,rdt){
  S.waits=S.waits.filter(([t,res])=>{if(S.clock>=t){res();return false}return true});
  S.tws=S.tws.filter(w=>{const p=Math.min(1,(S.clock-w.t0)/w.d),e=w.ez(p);for(const k in w.to)w.o[k]=w.from[k]+(w.to[k]-w.from[k])*e;if(p>=1){w.res();return false}return true});
  S.fxs=S.fxs.filter(f=>{const p=(S.clock-f.t0)/f.d;if(p>=1){f.res();return false}if(f.upd&&dt>0)f.upd(p,dt);return true});
  const k=dt/16;S.parts=S.parts.filter(p=>{p.age+=dt;if(p.age>=p.life)return false;p.vy+=p.ay*k;p.vx*=Math.pow(p.dr,k);p.vy*=Math.pow(p.dr,k);p.x+=p.vx*k;p.y+=p.vy*k;return true});
  for(const u of S.units){u.fl=Math.max(0,u.fl-dt/110);u.ta=Math.max(0,u.ta-dt/380);u.ax=lerp(u.ax,u.act&&u.side==='P'&&!u.dead?-6:0,Math.min(1,rdt/60));
   if(u.ghC&&dt>0&&(u.ghT+=dt)>22){u.ghT=0;const x=u.hx+u.ox+u.ax,y=u.hy+u.oy,l=u.gh[u.gh.length-1];if(!l||Math.abs(l.x-x)+Math.abs(l.y-y)>=3)u.gh.push({x,y,t:S.clock,sx:u.sx,sy:u.sy})}u.gh=u.gh.filter(g=>S.clock-g.t<170)}
  S.nums=S.nums.filter(n=>S.clock-n.t<1100);S.texts=S.texts.filter(n=>S.clock-n.t<n.d);if(S.cut&&S.clock-S.cut.t>S.cut.d)S.cut=null;
  const c=S.cam,q=1-Math.pow(1-c.sp,rdt/16);c.x=lerp(c.x,c.tx,q);c.y=lerp(c.y,c.ty,q);c.z=lerp(c.z,c.tz,q);
  S.shk*=Math.pow(.86,rdt/16);if(S.shk<.3)S.shk=0;S.flashes=S.flashes.filter(f=>S.rt-f.t<f.d);
  if(window.BTL_BG&&S.bg)BTL_BG.ambUpd(S,rdt)}
 // ---- 그리기 ----
 function drawU(u,g){if(u.gone)return;const b=u.big,dead=u.dead&&u.side==='P',low=u.hp<.25&&!u.dead;
  let X=u.hx+u.ox+u.ax,Y=u.hy+u.oy,fi=0,bob=0;// 대기 중엔 정지: 걷기 프레임·위아래 흔들림 없음
  if(u.hop&&!u.dead)Y-=Math.round(Math.abs(Math.sin(S.rt/160))*5);
  const img=dead?u.gy:u.fr[fi],sy=u.sy*(low?.86:1);
  const T=()=>{g.translate(Math.round(X),Math.round(Y+bob*b));if(dead){g.translate(-u.feet/2,-u.w/2+2);g.rotate(Math.PI/2)}g.scale(u.flip*u.sx*b,sy*b)};
  if(u.aura&&!u.dead){const ac=S.silC(u,u.aura),pl=.5+.5*Math.sin(S.rt/70);g.save();g.translate(Math.round(X),Math.round(Y+bob*b));g.scale(u.flip*b,b);
   for(const[dx,dy,al]of[[2,0,.35],[-2,0,.35],[0,-2,.35],[1,0,1],[-1,0,1],[0,1,1],[0,-1,1]]){g.globalAlpha=al*(.55+.45*pl);g.drawImage(ac,-u.w/2+dx,-u.feet+dy)}g.restore();
   if((S.rt/90|0)%2)H.px(S.fa,X+Math.sin(S.rt/50)*u.bw*b*.6,Y-((S.rt/6)%(u.bh*b)),u.aura)}
  g.save();g.globalAlpha=u.al;T();g.drawImage(img,-u.w/2,-u.feet);
  if(u.fl>0){g.globalAlpha=u.al*Math.min(1,u.fl);g.drawImage(u.wh,-u.w/2,-u.feet)}
  if(u.ta>0&&u.tint){g.globalAlpha=u.al*Math.min(1,u.ta)*.65;g.drawImage(S.silC(u,u.tint),-u.w/2,-u.feet)}g.restore();
  if(low&&(S.rt/600|0)%3===0)H.px(g,X+4*u.flip,Y-u.bh*b+2+((S.rt/80|0)%4),'#9ad8ff')}
 function drawGhosts(u){if(!u.gh.length||!u.ghC)return;const c=S.silC(u,u.ghC),b=u.big;for(const q of u.gh){S.fa.globalAlpha=.55*(1-(S.clock-q.t)/170);S.fa.save();
  S.fa.translate(Math.round(q.x),Math.round(q.y));S.fa.scale(u.flip*q.sx*b,q.sy*b);S.fa.drawImage(c,-u.w/2,-u.feet);S.fa.restore()}S.fa.globalAlpha=1}
 function arrow(g,x,y,c){y=Math.round(y-2-((S.rt/220|0)%2));x=Math.round(x);g.fillStyle='#000';g.fillRect(x-3,y-1,7,1);g.fillRect(x-4,y-1,1,2);g.fillRect(x+3,y-1,1,2);
  g.fillStyle=c;for(let i=0;i<3;i++)g.fillRect(x-2+i,y+i,5-2*i,1);g.fillStyle='#000';g.fillRect(x-3+3,y+3,1,1)}
 function render(){const{W,H:Hh,lg,fa,fn}=S;if(!W)return;lg.clearRect(0,0,W,Hh);fa.clearRect(0,0,W,Hh);fn.clearRect(0,0,W,Hh);
  const c=S.cam,vw=W/c.z,vh=Hh/c.z,sx0=cl(c.x-vw/2,0,W-vw),sy0=cl(c.y-vh/2,0,Hh-vh),pdx=sx0+vw/2-W/2;
  if(window.BTL_BG&&S.bg)BTL_BG.draw(S,lg,pdx,'back');
  const us=S.units.slice().sort((a,b)=>a.hy+a.oy-b.hy-b.oy);
  for(const u of us){if(u.gone||u.al<.1)continue;const a=S.at(u),w=Math.max(5,Math.round(u.bw*u.big*(u.dead&&u.side==='P'?1.1:.8)/2));lg.globalAlpha=.38*u.al;
   H.disc(lg,a.fx+(u.dead&&u.side==='P'?u.feet/2-2:0),u.hy+1,w,Math.max(1,Math.round(u.big*1.4)),'#000');lg.globalAlpha=1;
   if(u.side==='P'&&!u.dead){lg.globalAlpha=.45;H.ring(lg,a.fx,u.hy+1,w+1,Math.max(1.5,u.big*1.6),u.act?'#ffd84a':'#5ab8ff');lg.globalAlpha=1}}
  for(const u of us)drawGhosts(u);for(const u of us)drawU(u,lg);
  if(window.BTL_BG&&S.bg)BTL_BG.draw(S,lg,pdx,'front');
  if(S.dim.a>0){lg.globalAlpha=S.dim.a;lg.fillStyle=S.dim.c;lg.fillRect(0,0,W,Hh);lg.globalAlpha=1}
  for(const f of S.fxs)if(f.draw)f.draw(fa,fn,(S.clock-f.t0)/f.d);
  for(const p of S.parts){const g=p.add?fa:fn,t=p.age/p.life,col=p.cols[Math.min(p.cols.length-1,t*p.cols.length|0)],sz=p.shr?Math.max(1,Math.ceil(p.sz*(1-t))):p.sz;
   if(p.ln)H.line(g,p.x,p.y,p.x-p.vx*p.ln,p.y-p.vy*p.ln,col,1);else{g.fillStyle=col;g.fillRect(Math.round(p.x-sz/2),Math.round(p.y-sz/2),sz,sz)}}
  lg.drawImage(S.FN,0,0);lg.globalCompositeOperation='lighter';lg.drawImage(S.FA,0,0);lg.globalCompositeOperation='source-over';
  for(const u of S.units){if(u.gone||u.dead)continue;const a=S.at(u);if(u.cur)arrow(lg,a.x,a.top-3,'#ffd84a');else if(u.act&&u.side==='P')arrow(lg,a.x,a.top-3,'#ffffff')}
  // 화면으로
  const k=S.s*c.z,sh=S.shk?[rr(-S.shk,S.shk)*S.s|0,rr(-S.shk,S.shk)*S.s|0]:[0,0];dg.imageSmoothingEnabled=false;dg.fillStyle='#000';dg.fillRect(0,0,D.width,D.height);
  dg.drawImage(S.L,sx0,sy0,vw,vh,sh[0],sh[1],D.width,D.height);
  S.bb.clearRect(0,0,S.B.width,S.B.height);S.bb.drawImage(S.FA,sx0,sy0,vw,vh,0,0,S.B.width,S.B.height);
  dg.save();dg.imageSmoothingEnabled=true;dg.globalCompositeOperation='lighter';dg.globalAlpha=.7;dg.drawImage(S.B,sh[0],sh[1],D.width,D.height);dg.restore();
  dg.drawImage(vig,0,0);
  S._v={sx0,sy0,k};const scr=(x,y)=>[(x-sx0)*k+sh[0],(y-sy0)*k+sh[1]];
  for(const u of S.units){if(u.side!=='E'||u.gone||!u.name)continue;const a=S.at(u),[x,y]=scr(a.x,a.feet+2),fs=Math.max(11,Math.round(S.s*5));dg.globalAlpha=Math.min(1,u.al==null?1:u.al);dg.font=`bold ${fs}px sans-serif`;dg.textAlign='center';dg.textBaseline='top';dg.lineJoin='round';dg.lineWidth=Math.max(3,fs/4);dg.strokeStyle='#10081a';dg.strokeText(u.name,x,y);dg.fillStyle='#f4ecd0';dg.fillText(u.name,x,y);dg.textBaseline='alphabetic';dg.globalAlpha=1}
  for(const n of S.nums)drawNum(n,scr);for(const t of S.texts)drawTxt(t,scr);
  if(S.cut)drawCut();
  for(const f of S.flashes){dg.globalAlpha=f.a*(1-(S.rt-f.t)/f.d);dg.fillStyle=f.c;dg.fillRect(0,0,D.width,D.height)}dg.globalAlpha=1;
  if(S.wipe){const p=(S.rt-S.wipe.t)/S.wipe.d;if(p>=1)S.wipe=null;else{const n=12,bh=Math.ceil(D.height/n);dg.fillStyle='#000';
   for(let i=0;i<n;i++){const q=cl(p*1.5-i*.04,0,1),w=D.width*(1-EZ.in(q));dg.fillRect(i%2?D.width-w:0,i*bh,w,bh)}}}}
 function bounce(a){return a<160?-9*EZ.out(a/160):a<300?-9+7*EZ.in((a-160)/140):a<380?-2-2*Math.sin((a-300)/80*Math.PI):-2}
 function drawNum(n,scr){const u=n.u,a=S.clock-n.t,at=S.at(u),[x,y]=scr(at.x,at.top-2+bounce(a)-n.st*7),ps=Math.max(2,Math.round(S.s*(n.kind==='crit'?1.7:1))),
  col=NUMC[n.kind]||'#fff',w=n.v.length*4*ps-ps;dg.globalAlpha=a>850?1-(a-850)/250:1;let x0=Math.round(x-w/2);
  for(const ch of n.v){const f=FONT[ch];if(f){for(let pass=0;pass<2;pass++){dg.fillStyle=pass?col:'#10081a';const o=pass?0:ps;
   for(let i=0;i<15;i++)if(f[i]==='1'){const px=x0+(i%3)*ps,py=Math.round(y+(i/3|0)*ps);if(pass)dg.fillRect(px,py,ps,ps);else dg.fillRect(px-o,py-o,ps*3,ps*3)}}}x0+=4*ps}dg.globalAlpha=1}
 function drawTxt(t,scr){const a=S.clock-t.t,[x,y]=scr(t.x,t.y+bounce(a)),fs=Math.round(S.s*6*t.sz);dg.globalAlpha=a>t.d-250?Math.max(0,(t.d-a)/250):1;
  dg.font=`900 italic ${fs}px sans-serif`;dg.textAlign='center';dg.lineJoin='round';dg.lineWidth=Math.max(3,fs/5);dg.strokeStyle='#10081a';dg.strokeText(t.str,x,y);dg.fillStyle=t.col;dg.fillText(t.str,x,y);dg.globalAlpha=1}
 // 컷인: 띠가 열리고 캐릭터 실루엣이 미끄러지며 속도선
 function drawCut(){const c=S.cut,p=(S.clock-c.t)/c.d,Wd=D.width,Hd=D.height,o=p<.15?EZ.out(p/.15):p>.85?1-EZ.in((p-.85)/.15):1,bh=Hd*.36*o,cy=Hd*.42;if(bh<1)return;
  dg.save();dg.beginPath();dg.rect(0,cy-bh/2,Wd,bh);dg.clip();dg.fillStyle='rgba(8,8,24,.88)';dg.fillRect(0,cy-bh/2,Wd,bh);
  dg.fillStyle=c.col;for(let i=0;i<14;i++){const y=cy-bh/2+((i*53+S.clock*.9*(i%3+1))%bh),l=(i*97%Wd)*.5+60;dg.globalAlpha=.35;dg.fillRect(((i*211-S.clock*2.2)%(Wd+l)+Wd+l)%(Wd+l)-l,y,l,Math.max(2,S.s))}
  dg.globalAlpha=1;const u=c.u,sc=Math.max(2,Math.floor(bh*(u.big>1?1.3:.92)/u.bh)),img=u.fr[0],fromR=u.side==='P',x=fromR?Wd*(.72-.06*p):Wd*(.28+.06*p);
  dg.imageSmoothingEnabled=false;dg.save();dg.translate(x,cy+u.bh*sc*.5);dg.scale(u.flip*sc,sc);dg.globalAlpha=.9;dg.drawImage(S.silC(u,c.col),-u.w/2+1.5,-u.feet+1);dg.globalAlpha=1;dg.drawImage(img,-u.w/2,-u.feet);dg.restore();
  const fs=Math.round(bh*.32);dg.font=`900 italic ${fs}px sans-serif`;dg.textAlign=fromR?'left':'right';dg.lineWidth=Math.max(4,fs/6);dg.strokeStyle='#10081a';
  const tx=fromR?Wd*.06+(1-o)*-80:Wd*.94+(1-o)*80;dg.strokeText(c.txt,tx,cy+fs*.35);dg.fillStyle=c.col;dg.fillText(c.txt,tx,cy+fs*.35);
  dg.restore();dg.fillStyle=c.col;dg.fillRect(0,cy-bh/2,Wd,Math.max(2,S.s));dg.fillRect(0,cy+bh/2-Math.max(2,S.s),Wd,Math.max(2,S.s))}
 function frame(t){if(!alive)return;requestAnimationFrame(frame);const rdt=Math.min(50,t-last);last=t;let dt=rdt;if(S.stop>0){S.stop-=rdt;dt=0}
  S.dt=dt;S.clock+=dt;S.rt+=rdt;update(dt,rdt);render();if(S.onFrame)S.onFrame(rdt)}
 S.resize();requestAnimationFrame(frame);return S}
window.BTL={create,H,EZ};
})();
