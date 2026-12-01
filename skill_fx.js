// skill_fx.js — 스킬별 전투 이펙트 엔진(코어). 모티프는 skill_fx2.js, 스킬→레시피 표는 skill_fx_map.js.
// 레시피 문법: '모티프 키=값 플래그|다음 모티프' (예: 'tackle big|explode'). 팔레트는 스킬 속성, pal=로 덮어쓰기.
// 모든 재생 함수는 '타격 순간'에 resolve 되고, 꼬리 연출은 뒤에서 계속 재생된다.
(()=>{'use strict';
const{H,EZ}=BTL,R=Math.random,rr=(a,b)=>a+R()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
// 팔레트 [흰, 밝음, 중간, 진함, 어두움]
const PAL={
 노말:['#ffffff','#f4f0e0','#d0c8a8','#908870','#4a4638'],불꽃:['#ffffff','#fff0a0','#ffb040','#ff5010','#901808'],
 물:['#ffffff','#c8e8ff','#70b0ff','#2860d0','#102a70'],풀:['#ffffff','#e0ffc0','#90e060','#40a030','#1a5018'],
 전기:['#ffffff','#fffbd0','#ffe860','#e0a820','#806010'],얼음:['#ffffff','#e0faff','#a0e8ff','#50a8e0','#1a4a90'],
 격투:['#ffffff','#ffe0c0','#ff9050','#d03020','#601010'],독:['#ffffff','#f0c0ff','#c060e0','#803098','#3a1050'],
 땅:['#ffffff','#f8e8b0','#e0b868','#a07838','#503818'],비행:['#ffffff','#eef0ff','#b8c0ff','#7878d8','#38306a'],
 에스퍼:['#ffffff','#ffd0e8','#ff70b0','#d03080','#601040'],벌레:['#ffffff','#f0ffa0','#c8d830','#809018','#3a4808'],
 바위:['#ffffff','#f0e0b0','#c8a860','#8a6a30','#4a3818'],고스트:['#ffffff','#e0d0ff','#a080e0','#604090','#281840'],
 드래곤:['#ffffff','#d8c8ff','#9070ff','#5030d0','#200a70'],악:['#ffffff','#e8b0b0','#a04050','#502030','#180810'],
 강철:['#ffffff','#f0f4ff','#c8d0e0','#8890a8','#40465a'],페어리:['#ffffff','#fff0f8','#ffb0d0','#e870a0','#803050'],
 성:['#ffffff','#fff8d0','#ffe890','#ffc850','#a07020'],피:['#ffffff','#ffd0d0','#ff5050','#a01020','#400008'],
 마:['#ffffff','#e0e0ff','#a0a0ff','#6050e0','#201870'],뼈:['#ffffff','#f8f4e8','#e0d8c0','#a09880','#504838'],
 거미:['#ffffff','#f4f4f4','#d8d8e0','#a0a0b0','#606070'],붕대:['#ffffff','#f4ecd8','#d8ccb0','#a89878','#605540'],
 먹:['#606070','#404050','#282830','#18181f','#08080c'],잠:['#ffffff','#e0e8ff','#a0b8ff','#6070d0','#283070'],
 증기:['#ffffff','#f0f4f8','#d0dae4','#a8b4c0','#707a88'],혀:['#ffffff','#ffd0e0','#ff80a8','#c04070','#601030'],
 금:['#ffffff','#fff6a0','#ffd84a','#e09020','#805010']};
const RB=['#ff6060','#ffb040','#ffe860','#70e070','#60c0ff','#a070ff'];
const OPQ=new Set(['rock','tomb','bone','glob','coin','seed','arrow','coffin']);// 불투명(가산 합성 안 함) 모양
const CONTACT=new Set(['tackle','slash','claw','bite','thrust','punch','smash']);
const FIELD=new Set(['rain','quake','wave','pulse','spore','sigil','nova','breath','shield','eclipse','bolt','erupt','vortex','curse','pillar','explode']);
const M={};
// ---- 공통 ----
function run(S,ms,draw,upd,h=1){return new Promise(res=>{let d=0;const ok=()=>{if(!d){d=1;res()}};
 S.fx(ms,draw,(p,dt)=>{if(upd)upd(p,dt);if(typeof h==='function'?h(p):p>=h)ok()}).then(ok)})}
function moon(g,x,y,r,c){r=Math.round(r);for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++)if(xx*xx+yy*yy<=r*r&&(xx-r*.45)**2+(yy+r*.2)**2>(r*.85)**2)H.px(g,x+xx,y+yy,c)}
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))}
const HEART=['01010','11111','11111','01110','00100'];
// 작은 투사체 모양
function shp(g,sh,x,y,a,z,c,t=0){const ca=Math.cos(a),sa=Math.sin(a),Z=Math.max(1,Math.round(z));switch(sh){
 case'needle':case'arrow':{const l=(sh==='arrow'?8:5)*z;H.line(g,x,y,x-ca*l,y-sa*l,sh==='arrow'?'#a07840':c[3],1);H.line(g,x,y,x-ca*2,y-sa*2,sh==='arrow'?'#e8e8f0':c[0]);break}
 case'spear':{const l=10*z;H.line(g,x,y,x-ca*l,y-sa*l,c[3],2);H.line(g,x,y,x-ca*3,y-sa*3,c[0],2);break}
 case'ice':{H.line(g,x,y,x-ca*5*z,y-sa*5*z,c[2],2);H.line(g,x,y,x-ca*3*z,y-sa*3*z,c[0]);break}
 case'rock':case'snowball':{const k=sh==='rock';H.disc(g,x,y,2.2*z+1,2*z+1,k?c[4]:c[3]);H.disc(g,x,y,2.2*z,2*z,k?c[2]:c[1]);H.px(g,x-z,y-z,k?c[1]:c[0],Z);break}
 case'bubble':H.ring(g,x,y,2*z,2*z,c[1]);H.px(g,x-z*.7,y-z*.7,c[0]);break;
 case'leaf':{const r=a+t*.02,dx=Math.cos(r)*3*z,dy=Math.sin(r)*3*z;H.line(g,x-dx,y-dy,x+dx,y+dy,c[3],2);H.line(g,x-dx*.6,y-dy*.6,x+dx*.6,y+dy*.6,c[1]);break}
 case'feather':{H.line(g,x,y,x-ca*6*z,y-sa*6*z,c[1]);for(let i=1;i<5;i++)H.px(g,x-ca*i*z*1.4-sa*1.5,y-sa*i*z*1.4+ca*1.5,c[2]);break}
 case'bone':{const r=a+t*.03,dx=Math.cos(r)*4*z,dy=Math.sin(r)*4*z;H.line(g,x-dx,y-dy,x+dx,y+dy,'#e8e0d0',2);H.disc(g,x-dx,y-dy,1.5,1.5,'#ffffff');H.disc(g,x+dx,y+dy,1.5,1.5,'#ffffff');break}
 case'star':{const l=2.5*z;H.line(g,x-l,y,x+l,y,c[1]);H.line(g,x,y-l,x,y+l,c[1]);H.px(g,x,y,c[0],2);break}
 case'glob':H.disc(g,x,y,2.5*z,2.2*z,c[4]);H.disc(g,x-.5,y-.5,2*z,1.7*z,c[3]);H.px(g,x-z,y-z,c[1],2);break;
 case'coin':H.disc(g,x,y,2,2,'#e09020');H.px(g,x-1,y-1,'#fff6a0',2);break;
 case'seed':H.disc(g,x,y,1.5*z,1.2*z,'#6a4a20');H.px(g,x,y-1,'#a0d060');break;
 case'cres':{const cx=x-ca*3*z,cy=y-sa*3*z;for(let k=-5;k<=5;k++){const q=a+k*.26;H.px(g,cx+Math.cos(q)*4*z,cy+Math.sin(q)*4*z,Math.abs(k)<2?c[0]:Math.abs(k)<4?c[1]:c[2],z>1.4?2:1)}break}
 case'tomb':case'coffin':{const w=(sh==='tomb'?6:5)*z,h=(sh==='tomb'?8:10)*z;rect(g,x-w/2,y-h/2,w,h,sh==='tomb'?'#686870':'#5a3a28');rect(g,x-w/2,y-h/2,w,1,sh==='tomb'?'#a0a0a8':'#8a6040');
  H.line(g,x,y-h*.35,x,y+h*.1,'#202028');H.line(g,x-w*.25,y-h*.2,x+w*.25,y-h*.2,'#202028');break}
 case'moon':moon(g,x,y,3*z,c[1]);break;
 case'heart':for(let yy=0;yy<5;yy++)for(let xx=0;xx<5;xx++)if(HEART[yy][xx]==='1')H.px(g,x-2*Z+xx*Z,y-2*Z+yy*Z,yy<2?c[1]:c[2],Z);break;
 case'note':H.line(g,x+1,y-4,x+1,y,c[1]);H.disc(g,x,y,1.2,1,c[1]);H.px(g,x+2,y-4,c[1]);H.px(g,x+3,y-3,c[1]);break;
 default:H.disc(g,x,y,2.5*z,2.5*z,c[3]);H.disc(g,x,y,1.7*z,1.7*z,c[2]);H.px(g,x-.5,y-.5,c[0],Z)}}
// ---- 레시피 ----
function parse(s){return String(s).split('|').map(st=>{const[m,...a]=st.trim().split(/\s+/),o={};for(const x of a){const[k,v]=x.split('=');o[k]=v==null?1:isNaN(+v)?v:+v}return{m,o}})}
const CACHE={},rec=s=>CACHE[s]||(CACHE[s]=parse(s));
function def(ms){const m=ms.m;if(!m)return'burst';if(m.c==='h')return'heal';if(m.c==='x')return m.tg==='s'||m.tg==='A'?'buff':'hypno';return m.c==='p'?'tackle':'proj'}
const recOf=ms=>rec(ms.rec||(ms.m&&X.MAP[ms.m.n])||def(ms));
const palKey=(ms,o={})=>o.pal||ms.pal||(ms.m&&ms.m.t)||(recOf(ms)[0].o.pal)||'노말';
const palOf=(ms,o)=>PAL[palKey(ms,o)]||PAL.노말;
// ---- 문맥(K) ----
function mk(S,v,a,t,ms,st,ex){const pk=palKey(ms,st.o),c=PAL[pk]||PAL.노말,A=S.at(a),T=S.at(t);
 const K=Object.assign({S,v:v||{},a,t,c,o:st.o,A,T,d:Math.sign(T.x-A.x)||(a.side==='P'?-1:1),z:ms.boss?1.35:1,dk:pk==='먹'||!!st.o.dk,ms},ex);
 K.k=x=>x*(K.area&&!K.first?.6:1);
 K.pop=(x,y,s=1)=>{BFX._.burst(S,x,y,Math.max(4,10*s|0),c.slice(0,4),2.6*s,{add:K.dk?0:1});BFX._.ringFx(S,x,y,10*s,[c[0],c[2]],200,.7)};
 return K}
async function dash(K,ms=140){const{S,v,a,t}=K;if(a===t||(v.dashed&&v.tgt===t))return;
 if(!v.dashed)await S.tw(a,{ox:a.ox+(a.side==='P'?5:-5),sx:.86,sy:1.12},100,'out');
 const f=BFX._.frontOf(S,a,t,a.side==='E'?4:5),k=a.big>1?.25:1;await BFX._.dashTo(S,a,f.dx*k,f.dy*k,v.dashed?110:ms,K.c[2]);v.dashed=1;v.tgt=t;K.A=S.at(a);K.T=S.at(t)}
async function wind(K){const{S,v,a}=K;if(v.wound)return;v.wound=1;const dx=a.side==='P'?7:-7;
 await S.tw(a,{ox:a.ox+dx,sx:.88,sy:1.12},130,'out');S.tw(a,{ox:0,sx:1,sy:1},150,'out');K.A=S.at(a)}
async function cast(K){const{S,v,a,c}=K;if(v.cast)return;v.cast=1;const A=S.at(a),dir=a.side==='P'?-1:1;S.dimTo(.35,200);a.aura=c[2];S.tw(a,{ox:a.ox+dir*6},150);
 const x=A.fx+dir*6,y=a.hy+1,r=10+A.w*.3;
 await run(S,460,(fa,fn,p)=>{const q=EZ.out(Math.min(1,p*2)),rot=S.clock/180;H.ring(fa,x,y,r*q,r*.32*q,c[2]);H.ring(fa,x,y,r*.65*q,r*.2*q,c[1]);
  for(let k=0;k<6;k++){const an=k/6*TAU+rot;H.px(fa,x+Math.cos(an)*r*q,y+Math.sin(an)*r*.32*q,c[0],2)}},
  ()=>{if(R()<.6){const an=rr(0,TAU),d=rr(14,22);S.emit({x:A.x+Math.cos(an)*d,y:A.y+Math.sin(an)*d,vx:-Math.cos(an)*d/14,vy:-Math.sin(an)*d/14,ay:0,dr:1,life:230,cols:c.slice(0,3),ln:1.2})}});
 BFX._.burst(S,A.x+dir*6,A.y,10,c,2.2,{ay:0});K.A=S.at(a)}
async function pre(K,m){if(K.a===K.t||K.n>0||K.o.nopre)return;if(CONTACT.has(m))return dash(K);if(m==='dive'||m==='steal')return;
 if(K.ms.m?K.ms.m.c==='p':K.o.phys)return wind(K);return cast(K)}
// ---- 재생 ----
// v: 행동 문맥(돌진·시전 여부 기록), a: 시전 유닛, t: 대상 유닛, ms: {m:스킬정의|rec, u, tg, hc, boss}
async function hit(S,v,a,t,ms){if(!S||!a||!t)return;const r=recOf(ms),hc=ms.hc||(ms.hc=new Map()),n=hc.get(t)||0,first=hc.size===0;hc.set(t,n+1);
 const area=ms.m?(ms.m.tg==='E'||ms.m.tg==='A'):!!ms.all,tl=ms.tg?ms.tg.map(x=>x&&x._u).filter(u=>u&&!u.gone):null;
 const ts=area?(tl&&tl.length?tl:S.units.filter(u=>u.side===t.side&&!u.gone&&!u.dead&&!u.dying)):[t];
 for(let i=0;i<r.length;i++){const st=r[i],fd=FIELD.has(st.m);if(area&&!first&&fd)continue;const K=mk(S,v,a,t,ms,st,{n,first,area,ts,field:area&&first&&fd});
  if(i===0)await pre(K,st.m);try{await (M[st.m]||M.burst)(K)}catch(e){console.error('skfx',st.m,e)}}}
async function miss(S,v,a,t,ms){if(!S||!a||!t)return;const r=recOf(ms),K=mk(S,v,a,t,ms,r[0],{n:0,first:1});
 if(CONTACT.has(r[0].m))await dash(K);else if(a!==t)await(ms.m&&ms.m.c==='p'?wind(K):cast(K));
 const T=S.at(t);S.tw(t,{ox:t.side==='E'?-12:12,oy:-3},120,'out');S.txt(T.x,T.top-4,'MISS','#c8d0e0',800,.8);await S.wait(240);S.tw(t,{ox:0,oy:0},200)}
// 피격 반응(속성 색). n이 있으면 숫자도 띄운다.
function imp(S,t,n,ms,o={}){if(!S||!t)return;const c=palOf(ms),T=S.at(t),pw=ms&&ms.m?ms.m.pw||1:1.5;
 BFX._.impact(S,t,n,{stop:o.crit?160:40+pw*25,shake:o.crit?7:1.5+pw*1.6,tint:c[2],kind:o.crit?'crit':t.side==='P'?'hurt':'dmg',kb:3+pw*2,flash:o.crit?'#ffffff':null,fa:.6});
 BFX._.burst(S,T.x,T.y,8+pw*4|0,c.slice(0,4),2.5);if(o.crit){BFX._.star(S,T.x,T.y,16,c[1],220);S.txt(T.x,T.top-10,'급소!','#ffe040',800,.8)}}
// 적 유닛 피격(게임 연결용): 숫자 + 쓰러짐 처리
async function impE(S,v,e,n,ms){const t=e._u;if(!S||!t)return;const crit=v&&(v.mc||v.crit);if(v)v.mc=0;imp(S,t,n,ms,{crit});
 if(e.hp<=0&&!t.dying){t.dying=1;S.wait(140).then(()=>BFX.die(S,t))}await S.wait(crit?240:130)}
// ---- 상태이상·능력 변화 표시 ----
const STC={psn:PAL.독,brn:PAL.불꽃,par:PAL.전기,slp:PAL.잠,frz:PAL.얼음,cnf:PAL.에스퍼};
function status(S,u,s){if(!S||!u||u.gone)return;const c=STC[s]||PAL.노말,T=S.at(u),sh=[...Array(6)].map((_,i)=>i/6*TAU+rr(-.2,.2));u.tint=c[2];u.ta=1.6;
 if(s==='slp')S.txt(T.x+6,T.top-2,'Zz','#b8c8ff',1000,.75);if(s==='par'){u.fl=1;S.flash('#fff8a0',70,.25)}
 run(S,800,(fa,fn,p)=>{const fd=p>.75?(1-p)/.25:1;fa.globalAlpha=fd;
  if(s==='cnf')for(let i=0;i<3;i++){const an=i/3*TAU+S.clock/110;H.px(fa,T.x+Math.cos(an)*7,T.top-3+Math.sin(an)*2,c[i%2?1:2],2)}
  if(s==='frz'){const q=EZ.out(Math.min(1,p*3));for(const an of sh){const x=T.x+Math.cos(an)*T.w*.45,y=T.y+Math.sin(an)*T.h*.42;H.line(fa,x,y,x+Math.cos(an)*5*q,y+Math.sin(an)*5*q,c[2],2);H.px(fa,x,y,c[0])}}
  if(s==='par'&&(S.clock/60|0)%2)for(let i=0;i<3;i++){let x=T.x+rr(-T.w*.5,T.w*.5),y=T.y+rr(-T.h*.4,T.h*.3);for(let j=0;j<3;j++){const x2=x+rr(-4,4),y2=y+rr(-4,4);H.line(fa,x,y,x2,y2,c[j%2?0:2]);x=x2;y=y2}}
  fa.globalAlpha=1},p=>{if(p>.8)return;
  if(s==='psn'&&R()<.45)S.emit({x:T.x+rr(-T.w/2,T.w/2),y:T.y+rr(-4,4),vx:0,vy:-rr(.3,.7),ay:0,life:500,cols:[c[1],c[2],c[3]],sz:2,shr:1,add:0});
  if(s==='brn'&&R()<.6)S.emit({x:T.x+rr(-T.w/2,T.w/2),y:T.feet-rr(0,6),vx:0,vy:-rr(.4,.9),ay:-.01,life:400,cols:c.slice(0,4),sz:2,shr:1});
  if(s==='slp'&&R()<.15)S.emit({x:T.x+4,y:T.top,vx:.2,vy:-.4,ay:0,life:600,cols:['#ffffff','#b8c8ff'],sz:1})});
 return S.wait(360)}
const RKC={atk:'#ff6a50',df:'#5aa0ff',agi:'#60e070'};
function arrowG(g,x,y,up,c){const s=up?1:-1;for(let i=0;i<3;i++)H.line(g,x-i,y+s*i,x+i,y+s*i,c);H.line(g,x,y+s*3,x,y+s*6,c)}
function rank(S,u,k,d){if(!S||!u||u.gone)return;const T=S.at(u),col=RKC[k]||'#ffffff',up=d>0,n=Math.min(3,Math.abs(d))*3;
 const ar=[...Array(n)].map(()=>({x:rr(-T.w*.55,T.w*.55),dl:rr(0,.35)}));u.tint=col;u.ta=1.1;
 run(S,760,(fa,fn,p)=>{for(const q of ar){const e=(p-q.dl)/.6;if(e<=0||e>=1)continue;const y=(up?T.feet-2:T.top+2)+(up?-1:1)*e*(T.h*.7+6);
  fa.globalAlpha=e>.7?(1-e)/.3:1;arrowG(fa,T.x+q.x,y,up,col);arrowG(fa,T.x+q.x,y+(up?1:-1),up,'#ffffff')}fa.globalAlpha=1});
 if(Math.abs(d)>1)BFX._.ringFx(S,T.fx,u.hy,14,['#ffffff',col],320,.35,2);return S.wait(300)}
// 회복 숫자 + 반짝임(스킬 색)
function healNum(S,u,n,ms,mp){if(!S||!u)return;const c=ms?palOf(ms):PAL.풀,T=S.at(u);u.tint='#90ff90';u.ta=1.2;
 BFX._.ringFx(S,T.fx,u.hy,14,[c[0],'#90ff90'],360,.35);for(let i=0;i<8;i++)S.emit({x:T.x+rr(-T.w*.5,T.w*.5),y:T.feet-rr(0,8),vx:0,vy:-rr(.4,.9),ay:0,life:500,cols:['#ffffff',c[1],'#90ff90'],sz:1});
 if(n)S.num(u,n,mp?'mp':'heal');return S.wait(200)}
function revive(S,u){if(!S||!u)return;const T=S.at(u);u.gone=false;u.dead=false;u.dying=0;u.al=0;u.fl=2;S.flash('#fff8d0',180,.5);
 S.tw(u,{al:1},420,'lin');BFX._.ringFx(S,T.fx,u.hy,18,PAL.고스트,500,.32,2);
 run(S,700,null,()=>{if(R()<.7)S.emit({x:T.x+rr(-T.w*.5,T.w*.5),y:T.feet,vx:0,vy:-rr(.6,1.2),ay:0,life:500,cols:PAL.고스트.slice(0,3),ln:1.5})});return S.wait(420)}
// 주인공 스킬 레시피(직업 기술). id → 레시피
function hero(v,SK){if(!v||!v.c||v.c.k!=='sk')return null;if(v.hms)return v.hms;const r=X.HREC[v.c.s];if(!r)return null;const s=SK&&SK[v.c.s]||{};
 return v.hms={id:v.c.s,rec:r,u:v.m,all:s.tgt==='all',hc:new Map(),hero:1}}
const X=window.SKFX={PAL,RB,OPQ,CONTACT,FIELD,M,MAP:{},HREC:{},run,shp,moon,rect,dash,wind,cast,parse,rec,recOf,palOf,hit,miss,imp,impE,status,rank,healNum,revive,hero,
 burst:(...a)=>BFX._.burst(...a),ring:(...a)=>BFX._.ringFx(...a)};
})();
