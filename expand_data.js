// 섬 확장(월드 v3) 데이터 — 섬 배치/크기, 필드 이벤트·야영지 의뢰·유적 설정, 도트. 엔진은 index.html 'field v3' 블록. 접두어 XD.
// 새 이벤트를 늘릴 때: ids에 오브젝트 번호, img에 도트, per에 섬당 개수, 엔진 xpAct에 동작 한 줄을 추가한다.
// 필드 오브젝트 도트(보물상자·광석·제단): 명암·쇠띠·결정 등 디테일 강화. index.html에서 FXO.chest/ore, 아래 XD에서 FXO.shrine 사용
const FXO=(()=>{
// 필드 오브젝트 도트 (상자·광석·제단) — 하니스/게임 공용
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const toH=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mixC=(a,b,t)=>{const A=hx(a),B=hx(b);return toH(A.map((v,i)=>v+(B[i]-v)*t))};
const lit=(c,t)=>mixC(c,'#ffffff',t),drk=(c,t)=>mixC(c,'#000000',t);
function fxOutline(c,col){const w=c.width,h=c.height,g=c.getContext('2d'),d=g.getImageData(0,0,w,h),o=g.createImageData(w,h),A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d.data[(y*w+x)*4+3]>200,cc=hx(col);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(A(x,y)||(!A(x-1,y)&&!A(x+1,y)&&!A(x,y-1)&&!A(x,y+1))){for(let j=0;j<4;j++)o.data[k+j]=d.data[k+j]}else{o.data[k]=cc[0];o.data[k+1]=cc[1];o.data[k+2]=cc[2];o.data[k+3]=255}}g.putImageData(o,0,0);return c}
const fxMk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g);return c};
const fxP=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
// ---- 보물상자 ----
function fxChest(open){return fxOutline(fxMk(16,16,g=>{const P=(c,x,y,w,h)=>fxP(g,c,x,y,w,h);
 P('rgba(0,0,0,.28)',2,13,12,2);P('rgba(0,0,0,.18)',3,15,10,1);
 const W0='#6e4420',W1='#8a5a2b',W2='#a8743c',W3='#cf9a58',Ir0='#3e3e4a',Ir1='#6a6a78',Ir2='#a0a0b0',Gd='#e8c040',Gh='#fff0a0',Gs='#a8801c';
 // 몸통
 P(W1,2,8,12,5);P(W0,2,8,12,1);P(W0,2,12,12,1);P(drk(W0,.3),2,13,12,1);P(W2,2,9,1,3);
 for(const x of[5,8,10])P(W0,x,9,1,3);P(W2,6,9,1,1);P(W2,9,10,1,1);
 // 뚜껑
 if(!open){P(W2,3,3,10,5);P(W2,2,5,12,3);P(W3,4,3,6,1);P(W3,3,4,3,1);P(W3,3,5,1,2);P(W1,12,4,1,4);P(W0,2,7,12,1);P(W1,13,5,1,2);P(drk(W0,.2),4,2,8,1);P(W2,5,2,6,1);P(W3,5,2,3,1)}
 else{P(drk(W0,.5),3,1,10,2);P(W1,2,0,12,1);P(W2,3,1,1,3);P(W0,12,1,1,3);P('#2a160a',3,3,10,5);P(W1,2,3,1,5);P(W1,13,3,1,5);
  // 안쪽 금화·보석
  P(Gs,4,6,8,2);P(Gd,4,5,3,2);P(Gd,8,5,4,2);P(Gh,5,5,1,1);P(Gh,9,5,1,1);P(Gd,6,4,3,1);P(Gh,7,4,1,1);P('#e84a4a',10,4,2,2);P('#ff9a9a',10,4,1,1);P('#5ae0ff',4,4,1,1);P('#fff',5,3,1,1);P('rgba(255,224,96,.22)',3,2,10,2)}
 // 쇠띠
 for(const x of[3,11]){P(Ir1,x,open?0:2,2,open?4:6);P(Ir0,x+1,open?0:2,1,open?4:6);P(Ir2,x,open?0:3,1,open?3:4);P(Ir1,x,8,2,5);P(Ir0,x+1,8,1,5);P(Ir2,x,8,1,4)}
 P(Ir2,3,5,1,1);P(Ir2,12,5,1,1);P(Ir2,3,11,1,1);P(Ir2,12,11,1,1);
 // 자물쇠판
 P(Gs,7,open?7:6,2,6);P(Gd,7,open?7:6,2,5);P(Gh,7,open?7:6,1,2);P('#3a2410',7,10,1,2);P(Gs,6,12,4,1);
 // 모서리 쇠장식
 P(Ir1,2,12,2,2);P(Ir1,12,12,2,2);P(Ir2,2,12,1,1);P(Ir2,12,12,1,1)}),'#2a1608')}
// ---- 광석 ----
const FXH=[[1,3],[5,2],[11,4],[2,6],[9,1],[14,5],[6,7],[12,2]];
function fxOre(rock,c,kind){return fxOutline(fxMk(16,16,g=>{const P=(col,x,y,w,h)=>fxP(g,col,x,y,w,h);
 P('rgba(0,0,0,.28)',2,13,12,2);
 const r0=drk(rock[0],.4),r1=drk(rock[0],.12),r2=mixC(rock[0],rock[1],.55),r3=rock[1],r4=lit(rock[1],.22);
 const cx=8,cy=9,rx=6.6,ry=5.4;
 for(let y=2;y<15;y++)for(let x=1;x<15;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,wob=Math.sin(x*1.7+y*.9)*.07+(y<6?.05:0);const q=dx*dx+dy*dy+wob;if(q>1)continue;
  const l=-dx*.6-dy*.8;let col=l>.5?r4:l>.2?r3:l>-.15?r2:l>-.5?r1:r0;if(q>.8&&l<0)col=r0;
  if(((x*7+y*13)%11)===0&&col===r2)col=r1;P(col,x,y,1,1)}
 // 균열·면
 P(r0,6,5,1,2);P(r0,7,7,1,1);P(r0,11,7,1,2);P(r0,10,9,1,1);P(r0,4,10,2,1);P(r3,9,4,2,1);
 const c0=c[0],c1=c[1],c2=c[2],cs=drk(c[0],.4);
 const chunk=(x,y,w,h)=>{P(drk(c[0],.62),x-1,y,w+2,h+2);P(cs,x,y+1,w,h);P(c0,x,y,w,h);P(c1,x,y,1,h-1);P(c1,x,y,w-1,1);P(cs,x+w-1,y+1,1,h-1)};
 if(kind==='crys'){// 수정 군락
  const sh=(x,y,h,w)=>{P(cs,x+w-1,y+1,1,h-1);P(c0,x,y+1,w,h-1);P(c1,x,y+1,1,h-2);P(c2,x+(w>>1),y,1,1);P(c0,x+(w>>1),y,w>1?1:1,1)};
  sh(5,3,6,3);sh(9,5,5,3);sh(3,8,4,2);P(c2,6,5,1,1);P(c2,10,7,1,1);}
 else if(kind==='lava'){// 용암 균열
  P(c0,5,6,1,3);P(c0,5,8,3,1);P(c0,7,8,1,3);P(c0,8,10,3,1);P(c0,10,7,1,3);P(c0,10,7,2,1);P(c1,5,7,1,1);P(c1,7,9,1,1);P(c1,9,10,1,1);P(c1,10,8,1,1);P(c2,8,10,1,1);
  chunk(3,9,2,2);chunk(11,10,2,2)}
 else{chunk(4,6,4,3);chunk(9,9,4,3);chunk(7,11,3,2);P(c2,6,6,1,1);P(c2,11,10,1,1);P(c1,5,7,1,1);
  if(kind==='verd'){P('#5ac8a0',4,9,1,1);P('#3a9a78',5,9,1,1);P('#5ac8a0',10,12,1,1)}}
 }),'#1a1020')}
// ---- 제단 (16x24) ----
function fxShrine(){return fxOutline(fxMk(16,24,g=>{const P=(c,x,y,w,h)=>fxP(g,c,x,y,w,h);
 const S0='#4a4a58',S1='#6a6a78',S2='#8a8a9a',S3='#b0b0c0',S4='#d0d0dc',Cy='#5ae0ff',Cy2='#2a9ac0',Cw='#e8ffff',Mo='#4a7a3a',Mo2='#6a9a4a';
 P('rgba(0,0,0,.28)',1,21,14,2);
 // 기단(2단)
 P(S1,1,19,14,3);P(S3,1,19,14,1);P(S2,1,20,14,1);P(S0,1,21,14,1);P(S0,14,19,1,3);
 P(S1,3,16,10,3);P(S3,3,16,10,1);P(S2,3,17,10,1);P(S0,3,18,10,1);P(S0,12,16,1,3);
 // 이끼·금
 P(Mo,1,20,2,1);P(Mo2,1,19,1,1);P(Mo,13,21,2,1);P(Mo,4,18,2,1);P(S0,8,19,1,2);P(S0,6,16,1,1);
 // 기둥
 P(S1,5,9,6,7);P(S3,5,9,1,7);P(S2,6,9,1,7);P(S0,10,9,1,7);P(S0,5,15,6,1);
 // 상판
 P(S2,3,7,10,3);P(S4,3,7,10,1);P(S3,3,8,10,1);P(S0,3,9,10,1);P(S0,12,7,1,3);
 // 룬
 P(Cy,7,11,2,1);P(Cy,8,12,1,2);P(Cy,7,13,1,1);P(Cy,9,13,1,1);P(Cw,8,11,1,1);
 // 양옆 석주
 for(const[x,m]of[[0,0],[13,1]]){P(S1,x,12,3,7);P(S3,x,12,3,1);P(m?S0:S3,m?x+2:x,13,1,6);P(S0,x,18,3,1);P(Cy,x+1,14,1,2);P(Cw,x+1,14,1,1)}
 // 떠 있는 수정 + 광휘
 g.fillStyle='rgba(90,224,255,.20)';g.beginPath();g.arc(8,4,5,0,7);g.fill();g.fillStyle='rgba(90,224,255,.20)';g.beginPath();g.arc(8,4,3.2,0,7);g.fill();
 P(Cy2,7,6,2,1);P(Cy,6,2,4,4);P(Cy,7,1,2,1);P(Cy,7,6,2,1);P(Cy2,9,2,1,4);P(Cw,7,2,1,3);P(Cy2,8,5,1,1);P(Cw,6,3,1,1);
 P('#fff',8,0,1,1)}),'#14101c')}
function fxShell(){return fxOutline(fxMk(16,16,g=>{const P=(c,x,y,w,h)=>fxP(g,c,x,y,w,h);
 P('rgba(0,0,0,.25)',4,15,8,1);
 const N=5,SP=.9,L=['#fff0e8','#f2c6b6'],M=['#eeb9a8','#e4a090'],G='#c4847a',RIM='#fff4ee';
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-8,dy=14.6-(y+.5),r=Math.hypot(dx,dy);if(r<.9)continue;const a=Math.atan2(dx,dy);if(Math.abs(a)>SP)continue;
  const u=(a+SP)/(2*SP)*N,i=Math.floor(u),p=u-i,Re=7.5+1.5*Math.sin(Math.PI*p);if(r>Re)continue;if((p<.09||p>.91)&&r>8.2)continue;
  let c=i%2?L[1]:L[0];if(r<Re*.4)c=M[0];
  if(p<.17||p>.83)c=G;if(r>Re-1&&p>.2&&p<.8)c=RIM;if(a<-.25&&r>Re*.55&&p>.2&&p<.8)c=lit(c,.22);if(a>.55&&p>.15&&p<.85)c=drk(c,.07);
  P(c,x,y,1,1)}
 // 경첩 · 귀
 P("#d8988a",6,14,4,1);P("#a86a60",7,14,2,1);P("#8a5048",7,15,2,1)}),'#6a3a3a')}

return{chest:fxChest,ore:fxOre,shrine:fxShrine,shell:fxShell}})();
const XD=(()=>{
 const mk=f=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');f((a,b,w,h,cc)=>{x.fillStyle=cc;x.fillRect(a,b,w,h)},x);return c};
 const ids={spring:200,tent:201,fire:202,shrine:203,tablet:204,ring:205,wtree:206};
 const img={
  spring:mk((f,x)=>{x.fillStyle='#d8c48a';x.beginPath();x.ellipse(8,10,7.5,5,0,0,7);x.fill();x.fillStyle='#a8946a';x.beginPath();x.ellipse(8,11,7.5,4.5,0,0,7);x.fill();x.fillStyle='#d8c48a';x.beginPath();x.ellipse(8,10,7,4.5,0,0,7);x.fill();x.fillStyle='#3a8ae0';x.beginPath();x.ellipse(8,10,5,3,0,0,7);x.fill();x.fillStyle='#7ac4ff';x.beginPath();x.ellipse(8,9.5,3.5,1.8,0,0,7);x.fill();f(5,9,1,1,'#fff');f(9,10,1,1,'#fff');f(7,4,1,3,'#cfeaff');f(8,3,1,2,'#9ad4ff');f(2,6,2,2,'#8a8a96');f(12,7,2,2,'#7a7a86')}),
  tent:mk(f=>{for(let y=2;y<14;y++){const h=((y-2)*.62)|0;f(7-h,y,2*h+2,1,y>8?'#c8483a':'#d8604a');f(7-h,y,1,1,'#7a2a20');f(8+h,y,1,1,'#7a2a20')}f(7,2,2,1,'#3a1a10');f(6,9,4,5,'#2a1810');f(7,9,2,5,'#3a2418');f(2,14,12,1,'#00000050');f(7,1,1,2,'#8a5a2b');f(8,1,3,1,'#f2c63c')}),
  fire:mk(f=>{f(3,12,10,2,'#6a4220');f(2,11,3,2,'#8a8a96');f(11,11,3,2,'#8a8a96');f(5,13,6,1,'#4a4a56');f(4,10,8,2,'#7a4a24');f(5,9,6,1,'#5a3a1a');f(6,5,4,5,'#ff7a1a');f(5,7,6,3,'#ff7a1a');f(7,3,2,4,'#ffb020');f(6,6,4,3,'#ffb020');f(7,6,2,3,'#ffe66a')}),
  shrine:FXO.shrine(),
  tablet:mk(f=>{f(3,14,10,1,'#00000050');f(4,3,8,11,'#7a7a88');f(5,2,6,1,'#7a7a88');f(6,1,4,1,'#7a7a88');f(4,3,1,11,'#9a9aaa');f(11,3,1,11,'#5a5a66');f(6,5,4,1,'#3a3a46');f(6,7,3,1,'#3a3a46');f(6,9,4,1,'#3a3a46');f(7,11,2,1,'#3a3a46');f(4,12,3,2,'#4a8a3a');f(10,13,2,1,'#4a8a3a')}),
  ring:mk(f=>{[[3,8],[6,5],[10,5],[12,9],[8,12]].forEach(([a,b],i)=>{f(a,b+2,2,3,'#f0e8d0');f(a-1,b,4,2,i%2?'#e04a3a':'#d8602a');f(a,b,1,1,'#fff');f(a+2,b+1,1,1,'#fff')});f(2,13,12,1,'#3a8a2a40')}),
  wtree:mk(f=>{f(2,14,12,1,'#00000050');f(6,7,4,7,'#5a3a1f');f(6,7,1,7,'#7a5230');f(3,2,10,6,'#2f7a3a');f(2,4,12,3,'#2f7a3a');f(4,1,8,2,'#3f9a4a');f(5,3,2,1,'#5fc060');f(10,5,2,1,'#1f5a2a');f(7,9,1,2,'#bff0ff');f(9,9,1,2,'#bff0ff');f(7,12,3,1,'#2a1a0a');f(3,9,1,1,'#bff0ff');f(12,8,1,1,'#bff0ff')})
 };
 // 섬 배치(월드 v3, 560×560 유지): x, y, 반지름(구 ×1.22 ≈ 면적 1.5배), 흔들림
 const isl=[[76,76,44,4],[186,54,34,4],[54,186,34,4],[292,60,37,4],[288,288,37,4],[60,292,37,4],[400,80,41,4],[398,398,44,4],[80,400,43,4],[500,500,51,0]];
 const camp=['farmer','old','fisher','woman','old','sailor','miner','miner','guard','old']; // 섬별 야영지 의뢰인(QPOOL 직업)
 const noLake=[7]; // 호수·강을 만들지 않는 섬(화산)
 const lore=['「이 섬이 바다에 잠기기 전, 한 항해자가 샘 곁에 첫 불을 피웠다고 한다.」','「늪은 오래전 호수였다. 물이 탁해진 날, 물가의 신전도 함께 가라앉았다.」','「파도가 밀려오는 쪽으로 산호가 자란다. 바다는 가져간 것을 돌려주지 않는다.」','「나이테를 세어 보면 이 숲의 낮과 밤이 얼마나 길었는지 알 수 있다.」','「이름이 지워진 비석 아래에서도 누군가는 아직 기다리고 있다.」','「모래는 바람이 쓰고 바람이 지우는 책이다. 오아시스만이 같은 쪽을 오래 펼쳐 둔다.」','「더 깊이 파면 더 오래된 것이 나온다. 그것이 반드시 광석이라는 법은 없다.」','「불의 산은 잠들었을 뿐이다. 재 속에서 붉은 숨이 고르게 오르내린다.」','「눈은 발자국을 덮어 주지만, 얼음 아래의 것은 덮지 못한다.」','「별이 모두 지고 나면 이 섬의 석판이 대신 빛난다.」'];
 const per=(r)=>({spring:1,camp:r>=40?2:1,shrine:r>=40?2:1,tablet:1,ring:2,chest:2});

 // 잔재의 제단: 검은 해의 의식에서 왕이 바친 네 가지(수명·기억·눈·이름)의 잔재. 섬 3·5·7·9(k=2,4,6,8)에 하나씩.
 const alt={k:[2,4,6,8],
  mon:[['불꽃 임프','돌격'],['가시 마귀','방어'],['뼈 기사','일반'],['피의 사제','주술'],['지옥견','돌격']],
  D:[{n:'세로스',t:'수명',sub:'꺼져 가는 불꽃',ty:'주술',c:['#ffb040','#3a90ff','#1a0a20']},
     {n:'므네',t:'기억',sub:'지워진 책장',ty:'주술',c:['#b080ff','#40e0c0','#10081c']},
     {n:'옵트',t:'눈',sub:'눈 감지 못하는 자',ty:'돌격',c:['#ff4040','#f0f0e0','#1c0808']},
     {n:'누밀',t:'이름',sub:'이름 없는 서약',ty:'방어',c:['#c8d8e8','#6080a0','#0c1018']}],
  ent:['제단 위의 불이 푸르게 일렁인다. 등대의 불빛을 닮았다… 낙인이 타는 듯이 울린다.','제단에 쌓인 것은 책장이다. 한 줄도 읽을 수 없는데, 이상하게 낯익다. 낙인이 쑤신다.','제단 가득 눈동자가 깜빡인다. 모두 같은 곳, 당신의 목덜미를 보고 있다.','제단은 비어 있다. 이름이 새겨졌던 자국만 남은 채… 낙인이 차갑게 식어 간다.'],
  intro:['「오웬이 태운 한 해, 익사자들이 잃은 한 생… 그 불꽃이 전부 이곳으로 흘러왔다.」','「순례자들이 잊은 어머니의 이름, 아이의 웃음… 기억은 모두 이 책장에 꽂혀 있다.」','「광부들이 바친 눈이 여기에 있다. 우리는 내일을 보았고, 너를 보았다.」','「이름을 잃은 군단, 이름을 지운 왕. 팔려 간 이름은 숲에서 돌아왔을지 몰라도, 불러 줄 사람이 사라진 이름은 이곳에 쌓인다. 너는 어떤 이름으로 불리고 있지?」'],
  win:['세로스가 재가 되어 흩어진다. 「왕이 처음 바친 것은 수명이었다… 그래도 영원에는 모자랐다.」','므네가 책장이 되어 무너진다. 「두 번째는 기억이다. 왕은 백성의 추억을 가져가 제 것으로 삼았다. 그래서 네가 누구였는지 아는 자가 거의 없다.」','옵트의 눈들이 하나씩 감긴다. 「세 번째는 눈. 왕은 내일을 보려 했다. 그 눈이 네 낙인을 보았지.」','누밀이 이름 없이 사라진다. 「마지막은 이름이다. 왕은 아직 네 이름을 부르지 못했다. 그래서 의식은 끝나지 않았다.」'],
  done:'네 개의 제단이 모두 깨끗해졌다. 의식이 요구한 것은 넷, 그리고 마지막 하나—낙인이 고요히 가라앉는다.'};
 return{ids,img,isl,camp,noLake,lore,per,alt}})();
