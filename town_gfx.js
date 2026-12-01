// 마을 v3 그래픽: DQ5(SFC)풍 건물·바닥·소품 도트 (코드로 그림). 이름은 모두 T3/t3 접두어.
const T3F=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const T3mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const T3sh=(h,f)=>{const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(f>1?v+(255-v)*(f-1):v*f))));return'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
const T3K='#140c18';
// 섬별 양식: 지붕·벽·바닥·담
const T3ST={
 hazel:{roof:'tile',rc:'#b8402c',wall:'plaster',wc:'#eee2c6',tm:'#6b4226',path:'cobble',pc:'#a49c8c',soft:'grass',sand:'dirt',wo:'twall',tree:80,aw:'#c83a3a'},
 morena:{roof:'thatch',rc:'#7e8a3c',wall:'wood',wc:'#8a5a2b',tm:'#4a2e16',path:'plank',pc:'#9a6a3a',soft:'moss',sand:'mud',wo:'fence',tree:82,stilt:1,aw:'#5a8a3a'},
 bella:{roof:'tile',rc:'#2a5ab4',wall:'plaster',wc:'#f6f2ea',tm:null,path:'flag',pc:'#d8ccb0',soft:'grass',sand:'sand',wo:'hedge',tree:80,aw:'#2a6ad0'},
 nebel:{roof:'shingle',rc:'#6e4a2a',wall:'log',wc:'#8e5e30',tm:'#4a2e16',path:'dirt',pc:'#8a6a40',soft:'grass',sand:'dirt',wo:'hedge',tree:80,aw:'#3a7a3a'},
 aurel:{roof:'slate',rc:'#4a4a6e',wall:'stone',wc:'#a2a2b0',tm:'#4a3a2a',path:'flag',pc:'#8a8a96',soft:'grass2',sand:'dirt',wo:'twall',tree:82,aw:'#6a3aa0'},
 saira:{roof:'flat',rc:'#c8a868',wall:'adobe',wc:'#dcbc7c',tm:'#7a4a24',path:'flag',pc:'#d8bc80',soft:'grass',sand:'sand',wo:'twall',tree:80,aw:'#d0502a'},
 krombal:{roof:'slate',rc:'#3e3e4e',wall:'stone',wc:'#7a7a88',tm:'#3a2a1e',path:'cobble',pc:'#5e5e68',soft:'gravel',sand:'dirt',wo:'twall',tree:82,aw:'#a06a20'},
 igni:{roof:'ash',rc:'#3e2c2c',wall:'stone',wc:'#5a4e52',tm:'#2a1a14',path:'cobble',pc:'#4a3e3e',soft:'ash',sand:'ash',wo:'twall',tree:82,aw:'#b0301a'},
 valheim:{roof:'snow',rc:'#4a5a7e',wall:'stone',wc:'#8e8e9c',tm:'#3a2a1e',path:'flag',pc:'#9aa2b4',soft:'snow',sand:'snow',wo:'twall',tree:81,aw:'#3a5ab0'},
 altar:{roof:'copper',rc:'#3a8a7a',wall:'marble',wc:'#e4e4ec',tm:'#c8a040',path:'marble',pc:'#d8d8e2',soft:'grass2',sand:'dirt',wo:'pillar',tree:82,aw:'#3a8a7a'}};
// ---- 지붕 ----
function t3Roof(g,x0,y0,w,h,s,lv){const c=s.rc,L=T3sh(c,1.35),Dk=T3sh(c,.62),DD=T3sh(c,.42),ins=y=>Math.round((h-1-y)*3/h),R=s.roof;
 for(let y=0;y<h;y++){const a=ins(y);T3F(g,c,x0+a,y0+y,w-a*2,1)}
 if(R==='flat'){for(let y=2;y<h-3;y++){const a=ins(y);T3F(g,T3sh(c,1.12),x0+a+2,y0+y,w-a*2-4,1)}
  for(let x=x0+6;x<x0+w-4;x+=10){T3F(g,'#7a4a24',x,y0+h-3,2,3)}T3F(g,L,x0+1,y0+1,w-2,1);T3F(g,Dk,x0+2,y0+3,w-4,1)}
 else for(let y=1;y<h-1;y++){const a=ins(y),xa=x0+a,wa=w-a*2,ry=R==='tile'||R==='copper'?4:3,k=y%ry,row=(y/ry|0);
  if(R==='thatch'){for(let x=0;x<wa;x+=2)T3F(g,(x+y*3)%7<2?L:(x*5+y)%9<2?Dk:c,xa+x,y0+y,1,1);if(k===0)T3F(g,Dk,xa,y0+y,wa,1);continue}
  if(k===0)T3F(g,L,xa,y0+y,wa,1);if(k===ry-1)T3F(g,Dk,xa,y0+y,wa,1);
  const sp=R==='tile'||R==='copper'?4:R==='slate'||R==='snow'?6:5;for(let x=(row%2)*(sp>>1);x<wa;x+=sp){if(k>0)T3F(g,Dk,xa+x,y0+y,1,1);if(k===1&&R==='tile')T3F(g,L,xa+x+1,y0+y,1,1)}
  if(R==='ash'&&k===ry-1&&(row*7)%3===0)for(let x=3+row;x<wa;x+=9)T3F(g,'#e8602a',xa+x,y0+y,1,1);
  if(R==='copper'&&(row+y)%5===0)for(let x=row*3;x<wa;x+=11)T3F(g,'#8ad8c0',xa+x,y0+y,2,1)}
 if(R==='snow'){for(let x=0;x<w;x++){const sy=Math.round(h*.42+Math.sin(x*.7)*1.5+(x%5===0?1:0)),a=0;for(let y=1;y<sy;y++){const ia=ins(y);if(x>=ia&&x<w-ia)T3F(g,y<2?'#ffffff':y%3===0?'#d8e2f4':'#f0f4ff',x0+x,y0+y,1,1)}}
  for(let x=3;x<w-3;x+=4)T3F(g,'#d8ecff',x0+x,y0+h,1,(x*7)%3+1)}
 // 용마루·처마·테두리
 const a0=ins(0);T3F(g,DD,x0+a0,y0,w-a0*2,1);if(R!=='flat'&&R!=='snow'){T3F(g,Dk,x0+a0,y0+1,w-a0*2,1);T3F(g,L,x0+a0+1,y0+1,w-a0*2-2,1)}
 if(lv>=2&&R!=='snow'){T3F(g,'#f0d060',x0+a0+2,y0+1,w-a0*2-4,1);T3F(g,'#a88420',x0+a0+2,y0+2,w-a0*2-4,1)}
 for(let y=0;y<h;y++){const a=ins(y);T3F(g,T3K,x0+a,y0+y,1,1);T3F(g,T3K,x0+w-a-1,y0+y,1,1)}T3F(g,T3K,x0,y0+h-1,w,1)}
// ---- 벽 ----
function t3Wall(g,x0,y0,w,h,s){const c=s.wc,L=T3sh(c,1.22),Dk=T3sh(c,.72),W=s.wall;T3F(g,c,x0,y0,w,h);
 if(W==='plaster'){if(s.tm){T3F(g,s.tm,x0,y0,w,2);for(let x=x0+1;x<x0+w;x+=15)T3F(g,s.tm,x,y0,2,h)}T3F(g,L,x0+2,y0+2,w-4,1)}
 else if(W==='wood'){for(let x=x0+3;x<x0+w;x+=4)T3F(g,Dk,x,y0,1,h);T3F(g,L,x0,y0,w,1)}
 else if(W==='log'){for(let y=y0;y<y0+h;y+=3){T3F(g,L,x0,y,w,1);T3F(g,Dk,x0,y+2,w,1);T3F(g,T3sh(c,.55),x0,y,1,3);T3F(g,T3sh(c,.55),x0+w-1,y,1,3)}}
 else if(W==='stone'){for(let r=0,y=y0;y<y0+h;y+=4,r++){T3F(g,Dk,x0,y+3,w,1);for(let x=x0+(r%2?3:0);x<x0+w;x+=7){T3F(g,Dk,x,y,1,3);T3F(g,L,x+1,y,4,1)}}}
 else if(W==='adobe'){T3F(g,Dk,x0,y0+h-4,w,4);T3F(g,L,x0+1,y0,w-2,1);for(let x=x0+5;x<x0+w-3;x+=9)T3F(g,'#7a4a24',x,y0+1,2,2)}
 else if(W==='marble'){for(let x=x0+2;x<x0+w;x+=12){T3F(g,L,x,y0,3,h);T3F(g,Dk,x+3,y0,1,h)}T3F(g,s.tm,x0,y0,w,2);T3F(g,'#f8e890',x0,y0,w,1)}
 T3F(g,'rgba(0,0,0,.32)',x0,y0,w,2);T3F(g,T3sh(c,.5),x0,y0+h-2,w,2);T3F(g,T3K,x0,y0,1,h);T3F(g,T3K,x0+w-1,y0,1,h);T3F(g,T3K,x0,y0+h-1,w,1)}
function t3Door(g,x,y,w,h,s,dbl){const wd=s.wall==='marble'?'#6a4a8a':'#7a4a24';T3F(g,T3K,x-1,y,w+2,h);T3F(g,wd,x,y+1,w,h-1);T3F(g,T3sh(wd,1.3),x+1,y+2,1,h-3);
 for(let i=x+3;i<x+w-1;i+=3)T3F(g,T3sh(wd,.65),i,y+2,1,h-2);T3F(g,T3K,x-1,y,1,1);T3F(g,T3K,x+w,y,1,1);if(dbl)T3F(g,T3K,x+(w>>1),y+1,1,h-1);T3F(g,'#f0d060',x+w-3,y+(h>>1)+1,1,2);if(dbl)T3F(g,'#f0d060',x+(w>>1)-2,y+(h>>1)+1,1,2);T3F(g,'#8a8a96',x-1,y+h-1,w+2,1)}
function t3Win(g,x,y,w,h,s,box){T3F(g,T3K,x-1,y-1,w+2,h+2);T3F(g,s.tm||'#6b4226',x,y,w,h);T3F(g,'#1e2a58',x+1,y+1,w-2,h-2);T3F(g,'#6a8ad8',x+1,y+1,2,1);T3F(g,'#6a8ad8',x+1,y+2,1,1);
 T3F(g,s.tm||'#6b4226',x+(w>>1),y,1,h);if(h>6)T3F(g,s.tm||'#6b4226',x,y+(h>>1),w,1);
 if(box){T3F(g,'#5a3a1a',x-1,y+h+1,w+2,2);for(let i=0;i<w;i+=2)T3F(g,['#ff5a7a','#ffd84a','#ffffff'][(i>>1)%3],x+i,y+h,1,1)}}
// 3×5 픽셀 글자
const T3FONT={I:'111010010010111',N:'101111111111101',A:'010101111101101',P:'111101111100100'};
function t3Txt(g,s,x,y,c){for(const ch of s){const f=T3FONT[ch];if(f)for(let i=0;i<15;i++)if(f[i]==='1')T3F(g,c,x+i%3,y+(i/3|0),1,1);x+=4}}
function t3Icon(g,t,x,y){const F=(c,a,b,w=1,h=1)=>T3F(g,c,x+a,y+b,w,h);
 if(t==='inn')t3Txt(g,'INN',x-1,y+1,'#3a2414');
 else if(t===0){F('#c87a3a',2,2,5,5);F('#e8a050',3,2,3,1);F('#6b4226',3,1,3,1);F('#5a3a1a',2,6,5,1)}
 else if(t===7){F('#d8d8e4',1,0,1,6);F('#8a5a2b',0,5,3,1);F('#8a5a2b',1,6,1,1);F('#3a6ab0',4,1,4,5);F('#f0d060',5,2,2,3);F('#3a6ab0',5,6,2,1)}
 else if(t===1){F('#8a5a2b',3,0,1,6);F('#8a5a2b',0,1,7,1);F('#f0d060',0,2,2,2);F('#f0d060',5,2,2,2);F('#5a3a1a',2,6,3,1)}
 else if(t===8){F('#f4f0e8',0,1,4,4);F('#c83a3a',1,2,1,1);F('#c83a3a',2,3,1,1);F('#f0d060',4,3,3,3);F('#b08a20',5,4,1,1)}}
function t3Sign(g,x,y,t,w=11,h=9){T3F(g,'#3a2414',x+2,y-3,1,3);T3F(g,'#3a2414',x+w-3,y-3,1,3);T3F(g,T3K,x-1,y-1,w+2,h+2);T3F(g,'#e8c878',x,y,w,h);T3F(g,'#fff0b0',x,y,w,1);T3F(g,'#b08a40',x,y+h-1,w,1);t3Icon(g,t,x+(w>>1)-3,y+1)}
function t3Awn(g,x,y,w,c){for(let i=0;i<w;i+=4){T3F(g,(i>>2)%2?'#f4f0e8':c,x+i,y,Math.min(4,w-i),4);T3F(g,(i>>2)%2?'#d8d0c0':T3sh(c,.7),x+i+1,y+4,2,1)}T3F(g,T3K,x,y-1,w,1)}
function t3Pennant(g,x,y,lv){const c=lv>=3?'#a01828':'#2a4aa0';T3F(g,'#5a3a1a',x,y,1,9);T3F(g,c,x+1,y,5,7);T3F(g,c,x+2,y+7,3,1);T3F(g,'#f0d060',x+3,y+2,1,3)}
function t3Flag(g,x,y){T3F(g,'#3a2414',x,y,1,9);T3F(g,'#e03030',x+1,y,6,4);T3F(g,'#ff6a5a',x+1,y,6,1);T3F(g,'#f0d060',x+3,y+1,2,2)}
function t3Chim(g,x,y,s){const c=s.wall==='stone'||s.wall==='marble'?'#8a8a96':'#9a4a3a';T3F(g,T3K,x-1,y-1,8,10);T3F(g,c,x,y,6,8);T3F(g,T3sh(c,1.3),x,y,6,1);T3F(g,T3sh(c,.6),x,y+4,6,1);T3F(g,'#3a3a44',x+1,y,4,1)}
// ---- 건물 ----
// 종류: house(3×2) shop(4×3) inn(5×4) ware(4×2) chapel(5×4) tower(2×3) tent(3×2) mine(3×2). 반환 캔버스에 win(밤 창문 빛 좌표) 기록
const T3IMG={};
function t3Bld(sk,kind,t,lv,v){const key=[sk,kind,t,lv,v].join('_');if(T3IMG[key])return T3IMG[key];const s=T3ST[sk]||T3ST.hazel,win=[];let c;
 if(kind==='house'){c=T3mk(48,32,g=>{t3Wall(g,0,17,48,15,s);t3Roof(g,0,0,48,18,s,lv);if(v&1)t3Chim(g,v&2?8:34,2,s);t3Door(g,20,21,8,11,s);
  for(const x of[6,36]){t3Win(g,x,21,6,6,s,s.wall==='plaster'||lv>=1);win.push([x+3,24])}if(s.stilt){T3F(g,'#4a2e16',3,30,2,2);T3F(g,'#4a2e16',43,30,2,2)}})}
 else if(kind==='shop'){c=T3mk(64,48,g=>{t3Wall(g,0,20,64,28,s);t3Roof(g,0,0,64,21,s,lv);t3Door(g,19,31,10,17,s);t3Awn(g,34,24,26,s.aw);t3Win(g,37,30,20,9,s);win.push([47,34]);
  t3Sign(g,3,27,t);if(lv>=1)t3Pennant(g,31,22,lv);T3F(g,'#5a3a1a',36,42,22,3);T3F(g,T3sh('#5a3a1a',1.4),36,42,22,1);if(t===7){T3F(g,'#c8c8d4',40,39,1,3);T3F(g,'#c8c8d4',52,39,1,3)}else if(t===0){T3F(g,'#c84a3a',40,40,3,2);T3F(g,'#e0c040',46,40,3,2);T3F(g,'#3a8a3a',52,40,3,2)}
  if(lv>=3)t3Flag(g,30,1)})}
 else if(kind==='inn'){c=T3mk(80,64,g=>{t3Wall(g,0,18,80,20,s);t3Wall(g,0,39,80,25,s);t3Roof(g,0,0,80,19,s,lv);t3Chim(g,62,2,s);
  for(const x of[7,25,49,67]){t3Win(g,x,22,7,8,s,1);win.push([x+3,26])}T3F(g,T3K,0,36,80,4);T3F(g,'#8a5a2b',0,37,80,2);T3F(g,'#c08850',0,37,80,1);for(let x=2;x<80;x+=5)T3F(g,'#3a2414',x,39,1,2);
  t3Door(g,33,47,14,17,s,1);for(const x of[8,58]){t3Win(g,x,45,14,9,s,1);win.push([x+7,49])}t3Sign(g,62,26,'inn',13,7);T3F(g,'#ffd070',30,50,2,3);T3F(g,'#ffd070',48,50,2,3);win.push([31,51],[49,51]);
  if(lv>=1){t3Pennant(g,3,40,lv);t3Pennant(g,74,40,lv)}if(lv>=3)t3Flag(g,39,1)})}
 else if(kind==='ware'){c=T3mk(64,32,g=>{t3Wall(g,0,13,64,19,s.wall==='plaster'?Object.assign({},s,{wall:'wood',wc:'#9a6a3a'}):s);t3Roof(g,0,0,64,14,Object.assign({},s,{roof:s.roof==='tile'?'shingle':s.roof}),lv);
  T3F(g,T3K,18,16,28,16);T3F(g,'#7a4a24',19,17,26,15);T3F(g,'#5a3a1a',31,17,1,15);for(const[a,b]of[[19,17],[32,17]]){for(let i=0;i<13;i++){T3F(g,'#a8744a',a+i,b+Math.round(i*15/13),1,1);T3F(g,'#a8744a',a+12-i,b+Math.round(i*15/13),1,1)}}
  t3Win(g,5,18,6,5,s);t3Win(g,53,18,6,5,s)})}
 else if(kind==='chapel'){c=T3mk(80,64,g=>{t3Wall(g,0,34,80,30,s);t3Roof(g,0,14,80,21,s,lv);t3Wall(g,28,10,24,26,s);
  for(let y=0;y<12;y++){const a=Math.round(y*0.9);T3F(g,s.rc,40-a-1,y,a*2+2,1)}for(let y=0;y<12;y++){const a=Math.round(y*0.9);T3F(g,T3K,40-a-2,y,1,1);T3F(g,T3K,40+a+1,y,1,1)}T3F(g,T3K,28,11,24,1);
  T3F(g,T3K,35,14,10,8);T3F(g,'#2a2030',36,15,8,7);T3F(g,'#d8b040',38,16,4,4);T3F(g,'#a07820',39,19,2,1);
  for(let a=0;a<24;a++){const r=4.5,px=40+Math.round(Math.cos(a/24*6.28)*r),py=28+Math.round(Math.sin(a/24*6.28)*r);T3F(g,T3K,px,py,1,1)}for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<=10)T3F(g,(x+y)%2?'#c83a5a':'#3a5ab8',40+x,28+y,1,1);T3F(g,'#f0d060',40,28,1,1);win.push([40,28]);
  t3Door(g,34,46,12,18,s,1);T3F(g,T3K,34,44,12,2);for(const x of[10,62]){T3F(g,T3K,x-1,41,8,16);T3F(g,'#3a5ab8',x,42,6,14);T3F(g,'#c83a5a',x,46,6,2);T3F(g,'#f0d060',x+2,43,2,2);win.push([x+3,48])}
  if(lv>=3)t3Flag(g,39,0)})}
 else if(kind==='tower'){c=T3mk(32,48,g=>{const st=Object.assign({},s,{wall:'stone',wc:s.wall==='marble'?s.wc:'#8e8e9c'});t3Wall(g,2,8,28,40,st);T3F(g,T3K,0,2,32,7);T3F(g,st.wc,1,3,30,5);T3F(g,T3sh(st.wc,1.3),1,3,30,1);for(let x=1;x<31;x+=6){T3F(g,T3K,x-1,0,6,3);T3F(g,st.wc,x,0,4,3)}
  T3F(g,T3K,14,14,4,8);T3F(g,'#2a2030',15,15,2,6);win.push([16,18]);t3Door(g,10,35,12,13,st);if(lv>=2)t3Flag(g,15,0)})}
 else if(kind==='tent'){c=T3mk(48,32,g=>{T3F(g,'#5a3a1a',2,8,2,24);T3F(g,'#5a3a1a',44,8,2,24);for(let y=0;y<14;y++){const a=Math.round((13-y)*1.4);for(let x=a;x<48-a;x+=6)T3F(g,((x/6|0)%2)?'#f4ead0':s.aw,x,y,Math.min(6,48-a-x),1)}
  for(let x=0;x<48;x+=6){T3F(g,((x/6|0)%2)?'#f4ead0':s.aw,x+1,14,4,3)}T3F(g,T3K,0,13,48,1);T3F(g,'#3a2414',5,17,38,13);T3F(g,'#5a3a1a',5,26,38,4);T3F(g,'#c08850',5,26,38,1);
  [['#c84a3a',8],['#e0c040',14],['#3a8ad0',20],['#60c060',27],['#c060e0',33],['#f08030',38]].forEach(([cc,x])=>{T3F(g,T3K,x-1,21,5,5);T3F(g,cc,x,22,3,4)})})}
 else if(kind==='mine'){c=T3mk(48,32,g=>{for(let y=0;y<32;y++){const a=Math.max(0,Math.round(9-y*.9));T3F(g,y<3?'#6a6a76':'#5a5a66',a,y,48-a*2,1)}for(let i=0;i<20;i++)T3F(g,'#7a7a88',(i*17)%44+2,(i*11)%22+4,3,2);
  T3F(g,T3K,12,9,24,23);T3F(g,'#0a0608',15,12,18,20);T3F(g,'#8a5a2b',12,9,24,3);T3F(g,'#8a5a2b',12,9,3,23);T3F(g,'#8a5a2b',33,9,3,23);T3F(g,'#b07a44',12,9,24,1);T3F(g,'#ffd070',36,14,2,3);win.push([37,15]);
  T3F(g,'#5a5a66',18,29,1,3);T3F(g,'#5a5a66',29,29,1,3);for(let y=28;y<32;y+=2)T3F(g,'#6b4226',16,y,16,1)})}
 c.win=win;return T3IMG[key]=c}
// ---- 바닥 ----
const T3TEXC={};
function t3Tex(kind,pc,v){const key=kind+pc+v;if(T3TEXC[key])return T3TEXC[key];const L=T3sh(pc,1.25),Dk=T3sh(pc,.7),DD=T3sh(pc,.55),F=T3F;
 const c=T3mk(16,16,g=>{
 if(kind==='cobble'){F(g,DD,0,0,16,16);const st=v?[[0,0,7,5],[8,0,7,5],[3,6,6,5],[10,6,6,5],[0,6,2,5],[0,12,7,4],[8,12,8,4]]:[[0,0,5,5],[6,0,6,5],[13,0,3,5],[0,6,8,5],[9,6,7,5],[2,12,6,4],[9,12,6,4]];
  st.forEach(([x,y,w,h],i)=>{F(g,i%3?pc:T3sh(pc,1.08),x,y,w,h);F(g,L,x,y,w-1,1);F(g,L,x,y,1,h-1);F(g,Dk,x+1,y+h-1,w-1,1);F(g,Dk,x+w-1,y+1,1,h-1)})}
 else if(kind==='flag'||kind==='marble'){F(g,pc,0,0,16,16);const o=v?8:0;F(g,Dk,0,7,16,1);F(g,Dk,(o+7)%16,0,1,7);F(g,Dk,(o+11)%16,8,1,8);F(g,Dk,(o+3)%16,8,1,8);F(g,L,0,8,16,1);F(g,L,0,0,16,1);
  if(kind==='marble'){F(g,T3sh(pc,.85),3+v*5,3,4,1);F(g,T3sh(pc,.85),6+v*2,11,3,1)}else{F(g,L,2+v*6,3,2,1);F(g,Dk,10-v*4,12,2,1)}}
 else if(kind==='plank'){F(g,pc,0,0,16,16);for(let y=0;y<16;y+=4){F(g,L,0,y,16,1);F(g,DD,0,y+3,16,1);const s=(y*3+v*8)%16;F(g,DD,s,y,1,3);F(g,'#3a2414',(s+3)%16,y+1,1,1)}}
 else if(kind==='lava'){F(g,'#c83a10',0,0,16,16);for(let y=0;y<16;y+=4){const o=(y*5+v*7)%16;F(g,'#f07020',0,y+1,16,2);F(g,'#ffb040',o,y+1,5,1);F(g,'#fff0a0',(o+2)%16,y+1,2,1);F(g,'#7a1a08',(o+9)%16,y+3,4,1)}F(g,'#3a1a10',0,0,16,1);F(g,'#3a1a10',0,15,16,1)}
 else if(kind==='carpet'){F(g,'#a82a3a',0,0,16,16);F(g,'#c84a5a',2,0,12,16);F(g,'#f0d060',1,0,1,16);F(g,'#f0d060',14,0,1,16);if(v)F(g,'#e0a040',7,6,2,3)}
 else{const B={grass:['#5aa040','#4a8a34','#78c050'],grass2:['#4a7a3a','#3a6a2e','#6a9a4a'],moss:['#5a6a3a','#4a5a2e','#7a8a4a'],sand:['#e8d4a0','#d0b880','#f8e8c0'],dirt:['#b08a58','#8a6a40','#c8a470'],mud:['#6a5a3a','#5a4a2e','#8a7a50'],
   snow:['#e8eef8','#c8d4e8','#ffffff'],ash:['#4a4246','#3a3236','#6a5e62'],gravel:['#6e6e76','#56565e','#8a8a92']}[kind]||['#888','#666','#aaa'];F(g,B[0],0,0,16,16);
  for(let i=0;i<10;i++){const x=(i*7+v*5+3)%15,y=(i*11+v*3+1)%15;F(g,i%2?B[1]:B[2],x,y,i%3?1:2,1)}
  if(kind.startsWith('grass')||kind==='moss')for(const[x,y]of v?[[3,4],[11,10]]:[[9,3],[4,12]]){F(g,B[2],x,y,1,2);F(g,B[2],x+2,y,1,2);F(g,B[1],x+1,y+1,1,2)}
  if(kind==='ash'&&v)F(g,'#e8602a',9,6,1,1);if(kind==='snow'&&v)F(g,'#b8c8e8',4,9,3,1)}});return T3TEXC[key]=c}
// ---- 소품 (80~89) ----
function t3Deco(){const S=(h,f)=>{const c=T3mk(16,h,f),g=c.getContext('2d'),d=g.getImageData(0,0,16,h),o=g.createImageData(16,h),A=(x,y)=>x>=0&&y>=0&&x<16&&y<h&&d.data[(y*16+x)*4+3]>200;
  for(let y=0;y<h;y++)for(let x=0;x<16;x++){const k=(y*16+x)*4;if(A(x,y)){for(let j=0;j<4;j++)o.data[k+j]=d.data[k+j]}else if(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)){o.data[k]=20;o.data[k+1]=12;o.data[k+2]=24;o.data[k+3]=255}}g.putImageData(o,0,0);return c};
 const C=(g,cx,cy,r,c)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.8)T3F(g,c,cx+x,cy+y,1,1)},F=T3F;
 return{80:[S(24,g=>{F(g,'rgba(0,0,0,.25)',3,21,10,3);F(g,'#6b4226',7,14,3,8);C(g,8,9,6,'#2f7a2a');C(g,6,7,3,'#4aa040');C(g,10,11,3,'#286a24');F(g,'#6ac050',5,5,2,1)}),1],
  81:[S(24,g=>{F(g,'#5a3a1a',7,18,2,5);for(let i=0;i<4;i++){const y=2+i*4,w=3+i*2;F(g,'#2a5a4a',8-w,y,w*2,4);F(g,'#f4f8ff',8-w,y,w*2,1);F(g,'#3a7a5a',8-w+1,y+2,2,1)}F(g,'#ffffff',7,1,2,2)}),1],
  82:[S(24,g=>{F(g,'#4a3a2a',7,10,3,13);F(g,'#3a2e22',7,10,1,13);C(g,8,7,6,'#3a5a3a');for(let x=2;x<15;x+=2)F(g,'#2a4a2a',x,9,1,6+(x%3));F(g,'#5a7a4a',5,4,3,1)}),1],
  83:[S(16,g=>{F(g,'#8a8a96',4,3,8,11);F(g,'#b8b8c4',4,3,8,2);F(g,'#5a5a66',5,6,6,1);F(g,'#5a5a66',7,5,2,4);F(g,'#4a6a3a',3,13,10,2)}),0],
  84:[S(16,g=>{F(g,'#8a5a2b',1,6,8,8);F(g,'#b07a44',1,6,8,1);F(g,'#5a3a1a',1,9,8,1);F(g,'#8a5a2b',7,2,8,8);F(g,'#c08850',7,2,8,1);F(g,'#5a3a1a',10,2,1,8);F(g,'#5a3a1a',7,5,8,1)}),0],
  85:[S(16,g=>{F(g,'#6b4226',2,2,1,13);F(g,'#6b4226',13,2,1,13);F(g,'#6b4226',2,2,12,1);for(let y=3;y<12;y+=2)F(g,'#c8b888',3,y,10,1);for(let x=4;x<13;x+=3)F(g,'#a89868',x,3,1,9);F(g,'#e0e0ea',6,7,3,2)}),0],
  86:[T3mk(16,16,()=>{}),0],
  87:[S(24,g=>{F(g,'#b8b8c4',4,20,8,3);F(g,'#d8d8e2',5,4,6,16);F(g,'#f0f0f8',6,4,1,16);F(g,'#a8a8b4',10,4,1,16);F(g,'#b8b8c4',3,1,10,3);F(g,'#f0f0f8',3,1,10,1);F(g,'#4a7a3a',4,13,2,3)}),1],
  88:[S(16,g=>{F(g,'#9ad0f0',5,3,6,11);F(g,'#d8f0ff',6,3,2,9);F(g,'#6aa8d8',10,5,2,9);F(g,'#9ad0f0',2,8,3,6);F(g,'#d8f0ff',2,8,1,5)}),0],
  89:[S(24,g=>{F(g,'#4a4a56',6,12,4,10);F(g,'#3a3a46',4,21,8,2);F(g,'#5a5a66',3,9,10,4);F(g,'#8a8a96',3,9,10,1);F(g,'#ff8a20',5,4,6,5);F(g,'#ffd84a',6,2,4,5);F(g,'#fff4c0',7,4,2,2)}),1]}}
