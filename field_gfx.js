// 필드 그래픽 보강: 지형 경계 · 풀밭 명암 · 나무 다양화 · 그림자
// index.html의 draw()에서 FGX.grass / FGX.edge / FGX.tree / FGX.shadows 를 호출한다.
(()=>{
let E=null;const C={};
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const lt=(h,k)=>hex(rgb(h).map(v=>v*k));
const mul=a=>{a|=0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);

// ---------- 풀밭 명암 (넓은 얼룩 + 숲 바닥 그늘) ----------
function corner(x,y){const k=x+'_'+y;let v=E.cc.get(k);if(v!==undefined)return v;
 const ob=E.ob(),O=E.O;let n=0;for(const[dx,dy]of[[-1,-1],[0,-1],[-1,0],[0,0]]){const X=x+dx,Y=y+dy;if(E.inb(X,Y)&&ob[E.idx(X,Y)]===O.TREE)n++}
 v=E.vnoise(x,y,6,E.seed()+31)*2.4+.8-n*.85;v=Math.max(0,Math.min(3,Math.round(v)));E.cc.set(k,v);return v}
function grass(tx,ty,s,va){const q=[corner(tx,ty),corner(tx+1,ty),corner(tx,ty+1),corner(tx+1,ty+1)],base=E.GRASS[s][va];
 if(q[0]===2&&q[1]===2&&q[2]===2&&q[3]===2)return base;const key='g'+s+va+q.join('');if(C[key])return C[key];
 const p=E.PAL[s].g,g0=rgb(p[0]),c1=p[1],deep=lt(p[1],.8),hi=p[2];
 return C[key]=mk(16,16,g=>{g.drawImage(base,0,0);const d=g.getImageData(0,0,16,16).data;
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){const o=(y*16+x)*4;if(d[o]!==g0[0]||d[o+1]!==g0[1]||d[o+2]!==g0[2])continue;
   const u=(x+.5)/16,w=(y+.5)/16,v=q[0]*(1-u)*(1-w)+q[1]*u*(1-w)+q[2]*(1-u)*w+q[3]*u*w,t=BAY[(y&3)*4+(x&3)];let c=null;
   if(v<2){const dn=(2-v)/2*.85;if(t<dn)c=t<dn-.45?deep:c1}else if(v>2&&t<(v-2)*.3)c=hi;
   if(c){g.fillStyle=c;g.fillRect(x,y,1,1)}}})}

// ---------- 지형 경계 (풀이 흙·모래·마을 바닥 위로 불규칙하게 덮임) ----------
const N8=[[0,-1],[1,0],[0,1],[-1,0],[1,-1],[1,1],[-1,1],[-1,-1]];
function edge(ctx,tx,ty,sx,sy,gr,s){const G=E.G;if(gr!==G.SAND&&gr!==G.TOWN&&gr!==G.SOIL)return;const gd=E.gr();let m=0;
 for(let k=0;k<8;k++){const X=tx+N8[k][0],Y=ty+N8[k][1];if(E.inb(X,Y)&&gd[E.idx(X,Y)]===G.GRASS)m|=1<<k}if(!m)return;
 const vr=E.hash2(tx,ty,77)<.5?0:1,key='e'+gr+'_'+m+'_'+s+vr;let c=C[key];
 if(!c){const p=E.PAL[s].g,r=mul(m*31+vr*7+gr);c=C[key]=mk(16,16,g=>{const F=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)};
  const side=(k,j,i)=>k===0?[i,j]:k===1?[15-j,i]:k===2?[i,15-j]:[j,i];
  for(let k=0;k<4;k++){if(!(m>>k&1))continue;let dep=2;
   for(let i=0;i<16;i++){const rr=r();dep=Math.max(1,Math.min(4,dep+(rr<.3?-1:rr>.7?1:0)));const tuf=r()<.12?1:0;
    for(let j=0;j<dep+tuf;j++){const[x,y]=side(k,j,i);F(x,y,j>=dep-1?p[1]:p[0])}
    if(k===0){const[x,y]=side(0,dep+tuf,i);F(x,y,'rgba(0,0,0,.22)')}}}
  const cor=[[0,3,0,0],[1,0,15,0],[2,1,15,15],[3,2,0,15]];// [a측,b측,코너x,코너y]
  for(const[a,b,cx,cy]of cor){const ix=cx?-1:1,iy=cy?-1:1,di=[7,4,5,6][a];
   if(m>>a&1&&m>>b&1){for(let y=0;y<4;y++)for(let x=0;x<4-y;x++)F(cx+ix*x,cy+iy*y,x+y===3?p[1]:p[0])}
   else if(!(m>>a&1)&&!(m>>b&1)&&m>>di&1){for(let y=0;y<2;y++)for(let x=0;x<2-y;x++)F(cx+ix*x,cy+iy*y,x+y===1?p[1]:p[0])}}})}
 ctx.drawImage(c,sx,sy)}

// ---------- 나무 (모양 5종 × 색조 2종, 좌상단 광원, 외곽선) ----------
const KIND={oak:[[10,11,7],[6,14,4],[14,14,4],[10,7,5]],oakT:[[10,13,6],[10,8,5],[7,16,3],[13,16,3]],bush:[[10,18,6],[6,19,4],[14,19,4],[10,15,4]]};
function treeSpr(s,kind,tint,fruit){const key='t'+s+kind+tint+fruit;if(C[key])return C[key];
 const t=E.PAL[s].t.map(c=>tint?hex(rgb(c).map((v,i)=>v*(i===2?.98:.86))):c),ol=lt(t[0],.55),Wd=20,Hd=28,own=new Int8Array(Wd*Hd).fill(-1),sh=new Float32Array(Wd*Hd);
 const low=kind==='bush';
 if(KIND[kind])KIND[kind].forEach(([cx,cy,r],li)=>{for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy<=r*r+r*.6){own[y*Wd+x]=li;sh[y*Wd+x]=(-dx*.6-dy*.8)/r}}});
 else{const tall=kind==='pineT',tiers=tall?4:3,hgt=tall?5:6,top=tall?1:2;
  for(let k=0;k<tiers;k++)for(let r=0;r<hgt+1;r++){const y=top+k*hgt+r,hw=Math.min(tall?6:8,1+r*(tall?.9:1.1)+k*(tall?1:1.4));
   for(let x=Math.round(10-hw);x<=Math.round(10+hw);x++){if(y>=Hd)continue;own[y*Wd+x]=k;sh[y*Wd+x]=-(x-10)/(hw+1)*.7-r/hgt*.7+.25}}}
 const c=mk(Wd,Hd,g=>{const F=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)};
  const ty0=low?21:kind.startsWith('pine')?19:18;// 줄기
  for(let y=ty0;y<26;y++){F(9,y,'#8a5a34');F(10,y,'#6b4226');F(11,y,'#4e2f1a')}F(8,25,'#6b4226');F(12,25,'#4e2f1a');
  for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){const i=y*Wd+x;if(own[i]<0)continue;const n=sh[i],d=BAY[(y&3)*4+(x&3)]*.24-.12;
   const v=n+d;let col=v>.5?t[3]:v>.08?t[2]:v>-.42?t[1]:t[0];
   if(y<Hd-1&&own[i+Wd]>own[i]&&own[i+Wd]>=0&&!kind.startsWith('pine'))col=t[0];// 잎뭉치 경계
   if(kind.startsWith('pine')&&y<Hd-1&&own[i+Wd]===own[i]+1)col=t[0];F(x,y,col)}
  if(fruit)[[5,10],[13,7],[9,14],[15,12],[7,6]].forEach(([x,y])=>{F(x,y,'#d02828');F(x+1,y,'#b01818');F(x,y-1,'#ff9a9a')});
  const d=g.getImageData(0,0,Wd,Hd).data,A=(x,y)=>x>=0&&y>=0&&x<Wd&&y<Hd&&d[(y*Wd+x)*4+3]>0;
  for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)))F(x,y,ol)});
 return C[key]=c}
function treePick(tx,ty,v){const h=E.hash2(tx,ty,E.seed()+9);return v===2?'oak':v===1?(h<.6?'pine':'pineT'):h<.45?'oak':h<.8?'oakT':'bush'}
function treeOff(tx,ty){const s=E.seed();return[(E.hash2(tx,ty,s+21)*5|0)-2,(E.hash2(tx,ty,s+22)*3|0)-1]}
function tree(ctx,tx,ty,sx,sy,s,v){const[ox,oy]=treeOff(tx,ty),tn=E.hash2(tx,ty,E.seed()+3)<.35?1:0;ctx.drawImage(treeSpr(s,treePick(tx,ty,v),tn,v===2?1:0),sx-2+ox,sy-12+oy)}

// ---------- 그림자 (한 장에 모아 겹침 없이 반투명 합성) ----------
let SC=null,SG=null;const SIL=new WeakMap();
function ell(cx,cy,rx,ry){cx=Math.round(cx);cy=Math.round(cy);for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(1-(dy/(ry+.6))**2));SG.fillRect(cx-w,cy+dy,w*2,1)}}
function sil(img){let s=SIL.get(img);if(!s){s=mk(img.width,img.height,g=>{g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#000';g.fillRect(0,0,img.width,img.height)});SIL.set(img,s)}return s}
function shadows(ctx,camX,camY,tx0,ty0,tx1,ty1,VW,VH){const na=E.nightA(),al=.3*(1-na/.8)*(E.rain()?.6:1);if(al<=.02)return;
 if(!SC||SC.width!==VW||SC.height!==VH){SC=mk(VW,VH,()=>{});SG=SC.getContext('2d')}SG.clearRect(0,0,VW,VH);SG.fillStyle='#000';
 const ob=E.ob(),O=E.O,T=16,R={[O.ROCK]:[9,13,6,2],[O.PALM]:[10,15,6,2],[O.WELL]:[9,15,8,2],[O.BARREL]:[9,14,5,2],[O.HAY]:[9,14,7,2],[O.CART]:[9,14,8,2]};
 for(const b of E.blds()){const x=b.x*T-camX,y=b.y*T-camY;if(x>-100&&y>-80&&x<VW+10&&y<VH+10)SG.drawImage(sil(b.img),x+4,y+3)}
 for(let ty=ty0-1;ty<=ty1+1;ty++)for(let tx=tx0-1;tx<=tx1+1;tx++){if(!E.inb(tx,ty))continue;const o=ob[E.idx(tx,ty)];if(!o)continue;const sx=tx*T-camX,sy=ty*T-camY;
  if(o===O.TREE){const[ox,oy]=treeOff(tx,ty);ell(sx+10+ox,sy+15+oy,8,2)}else if(R[o]){const r=R[o];ell(sx+r[0],sy+r[1],r[2],r[3])}}
 const pl=E.player();if(pl&&!pl.boat)ell(pl.x-camX+1,pl.y-camY,5,2);
 for(const f of E.folk())ell(f.x-camX+1,f.y-camY,5,2);
 ctx.globalAlpha=al;ctx.drawImage(SC,0,0);ctx.globalAlpha=1}

window.FGX={init(e){E=Object.assign(e,{cc:new Map()})},frame(){if(E)E.cc.clear()},grass,edge,tree,shadows,_treeSpr:treeSpr};
})();
