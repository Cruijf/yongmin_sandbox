// 주인공 도트 (16×16, NPC와 동일 규격). 컷신 설정: 20대 청년·키 크고 마름·지친 눈매·헝클어진 갈색 머리·목덜미 서리 각인·낡은 청색 상의
// HERO.make(style,o,dir,f) → canvas.  style: 'A'|'B'|'C'.  dir 0=앞 1=뒤 2=왼쪽(오른쪽은 좌우반전)  f 0|1
// o = {hair, body, dark, hat, hd, cone, pat, trim, pad, sig(1=기본 복장)}
(()=>{
const W=16,H=16,OUT='#141018';
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const P=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const lt=(h,a)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*a))).toString(16).padStart(2,'0');return'#'+f(n>>16)+f(n>>8&255)+f(n&255)};
function outline(c,col){const w=c.width,h=c.height,g=c.getContext('2d'),d=g.getImageData(0,0,w,h),o=g.createImageData(w,h),A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d.data[(y*w+x)*4+3]>200,cc=[parseInt(col.slice(1,3),16),parseInt(col.slice(3,5),16),parseInt(col.slice(5,7),16)];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(A(x,y)||(!A(x-1,y)&&!A(x+1,y)&&!A(x,y-1)&&!A(x,y+1))){for(let j=0;j<4;j++)o.data[k+j]=d.data[k+j]}else{o.data[k]=cc[0];o.data[k+1]=cc[1];o.data[k+2]=cc[2];o.data[k+3]=255}}g.putImageData(o,0,0);return c}

// 문자: h H L 머리  s S 피부  e 눈  E 눈썹  m 입  b B t 상의  u 찢어진 틈  w 허리끈  y 버클  p P q 바지  k K 신발  f F 서리 각인
// 행 0 은 비움(윤곽선용). 발끝 y=14 = NPC와 동일.
const BASE={
f:["................",".....hh.hhh.....","....hHHLLHHh....","....hHhHHhHh....","....hHEssEHh....","....hsessesh....","....hSssssSh....",".....SsEEsS.....","....tbbsfbbB....","...tbbbubFbbB...","...sbbbuubbBs...","...swwwyywwws..."],
b:["................",".....hh.hhh.....","....hHHLLHHh....","....hHhHHhHh....","....hHHHHHHh....","....hHhHHhHh....","....hHHHHHHh....","....hHFffFHh....","....tbbFfbbB....","...tbbbbbubbB...","...sbbbbuubBs...","...swwwwwwwws..."],
s:["................",".....hhhhh......","....hHHLLHh.....","....hHhHHHHh....","....sEshHHHh....","....sesshHHh....","...ssssShHHh....","....sEsSshHh....",".....tbsfbB.....","....tbbbubB.....","....stbbbbBB....",".....swwyyws...."]};
const LEG={
f:[[".....qP..qP.....",".....pP..pP.....",".....kk..kk....."],[".....qP..qP.....","....pP....pP....","....kk....kk...."]],
b:[[".....qP..qP.....",".....pP..pP.....",".....kk..kk....."],[".....qP..qP.....","....pP....pP....","....kk....kk...."]],
s:[[".....pPp.pP.....",".....pP...pP....","....kkK...kk...."],[".....pPpPp......",".....pPpPp......",".....kkKkk......"]]};
const PAL=o=>({h:lt(o.hair,.62),H:o.hair,L:lt(o.hair,1.5),s:'#f6cca0',S:'#d69870',e:'#1a1018',E:'#6a4034',m:'#a8604a',
 b:o.body,B:o.dark,t:lt(o.body,1.35),u:'#26283e',w:'#6b4226',y:'#f0c040',p:'#3a3040',P:'#241c2c',q:'#52485e',k:'#2a1a10',K:'#4a3220',
 f:'#e8fbff',F:'#58b4ff'});

function make(style,o,dir,f){const key=dir===0?'f':dir===1?'b':'s',rows=BASE[key].concat(LEG[key][f]),C=PAL(o);
 const HW=o.hat?{h:lt(o.hat,.65),H:o.hat,L:lt(o.hat,1.3)}:null;
 const c=mk(W,H,g=>{rows.forEach((r,y)=>{if(r.length!==16)console.warn('row len',key,y,r.length);for(let x=0;x<16;x++){const ch=r[x];if(ch==='.')continue;
  let col=C[ch];if(HW&&y>=1&&y<=3&&HW[ch])col=HW[ch];
  if(o.pat&&y>=9&&y<=10&&(ch==='b'||ch==='t')){if(o.pat==='scale'&&(x+y)%2&&y%2)col=C.B;else if(o.pat==='strap'&&x-y===(key==='s'?-5:-5))col=o.trim;else if(o.pat==='plate'&&y===10)col=o.trim}
  if(col)P(g,col,x,y)}});
  if(key==='b'&&f===1){P(g,C.f,6,8);P(g,C.f,9,9)}   // 각인 반짝임
  if(key==='f'&&f===1)P(g,C.F,9,8)
  if(o.pad){const pd=o.pad,pk=lt(pd,.65);if(key==='s'){P(g,pd,5,9,2,1);P(g,pk,5,10,2,1)}else{P(g,lt(pd,1.25),2,9,3,1);P(g,lt(pd,1.25),11,9,3,1);P(g,pk,2,10,2,1);P(g,pk,12,10,2,1)}}
  if(o.hd&&!o.cone){const hd=o.hd,hl=lt(hd,1.4);P(g,hd,4,3,8,1);P(g,hl,5,3,2,1);if(key==='b'||key==='s')P(g,hd,12,4,1,2)}
  if(o.cone){const hc=o.hat,tl=lt(hc,1.4);g.clearRect(4,1,8,3);P(g,hc,7,1,2,1);P(g,tl,7,1,1,1);P(g,hc,5,2,6,1);P(g,tl,6,2,2,1);P(g,lt(hc,.65),2,3,12,1);P(g,hc,4,3,8,1)}
  });
 outline(c,OUT);return mk(W,H,g=>{g.fillStyle='rgba(0,0,0,.28)';g.fillRect(4,14,8,1);g.drawImage(c,0,0)})}

window.HERO={W,H,make,styles:['A'],
 NAME:{A:'표류자 (수정안)'},
 SIG:{hair:'#4a2e1c',body:'#3a62b0',dark:'#24408a'}};
})();
