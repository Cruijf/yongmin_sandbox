// 건물 내부 타일 도트 (DQ5풍 · 1px 외곽선 · 3톤 음영). index.html roomDraw가 r3Tile을 호출. 전역 접두어 r3.
const r3H=(a,b,c)=>(((a*73856093)^(b*19349663)^(c*83492791))>>>0);
const r3C=new Map();
function r3S(hex,d){const k=hex+d;let v=r3C.get(k);if(v)return v;const n=parseInt(hex.slice(1),16),f=c=>Math.max(0,Math.min(255,c+d));v='#'+[(n>>16)&255,(n>>8)&255,n&255].map(c=>f(c).toString(16).padStart(2,'0')).join('');r3C.set(k,v);return v}
const R3W={ol:'#2e1a0c',cnt:'#7a4a24',cnth:'#d09a58',cnts:'#4e2e16',gold:'#f2c63c',book:['#c0392b','#2e86c1','#27ae60','#f1c40f','#8e44ad','#e67e22','#ecf0f1'],
 bed:'#2f6fc0',bedh:'#5a95e0',bedd:'#1e4a8a',pil:'#f6f2ea',rug:'#b32535',rugh:'#d44a58',stone:'#8f8484',stoneh:'#aca0a0',stoned:'#6a5e5e',pot:'#b4562e',poth:'#d87a48',leaf:['#2a8a30','#3fae42','#6fd060'],steel:['#e4e6f0','#b8bccc','#7a8094']};

// 여관 주방 소품: 벽 선반(H) 4종 + 조리대(C) 위 요리 6종
function r3Kit(fx,ol,x,y){const q=(x+y*2+(r3H(x,y,9)&1))%4;
 if(q===0){fx(2,4,5,3,'#c8a870');fx(3,3,3,1,'#c8a870');fx(2,4,5,1,'#e0c890');fx(4,2,1,1,'#7a5a30');fx(9,2,1,5,'#8a7040');fx(8,3,3,2,'#f0ead8');fx(8,5,3,2,'#f0ead8');fx(9,3,1,1,'#fff');fx(12,2,1,1,'#8a7040');fx(11,3,3,4,'#b0583a');fx(11,3,3,1,'#d07a5a');
  [[2,'#c03a3a','#d8506a'],[7,'#3a8a3a','#e8b830'],[11,'#c03a3a','#8a3a8a']].forEach(([a,l,j])=>{fx(a,10,3,4,'#9ad0c0');fx(a,10,3,1,l);fx(a,12,3,2,j);fx(a+1,11,1,1,'#ffffffa0')})}
 else if(q===1){fx(2,2,12,1,'#8a8a96');fx(3,3,1,2,'#4a4a56');fx(2,5,4,2,'#4a4a56');fx(2,5,4,1,'#9a9aaa');fx(8,3,1,3,'#8a8a96');fx(7,6,3,1,'#8a8a96');fx(11,4,3,3,'#5a5a6a');fx(11,4,3,1,'#9a9aaa');
  fx(2,12,5,2,'#f0ece0');fx(2,11,5,1,'#f0ece0');fx(2,12,5,1,'#4a6ab0');fx(9,11,5,3,'#c8784a');fx(9,11,5,1,'#e8a070')}
 else if(q===2){fx(2,5,6,2,'#a8743c');fx(3,4,2,2,'#d03a2a');fx(5,3,2,3,'#e04a2a');fx(6,4,2,2,'#d03a2a');fx(3,4,1,1,'#ff8a7a');fx(9,4,5,3,'#d89a4a');fx(9,4,5,1,'#f0b860');fx(11,5,1,1,'#a8743c');
  fx(2,10,5,4,'#f0ece0');fx(2,10,5,1,'#fff');fx(4,11,1,2,'#c8c0b0');fx(9,9,1,5,'#3a6a3a');fx(9,9,1,1,'#2a4a2a');fx(11,11,4,3,'#f0c840');fx(11,11,4,1,'#fff0a0');fx(12,12,1,1,'#c8a020')}
 else{['#d03a2a','#e8b830','#4a9a3a','#a85a32'].forEach((cc,i)=>{fx(2+i*3,4,2,3,cc);fx(2+i*3,3,2,1,'#8a5a2b')});fx(3,10,6,4,'#4a4a56');fx(3,10,6,1,'#9a9aaa');fx(9,11,2,1,'#4a4a56');fx(4,9,4,1,'#8a8a96');fx(11,12,4,2,'#a8743c');fx(11,11,1,1,'#f4ecd8');fx(13,11,1,1,'#f4ecd8')}}
function r3Dish(fx,ol,x,y,now){const q=r3H(x,y,3)%6,o=4;
 if(q===0){fx(o,0,8,5,ol);fx(o+1,1,6,4,'#5a5a6a');fx(o+1,1,6,1,'#9a9aaa');fx(o-1,2,1,2,'#5a5a6a');fx(o+8,2,1,2,'#5a5a6a');fx(o+2,2,4,1,'#c8782a');fx(o+3,-1+((now/300|0)%2),1,1,'#ffffffb0');fx(o+5,-2+((now/400|0)%2),1,1,'#ffffff80')}
 else if(q===1){fx(o,3,8,2,ol);fx(o+1,3,6,1,'#f0ece0');fx(o+2,0,5,3,ol);fx(o+3,1,3,2,'#c8782a');fx(o+3,1,3,1,'#e8a050');fx(o+1,2,1,1,'#f0e0c0');fx(o+6,2,1,1,'#f0e0c0')}
 else if(q===2){fx(o,2,8,3,ol);fx(o+1,3,6,2,'#a8743c');fx(o+1,0,3,3,'#d89a4a');fx(o+4,1,3,2,'#e0a85a');fx(o+1,0,3,1,'#f0c070');fx(o+2,1,1,1,'#a8743c')}
 else if(q===3){fx(o,1,8,4,ol);fx(o+1,2,6,3,'#f0c840');fx(o+1,2,6,1,'#fff0a0');fx(o+3,3,1,1,'#c8a020');fx(o+5,4,1,1,'#c8a020')}
 else if(q===4){fx(o,2,3,3,ol);fx(o+1,2,1,2,'#c8a050');fx(o+1,2,1,1,'#fff');fx(o+5,2,3,3,ol);fx(o+6,2,1,2,'#c8a050');fx(o+6,2,1,1,'#fff');fx(o+3,0,2,2,'#e04a2a')}
 else{fx(o,2,8,3,ol);fx(o+1,3,6,2,'#c8784a');fx(o+1,1,2,2,'#d03a2a');fx(o+3,0,2,3,'#e04a2a');fx(o+5,1,2,2,'#e8b830');fx(o+1,1,1,1,'#ff8a7a')}}
function r3Tile(ctx,room,c,x,y,sx,sy,now){
 const fx=(a,b,w,h,cc)=>{ctx.fillStyle=cc;ctx.fillRect(sx+a,sy+b,w,h)},P=room.pal||{fl:['#a8743c','#966434'],wall:'#c8a878',wd:'#8a5a2b'},W=R3W,ol=W.ol,L=room.L,at=(a,b)=>b>=0&&a>=0&&b<room.h&&a<room.w?L[b][a]:'#';
 const f0=r3S(P.fl[0],10),f1=r3S(P.fl[1],10),f2=r3S(P.fl[0],-6),fh=r3S(P.fl[0],42),fs=r3S(P.fl[0],-52),
  pl=P.wall,pl2=r3S(pl,-18),wn=P.wd,wnh=r3S(wn,40),wns=r3S(wn,-40),bm=r3S(wn,-56),sd=r3S(wn,-44),sdh=r3S(wn,-10);
 if(c==='#'){
  if(y===0){fx(0,0,16,16,pl);fx(0,0,16,2,bm);fx(0,2,16,1,pl2);if(x%4===0)fx(0,3,1,6,pl2);fx(0,9,16,1,wns);fx(0,10,16,6,wn);fx(0,10,16,2,wnh);fx(0,15,16,1,wns);fx(7,12,1,3,wns);
   if(x%4===2){const day=now/1000%120<60,g0=day?'#8fd0ff':'#1a2a5a',g1=day?'#c8ecff':'#2c3c80';fx(1,2,14,10,ol);fx(2,3,12,8,'#6a4220');fx(3,4,10,6,g0);fx(3,4,10,2,g1);fx(7,4,2,6,'#6a4220');fx(3,7,10,1,'#6a4220');fx(4,5,2,1,day?'#fff':'#ffe9a0');fx(10,8,2,1,day?'#fff':'#9ab0ff');fx(0,12,16,1,wnh);fx(1,3,3,8,'#c0392b');fx(12,3,3,8,'#c0392b');fx(1,3,1,8,'#00000040');fx(14,3,1,8,'#00000040')}}
  else if(y===room.h-1){fx(0,0,16,16,sd);fx(0,0,16,3,sdh);fx(0,3,16,1,ol)}
  else{const l=x===0;fx(0,0,16,16,sd);fx(l?13:0,0,3,16,sdh);fx(l?15:0,0,1,16,ol);fx(3,0,1,16,'#00000060');fx(9,0,1,16,'#00000060')}return}
 for(let r=0;r<2;r++){const h=r3H(x,y,r),cc=[f0,f1,f2][h%3],jx=2+(h>>3)%11;fx(0,r*8,16,8,cc);fx(0,r*8,16,1,fh);fx(0,r*8+7,16,1,fs);fx(jx,r*8+1,1,7,fs);fx(jx+1,r*8+1,1,6,fh+'60');if(h%3===0)fx((h>>6)%9+3,r*8+4,3,1,fs+'90')}
 if(y===1)fx(0,0,16,3,'#2a120040');if(x===1)fx(0,0,2,16,'#2a120030');if(x===room.w-2)fx(14,0,2,16,'#2a120030');
 if('HBFTcPpCkXAJK'.includes(c))fx(2,13,14,3,'#1a0a0040');
 const sh=room.kind==='shop'?room.b:-1;
 if(c==='D'){fx(0,0,16,16,bm);fx(1,1,14,15,ol);fx(2,2,12,14,'#f6d890');fx(2,2,12,5,'#ffe9b0');fx(2,2,1,14,wns);fx(13,2,1,14,wns);fx(0,0,16,2,sdh)}
 else if(c==='r'){const l=at(x-1,y)==='r',r=at(x+1,y)==='r',m=(x%2)?4:6;fx(0,2,16,12,W.rug);fx(0,2,16,1,W.gold);fx(0,13,16,1,W.gold);fx(0,3,16,1,W.rugh);fx(m,5,5,1,W.rugh);fx(m-1,6,7,4,W.rugh);fx(m,6,5,4,W.gold);fx(m+1,7,3,2,W.rug);fx(m+2,8,1,1,W.gold);if(!l)fx(0,2,1,12,W.gold);if(!r)fx(15,2,1,12,W.gold);fx(0,14,16,1,'#00000030')}
 else if(c==='H'){fx(0,0,16,16,ol);fx(1,1,14,15,sd);fx(1,1,14,1,sdh);fx(1,7,14,2,sdh);fx(1,8,14,1,ol);fx(1,14,14,1,sdh);
  if(sh===7){[2,9].forEach((yy,j)=>{if(j===0){fx(3,yy,1,6,W.steel[0]);fx(2,yy+5,3,1,'#8a5a2b');fx(6,yy,1,6,W.steel[1]);fx(5,yy+5,3,1,'#8a5a2b');fx(11,yy,3,5,x%2?'#3a6ab0':'#a03030');fx(11,yy,3,1,W.steel[0]);fx(12,yy+5,1,1,W.steel[2])}else{fx(3,yy,4,5,W.steel[1]);fx(3,yy,4,1,W.steel[0]);fx(4,yy+5,2,1,W.steel[2]);fx(9,yy,5,4,'#8a5a2b');fx(9,yy,5,1,W.cnth);fx(11,yy+4,1,2,W.steel[1])}})}
  else if(sh===1){[2,9].forEach(yy=>{fx(2,yy,6,5,'#a8743c');fx(2,yy,6,1,W.cnth);fx(4,yy+1,2,2,W.gold);fx(9,yy+1,5,4,'#8a5a2b');fx(9,yy+1,5,1,W.cnth);fx(11,yy+2,1,2,W.steel[1])})}
  else if(sh>=0){[2,9].forEach((yy,j)=>{[[3,'#3a8a3a'],[7,'#c03a3a'],[11,'#e0d8c8']].forEach(([o,cc],i)=>{fx(o,yy+(j?1:0),3,5-(j?1:0),cc);fx(o,yy+(j?1:0),3,1,'#ffffff50');fx(o+2,yy+(j?1:0),1,5-(j?1:0),'#00000040')})})}
  else if(room.kind==='house'){[2,9].forEach((yy,j)=>{for(let i=0;i<3;i++){const o=2+i*4;if(j===0){fx(o,yy,3,4,'#f0ece0');fx(o,yy,3,1,'#fff');fx(o+1,yy+1,1,2,'#4a6ab0')}else{fx(o,yy+1,3,4,['#a85a32','#6a8a4a','#c8a050'][i]);fx(o,yy+1,3,1,'#ffffff50');fx(o+1,yy,1,1,ol)}}})}
  else if(room.kind==='inn')r3Kit(fx,ol,x,y);
  else[2,9].forEach(yy=>{let bx=2;for(let i=0;i<6;i++){const hh=r3H(x,y*3+yy,i),w=2+(hh%2),ht=4+(hh>>3)%3,cc=W.book[(hh>>5)%7];fx(bx,yy+(5-ht)+1,w,ht,cc);fx(bx,yy+(5-ht)+1,1,ht,'#ffffff40');fx(bx+w-1,yy+(5-ht)+1,1,ht,'#00000040');bx+=w;if(bx>12)break}})}
 else if(c==='B'){fx(0,0,16,16,ol);fx(1,0,14,16,sd);fx(2,1,12,5,W.pil);fx(2,1,12,1,'#fff');fx(2,5,12,1,'#c8c0b0');fx(2,6,12,9,W.bed);fx(2,6,12,2,W.bedh);fx(2,10,12,1,W.bedd);fx(2,13,12,2,W.bedd);fx(2,8,1,7,W.bedh);fx(5,9,6,1,W.bedh);fx(1,15,14,1,ol)}
 else if(c==='F'){const tf=(now/160|0)%3;fx(0,0,16,16,ol);fx(1,0,15,16,W.stone);for(let r=0;r<4;r++){fx(1,r*4+3,15,1,W.stoned);fx(r%2?4:10,r*4,1,3,W.stoned)}fx(1,0,15,3,W.stoneh);fx(1,3,15,1,W.stoned);fx(2,6,12,10,ol);fx(3,7,10,9,'#1a0c08');fx(4,12-tf,8,4+tf,'#ff7a1a');fx(5,10-tf,6,6+tf,'#ffb020');fx(6,9-tf,4,4+tf,'#ffe66a');fx(7,13,2,2,'#fff8c0');fx(2,15,12,1,'#5a2a1a')}
 else if(c==='C'||c==='k'){fx(0,2,16,14,ol);fx(0,3,16,13,W.cnt);fx(0,2,16,4,W.cnth);fx(0,5,16,1,W.cnts);fx(1,7,14,7,W.cnt);fx(2,8,5,5,W.cnts);fx(9,8,5,5,W.cnts);fx(2,8,5,1,W.cnth);fx(9,8,5,1,W.cnth);fx(3,7,1,1,W.gold);fx(0,15,16,1,ol);if(c==='k'){fx(11,0,3,2,W.gold);fx(10,2,5,1,ol)}else if(room.kind==='inn')r3Dish(fx,ol,x,y,now);else if(x%2)fx(6,1,3,3,'#e8e4dc'),fx(6,1,3,1,'#fff')}
 else if(c==='T'){fx(1,3,14,10,ol);fx(2,4,12,8,W.cnt);fx(2,4,12,2,W.cnth);fx(2,10,12,2,W.cnts);fx(4,6,8,4,'#f4f0e6');fx(4,6,8,1,'#fff');fx(4,9,8,1,'#d8d0c0');fx(6,5,3,3,'#e0e0e8');fx(6,5,3,1,'#fff');fx(9,6,1,2,'#e0e0e8');fx(7,6,1,1,'#7a4a20');fx(3,12,2,4,ol);fx(11,12,2,4,ol);fx(3,12,1,3,W.cnt);fx(11,12,1,3,W.cnt)}
 else if(c==='c'){fx(3,5,10,9,ol);fx(4,6,8,3,W.cnth);fx(4,9,8,2,W.cnt);fx(5,11,1,3,W.cnts);fx(10,11,1,3,W.cnts);fx(4,6,8,1,'#ffffff50')}
 else if(c==='P'||c==='p'){fx(4,9,8,7,ol);fx(5,10,6,5,W.pot);fx(4,9,8,2,W.poth);fx(5,11,6,1,W.pot);fx(6,12,1,3,W.poth);
  [[3,3,4,5],[7,1,4,6],[10,3,3,5],[5,5,6,4]].forEach(([a,b,w,h])=>{fx(a,b,w,h,W.leaf[0]);fx(a+1,b,w-2,1,ol)});fx(4,4,2,2,W.leaf[1]);fx(8,2,2,3,W.leaf[1]);fx(11,4,1,2,W.leaf[1]);fx(5,6,3,1,W.leaf[2]);fx(8,2,1,1,W.leaf[2]);fx(7,8,2,1,ol)}
 else if(c==='X'){
  if(room.b===8){const q=now/200|0;fx(2,0,12,16,ol);fx(3,1,10,14,'#d8a820');fx(3,1,10,2,'#f4d860');fx(4,3,8,5,'#1a1028');[0,1,2].forEach(i=>{fx(5+i*2,4,2,3,['#ff5a5a','#ffd84a','#5ad0ff'][(i+q)%3]);fx(5+i*2,4,2,1,'#ffffff80')});fx(4,9,8,2,'#a01828');fx(4,9,8,1,'#e04858');fx(13,3,1,6,'#d8d8e4');fx(12,2,3,2,'#e04040');fx(5,12,6,2,'#8a6a10')}
  else if(room.b===7){fx(4,0,8,16,ol);fx(6,1,4,4,W.steel[0]);fx(6,1,4,1,'#fff');fx(5,5,6,7,W.steel[1]);fx(5,5,6,1,W.steel[0]);fx(4,6,1,4,W.steel[2]);fx(11,6,1,4,W.steel[2]);fx(7,12,2,3,'#5a3a1a');fx(5,15,6,1,ol);fx(7,2,2,1,'#2a2a3a')}
  else if(room.b===1){fx(0,3,16,13,ol);fx(1,4,14,11,'#8a5a2b');fx(1,4,14,2,W.cnth);fx(7,4,2,11,'#5a3a1a');fx(1,9,14,1,'#5a3a1a');fx(3,6,2,2,W.gold);fx(11,11,2,2,W.gold);fx(1,14,14,1,'#00000050')}
  else{fx(2,1,12,15,ol);fx(3,2,10,13,'#9a6632');fx(3,2,10,2,'#c08850');fx(3,5,10,1,'#5a5a66');fx(3,11,10,1,'#5a5a66');fx(3,5,10,1,'#8a8a98');fx(4,3,1,11,'#ffffff30');fx(11,3,1,11,'#00000030')}}
 else if(c==='A'){fx(1,5,14,6,ol);fx(2,6,12,4,'#5a5a6a');fx(2,6,12,1,'#9a9aaa');fx(0,7,3,2,'#5a5a6a');fx(4,10,8,5,ol);fx(5,10,6,4,'#3a3a46');fx(5,10,6,1,'#5a5a6a')}
 else if(c==='J'){fx(4,2,8,14,ol);fx(3,5,10,9,ol);fx(5,3,6,12,'#a85a32');fx(4,6,8,7,'#a85a32');fx(5,3,6,2,'#c8784a');fx(5,6,2,5,'#e09868');fx(4,12,8,1,'#7a3e20');fx(5,2,6,1,'#6a3a1a');fx(5,2,6,1,ol)}
 else if(c==='K'){fx(0,0,16,16,ol);fx(1,1,14,15,'#6b4226');fx(2,2,12,4,W.cnt);fx(2,7,12,4,W.cnt);fx(2,12,12,3,W.cnt);[2,7,12].forEach(yy=>{fx(2,yy,12,1,W.cnth);fx(6,yy+1,4,1,W.gold);fx(7,yy+2,2,1,ol)})}}
