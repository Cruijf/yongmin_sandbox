// battle_fx.js — 전투 연출 시퀀스. 모든 함수는 (S, 유닛..., 결과) → Promise.
// 결과(데미지·명중·처치)는 게임 로직이 정하고, 여기서는 보여주기만 한다.
(()=>{'use strict';
const{H,EZ}=BTL,R=Math.random,rr=(a,b)=>a+R()*(b-a),lerp=(a,b,t)=>a+(b-a)*t;
const COL={fire:['#ffffff','#fff0a0','#ffc040','#ff6a10','#c02008','#601008'],ice:['#ffffff','#d0f4ff','#80d0ff','#3a80e0','#1a3a90'],
 bolt:['#ffffff','#fffbd0','#ffe860','#a0c8ff'],wind:['#ffffff','#d0ffe0','#80f0b0','#30b070'],holy:['#ffffff','#fff8d0','#ffe890','#ffc850'],
 dark:['#ffffff','#f0c0ff','#b060ff','#6020c0','#300060'],heal:['#ffffff','#e0ffd0','#90ff90','#30c060'],blood:['#ffffff','#ffd0d0','#ff5050','#a01020'],
 gold:['#ffffff','#fff6a0','#ffd84a','#e09020'],spark:['#ffffff','#fff0a0','#ffb040']};
const AURA={fire:'#ff8030',ice:'#80d0ff',bolt:'#ffe860',wind:'#80f0b0',holy:'#ffe890',dark:'#b060ff',heal:'#90ff90'};
// ---- 공통 부품 ----
function burst(S,x,y,n,cols,sp=2.5,o={}){for(let i=0;i<n;i++){const a=o.a!=null?o.a+rr(-o.spread||-.6,o.spread||.6):rr(0,6.283),v=rr(sp*.3,sp);
 S.emit({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*(o.fy||1),ay:o.ay??.12,dr:o.dr??.9,life:rr(o.l0||220,o.l1||420),cols,sz:o.sz||1,ln:o.ln??1.4,shr:o.shr||0,add:o.add??1})}}
function ringFx(S,x,y,r1,cols,ms=240,fy=.45,s=1){return S.fx(ms,(fa,fn,p)=>{const r=r1*EZ.out(p);H.ring(fa,x,y,r,r*fy,cols[Math.min(cols.length-1,p*cols.length|0)],s)})}
function star(S,x,y,L,col,ms=160){return S.fx(ms,(fa,fn,p)=>{const l=L*(1-p);H.line(fa,x-l,y,x+l,y,col);H.line(fa,x,y-l,x,y+l,col);H.line(fa,x-l*.4,y-l*.4,x+l*.4,y+l*.4,'#ffffff');H.line(fa,x-l*.4,y+l*.4,x+l*.4,y-l*.4,'#ffffff')})}
// 피격 공통: 경직 + 흔들림 + 흰 번쩍 + 넉백 + 숫자
async function impact(S,t,dmg,o={}){const a=S.at(t),dir=t.side==='E'?-1:1;S.hit(o.stop??70);S.shake(o.shake??2.5);t.fl=1.2;if(o.tint){t.tint=o.tint;t.ta=1}
 if(o.flash)S.flash(o.flash,140,o.fa??.35);if(dmg!=null)S.num(t,dmg,o.kind||(t.side==='P'?'hurt':'dmg'));
 S.tw(t,{ox:dir*(o.kb??5)},60,'out').then(()=>S.tw(t,{ox:0},220,'out'))}
// ---- 이동 ----
function frontOf(S,a,t,gap=5){const T=S.at(t),A=S.at(a),side=t.side==='E'?1:-1;return{dx:T.x+side*(T.w/2+A.w/2+gap)-(a.hx+a.cxo*a.flip),dy:(t.hy-a.hy)*.85}}
async function dashTo(S,a,dx,dy,ms=150,col='#7fd8ff'){a.ghC=col;await S.tw(a,{ox:dx,oy:dy,sx:1.12,sy:.9},ms,'in');a.sx=1;a.sy=1}
async function jumpBack(S,a,ms=280){const dx=a.ox,dy=a.oy;await S.fx(ms,null,p=>{a.ox=lerp(dx,0,EZ.io(p));a.oy=lerp(dy,0,p)-Math.sin(Math.PI*p)*12});a.ox=a.oy=0;a.ghC=null}
// ---- 베기 궤적 ----
function slashArc(S,t,dir=1,cols=['#4a90ff','#bfe8ff','#ffffff'],ms=200,big=1){const T=S.at(t),r=Math.max(10,T.h*.75)*big,a0=-2.4,a1=.9;
 return S.fx(ms,(fa,fn,p)=>{const hd=EZ.out(Math.min(1,p*1.7)),tl=EZ.in(p),N=26;for(let k=0;k<=N;k++){const f=k/N,q=lerp(tl,hd,f),a=lerp(a0,a1,q),w=1+Math.round(2.5*f*big);
  const c=f>.75?cols[2]:f>.35?cols[1]:cols[0];for(let j=0;j<w;j++){const rr2=r-j;H.px(fa,T.x+Math.cos(a)*rr2*dir,T.y+Math.sin(a)*rr2*.8,c)}}})}
function xSlash(S,t){const T=S.at(t),L=Math.max(16,T.h*1.2);return S.fx(380,(fa,fn,p)=>{
 for(const[i,s0]of[[0,0],[1,.25]]){const q=Math.min(1,Math.max(0,(p-s0)/.3)),d=i?1:-1,x0=T.x-L*d,y0=T.y-L,x1=lerp(x0,T.x+L*d,EZ.out(q)),y1=lerp(y0,T.y+L,EZ.out(q));if(q<=0)continue;
  const w=p>.7?Math.max(1,Math.round(5*(1-(p-.7)/.3))):5;H.line(fa,x0,y0,x1,y1,'#ffd84a',w+2);H.line(fa,x0,y0,x1,y1,'#ffffff',Math.max(1,w-2))}
 if(p>.45&&p<.8)H.line(fa,0,T.y,S.W,T.y,'#ffffff',1)})}
// ---- 행동 ----
const F={};
F.intro=async S=>{S.wipe={t:S.rt,d:650};const E=S.units.filter(u=>u.side==='E'),P=S.units.filter(u=>u.side==='P');
 E.forEach(u=>{u.al=0;u.fl=2});P.forEach((u,i)=>{u.ox=70+i*12});await S.wait(200);
 E.forEach((u,i)=>S.wait(i*70).then(()=>S.tw(u,{al:1},260,'lin')));await Promise.all(P.map((u,i)=>S.wait(i*60).then(()=>S.tw(u,{ox:0},420,'out'))))};
// 일반 공격(아군→적). o={dmg,crit,miss,kill}
F.slash=async(S,a,t,o={})=>{const A=S.at(a),T=S.at(t);S.focus((A.x+T.x)/2,(A.y+T.y)/2,1.08);
 await S.tw(a,{ox:5,sx:.86,sy:1.12},110,'out');
 if(o.crit){S.dimTo(.55,120);a.aura='#ffd84a';await S.cutin(a,'#ffd84a','회심의 일격!',620);a.aura=null}
 const{dx,dy}=frontOf(S,a,t);await dashTo(S,a,dx,dy,o.crit?120:150,o.crit?'#ffd84a':'#7fd8ff');
 if(o.miss){S.fx(160,(fa,fn,p)=>{for(let i=0;i<3;i++){const y=T.y-6+i*4,x=T.x+14-p*36;H.line(fa,x,y,x+12,y,i===1?'#ffffff':'#a0b0c8')}});
  await S.tw(t,{ox:-12,oy:-3},120,'out');S.txt(T.x,T.top-4,'MISS','#c8d0e0',800,.8);await S.wait(260);S.tw(t,{ox:0,oy:0},200)}
 else if(o.crit){S.focus(T.x,T.y,1.28,.3);xSlash(S,t);await S.wait(110);impact(S,t,o.dmg,{stop:170,shake:7,flash:'#ffffff',fa:.7,kind:'crit',kb:9});
  burst(S,T.x,T.y,30,COL.gold,4,{ln:2});ringFx(S,T.x,T.y,26,COL.gold,320,.5,2);star(S,T.x,T.y,18,'#ffd84a',220);await S.wait(320)}
 else{const dir=R()<.5?1:-1;slashArc(S,t,dir);await S.wait(70);impact(S,t,o.dmg);burst(S,T.x,T.y,12,COL.spark,3,{a:dir>0?.5:2.6,spread:1});star(S,T.x,T.y,9,'#bfe8ff');ringFx(S,T.x,T.y,12,['#ffffff','#7fd8ff']);await S.wait(200)}
 if(o.kill)F.die(S,t);await jumpBack(S,a);S.camReset();S.dimTo(0,200)};
// 연속기: hits=[n,n,...] 마지막 타는 띄우기
F.combo=async(S,a,t,o={})=>{const hits=o.hits||[1,1,1],T=S.at(t);S.focus((S.at(a).x+T.x)/2,T.y,1.12);
 await S.tw(a,{ox:5,sx:.86,sy:1.12},90);const{dx,dy}=frontOf(S,a,t,3);await dashTo(S,a,dx,dy,120,'#b8a0ff');
 for(let i=0;i<hits.length;i++){const last=i===hits.length-1,dir=i%2?-1:1;a.oy=dy-(i%2?3:0);
  slashArc(S,t,dir,last?['#ff6a10','#ffd84a','#ffffff']:['#7a50ff','#c8b8ff','#ffffff'],last?240:150,last?1.3:1);await S.wait(last?90:55);
  impact(S,t,hits[i],{stop:last?130:45,shake:last?5:1.5,kb:last?8:3,kind:last?'crit':'dmg'});burst(S,T.x,T.y,last?22:8,last?COL.fire:COL.spark,last?4:2.5);
  if(last){S.tw(t,{oy:-8},120,'out').then(()=>S.tw(t,{oy:0},260,'in'));S.txt(T.x,T.top-10,hits.length+' HIT!','#ffd84a',1000,1)}
  await S.wait(last?260:110)}
 if(o.kill)F.die(S,t);await jumpBack(S,a);S.camReset()};
// 마법: el=fire|ice|bolt|wind|holy, tg=[유닛], o={dmgs:[], kills:[]}
F.spell=async(S,a,tg,el,o={})=>{await castUp(S,a,el);S.focus(tg.length>1?S.W*.3:S.at(tg[0]).x,S.H*.6,tg.length>1?1:1.1);
 await Promise.all(tg.map((t,i)=>S.wait(i*110).then(()=>EL[el](S,a,t,o.dmgs?.[i]))));
 tg.forEach((t,i)=>{if(o.kills?.[i])F.die(S,t)});a.aura=null;S.tw(a,{ox:0},200);S.dimTo(0,250);S.camReset();await S.wait(200)};
async function castUp(S,a,el){const c=COL[el],A=S.at(a),dir=a.side==='P'?-1:1;S.dimTo(el==='bolt'?.6:.4,250,el==='dark'?'#140020':'#000');S.tw(a,{ox:dir*8},160);a.aura=AURA[el];
 const fx=S.fx(620,(fa,fn,p)=>{const x=A.fx+dir*8,y=a.hy+1,r=10+A.w*.3,rot=S.clock/180;H.ring(fa,x,y,r*EZ.out(Math.min(1,p*2)),r*.32,c[2]);H.ring(fa,x,y,r*.65,r*.2,c[1]);
  for(let k=0;k<6;k++){const q=k/6*6.283+rot;H.px(fa,x+Math.cos(q)*r,y+Math.sin(q)*r*.32,c[0],2)}},(p,dt)=>{if(R()<.6){const q=rr(0,6.283),d=rr(14,22),hx=A.x+dir*6,hy2=A.y;
  S.emit({x:hx+Math.cos(q)*d,y:hy2+Math.sin(q)*d,vx:-Math.cos(q)*d/14,vy:-Math.sin(q)*d/14,ay:0,dr:1,life:230,cols:c.slice(0,3),ln:1.2})}});
 await S.wait(560);burst(S,A.x+dir*6,A.y,10,c,2.2,{ay:0});await S.wait(60)}
const EL={};
EL.fire=async(S,a,t,dmg)=>{const A=S.at(a),T=S.at(t),x0=A.x-6*a.flip,y0=A.y,c=COL.fire;let px=x0,py=y0;
 await S.fx(280,(fa,fn,p)=>{H.disc(fa,px,py,3,3,c[2]);H.disc(fa,px,py,1.5,1.5,c[0])},(p,dt)=>{const e=EZ.in(p);px=lerp(x0,T.x,e);py=lerp(y0,T.y,e)-Math.sin(Math.PI*p)*12;
  for(let i=0;i<2;i++)S.emit({x:px+rr(-1,1),y:py+rr(-1,1),vx:rr(-.3,.3),vy:rr(-.5,0),ay:-.02,life:rr(180,320),cols:c.slice(1),sz:2,shr:1,ln:0})});
 S.flash('#ff8030',140,.35);impact(S,t,dmg,{stop:80,shake:4,tint:'#ff8030'});ringFx(S,T.x,T.y+4,22,c,300,.4,2);
 for(let i=0;i<40;i++){const q=rr(0,6.283),v=rr(.4,2.6);S.emit({x:T.x,y:T.y,vx:Math.cos(q)*v,vy:Math.sin(q)*v*.7-.6,ay:-.05,dr:.93,life:rr(380,700),cols:c,sz:2,shr:1,ln:0})}
 for(let i=0;i<8;i++)S.emit({x:T.x+rr(-6,6),y:T.y,vx:rr(-.2,.2),vy:-rr(.2,.5),ay:0,dr:.98,life:900,cols:['rgba(70,50,50,.55)','rgba(50,40,40,.35)'],sz:3,add:0});
 await S.fx(420,(fa,fn,p)=>{for(let k=0;k<7;k++){const x=T.x-12+k*4,h=(T.h*.9+6)*Math.sin(Math.PI*Math.min(1,p*1.3))*(.6+.4*Math.sin(k*2.1+S.clock/60));
  for(let y=0;y<h;y++)H.px(fa,x+Math.sin(y*.5+S.clock/50)*1.2,T.feet-y,c[Math.min(5,1+(y/h*4|0))])}})};
EL.ice=async(S,a,t,dmg)=>{const T=S.at(t),c=COL.ice,N=7,sh=[...Array(N)].map((_,i)=>({a:i/N*6.283+rr(-.2,.2),d:rr(14,20),l:rr(5,9)}));
 await S.fx(460,(fa,fn,p)=>{const g=EZ.out(Math.min(1,p/.55)),cv=p>.6?EZ.in((p-.6)/.4):0;for(const s of sh){const d=lerp(s.d,2,cv),x=T.x+Math.cos(s.a)*d,y=T.y+Math.sin(s.a)*d*.8,l=s.l*g;
  H.line(fa,x,y,x-Math.cos(s.a)*l,y-Math.sin(s.a)*l*.8,c[2],2);H.line(fa,x,y,x-Math.cos(s.a)*l*.6,y-Math.sin(s.a)*l*.5,c[0])}});
 S.flash('#bfe8ff',160,.4);impact(S,t,dmg,{stop:110,shake:4,tint:'#80d0ff'});ringFx(S,T.x,T.y,20,c,280,.7,2);star(S,T.x,T.y,14,'#d0f4ff');
 burst(S,T.x,T.y,30,c,3,{ay:.14,ln:0,sz:2,l0:400,l1:800});for(let i=0;i<10;i++)S.emit({x:T.x+rr(-10,10),y:T.y+rr(-6,6),vx:rr(-.2,.2),vy:-.1,ay:0,life:800,cols:['rgba(200,240,255,.35)'],sz:3,add:0});
 await S.wait(300)};
function boltPath(x0,y0,x1,y1){let pts=[[x0,y0],[x1,y1]];for(let d=14;d>1.5;d/=2){const o=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];o.push(a,[(a[0]+b[0])/2+rr(-d,d),(a[1]+b[1])/2])}o.push(pts[pts.length-1]);pts=o}return pts}
EL.bolt=async(S,a,t,dmg)=>{const T=S.at(t),c=COL.bolt;let path=null,br=[],tick=-1;const draw=(fa,w,col)=>{for(let i=0;i<path.length-1;i++)H.line(fa,path[i][0],path[i][1],path[i+1][0],path[i+1][1],col,w);for(const b of br)for(let i=0;i<b.length-1;i++)H.line(fa,b[i][0],b[i][1],b[i+1][0],b[i+1][1],col,1)};
 const reg=()=>{path=boltPath(T.x+rr(-14,14),-4,T.x,T.y);br=[1,2].map(()=>{const s=path[(path.length*rr(.3,.7))|0];return boltPath(s[0],s[1],s[0]+rr(-18,18),s[1]+rr(8,22)).slice(0,6)})};
 S.flash('#ffffff',120,.9);impact(S,t,dmg,{stop:110,shake:6,tint:'#ffe860'});burst(S,T.x,T.feet,18,c,3.5,{ay:.1,ln:2.5});ringFx(S,T.x,T.feet,24,c,260,.35,2);
 await S.fx(420,(fa,fn,p)=>{const k=S.clock/55|0;if(k!==tick){tick=k;reg()}if(p>.75&&k%2)return;draw(fa,3,c[3]);draw(fa,1,c[0])},
  ()=>{if(R()<.5){const q=rr(0,6.283);S.emit({x:T.x+Math.cos(q)*8,y:T.y+Math.sin(q)*8,vx:rr(-1,1),vy:rr(-1,1),ay:0,life:90,cols:[c[0],c[2]],ln:3})}})};
EL.wind=async(S,a,t,dmg)=>{const T=S.at(t),c=COL.wind,top=T.h+18;let hit=0;
 await S.fx(620,(fa,fn,p)=>{const hh=top*EZ.out(Math.min(1,p*1.6));for(let h=0;h<hh;h+=1.5){const r=3+h*.42,an=S.clock/45+h*.32;if((h|0)%3===0)continue;
  H.px(fa,T.x+Math.cos(an)*r,T.feet-h+Math.sin(an)*r*.28,h%6<3?c[0]:c[2])}},(p)=>{if(!hit&&p>.35){hit=1;impact(S,t,dmg,{stop:60,shake:3,tint:'#80f0b0'})}
  if(R()<.5){const q=rr(0,6.283);S.emit({x:T.x+Math.cos(q)*6,y:T.feet-rr(0,top),vx:Math.cos(q)*1.6,vy:-rr(.3,1),ay:.02,life:500,cols:['#a0e070','#60b040'],sz:2,ln:0,add:0})}})};
EL.holy=async(S,a,t,dmg)=>{const T=S.at(t),c=COL.holy;let hit=0;
 await S.fx(640,(fa,fn,p)=>{const w=Math.sin(Math.PI*p)*(T.w*.5+5);fa.fillStyle=c[3];fa.fillRect(Math.round(T.x-w),0,Math.round(w*2),T.feet);fa.fillStyle=c[2];fa.fillRect(Math.round(T.x-w*.6),0,Math.round(w*1.2),T.feet);
  fa.fillStyle=c[0];fa.fillRect(Math.round(T.x-w*.25),0,Math.max(1,Math.round(w*.5)),T.feet);H.ring(fa,T.x,T.feet,w*1.8,w*.5,c[1])},
  p=>{if(!hit&&p>.35){hit=1;S.flash('#fff8d0',150,.5);impact(S,t,dmg,{stop:90,shake:3,tint:'#fff0a0'})}
   if(R()<.7)S.emit({x:T.x+rr(-10,10),y:rr(0,T.feet),vx:0,vy:-rr(.5,1.2),ay:0,life:400,cols:c,ln:0})})};
EL.dark=async(S,a,t,dmg)=>{const A=S.at(a),T=S.at(t),c=COL.dark,orbs=[0,1,2].map(j=>({a:j*2.1+rr(0,1)}));let pp=0;
 await S.fx(380,(fa,fn,p)=>{pp=p;for(const b of orbs){const e2=EZ.in(p),x=lerp(A.x,T.x,e2)+Math.sin(p*9+b.a)*10*(1-p),y=lerp(A.y,T.y,e2)+Math.cos(p*9+b.a)*8*(1-p);H.disc(fa,x,y,2,2,c[2]);H.px(fa,x,y,c[0])}},
  ()=>orbs.forEach(()=>S.emit({x:lerp(A.x,T.x,EZ.in(pp))+rr(-2,2),y:lerp(A.y,T.y,EZ.in(pp))+rr(-2,2),vx:0,vy:0,ay:0,life:200,cols:c.slice(2),ln:0})));
 impact(S,t,dmg,{stop:90,shake:4,tint:'#b060ff',flash:'#6020c0',fa:.3});burst(S,T.x,T.y,20,c,3,{ay:0});
 await S.fx(320,(fa,fn,p)=>{const r=14*(1-EZ.in(p));H.disc(fn,T.x,T.y,r,r*.8,'#100018');H.ring(fa,T.x,T.y,r+2,(r+2)*.8,c[2]);H.ring(fa,T.x,T.y,20*EZ.out(p),16*EZ.out(p),c[3])})};
// 회복/소생
F.heal=async(S,a,t,amt,o={})=>{if(a!==t)await castUp(S,a,'heal');else{a.aura=AURA.heal;S.dimTo(.25,150)}await F.healAt(S,t,amt,o);a.aura=null;S.tw(a,{ox:0},200);S.dimTo(0,200);S.camReset();await S.wait(250)};
F.healAt=async(S,t,amt,o={})=>{const T=S.at(t),c=COL.heal;
 if(o.rev){t.dead=false;t.fl=2;S.flash('#fff8d0',200,.6)}t.tint='#90ff90';t.ta=1.5;ringFx(S,T.fx,t.hy,16,c,420,.35);S.wait(120).then(()=>ringFx(S,T.fx,t.hy,10,c,380,.35));
 await S.fx(650,(fa,fn,p)=>{const w=Math.sin(Math.PI*p)*(T.w*.4+3);fa.globalAlpha=.5;fa.fillStyle=c[3];fa.fillRect(Math.round(T.x-w),T.top-10,Math.round(w*2),T.feet-T.top+10);fa.globalAlpha=1},
  ()=>{if(R()<.5){const x=T.x+rr(-T.w*.6,T.w*.6),y=T.feet-rr(0,6);for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])S.emit({x:x+dx,y:y+dy,vx:0,vy:-.6,ay:0,life:520,cols:c,ln:0})}});
 if(amt)S.num(t,amt,o.mp?'mp':'heal')};
// 적 공격
F.eAtk=async(S,e,t,o={})=>{const T=S.at(t);S.dimTo(.25,100);e.fl=1.3;await S.wait(130);e.fl=1.3;await S.wait(110);
 const f=frontOf(S,e,t,4),k=e.big>1?.25:1;await dashTo(S,e,f.dx*k,f.dy*k,140,'#ff5050');
 if(o.miss){await S.tw(t,{ox:12,oy:-3},120);S.txt(T.x,T.top-4,'MISS','#c8d0e0',800,.8);await S.wait(240);S.tw(t,{ox:0,oy:0},200)}
 else{S.fx(200,(fa,fn,p)=>{const q=EZ.out(Math.min(1,p*2));for(const o2 of[-4,0,4]){const x0=T.x+8+o2,y0=T.y-10,x1=lerp(x0,x0-14,q),y1=lerp(y0,y0+20,q);H.line(fa,x0,y0,x1,y1,p<.5?'#ffffff':'#ff4040',2)}});
  await S.wait(60);impact(S,t,o.dmg,{stop:80,shake:e.big>1?7:4,flash:'#ff2020',fa:.25,tint:'#ff3030',kb:7});burst(S,T.x,T.y,10,COL.blood,2.5,{a:2.2,spread:.8});await S.wait(200)}
 if(o.kill)F.down(S,t);await jumpBack(S,e,220);S.dimTo(0,150)};
// 적 주문: 어둠 구슬이 휘어 날아가 내파
F.eSpell=async(S,e,tg,o={})=>{await castUp(S,e,'dark');await Promise.all(tg.map((t,i)=>S.wait(i*90).then(async()=>{await EL.dark(S,e,t,o.dmgs?.[i]);if(o.kills?.[i])F.down(S,t)})));
 e.aura=null;S.tw(e,{ox:0},200);S.dimTo(0,250);S.camReset()};
// 보스 필살: 기 모으기 → 컷인 → 지면 충격파가 아군을 순서대로 휩씀
F.boss=async(S,e,tg,o={})=>{const E=S.at(e),c=COL.fire;S.dimTo(.7,300,'#1a0004');S.focus(E.x,E.y,1.18,.06);e.aura='#ff3030';
 await S.fx(900,null,(p)=>{S.shake(1.2);for(let i=0;i<2;i++){const q=rr(0,6.283),d=rr(30,50);S.emit({x:E.x+Math.cos(q)*d,y:E.y+Math.sin(q)*d,vx:-Math.cos(q)*d/16,vy:-Math.sin(q)*d/16,ay:0,life:260,cols:['#ffffff','#ff8030','#ff2020'],ln:2})}});
 await S.cutin(e,'#ff3030',o.name||'필살!!',760);S.camReset(.2);
 await S.tw(e,{oy:-10,sy:1.15},160,'out');await S.tw(e,{oy:0,sy:.85},90,'in');e.sy=1;S.flash('#ffffff',200,.85);S.shake(8);S.hit(90);
 const fx0=E.fx,fy=e.hy,done=new Set(),FY=.3,need=t=>Math.hypot(S.at(t).fx-fx0,(t.hy-fy)/FY),maxR=Math.max(S.W-fx0,...tg.map(need))+12;
 await S.fx(700,(fa,fn,p)=>{const r=maxR*EZ.out(p);for(let w=0;w<3;w++)H.ring(fa,fx0,fy,r-w*3,(r-w*3)*FY,c[Math.min(5,w+1+(p*3|0))],2)},
  (p)=>{const r=maxR*EZ.out(p);if(R()<.8){const q=rr(-1.2,1.2);S.emit({x:fx0+Math.cos(q)*r,y:fy+Math.sin(q)*r*FY,vx:rr(-.5,.5),vy:-rr(1,2.5),ay:.15,life:500,cols:['#8a6a4a','#5a4030'],sz:2,add:0,ln:0})}
   tg.forEach((t,i)=>{const T=S.at(t);if(!done.has(t)&&need(t)<r){done.add(t);impact(S,t,o.dmgs?.[i],{stop:50,shake:6,tint:'#ff3030',kb:10});burst(S,T.x,T.feet,14,c,3,{a:-1.57,spread:.9});if(o.kills?.[i])S.wait(200).then(()=>F.down(S,t))}})});
 e.aura=null;S.dimTo(0,300);await S.wait(300)};
F.bossCharge=async(S,e,name,col='#ff3030')=>{const E=S.at(e);S.dimTo(.6,250,'#1a0004');S.focus(E.x,E.y,1.15,.08);e.aura=col;
 await S.fx(650,null,()=>{S.shake(1.2);for(let i=0;i<2;i++){const q=rr(0,6.283),d=rr(30,50);S.emit({x:E.x+Math.cos(q)*d,y:E.y+Math.sin(q)*d,vx:-Math.cos(q)*d/16,vy:-Math.sin(q)*d/16,ay:0,life:260,cols:['#ffffff',col,'#ff2020'],ln:2})}});
 await S.cutin(e,col,name,700);S.camReset(.2);await S.tw(e,{oy:-8,sy:1.15},140,'out');await S.tw(e,{oy:0,sy:.85},80,'in');e.sy=1;S.flash('#ffffff',180,.7);S.shake(7)};
F.bossHit=async(S,t,col='#ff3030')=>{const T=S.at(t);impact(S,t,null,{stop:70,shake:6,tint:col,kb:10});ringFx(S,T.fx,t.hy,18,COL.fire,300,.35,2);burst(S,T.x,T.feet,16,COL.fire,3,{a:-1.57,spread:.9});
 for(let i=0;i<6;i++)S.emit({x:T.fx+rr(-8,8),y:t.hy,vx:rr(-.6,.6),vy:-rr(1,2.2),ay:.15,life:500,cols:['#8a6a4a','#5a4030'],sz:2,add:0,ln:0});await S.wait(160)};
F.blink=async(S,u)=>{u.fl=1.3;await S.wait(130);u.fl=1.3;await S.wait(110)};
// 쓰러짐
F.die=async(S,u)=>{const b=u.big,X=u.hx+u.ox,Y=u.hy+u.oy;u.fl=2;await S.wait(90);
 if(b>1){for(let i=0;i<5;i++){const x=X+rr(-14,14),y=Y-rr(6,40);S.flash('#ffffff',90,.4);S.shake(5);burst(S,x,y,18,COL.fire,3,{ay:-.03,sz:2,shr:1,ln:0});ringFx(S,x,y,14,COL.fire,240,.8);await S.wait(150)}}
 u.gone=true;S.shake(2);ringFx(S,S.at(u).x,Y-u.bh*b/2,10+u.bw*b*.4,['#ffffff','#e0e0ff'],260,.8);
 for(const[px,py,c]of u.pix)if(R()<(b>1?.6:1)){const x=X+px*u.flip*b,y=Y+py*b,q=Math.atan2(py+u.bh/2,px*u.flip)||rr(0,6);
  S.emit({x,y,vx:Math.cos(q)*rr(.2,1.4)*b,vy:Math.sin(q)*rr(.2,1)-rr(.4,1.2),ay:-.015,dr:.96,life:rr(450,900),cols:['#ffffff',c,c,c],sz:b,add:0,ln:0})}
 for(let i=0;i<12;i++)S.emit({x:X+rr(-6,6)*b,y:Y-rr(0,u.bh*b),vx:0,vy:-rr(.3,.9),ay:0,life:rr(500,900),cols:COL.gold,ln:0})};
F.down=async(S,u)=>{u.dead=true;burst(S,u.hx,u.hy,10,['#d8c8b0','#a89880'],1.5,{a:-1.57,spread:1.4,ay:.08,ln:0,add:0})};
F.victory=async S=>{const P=S.units.filter(u=>u.side==='P'&&!u.dead);P.forEach(u=>u.hop=true);const xs=P.map(u=>u.hx);S.focus((Math.min(...xs)+Math.max(...xs))/2,S.H*.65,1.12,.05);
 await S.fx(1400,null,()=>{if(R()<.35){const u=P[R()*P.length|0],A=S.at(u);for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])S.emit({x:A.x+rr(-10,10)+dx,y:A.top-rr(0,8)+dy,vx:0,vy:-.3,ay:0,life:500,cols:COL.gold,ln:0})}})};
F.act=(S,u,on)=>{S.units.forEach(x=>x.act=false);if(u)u.act=on!==false};
F.target=(S,u)=>{S.units.forEach(x=>x.cur=false);if(u)u.cur=true};
F._={burst,ringFx,star,impact,frontOf,dashTo,jumpBack,slashArc,xSlash,castUp,EL,COL,AURA};
window.BFX=F;
})();
