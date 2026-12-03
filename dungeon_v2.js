// 던전 재설계 v2 — 던전별 타일·소품·벽장식·조명·방 배치 규칙·보스방. index.html 안에서 DG2=DG2F({mk,P,D,outline,hash2})로 생성.
// 1단계: 0 잊힌 지하 묘지 · 1 썩은 늪 동굴 · 2 가라앉은 신전 · 3 이름 없는 굴 · 4 성 아우렐 납골당
window.DG2F=H=>{const{mk,P,D,outline,hash2}=H,T=16,W=44,HH=34;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const nz=(s,i,j)=>hash2(i,j,s),OL='#0a080c';
const FL=(pl,s,v,feat)=>mk(16,16,g=>{P(g,pl.a,0,0,16,16);for(let qy=0;qy<2;qy++)for(let qx=0;qx<2;qx++)P(g,mix(pl.a,nz(s,qx,qy)<.5?pl.c:pl.b,.1+.1*nz(s,qx+5,qy)),qx*8,qy*8,8,8);
 P(g,pl.b,0,7,16,1);P(g,pl.b,7,0,1,7);P(g,pl.b,3,8,1,8);P(g,pl.b,12,8,1,8);P(g,pl.b,0,15,16,1);for(let i=0;i<9;i++)P(g,nz(s,i,1)<.5?pl.c:pl.b,nz(s,i,2)*16|0,nz(s,i,3)*16|0);feat&&feat(g,v,s)});
const WT=c=>mk(16,16,g=>{P(g,c,0,0,16,16);P(g,'rgba(255,255,255,.04)',4,5,3,2);P(g,'rgba(255,255,255,.04)',10,10,2,2)});
const SH=g=>{P(g,'rgba(0,0,0,.4)',0,12,16,4);P(g,'rgba(255,255,255,.06)',0,0,16,1)};
const O=(w,h,f,c=OL)=>outline(mk(w,h,f),c);
const TH={};
// ───────── 0 묘지 ─────────
TH[0]=(()=>{const a='#4a4448',b='#2a2529',c='#6e676b',mo='#4a6a3a';const pl={a,b,c};
 const fl=[0,1,2,3].map(v=>FL(pl,11+v,v,(g,v)=>{if(v===1){[[3,3],[4,4],[4,5],[5,6],[10,10],[11,10],[12,11]].forEach(([x,y])=>P(g,'#1c171b',x,y));P(g,'#1c171b',9,3,3,1)}
  if(v===2){[[4,10],[5,10],[4,11],[11,3],[12,3],[11,4],[5,3]].forEach(([x,y])=>P(g,x%2?mo:'#6a8a4a',x,y))}if(v===3){P(g,'#c8c0b0',3,4,6,1);P(g,'#c8c0b0',2,3,1,3);P(g,'#c8c0b0',9,3,1,3);P(g,'#a8a090',10,11,3,3);P(g,'#2a2020',11,12,1,1)}}));
 const wf=[0,1].map(s=>mk(16,16,g=>{P(g,'#241f23',0,0,16,16);for(let r=0;r<4;r++)for(let x=(r%2)*4-4;x<16;x+=8)P(g,mix('#52484e','#6a5e66',.4*nz(s,x,r)),x+1,r*4+1,6,3);if(s)[[3,5],[4,5],[11,9]].forEach(([x,y])=>P(g,mo,x,y));SH(g)}));
 const car=(l,r)=>mk(16,16,g=>{g.drawImage(fl[0],0,0);P(g,'#4a0e16',0,0,16,16);P(g,'#5e1420',2,2,12,12);if(l)P(g,'#c8a040',0,0,1,16);if(r)P(g,'#c8a040',15,0,1,16);P(g,'#2a0810',4,4,1,1);P(g,'#2a0810',11,10,1,1)});
 const x={carL:car(1,0),carM:car(0,0),carR:car(0,1),slab:mk(16,16,g=>{g.drawImage(fl[0],0,0);P(g,'#38323a',2,2,12,12);P(g,'#585260',2,2,12,1);P(g,'#8a847e',7,4,2,8);P(g,'#8a847e',5,6,6,2)})};
 const wd={niche:mk(16,16,g=>{P(g,'#0e0a0e',4,2,8,9);P(g,'#0e0a0e',5,1,6,1);P(g,'#d8d0c0',6,5,4,3);P(g,'#0e0a0e',7,6,1,1);P(g,'#0e0a0e',9,6,1,1);P(g,'#d8d0c0',7,8,2,1);P(g,'#6a6068',4,10,8,1)}),
  web:mk(16,16,g=>{for(let i=0;i<8;i++){P(g,'rgba(210,210,220,.55)',i,i/2|0);P(g,'rgba(210,210,220,.35)',i,0);P(g,'rgba(210,210,220,.3)',0,i)}P(g,'rgba(210,210,220,.35)',5,5)}),
  bann:mk(16,16,g=>{P(g,'#3a2a1a',3,1,10,1);P(g,'#6a1420',4,2,8,8);P(g,'#4a0e16',4,2,1,8);P(g,'#c8a040',7,4,2,3);P(g,'#c8a040',6,5,4,1);[4,6,8,10].forEach(x=>P(g,'#6a1420',x,10,2,2));P(g,'#6a1420',6,12,2,1)})};
 const pr={coffin:O(16,16,g=>{P(g,'#1c171b',1,13,14,2);P(g,'#5a5458',2,4,12,10);P(g,'#7a7478',2,4,12,2);P(g,'#3a3438',2,12,12,2);P(g,'#8a847e',7,6,2,6);P(g,'#8a847e',5,8,6,2);P(g,'#2a2428',3,6,1,6)}),
  candle:O(16,16,g=>{P(g,'#2a1a10',7,7,2,7);P(g,'#2a1a10',5,13,6,2);P(g,'#2a1a10',4,8,1,3);P(g,'#2a1a10',11,8,1,3);P(g,'#2a1a10',4,10,8,1);[[4,5],[7,4],[11,5]].forEach(([x,y])=>{P(g,'#e8e0c8',x,y+2,1,3);P(g,'#ff8a20',x,y,1,2);P(g,'#ffe080',x,y+1,1,1)});P(g,'#e8e0c8',7,5,2,2);P(g,'#ff8a20',7,3,2,2)}),
  knight:O(16,16,g=>{P(g,'#2a2a34',3,13,10,2);P(g,'#4a4a5a',5,6,6,7);P(g,'#6a6a7c',5,6,6,2);P(g,'#2a2a34',7,9,2,4);D(g,8,4,3,'#6a6a7c');P(g,'#0a0a0e',6,3,4,2);P(g,'#c02020',6,4,1,1);P(g,'#c02020',9,4,1,1);P(g,'#a0a8b8',12,1,1,12);P(g,'#c8a040',11,9,3,1);P(g,'#6a6a7c',4,7,1,4)}),
  throne:O(16,24,g=>{P(g,'#1c171b',1,21,14,3);P(g,'#2a2428',2,2,12,19);P(g,'#4a4048',3,3,10,3);P(g,'#2a2428',1,6,2,15);P(g,'#2a2428',13,6,2,15);P(g,'#5e1420',4,10,8,9);P(g,'#8a2030',4,10,8,2);P(g,'#c8a040',5,1,1,3);P(g,'#c8a040',10,1,1,3);P(g,'#c8a040',7,0,2,3);P(g,'#d8d0c0',6,5,4,3);P(g,'#0e0a0e',7,6,1,1);P(g,'#0e0a0e',9,6,1,1);P(g,'#c8a040',4,19,8,1)})};
 return{fl,wf,wt:WT('#151216'),x,wd,pr,wl:{niche:0,web:0,bann:0},lite:{bann:0}}})();
// ───────── 1 늪 동굴 ─────────
TH[1]=(()=>{const a='#33402c',b='#202a1c',c='#4a5a3a';const pl={a,b,c};
 const fl=[0,1,2,3].map(v=>FL(pl,31+v,v,(g,v)=>{if(v===1){[[3,9],[4,8],[4,9],[10,4],[11,3],[11,4],[6,12]].forEach(([x,y])=>P(g,'#5a7a3a',x,y));P(g,'#7a9a4a',4,8)}
  if(v===2){P(g,'#1a3a30',3,9,8,4);P(g,'#2a5a4a',4,10,6,2);P(g,'#5ac89a',5,10,2,1);P(g,'#8affc0',5,10,1,1)}if(v===3){[[4,5],[10,9],[7,12]].forEach(([x,y])=>{P(g,'#e8e8d8',x,y);P(g,'#f0e0a0',x+1,y)});P(g,'#5a7a3a',4,6);P(g,'#5a7a3a',10,10)}}));
 const wf=[0,1].map(s=>mk(16,16,g=>{P(g,'#182014',0,0,16,16);for(let r=0;r<4;r++)for(let x=(r%2)*5-5;x<16;x+=9)P(g,mix('#3a4632','#4e5c3e',.5*nz(s,x,r)),x+1,r*4+1,7,3);for(let i=0;i<6;i++)P(g,'#5a7a3a',nz(s,i,9)*16|0,nz(s,i,8)*10|0);SH(g)}));
 const x={pet:mk(16,16,g=>{g.drawImage(fl[0],0,0);for(let i=0;i<4;i++)P(g,i%2?'#d8d0c0':'#d8b4c4',nz(5,i,1)*14+1|0,nz(5,i,2)*14+1|0,2,1)}),
  wat:mk(16,16,g=>{g.drawImage(fl[0],0,0);P(g,'#14302a',1,2,14,12);P(g,'#1e4a3c',2,3,12,10);P(g,'#2e7a5c',3,5,5,1);P(g,'#2e7a5c',8,9,5,1);P(g,'#7affc0',4,5,1,1);P(g,'#7affc0',10,9,1,1)})};
 const wd={vine:mk(16,16,g=>{[[3,0,10],[7,0,6],[11,0,11]].forEach(([vx,vy,l])=>{for(let y=0;y<l;y++)P(g,y%3?'#3a6a2a':'#5a8a3a',vx+(y%4<2?0:1),vy+y)});P(g,'#e8e8d8',3,9);P(g,'#e8e8d8',12,10)}),
  lan:mk(16,16,g=>{P(g,'#2a1a10',7,0,2,3);P(g,'#4a3a20',5,3,6,1);P(g,'#2a5a3a',5,4,6,5);P(g,'#5aff9a',6,5,4,3);P(g,'#cfffe0',7,6,2,1);P(g,'#4a3a20',5,9,6,1)}),
  veil:mk(16,16,g=>{P(g,'#3a2a1a',1,1,14,1);for(let x=1;x<15;x++)P(g,x%3===1?'#3a8a5a':'#5ab07a',x,2,1,6+(x%4<2?1:0));P(g,'#e8e8d8',4,6);P(g,'#e8e8d8',9,5);P(g,'#e8e8d8',12,7)})};
 const pr={deadtree:O(16,16,g=>{P(g,'#2a2018',7,6,3,8);P(g,'#3a2e22',7,6,1,8);P(g,'#2a2018',5,13,7,2);P(g,'#2a2018',4,4,1,3);P(g,'#2a2018',5,5,2,1);P(g,'#2a2018',10,3,1,4);P(g,'#2a2018',9,5,2,1);P(g,'#2a2018',6,2,1,4);P(g,'#4a6a3a',4,8);P(g,'#4a6a3a',10,9);P(g,'#4a6a3a',8,7)}),
  altarv:O(16,16,g=>{P(g,'#2a2a2a',2,6,12,8);P(g,'#4a4a4a',2,6,12,2);P(g,'#2a8a4a',3,8,10,5);P(g,'#4ac07a',3,8,10,1);P(g,'#e8e8d8',4,5);P(g,'#e8e8d8',6,4);P(g,'#e8e8d8',10,5);P(g,'#f0e0a0',5,5);P(g,'#c8a040',7,3,2,3);P(g,'#c8a040',6,3,4,1);P(g,'#6aff9a',7,2,2,1)})};
 return{fl,wf,wt:WT('#0e130c'),x,wd,pr,lite:{lan:['g',44,.9]}}})();
// ───────── 2 가라앉은 신전 ─────────
TH[2]=(()=>{const a='#2c3d52',b='#1a2636',c='#4a6a8a';const pl={a,b,c};
 const fl=[0,1,2,3].map(v=>FL(pl,51+v,v,(g,v)=>{if(v===1){P(g,'rgba(58,122,154,.55)',2,3,6,3);P(g,'rgba(58,122,154,.55)',9,9,5,3);P(g,'#8ac8e8',3,3);P(g,'#8ac8e8',11,9)}
  if(v===2){P(g,'#d86a7a',5,9);P(g,'#d86a7a',5,10,1,3);P(g,'#d86a7a',7,10,1,2);P(g,'#e8a0aa',5,9);P(g,'#2a8a5a',11,6,1,5);P(g,'#2a8a5a',12,8,1,3)}if(v===3){D(g,8,9,3,'#e8d8c8');P(g,'#a89888',6,9,5,1);P(g,'#a89888',8,6,1,6);P(g,'#2a3a4a',8,12)}}));
 const wf=[0,1].map(s=>mk(16,16,g=>{P(g,'#141a26',0,0,16,16);for(let r=0;r<2;r++)for(let x=(r%2)*8-8;x<16;x+=16)P(g,mix('#3a5272','#4a6a8a',.5*nz(s,x,r)),x+1,r*8+1,14,7);P(g,'#5a82a8',1,1,14,1);P(g,'#5a82a8',1,9,14,1);if(s){P(g,'#2a8a5a',3,6,2,2);P(g,'#2a8a5a',11,13,3,1)}P(g,'#e8f0f8',6,3);P(g,'#e8f0f8',12,11);SH(g)}));
 const wat=mk(16,16,g=>{g.drawImage(fl[0],0,0);P(g,'rgba(30,110,160,.65)',0,0,16,16);P(g,'rgba(120,200,240,.5)',2,4,5,1);P(g,'rgba(120,200,240,.5)',9,10,5,1);P(g,'rgba(220,245,255,.6)',3,4,1,1);P(g,'rgba(220,245,255,.6)',11,10,1,1)});
 const x={wat,mos:mk(16,16,g=>{g.drawImage(fl[0],0,0);P(g,'#1a4a6a',0,0,16,16);P(g,'#245f7e',1,1,14,14);P(g,'#2a7a9a',2,2,12,12);P(g,'#1a4a6a',7,2,2,12);P(g,'#1a4a6a',2,7,12,2);P(g,'#c8a040',7,7,2,2)})};
 const wd={cor:mk(16,16,g=>{[[4,6],[8,3],[12,7]].forEach(([cx,cy])=>{P(g,'#e8707a',cx,cy,1,6);P(g,'#e8707a',cx-1,cy+1,1,2);P(g,'#e8707a',cx+1,cy+2,1,2);P(g,'#ffa0a8',cx,cy)})}),
  win:mk(16,16,g=>{P(g,'#0a1018',3,1,10,10);P(g,'#0a1018',4,0,8,1);P(g,'#2a7aaa',4,2,8,8);P(g,'#4ab0e0',5,3,6,6);P(g,'#c8f0ff',7,3,2,6);P(g,'#0a1018',7,2,2,1);P(g,'#0a1018',4,6,8,1)}),
  ban:mk(16,16,g=>{P(g,'#3a3a2a',3,1,10,1);P(g,'#1a5a5a',4,2,8,8);P(g,'#0e3a3a',4,2,1,8);P(g,'#c8a040',7,4,2,3);[4,7,10].forEach(x=>P(g,'#1a5a5a',x,10,2,2));P(g,'#2a8a5a',5,6);P(g,'#2a8a5a',10,8)})};
 const pr={pillar:O(16,16,g=>{P(g,'#141a26',2,13,12,2);P(g,'#3a5272',3,12,10,2);P(g,'#4a6a8a',4,1,8,11);P(g,'#6a8aaa',4,1,2,11);P(g,'#2a4262',10,1,2,11);P(g,'#3a5272',3,0,10,2);P(g,'#2a8a5a',5,9,1,3);P(g,'#2a8a5a',9,7,1,2)}),
  coral:O(16,16,g=>{P(g,'#2a3a4a',3,12,10,3);[[4,6,'#e8707a'],[8,3,'#d86a9a'],[11,7,'#e8707a']].forEach(([cx,cy,c])=>{P(g,c,cx,cy,2,8);P(g,c,cx-1,cy+2,1,2);P(g,c,cx+2,cy+3,1,2);P(g,'#ffc0c8',cx,cy,1,1)})}),
  pray:O(16,16,g=>{P(g,'#141a26',3,13,10,2);P(g,'#4a6a8a',4,8,8,5);P(g,'#6a8aaa',4,8,8,1);D(g,8,5,2,'#6a8aaa');P(g,'#2a4262',6,10,4,3);P(g,'#8aaaca',7,9,2,2);P(g,'#2a8a5a',5,11,1,2);P(g,'#2a8a5a',11,10,1,3)})};
 return{fl,wf,wt:WT('#0b0e16'),x,wd,pr,lite:{win:['w',52,.9]}}})();
// ───────── 3 이름 없는 굴 ─────────
TH[3]=(()=>{const a='#3a2e22',b='#241a12',c='#5a4632';const pl={a,b,c};
 const fl=[0,1,2,3].map(v=>FL(pl,71+v,v,(g,v)=>{if(v===1){for(let i=0;i<9;i++)P(g,'#6a4a2a',2+i,6+Math.round(Math.sin(i/1.5)*2));for(let i=0;i<6;i++)P(g,'#8a6a3a',8+i,11-(i>>1))}
  if(v===2){[[4,10],[10,5]].forEach(([x,y])=>{P(g,'#c8c0a0',x,y+1,1,2);P(g,'#8a4a3a',x-1,y,3,1);P(g,'#b86a5a',x,y)})}if(v===3){P(g,'#6a4a2a',4,8,3,3);P(g,'#2a1a10',4,8,3,1);P(g,'#6a4a2a',9,9,3,3);P(g,'#2a1a10',9,9,3,1);P(g,'#a08050',5,7);P(g,'#a08050',10,8)}}));
 const wf=[0,1].map(s=>mk(16,16,g=>{P(g,'#1a120c',0,0,16,16);for(let x=0;x<16;x+=3){const l=6+(nz(s,x,1)*8|0);P(g,mix('#5a3e24','#7a5a34',nz(s,x,2)),x,0,2,l);P(g,'#3a2614',x+2,0,1,l)}for(let i=0;i<4;i++)P(g,'#8a6a3a',nz(s,i,6)*16|0,nz(s,i,7)*10|0);SH(g)}));
 const x={rp:mk(16,16,g=>{g.drawImage(fl[0],0,0);for(let i=0;i<14;i++)P(g,i%3?'#6a4a2a':'#8a6a3a',i+1,7+Math.round(Math.sin(i/2.2)*3));for(let i=0;i<8;i++)P(g,'#5a3a1a',4+i,2+(i>>1)+Math.round(Math.sin(i)))})};
 const wd={tag:mk(16,16,g=>{P(g,'#3a2a1a',0,0,16,1);[[3,1,5],[7,1,7],[11,1,4]].forEach(([tx,ty,l])=>{P(g,'#a08050',tx+1,ty,1,l-3);P(g,'#d8c898',tx,ty+l-3,3,4);P(g,'#8a6a3a',tx,ty+l-3,3,1);P(g,'#5a3a1a',tx+1,ty+l-2,1,1)})}),
  rt:mk(16,16,g=>{[[2,0,9],[6,0,6],[10,0,10],[13,0,5]].forEach(([vx,vy,l])=>{for(let y=0;y<l;y++)P(g,y%3?'#5a3e24':'#7a5a34',vx+(y%5<3?0:1),vy+y)})}),
  knot:mk(16,16,g=>{D(g,8,6,3,'#241a12');P(g,'#3a2614',6,5,5,3);P(g,'#c8a040',6,5);P(g,'#c8a040',9,5);P(g,'#241a12',7,8,3,1)})};
 const pr={stump:O(16,16,g=>{P(g,'#241a12',2,13,12,2);P(g,'#4a3420',4,6,8,8);P(g,'#6a4a2a',4,6,8,2);P(g,'#8a6a3a',5,6,6,1);P(g,'#2a1a10',6,7,4,1);P(g,'#4a3420',2,11,3,3);P(g,'#4a3420',11,11,3,3);P(g,'#2a1a10',7,10,1,3)}),
  trunk:O(16,24,g=>{P(g,'#241a12',1,21,14,3);P(g,'#3a2a1a',2,4,12,18);P(g,'#5a4026',3,3,10,19);P(g,'#7a5a34',4,3,3,19);P(g,'#2a1a10',11,4,2,18);D(g,8,8,3,'#241a12');P(g,'#c8a040',6,8);P(g,'#c8a040',9,8);P(g,'#3a2614',7,11,3,1);P(g,'#3a2a1a',0,2,3,3);P(g,'#3a2a1a',13,2,3,3);P(g,'#d8c898',3,14,2,3);P(g,'#d8c898',11,15,2,3);P(g,'#d8c898',7,17,2,3)}),
  sprout:O(16,16,g=>{P(g,'#241a12',4,12,8,3);P(g,'#3a2a1a',5,6,6,7);P(g,'#4a6a3a',7,3,2,4);P(g,'#6a9a4a',5,2,3,2);P(g,'#6a9a4a',9,3,3,2);P(g,'#d8c898',7,9,2,3)})};
 return{fl,wf,wt:WT('#100a06'),x,wd,pr,lite:{}}})();
// ───────── 4 납골당 ─────────
TH[4]=(()=>{const a='#56565e',b='#34343c',c='#7a7a86';const pl={a,b,c};
 const fl=[0,1,2,3].map(v=>FL(pl,91+v,v,(g,v)=>{if(v===1){[[3,3],[4,4],[4,5],[5,6],[10,10],[11,10]].forEach(([x,y])=>P(g,'#2a2a32',x,y));P(g,'#2a2a32',9,3,3,1)}
  if(v===2){P(g,'#c8a040',7,3,2,10);P(g,'#c8a040',4,6,8,2);P(g,'#7a6228',7,12,2,1)}if(v===3){P(g,'#e8e0c8',7,6,2,5);P(g,'#c8c0a8',7,10,2,1);P(g,'#ff8a20',7,4,2,2);P(g,'#ffe080',7,5,1,1);P(g,'#8a7a50',5,11,6,2)}}));
 const wf=[0,1].map(s=>mk(16,16,g=>{P(g,'#22222a',0,0,16,16);P(g,'#6a6a78',1,1,14,10);P(g,'#7e7e8c',1,1,14,1);P(g,'#4a4a58',7,1,2,10);P(g,'#5a5a68',3,3,4,8);P(g,'#5a5a68',9,3,4,8);P(g,'#3a3a46',3,3,4,1);P(g,'#3a3a46',9,3,4,1);if(s)P(g,'#c8a040',1,10,14,1);SH(g)}));
 const car=(l,r)=>mk(16,16,g=>{g.drawImage(fl[0],0,0);P(g,'#3a1a4a',0,0,16,16);P(g,'#4e2262',2,2,12,12);if(l)P(g,'#c8a040',0,0,1,16);if(r)P(g,'#c8a040',15,0,1,16);P(g,'#c8a040',7,7,2,2)});
 const gl=(c)=>mk(16,16,g=>{g.drawImage(fl[0],0,0);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,(y-7.5)*.8)/8.5;if(d<1&&((x+y)%2===0||d<.6))P(g,c,x,y)}});
 const x={carL:car(1,0),carM:car(0,0),carR:car(0,1),gl1:gl('rgba(220,60,70,.28)'),gl2:gl('rgba(70,120,240,.28)'),gl3:gl('rgba(240,200,80,.3)')};
 const wd={oss:mk(16,16,g=>{P(g,'#0a0a10',3,2,10,9);P(g,'#0a0a10',4,1,8,1);for(let r=0;r<3;r++)for(let c=0;c<3;c++){P(g,'#d8d0c0',4+c*3,3+r*3,2,2);P(g,'#0a0a10',4+c*3,4+r*3)}P(g,'#6a6068',3,11,10,1)}),
  win:mk(16,16,g=>{P(g,'#0a0a10',3,0,10,11);P(g,'#0a0a10',4,0,8,1);P(g,'#c83a4a',4,1,3,4);P(g,'#3a6ad8',9,1,3,4);P(g,'#e8c040',6,5,4,5);P(g,'#3a8a5a',4,6,2,4);P(g,'#8a3ac8',10,6,2,4);P(g,'#0a0a10',7,1,2,10);P(g,'#0a0a10',4,5,8,1)}),
  ban:mk(16,16,g=>{P(g,'#6a5a30',3,1,10,1);P(g,'#e8e4d8',4,2,8,8);P(g,'#c8c0b0',4,2,1,8);P(g,'#c8a040',7,3,2,5);P(g,'#c8a040',5,5,6,1);[4,7,10].forEach(x=>P(g,'#e8e4d8',x,10,2,2))})};
 const pr={pew:O(16,16,g=>{P(g,'#241810',2,13,12,2);P(g,'#4a3020',2,6,12,7);P(g,'#6a4a30',2,6,12,2);P(g,'#2a1a10',3,9,10,1);P(g,'#2a1a10',2,12,1,2);P(g,'#2a1a10',13,12,1,2)}),
  altar:O(16,16,g=>{P(g,'#34343c',1,12,14,3);P(g,'#c8c8d4',2,6,12,7);P(g,'#e8e8f0',2,6,12,2);P(g,'#c8a040',3,8,10,2);P(g,'#c8a040',7,0,2,6);P(g,'#c8a040',5,2,6,2);P(g,'#fff8c0',7,1)}),
  angel:O(16,16,g=>{P(g,'#34343c',3,13,10,2);P(g,'#b8b8c8',5,7,6,6);P(g,'#d8d8e4',5,7,6,1);D(g,8,5,2,'#d8d8e4');P(g,'#d8d8e4',1,5,4,6);P(g,'#d8d8e4',11,5,4,6);P(g,'#9a9aaa',1,9,3,2);P(g,'#9a9aaa',12,9,3,2);P(g,'#c8a040',6,2,4,1)})};
 return{fl,wf,wt:WT('#12121a'),x,wd,pr,lite:{win:['v',48,.9],oss:null}}})();
// 벽 장식: 종류와 확률
const WDK={0:[['niche',.5],['web',.2],['bann',.3]],1:[['vine',.55],['lan',.3],['veil',.15]],2:[['cor',.4],['win',.35],['ban',.25]],3:[['tag',.5],['rt',.35],['knot',.15]],4:[['oss',.4],['win',.35],['ban',.25]]};
const FLAV={coffin:'굳게 닫힌 석관이다. 안에서 무언가 긁는 소리가… 아니, 착각이다.',candle:'누군가 아직 초를 갈아 두고 있다.',knight:'해골 기사의 석상이다. 빈 눈구멍이 이쪽을 따라온다.',throne:'낡은 옥좌. 등받이에 뼈 장식이 박혀 있다.',
 deadtree:'뒤틀려 죽은 나무. 가지에 하얀 꽃잎이 걸려 있다.',altarv:'초록 천을 덮은 혼례 제단. 마른 꽃잎과 빈 잔이 놓여 있다.',pillar:'바닷물에 닳은 기둥. 해초가 감겨 있다.',coral:'제단 앞까지 자란 산호다.',pray:'무릎 꿇은 익사자 석상. 입이 벌어져 있다… 기도하는 건지, 비명인지.',
 stump:'오래된 그루터기. 껍질에 작은 이름이 빼곡히 새겨져 있다.',trunk:'거대한 고목. 매달린 이름패들이 바람도 없는데 흔들린다.',sprout:'굴 속에서 싹이 하나 돋았다. 누군가의 이름패가 곁에 놓여 있다.',
 pew:'낡은 신도석. 앉았던 자리마다 먼지가 얇게 쌓여 있다.',altar:'흰 대리석 제단. 금빛 십자가가 어둠 속에서도 희미하게 빛난다.',angel:'날개 꺾인 천사상. 얼굴이 지워져 있다.'};
// ───────── 레이아웃 ─────────
const cxr=r=>r.x+(r.w>>1),cyr=r=>r.y+(r.h>>1);
function gen(k,f,R_){const boss=f===4,m=new Uint8Array(W*HH),res={m,rooms:[],fl2:new Map,wd:new Map,lt:[],dec:[],tor:[],skipTor:false};
 const ok=(x,y)=>x>0&&y>0&&x<W-1&&y<HH-1,set=(x,y)=>{if(ok(x,y))m[x+y*W]=1},fl=(x,y)=>ok(x,y)&&m[x+y*W]===1;
 const fillR=r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)set(x,y)};
 const hl=(x0,x1,y,wd=1)=>{for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)for(let j=0;j<wd;j++)set(x,y+j)},vl=(x,y0,y1,wd=1)=>{for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++)for(let j=0;j<wd;j++)set(x+j,y)};
 const ri=(a,b)=>a+(R_()*(b-a+1)|0),shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R_()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const occ=new Set(),inner=(x,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!fl(x+dx,y+dy)||occ.has(x+dx+(y+dy)*W))return false}return true};
 const put=(x,y,t,strict=true)=>{if(!fl(x,y)||occ.has(x+y*W))return false;if(strict&&!inner(x,y))return false;occ.add(x+y*W);res.dec.push([x,y,t]);return true};
 const avoid=[];const away=(x,y)=>!avoid.some(r=>x>=r.x-1&&x<r.x+r.w+1&&y>=r.y-1&&y<r.y+r.h+1);
 const putIn=(r,n,ts,pad=1)=>{let c=0;for(let t=0;t<40&&c<n;t++){const x=r.x+pad+(R_()*(r.w-2*pad)|0),y=r.y+pad+(R_()*(r.h-2*pad)|0);if(away(x,y)&&put(x,y,ts[R_()*ts.length|0]))c++}};
 const rooms=res.rooms;
 if(boss){const r0={x:14,y:16,w:16,h:6},br={x:11,y:3,w:22,h:10};rooms.push(r0,br);fillR(r0);fillR(br);vl(21,13,15,3);bossDeco(k,res,{br,r0,put,fl,ri,R_,hl,vl});}
 else if(k===0){const hy=14+ri(0,2);hl(2,41,hy,3);const r0={x:2,y:hy-1,w:5,h:5},last={x:37,y:hy-1,w:5,h:5};fillR(r0);fillR(last);avoid.push(r0,last);const ch=[];
  for(const up of[1,0]){let x=8;const rh0=()=>ri(4,6);while(x<36){const rw=ri(5,7);if(R_()<.82){const rh=rh0(),r=up?{x,y:hy-1-rh-1,w:rw,h:rh}:{x,y:hy+4,w:rw,h:rh};if(r.y>=2&&r.y+r.h<=HH-2){fillR(r);const dx=r.x+(rw>>1);if(up)vl(dx,r.y+r.h,hy-1);else vl(dx,hy+3,r.y-1);ch.push(r)}}x+=rw+ri(1,2)}}
  const c0=cxr(r0),c1=cyr(r0);ch.sort((a,b)=>Math.hypot(cxr(a)-c0,cyr(a)-c1)-Math.hypot(cxr(b)-c0,cyr(b)-c1));rooms.push(r0,...ch,last);
  ch.forEach(r=>{putIn(r,ri(1,2),['coffin','coffin','candle'])});
  for(let x=10;x<38;x+=ri(5,7))if(away(x,hy+1)){put(x,hy+1,'candle')}}
 else if(k===1){let a=null;for(let t=0;t<14&&!a;t++){const g=new Uint8Array(W*HH);for(let y=2;y<HH-2;y++)for(let x=2;x<W-2;x++)g[x+y*W]=R_()<.52?1:0;
   for(let it=0;it<4;it++){const n=new Uint8Array(W*HH);for(let y=2;y<HH-2;y++)for(let x=2;x<W-2;x++){let c=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)c+=g[x+dx+(y+dy)*W];n[x+y*W]=c>=5?1:0}g.set(n)}
   const lab=new Int16Array(W*HH),sz=[0];let L=0;for(let i=0;i<W*HH;i++)if(g[i]&&!lab[i]){L++;let c=0;const q=[i];lab[i]=L;while(q.length){const p=q.pop();c++;for(const d of[1,-1,W,-W])if(g[p+d]&&!lab[p+d]){lab[p+d]=L;q.push(p+d)}}sz[L]=c}
   let b=1;for(let i=2;i<=L;i++)if(sz[i]>sz[b])b=i;if(sz[b]>=380&&sz[b]<=900){for(let i=0;i<W*HH;i++)if(lab[i]===b)m[i]=1;a=1}}
  if(!a){m.fill(0);const r={x:6,y:6,w:32,h:22};fillR(r)}
  const cells=[];for(let y=3;y<HH-3;y++)for(let x=3;x<W-3;x++)if(m[x+y*W])cells.push([x,y]);
  const st=cells.filter(([x,y])=>m[x+(y-1)*W]).sort((p,q)=>(p[0]+(HH-p[1]))-(q[0]+(HH-q[1])))[0]||cells[0];const ctr=[st];
  for(let n=0;n<6;n++){let best=null,bd=-1;for(let t=0;t<90;t++){const c=cells[R_()*cells.length|0],d=Math.min(...ctr.map(q=>Math.hypot(q[0]-c[0],q[1]-c[1])));if(d>bd){bd=d;best=c}}ctr.push(best)}
  const clr=([x,y],r=3)=>{for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(dx*dx+dy*dy<=r*r+1)set(x+dx,y+dy)};ctr.forEach(c=>clr(c));
  const far=ctr.slice(1).sort((p,q)=>Math.hypot(q[0]-st[0],q[1]-st[1])-Math.hypot(p[0]-st[0],p[1]-st[1]));const last=far[0],mid=far.slice(1).sort((p,q)=>Math.hypot(p[0]-st[0],p[1]-st[1])-Math.hypot(q[0]-st[0],q[1]-st[1]));
  const rr=([x,y])=>({x:x-3,y:y-3,w:7,h:6});rooms.push(rr(st),...mid.map(rr),rr(last));avoid.push(rr(st),rr(last));
  mid.forEach(c=>{const r=rr(c);putIn(r,1,['deadtree','altarv'].slice(0,R_()<.7?1:2),2)});
  for(let i=0;i<14;i++){const c=cells[R_()*cells.length|0];if(away(c[0],c[1]))put(c[0],c[1],'deadtree')}
  for(let i=0;i<22;i++){const c=cells[R_()*cells.length|0];if(fl(c[0],c[1]))res.fl2.set(c[0]+c[1]*W,R_()<.5?'wat':'pet')}
  for(let i=0;i<9;i++){const c=cells[R_()*cells.length|0];res.lt.push([c[0],c[1],30,.5,'g']);if(!res.fl2.has(c[0]+c[1]*W))res.fl2.set(c[0]+c[1]*W,'wat')}
  res.skipTor=true}
 else if(k===2){const n={x:18,y:3,w:8,h:28};fillR(n);const r0={x:19,y:26,w:6,h:5},last={x:19,y:3,w:6,h:5};rooms.push(r0);avoid.push(r0,last);const side=[];
  for(const y0 of[3,12,21]){if(R_()<.85){const rw=ri(7,10),rh=ri(6,8),r={x:17-rw-1,y:y0+ri(0,1),w:rw,h:rh};if(r.x>=2&&r.y+r.h<=HH-2){fillR(r);const dy=r.y+(rh>>1);hl(r.x+rw,17,dy,2);const m2={x:W-r.x-r.w,y:r.y,w:rw,h:rh};fillR(m2);hl(26,m2.x-1,dy,2);side.push(r,m2)}}}
  rooms.push(...side,last);const wy=ri(8,12);for(let y=wy;y<=24;y++){res.fl2.set(21+y*W,'wat');res.fl2.set(22+y*W,'wat')}
  for(let y=8;y<=24;y+=3){if(away(19,y)){put(19,y,'pillar');put(24,y,'pillar')}}
  side.forEach(r=>putIn(r,ri(1,2),['coral','coral','pillar']));[[8,'x'],[16,'x']].forEach(([y])=>{for(let x=20;x<=23;x++)if(x>=21&&x<=22)res.fl2.set(x+y*W,'mos')})}
 else if(k===3){const hub={x:17,y:12,w:10,h:9};fillR(hub);const E=shuf([[6,5],[22,4],[37,5],[5,17],[38,17],[7,28],[22,29],[36,28]]).slice(0,ri(5,6));const rs=E.map(([ex,ey])=>({x:Math.max(1,Math.min(W-8,ex-3)),y:Math.max(2,Math.min(HH-7,ey-2)),w:6,h:5}));rs.forEach(fillR);
  const hc=[cxr(hub),cyr(hub)];rs.forEach(r=>{const ex=cxr(r),ey=cyr(r),jx=Math.round(hc[0]+(ex-hc[0])*(.4+R_()*.3))+ri(-3,3),jy=Math.round(hc[1]+(ey-hc[1])*(.4+R_()*.3))+ri(-2,2);hl(hc[0],jx,hc[1],2);vl(jx,hc[1],jy,2);hl(jx,ex,jy,2);vl(ex,jy,ey,2)});
  const r0=rs[0];rs.slice(1).sort((a,b)=>Math.hypot(cxr(b)-cxr(r0),cyr(b)-cyr(r0))-Math.hypot(cxr(a)-cxr(r0),cyr(a)-cyr(r0)));const sorted=rs.slice(1).sort((a,b)=>Math.hypot(cxr(a)-cxr(r0),cyr(a)-cyr(r0))-Math.hypot(cxr(b)-cxr(r0),cyr(b)-cyr(r0)));const last=sorted.pop();
  rooms.push(r0,hub,...sorted,last);avoid.push(r0,last);[hub,...sorted].forEach(r=>putIn(r,ri(1,2),['stump','stump','sprout']));
  for(let y=14;y<=19;y+=2)res.fl2.set(cxr(hub)-1+y*W,'rp');for(let i=0;i<30;i++){const x=ri(2,W-3),y=ri(2,HH-3);if(fl(x,y))res.fl2.set(x+y*W,'rp')}}
 else if(k===4){const nave={x:19,y:2,w:6,h:30},tr={x:3,y:13,w:38,h:7};fillR(nave);fillR(tr);const r0={x:18,y:26,w:8,h:5},last={x:17,y:2,w:10,h:6};fillR(r0);fillR(last);rooms.push(r0);avoid.push(r0,last);const cor=[];
  for(const up of[1,0])for(const lf of[1,0]){const rw=ri(8,10),rh=ri(6,7),r={x:lf?ri(3,6):W-rw-ri(3,6),y:up?ri(2,4):HH-rh-ri(2,4),w:rw,h:rh};fillR(r);const dx=lf?r.x+2:r.x+rw-3;if(up)vl(dx,r.y+rh,12,2);else vl(dx,20,r.y-1,2);cor.push(r)}
  rooms.push(...cor,last);
  for(let y=ri(5,6);y<=10;y+=2){put(20,y,'pew');put(23,y,'pew')}for(let y=22;y<=24;y+=2){put(20,y,'pew');put(23,y,'pew')}
  for(let y=3;y<=30;y++){if(y<13||y>19){res.fl2.set(21+y*W,'carL');res.fl2.set(22+y*W,'carR')}}
  cor.forEach(r=>putIn(r,ri(1,2),['pew','pew','angel']));
  for(const x of[6,14,30,37])if(fl(x,16))res.fl2.set(x+16*W,['gl1','gl2','gl3'][R_()*3|0])}
 // 벽 장식·조명
 const th=TH[k];if(th&&th.lite){for(let y=1;y<HH-1;y++)for(let x=1;x<W-1;x++){if(m[x+y*W]===0&&m[x+(y+1)*W]===1&&m[x+(y-1)*W]===0){
   if(res.wd.has(x-1+y*W)||res.wd.has(x-2+y*W))continue;if(R_()<(boss?.18:.1)){let q=R_(),kind=null;for(const[nm,p]of WDK[k]){q-=p;if(q<=0){kind=nm;break}}if(!kind)kind=WDK[k][0][0];res.wd.set(x+y*W,kind);const li=th.lite[kind];if(li)res.lt.push([x,y,li[1],li[2],li[0]])}}}}
 if(!res.skipTor)rooms.forEach(r=>{[r.x+1,r.x+r.w-2].filter((x,j,a)=>a.indexOf(x)===j).forEach(x=>{if(m[x+(r.y-1)*W]===0&&!res.wd.has(x+(r.y-1)*W))res.tor.push([x,r.y-1])})});
 return res}
// ───────── 보스방 ─────────
function bossDeco(k,res,C){const{br,put,fl,ri,R_}=C,cx=cxr(br),y0=br.y,F=(x,y,t)=>{if(fl(x,y))res.fl2.set(x+y*W,t)},wdS=(x,t,li)=>{if(res.wd!==undefined&&!fl(x,y0-1)&&fl(x,y0)){res.wd.set(x+(y0-1)*W,t);if(li)res.lt.push([x,y0-1,li[0],li[1],li[2]])}};
 const runner=(a,b,t=['carL','carM','carR'])=>{for(let y=a;y<=b;y++){F(cx-1,y,t[0]);F(cx,y,t[1]);F(cx+1,y,t[2])}};
 if(k===0){runner(y0+1,15);put(cx,y0+1,'throne',false);for(const x of[13,31])for(const y of[5,8,11])put(x,y,'knight',false);put(cx-3,y0+1,'candle',false);put(cx+3,y0+1,'candle',false);for(const x of[14,18,26,30])wdS(x,'bann')}
 else if(k===1){for(let y=y0+1;y<=15;y++)for(const dx of[-1,0,1])if(R_()<.55)F(cx+dx,y,'pet');for(let i=0;i<22;i++)F(br.x+ri(0,br.w-1),y0+ri(0,br.h-1),'pet');for(const[x,y]of[[14,10],[15,10],[14,11],[29,10],[30,10],[30,11]])F(x,y,'wat');
  put(cx,y0+1,'altarv',false);for(const[x,y]of[[12,4],[32,4],[12,11],[32,11]])put(x,y,'deadtree',false);for(let x=13;x<=31;x+=3)wdS(x,'veil');for(const x of[16,28])wdS(x,'lan',[40,.9,'g'])}
 else if(k===2){for(let y=y0;y<y0+br.h;y++)for(let x=br.x;x<br.x+br.w;x++){const q=Math.hypot(x-cx,y-(y0+4));if((q>=3.3&&q<=4.4)||q<=1.2)F(x,y,'mos')};for(const[x,y]of[[16,5],[16,9],[28,5],[28,9],[19,11],[25,11],[19,3],[25,3]])put(x,y,'pray',false);
  for(const x of[13,31])for(const y of[4,11])put(x,y,'pillar',false);for(const y of[4,5,6,7,8,9,10,11]){F(12,y,'wat');F(32,y,'wat')}for(const x of[16,22,28])wdS(x,'win',[52,.9,'w'])}
 else if(k===3){for(let i=0;i<46;i++)F(br.x+ri(0,br.w-1),y0+ri(0,br.h-1),'rp');put(cx,y0+1,'trunk',false);for(const[x,y]of[[12,4],[32,4],[12,11],[32,11]])put(x,y,'stump',false);for(let x=13;x<=31;x+=2)wdS(x,x%4===1?'tag':'rt');res.lt.push([cx,y0+4,70,.5,'g'])}
 else if(k===4){runner(y0+1,15);put(cx,y0+1,'altar',false);put(cx-3,y0+1,'angel',false);put(cx+3,y0+1,'angel',false);for(const y of[5,7,9])for(const x of[14,16,28,30])put(x,y,'pew',false);
  [[16,'gl1','r'],[22,'gl3','o'],[28,'gl2','w']].forEach(([x,t,c])=>{wdS(x,'win',[56,.95,c==='r'?'v':c==='o'?'o':'w']);if(x!==22)for(let y=y0+1;y<=y0+5;y++)F(x,y,t);else for(let y=y0+1;y<=y0+3;y++){F(x-1,y,t);F(x+1,y,t)}})}
 res.dec.push(...[])}
return{has:k=>!!TH[k],th:k=>TH[k],flav:FLAV,gen,
 tile(c,d,tx,ty,sx,sy){const th=TH[d.k],M=d.m,Wd=d.w,i=tx+ty*Wd,fl=(x,y)=>x>=0&&y>=0&&x<Wd&&y<d.h&&M[x+y*Wd]===1;
  if(M[i]===1){const hv=hash2(tx,ty,d.f*7+d.k),f2=d.fl2&&d.fl2.get(i);c.drawImage(f2&&th.x[f2]?th.x[f2]:th.fl[hv<.04?2:hv<.07?3:hv<.4?1:0],sx,sy);if(!fl(tx,ty-1)){c.fillStyle='rgba(0,0,0,.45)';c.fillRect(sx,sy,16,4)}}
  else{let nb=false;for(let dy=-1;dy<=1&&!nb;dy++)for(let dx=-1;dx<=1;dx++)if(fl(tx+dx,ty+dy)){nb=true;break}if(nb){if(fl(tx,ty+1)){c.drawImage(th.wf[hash2(tx,ty,3)<.5?0:1],sx,sy);const w=d.wd&&d.wd.get(i);if(w&&th.wd[w])c.drawImage(th.wd[w],sx,sy)}else c.drawImage(th.wt,sx,sy)}}},
 prop(k,t){const th=TH[k];return th&&th.pr[t.slice(3)]||null}};
};
