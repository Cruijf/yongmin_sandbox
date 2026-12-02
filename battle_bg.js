// battle_bg.js — 전투 배경: 테마별 시차 레이어(하늘·원경·중경·원근 지면·전경 프레임) + 앰비언트 입자. 모두 코드 도트.
(()=>{'use strict';
const TH={
 plain:{sky:['#2c5cc0','#4878d8','#70a0e8','#a8ccf4','#dcecfa'],far:['#5a7cb4','#7090c8'],mid:['#2e6a40','#3e8450'],g:['#3f8a34','#4c9a3c','#5aa846'],tuft:'#2f7228',dot:['#f4e060','#ffffff','#f08090'],tree:'round',fg:'#0c1a10',amb:'pollen',cloud:1},
 forest:{sky:['#1e4a6a','#2e6a7a','#4a8a88','#7ab0a0'],far:['#22483c','#2a5a4a'],mid:['#173a28','#235236'],g:['#2c6a2a','#357a30','#408a38'],tuft:'#1e5220',dot:['#c8e070','#e0a0ff'],tree:'pine',fg:'#06100a',amb:'leaf',dense:1},
 swamp:{sky:['#2a2a48','#3a3a5e','#55557a','#7a7a96'],far:['#3a3a54','#4a4a66'],mid:['#26283a','#30334a'],g:['#34503a','#3c5a40','#466648'],tuft:'#283e2c',dot:['#9ab070'],tree:'dead',fg:'#0a0c12',amb:'fly',pond:'#2a4450'},
 beach:{sky:['#3a7ad8','#5a98e8','#88bcf2','#c0def8'],far:['#3a70c0','#5a90d8'],mid:['#2e7a3a','#3e9048'],g:['#e2c888','#ecd69c','#f4e2b2'],tuft:'#c0a468',dot:['#ffffff','#f0a0a0'],tree:'palm',fg:'#0c1a10',amb:'spark',sea:1,cloud:1},
 sea:{sky:['#3070c8','#4a8ad8','#78acec','#b0d4f6'],far:['#4a7ab8','#6090cc'],g:['#1a4a9a','#2258b0','#2c68c4'],tree:'none',amb:'spray',ocean:1,cloud:1},
 hell:{sky:['#120004','#1c0408','#2a080e','#3a0c14'],far:['#2a0810','#3a0c18'],mid:['#1a0408','#2a0a10'],g:['#2a1014','#341418','#40181e'],tuft:'#1a080c',dot:['#c02030','#ff6030'],tree:'stal',fg:'#050102',amb:'dust',cave:1},
 cave:{sky:['#100c14','#16111c','#1c1622','#221a28'],far:['#241c2a','#2e2434'],mid:['#1a141e','#2a2030'],g:['#3a3238','#443a40','#4e444a'],tuft:'#2a2428',dot:['#6a5a70','#8a7a50'],tree:'stal',fg:'#050407',amb:'dust',cave:1},
};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const shade=(c,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(c.slice(i,i+2),16)*f|0)).toString(16).padStart(2,'0')).join('');
function build(S){const{W,H,hy}=S,t=TH[S.theme]||TH.plain,r=rng(S.theme.length*977+W),cv=S.cv,P=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 const pad=48,B={t,pad,cl:[],wv:[]};
 // 하늘: 디더링 띠
 const[sky,sg]=cv(W,hy+2),n=t.sky.length;for(let y=0;y<=hy+1;y++){const f=y/(hy+1)*(n-1),i=Math.min(n-2,f|0),q=f-i;
  for(let x=0;x<W;x++)P(sg,(q>.5?(q>.75||(x+y)%2):(q>.25&&(x+y)%2===0))?t.sky[i+1]:t.sky[i],x,y)}
 if(S.night){night(sg,sky);for(let i=0;i<W*hy/40;i++)P(sg,r()<.2?'#fff6c0':'#ffffff',r()*W,r()*hy*.85);const mx=W*.8,my=hy*.28;S.G.disc(sg,mx,my,6,6,'#fff6d8');S.G.disc(sg,mx+2,my-1,5,5,shade(t.sky[0],.6))}
 B.sky=sky;
 if(t.cloud){const[c,g]=cv(W*2,hy);for(let i=0;i<7;i++){const x=r()*W*2,y=hy*(.12+r()*.45),w=10+r()*22;for(let k=0;k<5;k++)S.G.disc(g,x+(k-2)*w*.3,y-(k%2)*3,w*.32,w*.16,k%2?'#ffffff':'#eef6ff');S.G.disc(g,x,y+2,w*.8,1.5,'#c8daf0')}if(S.night)night(g,c);B.cloud=c}
 // 원경: 언덕/산/바다/동굴 벽
 const[far,fg2]=cv(W+pad*2,hy+2);const ridge=(col,base,amp,fr)=>{for(let x=0;x<W+pad*2;x++){const h=base+Math.sin(x*fr+r()*.05)*amp+Math.sin(x*fr*2.7)*amp*.4;P(fg2,col,x,hy+1-h,1,h+1)}};
 if(t.cave){for(let x=0;x<W+pad*2;x++){const h=hy*(.55+.25*Math.sin(x*.07))+r()*3;P(fg2,t.far[0],x,0,1,h*.5);P(fg2,t.far[1],x,hy-h*.45,1,h*.45+2)}
  for(let i=0;i<(W+pad*2)/9;i++){const x=r()*(W+pad*2),l=4+r()*hy*.4;for(let y=0;y<l;y++)P(fg2,t.far[1],x-(1-y/l)*2,y,Math.max(1,(1-y/l)*4),1)}}
 else{ridge(t.far[0],hy*.38,hy*.1,.045);ridge(t.far[1],hy*.2,hy*.06,.09)}
 if(t.sea||t.ocean){const sb=t.ocean?4:Math.round(hy*.18);for(let y=0;y<sb;y++)P(fg2,y%3?'#3a7ad0':'#5a98e0',0,hy+1-sb+y,W+pad*2,1);B.seaY=hy+1-sb}
 if(S.night)night(fg2,far);B.far=far;
 // 중경: 나무 실루엣
 const[mid,mg]=cv(W+pad*2,hy+30),base=hy+3;let x=r()*6;
 while(t.tree!=='none'&&x<W+pad*2){const h=8+r()*(t.dense?26:18),c=r()<.5?t.mid[0]:t.mid[1];tree(S,mg,t.tree,x,base+(r()*3|0),h,c,r);x+=t.dense?4+r()*8:10+r()*26}
 if(S.night)night(mg,mid);B.mid=mid;
 // 지면: 원근 줄무늬 + 깊이별 크기의 풀·돌
 const gh=H-hy,[gr,gg]=cv(W+pad*2,gh+1),GW=W+pad*2;
 for(let y=0;y<=gh;y++){const d=y/gh,z=1/(d*.92+.08),st=(z*1.4|0)%2,i=Math.min(2,d*3.2|0);P(gg,st?t.g[i]:shade(t.g[i],.92),0,y,GW,1)}
 if(t.pond)for(let i=0;i<4;i++){const d=.15+r()*.75,w=(6+r()*16)*(.4+d),cx=r()*GW,cy=d*gh;S.G.disc(gg,cx,cy,w,w*.18+.5,t.pond);S.G.line(gg,cx-w*.5,cy-1,cx+w*.2,cy-1,'#4a6a74')}
 if(t.tuft)for(let i=0;i<GW*gh/55;i++){const d=Math.pow(r(),.7),y=d*gh,x=r()*GW,c=r()<.05?t.dot[r()*t.dot.length|0]:r()<.5?t.tuft:shade(t.g[Math.min(2,d*3.2|0)],1.15);
  if(d<.3)P(gg,c,x,y);else if(d<.65){P(gg,c,x,y);P(gg,c,x-1,y+1);P(gg,c,x+1,y+1)}else{P(gg,c,x,y-1);P(gg,c,x-1,y);P(gg,c,x+1,y);P(gg,c,x-2,y+1);P(gg,c,x+2,y+1);P(gg,c,x,y+1)}}
 if(t.ocean){for(let i=0;i<GW*gh/50;i++){const d=Math.pow(r(),.8),y=d*gh,x=r()*GW,l=1+d*6;P(gg,d<.5?'#3a7ad4':'#4a8ae0',x,y,l,1)}
  // 갑판: 아군 쪽 원근 사다리꼴
  for(let y=Math.round(gh*.18);y<=gh;y++){const d=y/gh,x0=GW-pad-W*(.42+.12*d);P(gg,'#5a3a22',x0-2,y,2,1);P(gg,(y%4===0)?'#6a4426':'#8a5a32',x0,y,GW-x0,1);if(y%4===0)for(let xx=x0+((y*7)%13);xx<GW;xx+=13)P(gg,'#6a4426',xx,y,1,4)}
  const ry=Math.round(gh*.18);P(gg,'#3a2412',GW-pad-W*.44,ry-6,W*.5+pad,2);for(let xx=GW-pad-W*.44;xx<GW;xx+=8)P(gg,'#3a2412',xx,ry-5,1,5);B.deck=1}
 if(t.sea&&!t.ocean)for(let y=0;y<4;y++)P(gg,y%2?'#f8f8f0':'#bfe0f0',0,y,GW,1);
 if(S.night)night(gg,gr);B.gr=gr;
 // 전경 프레임(모서리 실루엣): 깊이감과 시선 유도
 const[fr,frg]=cv(W+pad*2,H);if(t.fg){const c=t.fg;
  if(t.cave){for(let x=0;x<W+pad*2;x++){const h=3+Math.max(0,Math.sin(x*.05)*8)+(x%7===0?r()*10:0);P(frg,c,x,0,1,h)}for(const sx of[0,W+pad*2-30])for(let i=0;i<5;i++)S.G.disc(frg,sx+r()*30,H-r()*5,6+r()*8,4+r()*4,c)}
  else{for(const[sx,dir]of[[pad-6,1],[W+pad+6,-1]]){if(t.tree==='palm'&&dir>0)continue;for(let i=0;i<9;i++){const a=r()*1.4,d=6+r()*20;S.G.disc(frg,sx+dir*Math.cos(a)*d,Math.sin(a)*d*.6-2,5+r()*7,3+r()*4,c)}
   for(let i=0;i<14;i++){const bx=sx+dir*r()*26,h=4+r()*12;for(let y=0;y<h;y++)P(frg,c,bx+Math.sin(y*.4)*dir,H-y,y<h*.6?2:1,1)}}
   if(t.tree==='palm')for(let i=0;i<6;i++){const a=-.3+i*.35;for(let k=0;k<30;k++)P(frg,c,W+pad+4-Math.cos(a)*k*1.1,6+Math.sin(a)*k*.6+k*k*.012,2,2)}}}
 B.fr=fr;
 for(let i=0;i<(t.ocean?22:t.sea?10:0);i++)B.wv.push({x:Math.random()*W,d:Math.random(),ph:Math.random()*6});
 S.amb.length=0;return B}
function night(g,c){const d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4)if(a[i+3]){a[i]*=.42;a[i+1]*=.48;a[i+2]=a[i+2]*.72+14}g.putImageData(d,0,0)}
function tree(S,g,kind,x,base,h,c,r){const P=(c2,xx,yy,w=1,hh=1)=>{g.fillStyle=c2;g.fillRect(xx|0,yy|0,w,hh)},hi=shade(c,1.25);
 if(kind==='round'){P(c,x-1,base-h*.45,2,h*.45);S.G.disc(g,x,base-h*.6,h*.32,h*.3,c);S.G.disc(g,x-h*.08,base-h*.68,h*.16,h*.12,hi)}
 else if(kind==='pine'){P(c,x,base-h*.3,1,h*.3);for(let y=0;y<h;y++){const w=(y%(h/3|0||1))/((h/3)||1)*h*.18+1+y*.12;P(c,x-w,base-h+y,w*2+1,1);if(y%3===0)P(hi,x-w*.4,base-h+y,1,1)}}
 else if(kind==='dead'){P(c,x,base-h,2,h);for(let k=0;k<3;k++){const y=base-h*(.4+k*.18),d=(k%2?1:-1),l=h*.25;S.G.line(g,x+1,y,x+1+d*l,y-l*.5,c)}}
 else if(kind==='palm'){for(let y=0;y<h;y++)P(c,x+Math.sin(y/h*1.4)*3,base-y,2,1);const tx=x+3,ty=base-h;for(let i=0;i<5;i++){const a=-2.6+i*.55;for(let k=0;k<h*.4;k++)P(c,tx+Math.cos(a)*k,ty+Math.sin(a)*k*.6+k*k*.03,1,1)}}
 else if(kind==='stal'){for(let y=0;y<h;y++){const w=Math.max(1,(1-y/h)*4+1);P(c,x-w/2,base-y,w,1)}}}
// ---- 앰비언트 입자(실시간) ----
function ambUpd(S,dt){const t=(TH[S.theme]||TH.plain),k=dt/16,A=S.amb,W=S.W,H=S.H,hy=S.hy,R=Math.random,type=S.night&&!t.cave&&!t.ocean?'fly':t.amb;
 const rate={pollen:.04,leaf:.05,fly:.05,spark:.08,spray:.06,dust:.05}[type]||0;
 if(A.length<40&&R()<rate*k){const o={type,x:R()*W,y:hy+R()*(H-hy),vx:0,vy:0,a:0,life:2000+R()*3000,ph:R()*6};
  if(type==='leaf'){o.y=-2;o.vx=.15+R()*.2;o.vy=.25+R()*.2;o.c=R()<.5?'#7aba4a':'#c8b040'}else if(type==='pollen'){o.vx=.08;o.vy=-.05;o.c='#fff6b0'}
  else if(type==='fly'){o.vx=(R()-.5)*.2;o.vy=(R()-.5)*.1;o.c='#d8ff70'}else if(type==='dust'){o.y=R()*H;o.vx=.05;o.vy=.02;o.c='#8a7a90'}
  else if(type==='spark'){o.y=(S.bg&&S.bg.seaY||hy)+R()*6;o.life=500;o.c='#ffffff'}else if(type==='spray'){o.y=hy+R()*(H-hy)*.7;o.vy=-.5;o.vx=(R()-.5)*.4;o.life=600;o.c='#e8f6ff'}
  A.push(o)}
 for(let i=A.length;i--;){const o=A[i];o.a+=dt;if(o.a>o.life){A.splice(i,1);continue}o.x+=(o.vx+Math.sin(o.a/500+o.ph)*.08)*k;o.y+=o.vy*k;if(o.type==='spray')o.vy+=.03*k}}
function draw(S,g,pdx,layer){const B=S.bg,W=S.W,hy=S.hy,pad=B.pad;
 if(layer==='front'){g.drawImage(B.fr,-pad-pdx*.3|0,0);
  for(const o of S.amb){const al=Math.min(1,o.a/300,(o.life-o.a)/300);if(o.type==='fly'||o.type==='spark'){S.fa.globalAlpha=al*(.5+.5*Math.sin(o.a/120+o.ph));S.fa.fillStyle=o.c;S.fa.fillRect(o.x|0,o.y|0,1,1);S.fa.globalAlpha=1}
   else{g.globalAlpha=al*.85;g.fillStyle=o.c;g.fillRect(o.x|0,o.y|0,o.type==='leaf'?2:1,1);g.globalAlpha=1}}return}
 g.drawImage(B.sky,0,0);if(B.cloud){const off=(S.rt*.004+pdx*.1)%(W*2);g.drawImage(B.cloud,-off,0);g.drawImage(B.cloud,W*2-off,0)}
 g.drawImage(B.far,-pad+pdx*.6|0,0);g.drawImage(B.mid,-pad+pdx*.3|0,0);g.drawImage(B.gr,-pad|0,hy);
 for(const w of B.wv){const d=w.d,y=hy+(B.deck?d*(S.H-hy)*.9:-3+d*3),x=(w.x+Math.sin(S.rt/700+w.ph)*3)|0,l=B.deck?1+d*5|0:3;g.globalAlpha=.4+.4*Math.sin(S.rt/400+w.ph);g.fillStyle='#d8ecff';g.fillRect(x,y|0,l,1)}g.globalAlpha=1}
window.BTL_BG={build,draw,ambUpd,TH};
})();
