/* 컷신 엔진 · 장면 21편 (프롤로그 · 기억 9 · 보스 변신 9 · 석판 · 폭풍 장벽). 영상 파일 없이 캔버스로 직접 그린다.
   사용: CS.play('pro'|'mem0'..'mem8'|'boss0'..'boss8'|'slab'|'storm', 끝났을때콜백) · CS.name = 주인공 이름 */
(()=>{
const css=document.createElement('style');css.textContent=`#csv{position:fixed;inset:0;z-index:300;background:#000;display:none;align-items:center;justify-content:center;cursor:pointer;user-select:none;font-family:"Galmuri11","DungGeunMo",monospace,sans-serif}
#csw{position:relative;width:min(100vw,177.78vh);aspect-ratio:16/9;background:#000;overflow:hidden}
#csc{width:100%;height:100%;image-rendering:pixelated;display:block}
#css{position:absolute;left:0;right:0;bottom:2.5%;text-align:center;font-size:clamp(11px,2.2vw,20px);font-weight:bold;letter-spacing:1px;color:#f4f0e8;text-shadow:0 2px 0 #000,0 0 8px #000;padding:0 6%;min-height:2.6em;line-height:1.4}
#css .q{color:#ffd84a}#css b{color:#ffd84a}
#cssk{position:absolute;right:12px;top:10px;background:rgba(0,0,0,.55);color:#e8e8f0;border:2px solid #8a8aa0;border-radius:4px;padding:5px 10px;font:inherit;font-size:12px;cursor:pointer;z-index:2}`;
document.head.appendChild(css);
const root=document.createElement('div');root.id='csv';root.innerHTML='<div id="csw"><canvas id="csc" width="480" height="270"></canvas><div id="css"></div></div><button id="cssk">건너뛰기 ▶▶</button>';
document.body.appendChild(root);
const cv=root.querySelector('#csc'),sub=root.querySelector('#css');
let g=cv.getContext('2d');const W=480,H=270,NAME='';let NM='아이';const nm=()=>NM;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,eo=t=>1-Math.pow(1-t,3),lerp=(a,b,t)=>a+(b-a)*t;
let seed=7;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mkc=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f&&f(x,c);return c};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function dgrad(x,y0,y1,stops,step=14){const h=y1-y0,img=x.getImageData(0,y0,W,h),d=img.data,S=stops.map(([p,c])=>[p,hex(c)]);
 for(let y=0;y<h;y++){const t=y/(h-1);let i=0;while(i<S.length-2&&t>S[i+1][0])i++;const[a,ca]=S[i],[b,cb]=S[i+1],f=cl((t-a)/(b-a),0,1),c=[0,1,2].map(k=>lerp(ca[k],cb[k],f));
  for(let xx=0;xx<W;xx++){const th=BAY[((y+y0)&3)*4+(xx&3)]/16-.5,o=(y*W+xx)*4;for(let k=0;k<3;k++)d[o+k]=cl(Math.round((c[k]+th*step)/step)*step,0,255);d[o+3]=255}}x.putImageData(img,0,y0)}
function glow(x,y,r,col,a=1){if(r<=0||a<=0)return;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col.replace('A',a));gr.addColorStop(1,col.replace('A',0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function grade(col,op,a){g.save();g.globalCompositeOperation=op;g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,W,H);g.restore()}
const VIG=mkc(W,H,x=>{const gr=x.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.75)');x.fillStyle=gr;x.fillRect(0,0,W,H)});
const DV=mkc(W,H,x=>{const gr=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.9);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(235,225,210,.5)');x.fillStyle=gr;x.fillRect(0,0,W,H)});
const letter=a=>{g.fillStyle='#000';g.fillRect(0,0,W,26*a);g.fillRect(0,H-26*a,W,26*a)};
function poly(pts,fill,x=g){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.closePath();x.fillStyle=fill;x.fill()}
function lg(x0,y0,x1,y1,stops){const gr=g.createLinearGradient(x0,y0,x1,y1);stops.forEach(([p,c])=>gr.addColorStop(p,c));return gr}
const OFF=mkc(W,H),og=OFF.getContext('2d');
function off(fn){og.clearRect(0,0,W,H);const G=g;g=og;fn();g=G;return OFF}
function tint(col,a){og.save();og.globalCompositeOperation='source-atop';og.globalAlpha=a;og.fillStyle=col;og.fillRect(0,0,W,H);og.restore()}
function BG(stops,deco){return mkc(W,H,x=>{dgrad(x,0,H,stops,10);seed=17;if(deco){const G=g;g=x;deco(x);g=G}})}
const PT=[...Array(120)].map(()=>({x:Math.random(),y:Math.random(),v:.3+Math.random(),p:Math.random()*9}));
function motes(now,col,n=40,dir=-1,spd=12){g.fillStyle=col;for(let i=0;i<n;i++){const q=PT[i],y=((q.y*H+dir*now/1000*spd*q.v)%H+H)%H,x=q.x*W+Math.sin(now/800+q.p)*6;g.fillRect(x,y,1+(i%4===0),1+(i%4===0))}}
function fog(now,col,y0,a=.22){for(let i=0;i<7;i++){const fx=((i*97+now/30*(1+i%2))%(W+200))-100;g.fillStyle=`rgba(${col},${a})`;g.beginPath();g.ellipse(fx,y0+(i%3)*8,90,14,0,0,7);g.fill()}}
function flame(x,y,now,c1='#ffcc50',c2='#fff4c0',gc='255,130,40',r=60,a=.5){const fl=1+Math.sin(now/90+x)*.15;g.fillStyle='#d8d0c0';g.fillRect(x-1.5,y,3,8);poly([x-3,y,x+3,y,x,y-9*fl],c1);poly([x-1.4,y,x+1.4,y,x,y-5*fl],c2);glow(x,y-4,r,`rgba(${gc},A)`,a)}
function eyeG(x,y,s,pts,col){for(const[px,py]of pts){glow(x+px*s,y+py*s,7*s,`rgba(${col},A)`,.9);g.fillStyle='#fff8e8';g.fillRect(x+(px-.6)*s,y+(py-.5)*s,1.2*s,1*s)}}
function zoom(z,cx,cy){g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy)}
let AC=null;const ac=()=>AC=AC||new (window.AudioContext||window.webkitAudioContext)();
const tone=(f,d,ty='square',v=.04,sl=0,dl=0)=>{try{const A=ac(),t=A.currentTime+dl,o=A.createOscillator(),a=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.linearRampToValueAtTime(Math.max(20,f+sl),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(A.destination);o.start(t);o.stop(t+d)}catch(e){}};
const noise=(d,v=.08,lp=1200)=>{try{const A=ac(),b=A.createBuffer(1,A.sampleRate*d,A.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);const s=A.createBufferSource(),f=A.createBiquadFilter(),a=A.createGain();f.type='lowpass';f.frequency.value=lp;a.gain.value=v;s.buffer=b;s.connect(f).connect(a).connect(A.destination);s.start()}catch(e){}};
const drone=(f,d,v=.03)=>{tone(f,d,'sawtooth',v);tone(f*1.005,d,'sawtooth',v*.8);tone(f/2,d,'sine',v*1.5)};
const chime=()=>[784,988,1175].forEach((f,i)=>tone(f,1.2,'sine',.025,0,i*.12));
let subT='',subS=0;function say(t,now){t=t.split(NAME).join(NM);if(t!==subT){subT=t;subS=now}const plain=t.replace(/<[^>]+>/g,''),n=Math.floor((now-subS)/42);let v=plain.slice(0,n);if(t.includes('class="q"')&&v)v=`<span class="q">${v}</span>`;if(sub.innerHTML!==v){sub.innerHTML=v;if(n<=plain.length&&plain[n-1]&&plain[n-1]!==' ')tone(700+Math.random()*80,.018,'square',.008)}}

// ===== 인물 =====
const HAT={
 cap(){poly([-5.6,-3,5.6,-3,5,-8,-5,-8],'#1a2a4a');g.fillStyle='#2a3a5a';g.fillRect(-5,-8,10,1.2);g.fillStyle='#d8b040';g.fillRect(-6.6,-3.6,13.2,1.4);g.fillRect(-1,-7,2,2)},
 veil(){[-4,-1.5,1.5,4].forEach((v,i)=>{g.fillStyle=i%2?'#f0e060':'#e85a8a';g.beginPath();g.arc(v,-5.4,1.3,0,7);g.fill()})},
 mitre(){poly([-4.6,-4,4.6,-4,3.4,-13,0,-17,-3.4,-13],lg(0,-17,0,-4,[[0,'#ffffff'],[1,'#c8c0b0']]));g.fillStyle='#b02a2a';g.fillRect(-.7,-16,1.4,12);g.fillRect(-4.6,-5.4,9.2,1.4);g.fillStyle='#d8b040';g.fillRect(-.4,-12,.8,.8)},
 mask(){poly([-6,-3,-3.6,-3,-4.4,10,-8,10],'#d8b040');poly([6,-3,3.6,-3,4.4,10,8,10],'#d8b040');g.fillStyle='#2a4aa8';for(let i=0;i<4;i++){g.fillRect(-7.6+i*.15,i*2.4,3,.9);g.fillRect(4.6-i*.15,i*2.4,3,.9)}
  poly([-5.6,-3,5.6,-3,5.2,-8,-5.2,-8],lg(0,-8,0,-3,[[0,'#fff0a0'],[1,'#b88a20']]));g.fillStyle=lg(-5,0,5,0,[[0,'#a87818'],[.4,'#ffe890'],[1,'#c89830']]);g.beginPath();g.ellipse(0,-.6,4.8,5,0,0,7);g.fill();
  g.fillStyle='#1a0a04';g.fillRect(-3.2,-2,2.2,1.4);g.fillRect(1,-2,2.2,1.4);g.fillStyle='#8a5a2a';g.fillRect(-2.4,-1.8,.8,.9);g.fillRect(1.8,-1.8,.8,.9);g.fillStyle='#8a5a10';g.fillRect(-.4,0,.8,2.6);g.fillRect(-1.6,3,3.2,.6)},
 scribe(){poly([-4.4,-4,4.4,-4,3.8,-11,-3.8,-11],'#16161e');g.fillStyle='#2a2a36';g.fillRect(-3.8,-11,7.6,1);g.fillStyle='#16161e';g.fillRect(-7.2,-4.8,14.4,1.2)},
 hood(){g.fillStyle='#6a5a40';g.beginPath();g.arc(0,-1.6,6.2,3.0,6.4);g.fill();g.fillStyle='#8a7a58';for(let i=-5;i<=5;i+=2)g.fillRect(i,-6.6+Math.abs(i)*.3,1,1.4)},
 tiara(){poly([-4.6,-4.4,4.6,-4.4,4,-7,2.4,-5.4,0,-9,-2.4,-5.4,-4,-7],'#d8f4ff');g.fillStyle='#80e0ff';g.fillRect(-.6,-6.6,1.2,1.2)},
 crown(){poly([-5,-3.6,5,-3.6,5.5,-9.6,3,-6,1.6,-10.6,0,-6.6,-1.6,-10.6,-3,-6,-5.5,-9.6],lg(0,-10,0,-3,[[0,'#fff2a0'],[.4,'#ffd040'],[1,'#a87818']]));g.fillStyle='#d02040';g.fillRect(-.8,-6.2,1.6,1.6)},
 helm(){g.fillStyle=lg(0,-8,0,-2,[[0,'#c8c8d4'],[1,'#5a5a68']]);g.beginPath();g.arc(0,-2.4,5.4,3.14,6.29);g.fill();g.fillRect(-5.4,-2.6,10.8,1.2);poly([-1.2,-7.8,1.2,-7.8,6,-11,4,-6],'#c82a2a');g.fillStyle='#4a4a58';g.fillRect(-.6,-2.6,1.2,4)},
 cloth(){g.fillStyle='#7a3a2a';g.beginPath();g.arc(0,-2,5.4,3.1,6.33);g.fill();g.fillRect(-5.4,-2.6,10.8,1.4)}};
function person(x,y,s,o={}){const R=o.robe||['#4a4a6a','#1a1a2a'],sk=o.skin||'#d8b090',w=o.w||0;g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.flip?-s:s,s);
 if(o.long)poly([-5.2,-3,5.2,-3,6.6,o.long,-6.6,o.long],o.hair);
 if(o.hat==='veil')poly([-6.4,-5,6.4,-5,9,20,-9,20],'#2e5a3a');
 const body=[-6-w,4,6+w,4,9+w*1.4,36,-9-w*1.4,36];
 if(o.rim){g.save();g.translate(1.3,0);poly(body,o.rim);g.restore()}
 poly(body,lg(-9,0,9,0,[[0,R[1]],[.55,R[0]],[1,R[1]]]));
 if(o.trim){g.fillStyle=o.trim;g.fillRect(-.6,6,1.2,30);g.fillRect(-6-w,17,12+2*w,1.2)}
 const arm=(ax,an,pr)=>{g.save();g.translate(ax,7);g.rotate(an);g.fillStyle=R[2]||R[0];g.fillRect(-1.6,0,3.2,11);g.fillStyle=sk;g.fillRect(-1.3,10.5,2.6,2.6);if(pr){g.translate(0,12);pr()}g.restore()};
 arm(-5-w,o.a2??.2,o.p2);arm(5+w,o.a1??-.2,o.p1);
 g.fillStyle=sk;g.beginPath();g.arc(0,-1,4.8,0,7);g.fill();g.fillStyle='rgba(60,20,20,.28)';g.beginPath();g.arc(1.8,-.5,4.2,-1,1.9);g.fill();
 if(o.hair){g.fillStyle=o.hair;g.beginPath();g.arc(0,-2,5,3.25,6.2);g.fill();g.fillRect(-5,-3,1.6,4.4);g.fillRect(3.4,-3,1.6,2.4)}
 g.fillStyle=o.eyeC||'#1a0e10';if(o.wink)g.fillRect(-2.8,-1,1.8,.5);else g.fillRect(-2.6,-1.4,1.4,1);g.fillRect(1.2,-1.4,1.4,1);
 if(o.smile){g.strokeStyle='#6a3a2a';g.lineWidth=.6;g.beginPath();g.arc(0,1,1.6,.3,2.8);g.stroke()}
 if(o.beard){const b=o.bl||0;poly([-4.6,.6,4.6,.6,3.2,6+b,0,8+b,-3.2,6+b],o.beard)}
 if(o.hat&&HAT[o.hat])HAT[o.hat]();g.restore();
 if(o.k>.4&&!o.rot){const p=cl((o.k-.4)/.6,0,1);eyeG(x,y,s,[[-1.9,-.9],[1.9,-.9]],o.ec||'255,40,20');g.globalAlpha=1;if(p<1)return}}
function kid(x,y,s,o={}){g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.flip?-s:s,s);const R=o.robe||['#e8e0f0','#9a90b0'];
 poly([-4,3,4,3,6,15,-6,15],lg(-6,0,6,0,[[0,R[1]],[.55,R[0]],[1,R[1]]]));g.fillStyle='#2a2030';if(!o.sit){g.fillRect(-3.4,15,2.4,4);g.fillRect(1,15,2.4,4)}
 const arm=(ax,an)=>{g.save();g.translate(ax,5);g.rotate(an);g.fillStyle=R[0];g.fillRect(-1.1,0,2.2,6);g.fillStyle='#ecc8a4';g.fillRect(-1,5.6,2,2);g.restore()};arm(-3.6,o.a2??.25);arm(3.6,o.a1??-.25);
 g.fillStyle='#ecc8a4';g.beginPath();g.arc(0,-2,4.4,0,7);g.fill();g.fillStyle='rgba(120,60,40,.2)';g.beginPath();g.arc(1.5,-1.6,3.8,-1,1.9);g.fill();
 g.fillStyle='#5a3a24';g.beginPath();g.arc(0,-3,4.6,3.2,6.25);g.fill();g.fillRect(-4.6,-3.4,1.4,3);
 if(o.sleep){g.fillStyle='#3a2414';g.fillRect(-2.6,-1.6,1.6,.4);g.fillRect(1,-1.6,1.6,.4)}
 else if(o.happy){g.strokeStyle='#3a2414';g.lineWidth=.5;g.beginPath();g.arc(-1.8,-1.2,.8,3.4,6);g.stroke();g.beginPath();g.arc(1.8,-1.2,.8,3.4,6);g.stroke();g.fillStyle='#8a2a2a';g.beginPath();g.arc(0,.6,1.3,0,3.14);g.fill()}
 else{g.fillStyle='#2a1a10';g.fillRect(-2.4,-2,1.2,1.2);g.fillRect(1.2,-2,1.2,1.2);g.fillStyle='#fff';g.fillRect(-2,-2,.4,.4);g.fillRect(1.6,-2,.4,.4)}
 g.fillStyle='rgba(255,120,120,.35)';g.fillRect(-3.4,-.4,1.4,.8);g.fillRect(2,-.4,1.4,.8);g.restore();
 if(o.mark)glow(x-1.4*s,y+1.4*s,8*s,'rgba(150,230,255,A)',o.mark)}
function king(x,y,s,o={}){const rim=o.rim||'#ff8a30',lift=o.lift||0,fz=o.frost||0;g.save();g.translate(x,y);g.scale(s,s);
 const cape=[-11,4,11,4,15,40,-15,40];g.save();g.translate(1.2,0);poly(cape,rim);g.restore();
 poly(cape,lg(-15,0,15,0,[[0,'#160a20'],[.55,'#3a1a52'],[1,'#5a2a72']]));poly([-15,40,-12,36,-9,40],'#8a1a2a');poly([15,40,12,36,9,40],'#8a1a2a');
 poly([-6,6,6,6,8,40,-8,40],lg(0,6,0,40,[[0,'#2a1830'],[1,'#120a18']]));g.fillStyle='#c8a040';g.fillRect(-.5,8,1,32);g.fillRect(-6,18,12,1.2);
 g.save();g.translate(7,9);g.rotate(-1.9+(1-lift)*1.2);g.fillStyle='#3a1a52';g.fillRect(-1.5,0,3,10);g.fillStyle='#d8b090';g.fillRect(-1.2,10,2.4,2.4);
 g.fillStyle='#8a6a2a';g.fillRect(-4,12,8,1.6);g.fillStyle=lg(0,13,0,40,[[0,'#f0f4ff'],[.5,'#a8b0c8'],[1,'#6a7088']]);g.fillRect(-1.1,13.6,2.2,24);g.fillStyle='#fff';g.fillRect(-.3,14,.6,22);g.restore();
 g.fillStyle='#d8b090';g.beginPath();g.arc(0,0,4.6,0,7);g.fill();g.fillStyle='#a07858';g.beginPath();g.arc(1.6,.6,4,-.9,1.9);g.fill();
 poly([-4.4,1,4.4,1,3,7,0,9,-3,7],lg(0,1,0,9,[[0,'#d0d0d8'],[1,'#8a8a96']]));g.fillStyle='#1a0e10';g.fillRect(-2.6,-.6,1.6,.9);g.fillRect(1,-.6,1.6,.9);
 poly([-5,-3,5,-3,5.5,-9,3,-5.5,1.6,-10,0,-6,-1.6,-10,-3,-5.5,-5.5,-9],lg(0,-10,0,-3,[[0,'#fff2a0'],[.4,'#ffd040'],[1,'#a87818']]));g.fillStyle='#d02040';g.fillRect(-.8,-5.6,1.6,1.6);
 if(fz){g.globalAlpha=fz;poly([-15,40,-11,4,11,4,15,40],'rgba(200,240,255,.7)');g.globalAlpha=1}g.restore()}
function child(x,y,s,mark){g.save();g.translate(x,y);g.scale(s,s);
 poly([-2,-3,26,-3,28,2,-2,2],lg(0,-3,0,2,[[0,'#fbfbff'],[1,'#b8b8d0']]));g.strokeStyle='rgba(150,150,180,.6)';g.lineWidth=.5;for(let i=4;i<26;i+=6){g.beginPath();g.moveTo(i,-3);g.quadraticCurveTo(i+2,0,i+1,2);g.stroke()}
 g.fillStyle='#e8c4a0';g.beginPath();g.arc(-5,-1,3.6,0,7);g.fill();g.fillStyle='#5a3a24';g.beginPath();g.arc(-6,-2,3.6,2.2,5.6);g.fill();g.fillStyle='#3a2414';g.fillRect(-5.4,-1.2,1.2,.5);
 g.restore();if(mark)glow(x-s,y-s,10*s,'rgba(150,230,255,A)',mark)}
function queen(x,y,s,run){g.save();g.translate(x,y);g.scale(s,s);const f=Math.sin(run)*2;
 poly([-4,4,5,4,14+f,38,-12-f,38],lg(-12,0,14,0,[[0,'#7a9ac8'],[.5,'#d8ecff'],[1,'#f4faff']]));poly([-2,4,3,4,4,14,-3,14],'#e8f4ff');
 g.strokeStyle='#e8f4ff';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(2,7);g.lineTo(14,2+f*.5);g.stroke();
 g.fillStyle='#e8d0c0';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.fillStyle='#f0f4ff';g.beginPath();g.moveTo(-3,-3);g.quadraticCurveTo(-14,-2,-20,6+f);g.quadraticCurveTo(-10,2,-4,3);g.fill();
 g.fillStyle='#c8e8ff';g.fillRect(-3,-5.6,6,1.4);g.restore();glow(x,y+10*s,22*s,'rgba(160,220,255,A)',.35)}
function figure(x,y,s,c,torch,ph){g.save();g.translate(x,y);g.scale(s,s);poly([-3,-6,3,-6,4.5,10,-4.5,10],c);g.fillStyle=c;g.beginPath();g.arc(0,-8,2.6,0,7);g.fill();g.restore();
 if(torch){const fx=x+4*s,fy=y-12*s;g.fillStyle='#3a2416';g.fillRect(fx-.5,fy,1,8*s);const fl=1+Math.sin(ph*7)*.2;poly([fx-1.6,fy,fx+1.6,fy,fx,fy-5*fl],'#ffd060');glow(fx,fy-2,18,'rgba(255,140,40,A)',.55)}}
const QUEEN={robe:['#d8ecff','#7a9ac8'],trim:'#a8e0ff',hat:'tiara',hair:'#f0f4ff',long:30,skin:'#e8d8d0'};
// ===== 보스 (변신 후) =====
function crystal(x,y,s,a=1){g.globalAlpha=a;poly([x,y-s*2,x+s,y,x,y+s*.6,x-s,y],'#5a3a9a');poly([x,y-s*2,x+s,y,x,y],'#9a70e0');g.fillStyle='#e8d8ff';g.fillRect(x-.5,y-s*1.4,1,s*.6);g.globalAlpha=1}
function skel(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 const cw=Math.sin(now/400)*2;poly([-18,-6,18,-6,24+cw,54,17,48,11,58,4,50,-4,59,-11,49,-18,57,-25+cw,52],lg(0,-6,0,58,[[0,'#4a1418'],[1,'#14060a']]));
 g.fillStyle='#3a3026';g.fillRect(-12,38,8,26);g.fillRect(4,38,8,26);g.fillStyle='#6a5a46';g.fillRect(-13,46,10,6);g.fillRect(3,46,10,6);g.fillStyle='#1a1410';g.fillRect(-14,62,11,4);g.fillRect(3,62,11,4);
 poly([-17,-6,17,-6,15,22,9,40,-9,40,-15,22],lg(-17,0,17,0,[[0,'#2e261e'],[.45,'#8a6c48'],[1,'#3a2e22']]));
 poly([-7,2,7,2,6,18,-6,18],'#0c0806');g.fillStyle='#d8d0bc';for(let i=0;i<4;i++)g.fillRect(-5.5,4+i*3.6,11,1.4);g.fillRect(-.8,2,1.6,16);
 g.fillStyle='#7a3a1a';[[-12,-2],[10,6],[-9,28],[6,32],[13,-3]].forEach(([p,q])=>g.fillRect(p,q,2.4,1.6));
 for(const sx of[-1,1]){g.fillStyle=lg(0,-10,0,4,[[0,'#9a7a54'],[1,'#4a3a2a']]);g.beginPath();g.ellipse(sx*18,-4,7,6,0,0,7);g.fill()}
 g.fillStyle=lg(0,20,0,70,[[0,'#c8c8d0'],[1,'#5a5a64']]);g.fillRect(-2,30,4,38);g.fillStyle='#fff';g.fillRect(-.4,32,.8,34);g.fillStyle='#5a4a30';g.fillRect(-9,27,18,3);g.fillRect(-1.5,18,3,9);g.fillStyle='#c8a040';g.beginPath();g.arc(0,17,2.4,0,7);g.fill();
 g.strokeStyle='#d8d0bc';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-16,0);g.lineTo(-10,14);g.lineTo(-3,22);g.moveTo(16,0);g.lineTo(10,14);g.lineTo(3,22);g.stroke();g.fillStyle='#4a3a2a';g.fillRect(-5,19,10,5);
 g.fillStyle='#e8e0d0';g.beginPath();g.arc(0,-16,7.5,0,7);g.fill();g.fillRect(-4.4,-11,8.8,5);g.fillStyle='#1a1410';g.fillRect(-3.6,-8,1,2);g.fillRect(-1.2,-8,1,2);g.fillRect(1.2,-8,1,2);g.fillRect(-1,-13,2,2);
 g.fillStyle='#0a0606';g.beginPath();g.arc(-3,-16,2.2,0,7);g.arc(3,-16,2.2,0,7);g.fill();
 g.fillStyle=lg(0,-26,0,-16,[[0,'#8a6a48'],[1,'#3a2e22']]);g.beginPath();g.arc(0,-18,8.4,3.14,6.29);g.fill();g.fillRect(-1,-25,2,8);poly([-1,-25,1,-25,-4,-34,-12,-29],'#8a1a1a');
 g.restore();if(eyes)eyeG(x,y,s,[[-3,-16],[3,-16]],'255,40,20')}
function witch(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.strokeStyle='#2e5a22';g.lineWidth=2.2;g.lineCap='round';for(let i=0;i<7;i++){const bx=-20+i*6.6,sw=Math.sin(now/500+i)*6,d=i<3?-1:1;g.beginPath();g.moveTo(bx,56);g.bezierCurveTo(bx+d*10+sw,40,bx+d*26+sw*1.5,30+i*2,bx+d*34+sw*2,6+i*3);g.stroke()}
 poly([-9,-6,9,-6,22,52,14,48,8,58,0,50,-8,58,-14,48,-22,52],lg(-22,0,22,0,[[0,'#1a0e24'],[.5,'#4a2a5a'],[1,'#20142a']]));
 poly([-6,-6,6,-6,5,20,-5,20],'#2a4a2a');g.fillStyle='#8ac060';g.fillRect(-1,-4,2,22);
 g.strokeStyle='#9ab890';g.lineWidth=2;g.beginPath();g.moveTo(8,-2);g.lineTo(18,8);g.lineTo(24,4);g.moveTo(-8,-2);g.lineTo(-18,12);g.lineTo(-22,20);g.stroke();
 poly([-7,-20,7,-20,11,8,-11,8],'#0e0a14');
 g.fillStyle='#a8c8a0';g.beginPath();g.ellipse(0,-14,5.4,6.4,0,0,7);g.fill();g.fillStyle='rgba(0,40,0,.3)';g.beginPath();g.ellipse(2,-13,4,6,0,-1,1.9);g.fill();g.fillStyle='#2a0a1a';g.fillRect(-2,-9.6,4,.8);
 poly([-15,-18,15,-18,12,-16,-12,-16],'#2a1a34');poly([-6,-19,6,-19,2,-32,10,-42,-3,-34],lg(0,-42,0,-19,[[0,'#3a2a4a'],[1,'#140a1c']]));poly([-16,-19,16,-19,12,-21,-12,-21],'#1a0e24');g.fillStyle='#4a8a32';g.fillRect(-6,-22,12,1.6);
 g.restore();glow(x+24*s,y+3*s,16*s,'rgba(120,255,90,A)',(.6+.2*Math.sin(now/200))*a);g.fillStyle=`rgba(216,255,192,${a})`;g.beginPath();g.arc(x+24*s,y+3*s,2.6*s,0,7);g.fill();
 if(eyes)eyeG(x,y,s,[[-2.2,-14.6],[2.2,-14.6]],'120,255,90')}
function sahu(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.fillStyle='#8a7a5a';g.fillRect(-27,-30,2.4,96);g.strokeStyle='#c8b070';g.lineWidth=1.8;g.beginPath();g.moveTo(-33,-40);g.lineTo(-33,-28);g.lineTo(-19,-28);g.lineTo(-19,-40);g.moveTo(-26,-46);g.lineTo(-26,-28);g.stroke();
 g.fillStyle='#1e4a4a';g.fillRect(-11,38,8,24);g.fillRect(3,38,8,24);poly([-14,62,-2,62,-6,66,-16,67],'#163a3a');poly([2,62,14,62,16,67,6,66],'#163a3a');
 poly([-17,-6,17,-6,20,20,12,40,-12,40,-20,20],lg(-20,0,20,0,[[0,'#123a3e'],[.45,'#2e8a80'],[1,'#164a4a']]));
 g.fillStyle='rgba(180,255,230,.18)';for(let r=0;r<6;r++)for(let c=0;c<6;c++)if((r+c)%2===0){g.beginPath();g.arc(-12+c*5+r%2*2,-1+r*6,1.6,0,3.14);g.fill()}
 poly([-8,-2,8,-2,7,30,-7,30],'#a8d8b0');g.strokeStyle='#7ab890';g.lineWidth=.6;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-7,2+i*5);g.lineTo(7,2+i*5);g.stroke()}
 g.strokeStyle='#2a6a2a';g.lineWidth=2;for(let i=0;i<5;i++){const sw=Math.sin(now/400+i)*2;g.beginPath();g.moveTo(-16+i*8,-6);g.quadraticCurveTo(-18+i*8+sw,10,-15+i*8+sw*2,22);g.stroke()}
 g.fillStyle='#f0d8c8';[-9,-3,3,9].forEach(v=>{g.beginPath();g.arc(v,-3,1.8,0,7);g.fill()});
 g.strokeStyle='#2e7a72';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(-16,-2);g.lineTo(-24,8);g.lineTo(-26,0);g.moveTo(16,-2);g.lineTo(24,14);g.lineTo(30,20);g.stroke();
 poly([-8,-26,8,-26,10,-12,6,-4,-6,-4,-10,-12],lg(0,-26,0,-4,[[0,'#3aa090'],[1,'#164a4a']]));
 poly([-2,-26,2,-26,0,-40,-6,-34],'#e85a4a');for(const sx of[-1,1])poly([sx*9,-20,sx*16,-26,sx*15,-14,sx*10,-12],'#c84a3a');
 g.fillStyle='#0a1a1a';g.fillRect(-5,-8.4,10,2.6);for(let i=0;i<5;i++)poly([-5+i*2,-8.4,-3.6+i*2,-8.4,-4.3+i*2,-6.6],'#fff');
 g.fillStyle='#fff8a0';g.beginPath();g.arc(-4,-17,2.2,0,7);g.arc(4,-17,2.2,0,7);g.fill();g.fillStyle='#0a0a0a';g.fillRect(-4.4,-18,.9,2.4);g.fillRect(3.6,-18,.9,2.4);
 g.restore();glow(x-26*s,y-36*s,14*s,'rgba(120,255,240,A)',.6*a);if(eyes)eyeG(x,y,s,[[-4,-17],[4,-17]],'255,240,120')}
function ogre(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.save();g.translate(30,6);g.rotate(.35);poly([-3,-6,3,-6,7,40,-7,40],lg(-7,0,7,0,[[0,'#3a2412'],[.5,'#6a4a2a'],[1,'#2a1a0c']]));g.fillStyle='#4a7a2a';g.fillRect(-6,22,5,4);g.fillRect(2,30,4,3);g.restore();
 g.fillStyle='#2a1a0e';g.fillRect(-18,40,14,24);g.fillRect(4,40,14,24);
 poly([-26,-8,26,-8,30,24,20,42,-20,42,-30,24],lg(-30,0,30,0,[[0,'#2a1a0c'],[.45,'#6a4a28'],[1,'#3a2814']]));
 g.strokeStyle='#1a0e06';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-24+i*6,-6);g.lineTo(-22+i*6+((i%3)-1)*3,20);g.lineTo(-24+i*6,40);g.stroke()}
 g.fillStyle='#4a7a2a';[[-20,0,8,4],[12,-6,10,4],[-6,26,9,4],[18,18,6,3]].forEach(r=>g.fillRect(...r));g.fillStyle='#7ab04a';[[-19,0,4,1],[13,-6,5,1],[-5,26,4,1]].forEach(r=>g.fillRect(...r));
 poly([-30,-6,-38,2,-40,32,-30,34,-26,10],'#4a3018');poly([30,-6,38,2,40,30,32,32,26,10],'#3a2412');
 poly([-12,-24,12,-24,14,-8,8,0,-8,0,-14,-8],lg(0,-24,0,0,[[0,'#7a5a34'],[1,'#3a2814']]));poly([-6,-3,-4,-3,-5,2],'#e8dcc0');poly([4,-3,6,-3,5,2],'#e8dcc0');
 g.fillStyle='#1a0e06';g.fillRect(-6,-15,4,2);g.fillRect(2,-15,4,2);
 g.strokeStyle='#3a2a18';g.lineWidth=2;g.lineCap='round';for(const sx of[-1,1]){g.beginPath();g.moveTo(sx*8,-22);g.lineTo(sx*16,-36);g.lineTo(sx*26,-42);g.moveTo(sx*14,-32);g.lineTo(sx*10,-44);g.moveTo(sx*20,-39);g.lineTo(sx*22,-48);g.stroke();g.fillStyle='#5a9a3a';g.fillRect(sx*26-2,-44,3,3);g.fillRect(sx*10-1,-46,3,2)}
 g.restore();if(eyes)eyeG(x,y,s,[[-4,-14],[4,-14]],'255,210,60')}
function lich(x,y,s,a,eyes,now){const fy=Math.sin(now/500)*3;g.save();g.globalAlpha=a;g.translate(x,y+fy);g.scale(s,s);
 g.fillStyle='#3a3048';g.fillRect(26,-30,2.4,80);g.fillStyle='#d8d0c0';g.beginPath();g.arc(27,-34,4,0,7);g.fill();g.fillStyle='#0a0a14';g.fillRect(25.4,-35,1.2,1.4);g.fillRect(28,-35,1.2,1.4);
 poly([-16,-8,16,-8,24,40,18,52,10,44,4,58,-4,46,-12,56,-18,44,-24,40],lg(-24,0,24,0,[[0,'#0e0c1a'],[.5,'#2e2a4a'],[1,'#14121e']]));
 poly([-7,-6,7,-6,6,16,-6,16],'#0a0810');g.fillStyle='#c8c0b0';for(let i=0;i<4;i++)g.fillRect(-5,-3+i*4,10,1.2);g.fillRect(-.6,-6,1.2,18);
 g.fillStyle='#6a4ac8';g.fillRect(-16,-8,32,2);g.fillStyle='#c8a040';g.fillRect(-2,16,4,4);
 g.strokeStyle='#c8c0b0';g.lineWidth=2;g.beginPath();g.moveTo(14,-4);g.lineTo(22,8);g.lineTo(26,-2);g.moveTo(-14,-4);g.lineTo(-24,6);g.lineTo(-30,-2);g.stroke();
 poly([-11,-26,11,-26,14,-6,-14,-6],'#1a1628');g.fillStyle='#e0d8c8';g.beginPath();g.arc(0,-16,6.4,0,7);g.fill();g.fillRect(-3.6,-12,7.2,4);g.fillStyle='#0a0a14';g.beginPath();g.arc(-2.6,-16.4,1.8,0,7);g.arc(2.6,-16.4,1.8,0,7);g.fill();g.fillRect(-.6,-13.6,1.2,1.6);
 for(let i=0;i<4;i++)g.fillRect(-3+i*2,-9.6,.6,1.6);
 poly([-6,-21,6,-21,6.6,-27,4,-24,2,-28,0,-24,-2,-28,-4,-24,-6.6,-27],lg(0,-28,0,-21,[[0,'#fff0a0'],[1,'#a87818']]));
 g.restore();for(const[hx,hy]of[[-30,-2],[27,-38]]){const fl=1+Math.sin(now/90+hx)*.2;glow(x+hx*s,y+fy+hy*s,14*s,'rgba(90,160,255,A)',.6*a);g.globalAlpha=a*.85;poly([x+(hx-3)*s,y+fy+hy*s,x+(hx+3)*s,y+fy+hy*s,x+hx*s,y+fy+(hy-9*fl)*s],'#a8d8ff');g.globalAlpha=1}
 if(eyes)eyeG(x,y+fy,s,[[-2.6,-16.4],[2.6,-16.4]],'90,180,255')}
function mummy(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.fillStyle='#b8a880';g.fillRect(-14,38,11,26);g.fillRect(3,38,11,26);
 poly([-20,-6,20,-6,22,22,14,42,-14,42,-22,22],lg(-22,0,22,0,[[0,'#6a5a40'],[.45,'#d8c8a0'],[1,'#7a6a48']]));
 g.strokeStyle='rgba(90,70,40,.6)';g.lineWidth=.8;for(let i=0;i<14;i++){g.beginPath();g.moveTo(-22,-4+i*3.4);g.lineTo(22,-1+i*3.4-((i%2)*4));g.stroke()}for(let i=0;i<6;i++){g.beginPath();g.moveTo(-14,40+i*4);g.lineTo(14,42+i*4);g.stroke()}
 g.strokeStyle='#c8b890';g.lineWidth=2;for(let i=0;i<3;i++){const sw=Math.sin(now/350+i*2)*4;g.beginPath();g.moveTo(-18+i*16,30);g.quadraticCurveTo(-20+i*16+sw,44,-24+i*18+sw*2,56);g.stroke()}
 g.fillStyle='#d8a830';g.beginPath();g.ellipse(0,-4,18,8,0,0,3.14);g.fill();g.fillStyle='#2a4aa8';g.beginPath();g.ellipse(0,-4,14,5.6,0,0,3.14);g.fill();g.fillStyle='#d8a830';g.beginPath();g.ellipse(0,-4,10,3.4,0,0,3.14);g.fill();g.fillStyle='#c83a3a';g.fillRect(-1.4,-1,2.8,2.8);
 g.strokeStyle='#c8b890';g.lineWidth=3;g.beginPath();g.moveTo(-20,0);g.lineTo(-8,14);g.moveTo(20,0);g.lineTo(8,14);g.stroke();
 g.strokeStyle='#d8a830';g.lineWidth=2;g.beginPath();g.moveTo(-14,26);g.lineTo(10,-8);g.arc(13,-8,3,3.14,6.28);g.moveTo(14,26);g.lineTo(-10,-6);g.stroke();g.strokeStyle='#2a4aa8';g.lineWidth=1.4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-10,-6);g.lineTo(-16+i*2,-14+i*.4);g.stroke()}
 poly([-12,-22,12,-22,14,-4,8,6,-8,6,-14,-4],'#d8a830');g.fillStyle='#2a4aa8';for(let i=0;i<5;i++){g.fillRect(-14+i*.3,-14+i*3.6,6,1.4);g.fillRect(8-i*.3,-14+i*3.6,6,1.4)}
 g.fillStyle='#c8b890';g.beginPath();g.ellipse(0,-13,6.4,7.6,0,0,7);g.fill();g.strokeStyle='rgba(90,70,40,.7)';g.lineWidth=.6;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-6,-18+i*3);g.lineTo(6,-17+i*3);g.stroke()}
 poly([-8,-20,8,-20,7,-26,-7,-26],lg(0,-26,0,-20,[[0,'#fff0a0'],[1,'#b88a20']]));poly([-1.4,-26,1.4,-26,0,-31],'#d8a830');
 g.fillStyle='#1a0a04';g.fillRect(-4.2,-15,3,1.6);g.fillRect(1.2,-15,3,1.6);
 g.restore();if(eyes)eyeG(x,y,s,[[-2.7,-14.2],[2.7,-14.2]],'255,200,40')}
function mino(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.save();g.translate(30,-4);g.rotate(.25);g.fillStyle='#3a2a1e';g.fillRect(-1.5,-30,3,64);poly([1,-30,18,-38,22,-22,18,-8,1,-14],lg(0,-38,20,-8,[[0,'#c8c8d4'],[1,'#5a5a68']]));g.fillStyle='#fff';g.fillRect(19,-34,1,22);g.restore();
 poly([-22,-6,22,-6,26,22,16,40,-16,40,-26,22],'#ff5a2a');poly([-21,-6,21,-6,24,22,15,39,-15,39,-24,22],lg(-24,0,24,0,[[0,'#2a1a14'],[.45,'#5a3a2a'],[1,'#3a2418']]));
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(-8,8,6,9,0,0,7);g.ellipse(8,8,6,9,0,0,7);g.fill();g.fillStyle='rgba(255,200,160,.12)';g.beginPath();g.ellipse(-9,4,4,5,0,0,7);g.ellipse(7,4,4,5,0,0,7);g.fill();
 poly([-26,-4,-34,4,-36,30,-28,32,-24,10],'#4a3224');poly([26,-4,34,4,36,30,28,32,24,10],'#3a2418');
 g.fillStyle='#1a100c';g.fillRect(-16,40,12,22);g.fillRect(4,40,12,22);g.fillStyle='#0a0606';g.fillRect(-18,60,15,5);g.fillRect(3,60,15,5);
 g.strokeStyle='#6a6a74';g.lineWidth=1.2;g.beginPath();g.moveTo(-20,14);for(let i=0;i<8;i++)g.lineTo(-20+i*5,16+(i%2)*2);g.stroke();
 poly([-11,-22,11,-22,13,-8,7,0,-7,0,-13,-8],lg(0,-22,0,0,[[0,'#6a4a36'],[1,'#3a2418']]));poly([-6,-8,6,-8,5,0,-5,0],'#8a6a54');g.fillStyle='#1a0e0a';g.fillRect(-3,-3,2,2);g.fillRect(1,-3,2,2);
 g.strokeStyle='#d8ccb0';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(-10,-18);g.quadraticCurveTo(-24,-20,-22,-34);g.moveTo(10,-18);g.quadraticCurveTo(24,-20,22,-34);g.stroke();
 g.strokeStyle='#fff8e0';g.lineWidth=.8;g.beginPath();g.moveTo(-11,-19);g.quadraticCurveTo(-22,-21,-21,-32);g.moveTo(11,-19);g.quadraticCurveTo(22,-21,21,-32);g.stroke();
 for(const[cx,cy,cs]of[[-14,6,3],[12,14,3.5],[-4,24,2.5],[18,-2,2.2],[-20,18,2.6]])crystal(cx,cy,cs,a);
 g.restore();if(eyes)eyeG(x,y,s,[[-6,-15],[6,-15]],'255,40,20')}
function fgen(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const fx=-22+i*5.5,h=30+Math.sin(now/90+i*1.7)*8;poly([fx-5,-4,fx+5,-4,fx+Math.sin(now/120+i)*4,-4+h+30],`rgba(255,${80+i%3*40},20,${.35*a})`)}g.restore();
 g.save();g.translate(-30,10);g.rotate(-.3);g.fillStyle='#2a1a14';g.fillRect(-1.6,-8,3.2,12);g.fillStyle='#8a6a30';g.fillRect(-7,3,14,2.4);poly([-3,5,3,5,2,62,0,68,-2,62],lg(-3,0,3,0,[[0,'#3a0a04'],[.5,'#ff8a30'],[1,'#3a0a04']]));
 g.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const fy=10+i*7,fl=Math.sin(now/70+i)*2;poly([-4,fy,4,fy,fl,fy-8-Math.random()*3],`rgba(255,140,30,${.5*a})`)}g.restore();
 g.fillStyle='#140806';g.fillRect(-15,40,12,24);g.fillRect(3,40,12,24);
 poly([-22,-8,22,-8,24,22,14,42,-14,42,-24,22],lg(-24,0,24,0,[[0,'#100606'],[.45,'#3a1410'],[1,'#140808']]));
 g.strokeStyle=`rgba(255,${120+Math.sin(now/200)*60|0},30,.95)`;g.lineWidth=1;[[-14,-4,-8,8,-12,20],[10,-6,6,6,12,16],[-4,24,2,32,-2,40],[16,22,10,30,14,38]].forEach(p=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.stroke()});
 for(const sx of[-1,1]){poly([sx*18,-10,sx*30,-6,sx*32,6,sx*20,4],'#2a0e0a');poly([sx*24,-10,sx*28,-18,sx*26,-8],'#5a2a1a')}
 poly([-24,-4,-32,2,-34,26,-26,28],'#1e0a08');poly([24,-4,32,2,34,26,26,28],'#1e0a08');
 poly([-11,-26,11,-26,13,-8,8,0,-8,0,-13,-8],lg(0,-26,0,0,[[0,'#3a1a14'],[1,'#0a0404']]));g.fillStyle='#000';g.fillRect(-8,-16,16,3);g.fillRect(-1,-14,2,10);
 g.strokeStyle='#5a2a1a';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-9,-22);g.quadraticCurveTo(-20,-26,-16,-42);g.moveTo(9,-22);g.quadraticCurveTo(20,-26,16,-42);g.stroke();
 g.strokeStyle='#ff6a20';g.lineWidth=.8;g.beginPath();g.moveTo(-10,-23);g.quadraticCurveTo(-19,-27,-16,-40);g.moveTo(10,-23);g.quadraticCurveTo(19,-27,16,-40);g.stroke();
 g.restore();glow(x,y+20*s,60*s,'rgba(255,80,20,A)',.35*a);if(eyes)eyeG(x,y,s,[[-4,-14.5],[4,-14.5]],'255,160,40')}
function iq(x,y,s,a,eyes,now){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 const hw=Math.sin(now/600)*3;poly([-8,-22,8,-22,14+hw,30,6,20,-6,22,-16+hw,32],lg(0,-22,0,30,[[0,'#f4faff'],[1,'rgba(200,230,255,.3)']]));
 poly([-9,-6,9,-6,30,64,-30,64],lg(-30,0,30,0,[[0,'rgba(80,140,210,.85)'],[.5,'rgba(220,245,255,.92)'],[1,'rgba(110,170,230,.85)']]));
 g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.7;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-6+i*2,-4);g.lineTo(-28+i*9.3,64);g.stroke()}for(let i=0;i<6;i++){g.beginPath();g.moveTo(-9-i*3.6,4+i*10);g.lineTo(9+i*3.6,4+i*10);g.stroke()}
 poly([-7,-8,7,-8,6,12,0,16,-6,12],'#c8e8ff');
 g.strokeStyle='#e8f4ff';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(-7,-4);g.lineTo(-20,-10);g.lineTo(-30,-20);g.moveTo(7,-4);g.lineTo(20,-10);g.lineTo(30,-20);g.stroke();
 g.fillStyle='#e8f0ff';g.beginPath();g.ellipse(0,-15,5,6.2,0,0,7);g.fill();g.fillStyle='rgba(80,120,180,.25)';g.beginPath();g.ellipse(1.6,-14.4,3.8,5.6,0,-1,1.9);g.fill();g.fillStyle='#6a8ac8';g.fillRect(-1.4,-10.6,2.8,.7);
 for(const[a1,b1,a2,b2]of[[-6,-20,-7,-32],[-3,-21,-3,-36],[0,-21,0,-40],[3,-21,3,-36],[6,-20,7,-32]])poly([a1-1.4,b1,a1+1.4,b1,a2,b2],lg(0,b2,0,b1,[[0,'#ffffff'],[1,'#80c8f0']]));
 g.restore();for(let i=0;i<8;i++){const an=now/1200+i*.785,r=44*s,px=x+Math.cos(an)*r,py=y+10*s+Math.sin(an)*r*.35;g.globalAlpha=a*(.5+.5*Math.sin(an));poly([px,py-5,px+2.4,py,px,py+5,px-2.4,py],'#e8f8ff');g.globalAlpha=1;glow(px,py,8,'rgba(160,230,255,A)',.4*a)}
 glow(x,y,70*s,'rgba(140,210,255,A)',.25*a);if(eyes)eyeG(x,y,s,[[-2.2,-15.6],[2.2,-15.6]],'120,230,255')}
// ===== 보스 배경 =====
function tomb(x,y,w,h,c,hl){g.fillStyle=c;g.beginPath();g.arc(x+w/2,y+w/2,w/2,3.14,6.29);g.fill();g.fillRect(x,y+w/2,w,h);g.fillStyle=hl;g.fillRect(x,y+w/2,1,h)}
const BGS={
 crypt:{c:BG([[0,'#05080a'],[.6,'#0e1a1c'],[1,'#1c2a2a']],x=>{g.globalAlpha=.45;for(let r=0;r<13;r++)for(let c=0;c<20;c++){g.fillStyle=(r+c)%3?'#162424':'#0c1616';g.fillRect(c*26+(r%2)*13,r*16,24,14)}g.globalAlpha=1;
  g.fillStyle='#030606';for(const ax of[60,240,420]){g.beginPath();g.arc(ax,110,42,3.14,6.29);g.fill();g.fillRect(ax-42,110,84,100)}g.fillStyle='#121c1a';g.fillRect(0,206,W,64);
  for(let i=0;i<9;i++)tomb(14+i*54,186-(i%2)*6,16,22,'#1a2624','#2e4440')}),
  d(now,p){flame(18,198,now,'#80ffb0','#e8fff0','80,255,160',70,.4);flame(462,198,now,'#80ffb0','#e8fff0','80,255,160',70,.4);fog(now,'90,140,130',214,.18);motes(now,'rgba(160,255,210,.5)',30,-1,6)}},
 swamp:{c:BG([[0,'#040806'],[.6,'#10200e'],[1,'#1a2a14']],x=>{for(let i=0;i<24;i++){const px=sr()*W,w=8+sr()*14;poly([px,0,px+w,0,px+w/2,20+sr()*40],'#060c04')}
  g.strokeStyle='#1e3a14';g.lineWidth=1.6;for(let i=0;i<18;i++){const px=sr()*W;g.beginPath();g.moveTo(px,0);g.quadraticCurveTo(px+10,40,px-4,60+sr()*70);g.stroke()}
  g.fillStyle='#08140a';g.fillRect(0,206,W,64);g.fillStyle='#1a2a14';g.fillRect(0,204,W,3)}),
  d(now,p){g.strokeStyle='rgba(120,200,120,.25)';g.lineWidth=1;for(let i=0;i<8;i++){const y=214+i*6,o=Math.sin(now/600+i)*20;g.beginPath();g.moveTo(40+o+i*30,y);g.lineTo(120+o+i*30,y);g.stroke()}
  fog(now,'110,170,100',200,.2);for(let i=0;i<10;i++){const q=PT[i],fx=q.x*W+Math.sin(now/700+q.p)*20,fy=60+q.y*130+Math.cos(now/900+q.p)*10;glow(fx,fy,6,'rgba(200,255,90,A)',.5+.4*Math.sin(now/200+q.p))}}},
 temple:{c:BG([[0,'#020814'],[.5,'#06203a'],[1,'#0e3a50']],x=>{for(const[px,br]of[[40,0],[120,1],[340,1],[420,0]]){g.fillStyle='#0a2434';g.fillRect(px,br?80:40,26,170-(br?40:0));g.fillStyle='#14384a';g.fillRect(px,br?80:40,4,170-(br?40:0));g.fillStyle='#0c2c3e';g.fillRect(px-5,br?76:36,36,8);if(br)poly([px,80,px+26,80,px+18,70,px+6,74],'#0a2434')}
  g.fillStyle='#0a2030';g.fillRect(0,206,W,64);g.fillStyle='#123446';g.fillRect(150,196,180,10);g.fillRect(170,186,140,10)}),
  d(now,p){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x0=40+i*80+Math.sin(now/1100+i)*24;poly([x0,0,x0+26,0,x0+70,H,x0+10,H],'rgba(120,220,255,.05)')}g.restore();
  for(let i=0;i<30;i++){const q=PT[i],y=((q.y*H-now/1000*20*q.v)%H+H)%H,x=q.x*W+Math.sin(now/400+q.p)*3;g.strokeStyle='rgba(190,240,255,.6)';g.lineWidth=.6;g.beginPath();g.arc(x,y,1+(i%3),0,7);g.stroke()}}},
 forest:{c:BG([[0,'#040604'],[.6,'#121a0c'],[1,'#20261a']],x=>{g.strokeStyle='#22160a';g.lineWidth=3;for(let i=0;i<16;i++){const px=sr()*W;g.beginPath();g.moveTo(px,0);g.bezierCurveTo(px+20,30,px-20,60,px+sr()*20,70+sr()*80);g.stroke()}
  g.fillStyle='#0e140a';g.fillRect(0,206,W,64);g.fillStyle='#1e2614';g.fillRect(0,204,W,3)}),
  d(now,p){for(let i=0;i<12;i++){const sx=20+i*40,a=.25+.2*Math.sin(now/700+i*1.3);g.globalAlpha=a;g.fillStyle='#000';g.beginPath();g.arc(sx,182,4,0,7);g.fill();poly([sx-4,186,sx+4,186,sx+6,204,sx-6,204],'#000');g.globalAlpha=1}
  for(const[mx,my]of[[60,204],[150,206],[330,204],[420,206]]){g.fillStyle='#e8e0c0';g.fillRect(mx-.5,my-4,1,4);g.fillStyle='#60e0c8';g.beginPath();g.arc(mx,my-4,3,3.14,6.29);g.fill();glow(mx,my-4,14,'rgba(80,255,220,A)',.35)}
  motes(now,'rgba(200,255,120,.6)',18,-1,5)}},
 ossuary:{c:BG([[0,'#06050a'],[.6,'#16121e'],[1,'#26202c']],x=>{for(let r=0;r<8;r++)for(let c=0;c<26;c++){const sx=10+c*18+(r%2)*9,sy=60+r*17;g.fillStyle='#3a3440';g.beginPath();g.arc(sx,sy,5,0,7);g.fill();g.fillRect(sx-3,sy+3,6,3);g.fillStyle='#0c0a10';g.fillRect(sx-3,sy-1,2,2);g.fillRect(sx+1,sy-1,2,2)}
  g.fillStyle='#0a0810';g.beginPath();g.arc(240,48,30,3.14,6.29);g.fill();g.fillRect(210,48,60,40);const cs=['#5a2a6a','#2a4a8a','#8a6a2a','#6a2a2a'];for(let i=0;i<12;i++){g.fillStyle=cs[i%4];g.fillRect(214+(i%4)*13,24+Math.floor(i/4)*20,11,18)}
  g.fillStyle='#120e16';g.fillRect(0,206,W,64)}),
  d(now,p){g.save();g.globalCompositeOperation='lighter';poly([210,50,270,50,320,H,160,H],'rgba(170,150,255,.07)');g.restore();glow(240,50,50,'rgba(180,140,255,A)',.3);flame(120,196,now);flame(360,196,now);motes(now,'rgba(220,210,255,.45)',25,1,4)}},
 tomb:{c:BG([[0,'#0e0804'],[.6,'#3a2410'],[1,'#6a4418']],x=>{g.globalAlpha=.35;for(let r=0;r<13;r++)for(let c=0;c<12;c++){g.fillStyle=(r+c)%2?'#5a3a18':'#4a2e12';g.fillRect(c*42+(r%2)*21,r*16,40,14)}g.globalAlpha=1;
  g.fillStyle='#2a1808';for(const cx of[60,420]){for(let r=0;r<9;r++){const k=(r*7+cx)%4;if(k===0)g.fillRect(cx-4,40+r*16,8,8);else if(k===1){g.beginPath();g.arc(cx,44+r*16,4,0,7);g.fill()}else if(k===2)g.fillRect(cx-1,38+r*16,2,12);else poly([cx-5,48+r*16,cx+5,48+r*16,cx,38+r*16],'#2a1808')}}
  g.fillStyle='#3a2410';g.fillRect(0,206,W,64);g.fillStyle='#5a3a18';g.fillRect(0,204,W,3)}),
  d(now,p){for(const sx of[140,300,380]){for(let i=0;i<14;i++){const y=((now/8+i*20)%180);g.fillStyle='rgba(230,190,120,.5)';g.fillRect(sx+Math.sin(i)*1.5,y,1,3)}}glow(240,220,140,'rgba(255,180,60,A)',.25);motes(now,'rgba(255,220,140,.5)',30,-1,5)}},
 crater:{c:BG([[0,'#0a0202'],[.5,'#3a0806'],[1,'#8a2008']],x=>{poly([0,0,60,0,40,80,70,140,30,206,0,206],'#0a0202');poly([W,0,W-70,0,W-40,90,W-80,150,W-30,206,W,206],'#0a0202');g.fillStyle='#1a0806';g.fillRect(0,206,W,30)}),
  d(now,p){g.fillStyle=lg(0,232,0,270,[[0,'#ffb040'],[1,'#a02008']]);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8)g.lineTo(x,234+Math.sin(x/30+now/500)*3);g.lineTo(W,H);g.fill();glow(240,250,260,'rgba(255,100,20,A)',.35);
  for(let i=0;i<50;i++){const q=PT[i],y=H-((now/1000*30*q.v+q.y*H)%H),x=q.x*W+Math.sin(now/500+q.p)*10;g.fillStyle=`rgba(255,${130+(i*7)%100},40,.85)`;g.fillRect(x,y,1,2)}}},
 ice:{c:BG([[0,'#040a1a'],[.5,'#1a3a6a'],[1,'#8ab8e0']],x=>{for(const px of[40,110,370,440]){g.fillStyle=lg(px,0,px+24,0,[[0,'rgba(160,210,255,.25)'],[.3,'rgba(240,250,255,.6)'],[1,'rgba(120,170,230,.25)']]);g.fillRect(px,30,24,180)}
  g.fillStyle='#14284a';poly([200,206,280,206,276,120,240,96,204,120],'#14284a');g.fillStyle='#2a4a7a';g.fillRect(0,206,W,64);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(0,206,W,2)}),
  d(now,p){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){g.strokeStyle=`rgba(${120+i*40},255,${210},.1)`;g.lineWidth=10;g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,24+i*12+Math.sin(x/50+now/700+i)*8);g.stroke()}g.restore();motes(now,'rgba(255,255,255,.8)',50,1,14)}}};
const CAVE=mkc(W,H,x=>{dgrad(x,0,H,[[0,'#06060a'],[.6,'#14141e'],[1,'#22222e']],10);seed=5;
 for(let i=0;i<28;i++){const px=sr()*W,w=8+sr()*16,h=20+sr()*50;poly([px,0,px+w,0,px+w/2,h],'#0a0a10',x)}
 x.fillStyle='#1a1a24';x.fillRect(0,196,W,80);for(let i=0;i<160;i++){x.fillStyle=sr()<.5?'#262632':'#121218';x.fillRect(sr()*W,198+sr()*72,2+sr()*3,1)}});
const VEINS=[...Array(16)].map((_,i)=>({x:20+i*29+Math.random()*10,y:60+Math.random()*130,s:3+Math.random()*4}));
BGS.cave={c:CAVE,d(now,p){for(const v of VEINS){crystal(v.x,v.y,v.s);glow(v.x,v.y-v.s,14+v.s*2,'rgba(150,90,255,A)',.25+.25*p*Math.sin(now/300+v.x))}
 const bx=88,fl=1+Math.sin(now/80)*.12;g.fillStyle='#2a2018';g.fillRect(bx-8,176,16,24);poly([bx-10,178,bx+10,178,bx,150-8*fl],'#ff9a30');poly([bx-5,178,bx+5,178,bx,162-6*fl],'#fff0a0');glow(bx,170,120,'rgba(255,130,40,A)',.45)}};
function barto(x,y,s,ore,shake){g.save();g.translate(x+(Math.random()-.5)*shake,y);g.scale(s,s);
 g.save();g.translate(-1,0);poly([-9,6,9,6,10,34,-10,34],'#ff9a40');g.restore();poly([-9,6,9,6,10,34,-10,34],lg(-10,0,10,0,[[0,'#5a3a30'],[1,'#2a1814']]));
 poly([-6,10,6,10,7,34,-7,34],lg(0,10,0,34,[[0,'#7a5a3a'],[1,'#4a3220']]));g.fillStyle='#1a1010';g.fillRect(-7,34,5,8);g.fillRect(2,34,5,8);
 g.fillStyle='#c89870';g.beginPath();g.arc(0,0,6,0,7);g.fill();g.fillStyle='#8a6448';g.beginPath();g.arc(2,1,5,-.9,1.9);g.fill();
 poly([-6,2,6,2,5,10,0,12,-5,10],'#181010');g.fillStyle=ore>.3?'#ff3020':'#140c0c';g.fillRect(-3.4,-.8,2,1.4);g.fillRect(1.4,-.8,2,1.4);
 g.fillStyle='#5a5a64';g.fillRect(9,14,3,18);g.fillStyle='#8a8a98';g.fillRect(6,10,9,6);g.restore();
 if(ore>.3)glow(x,y,10*s*ore,'rgba(255,40,20,A)',.6*ore);for(let i=0;i<Math.floor(ore*22);i++){const a=i*2.4,r=(3+i*.7)*s*.5;crystal(x+Math.cos(a)*r,y+12*s+Math.sin(a)*r*1.3,2+i%3*1.2)}}
// ===== 보스 변신 템플릿 =====
function BOSS(c){const P=[...Array(50)].map(()=>({a:Math.random()*6.283,r:30+Math.random()*90,s:.5+Math.random()})),DB=[...Array(60)].map(()=>({vx:(Math.random()-.5)*260,vy:-60-Math.random()*200,s:1+Math.random()*2.5})),bg=BGS[c.bg],
 B=(now,p)=>{g.drawImage(bg.c,0,0);bg.d(now,p)};
 return[{d:3800,f(t,u,now){B(now,.3);c.hum(240,150,2.2,0,now);g.drawImage(VIG,0,0);letter(1);say(c.q?`<span class="q">${c.l1}</span>`:c.l1,now)}},
 {d:3400,f(t,u,now){B(now,1);off(()=>c.hum(240,150,2.2,u,now));tint(`rgb(${c.fx})`,u*.7);const j=u*3;g.drawImage(OFF,(Math.random()-.5)*j,(Math.random()-.5)*j);
  for(const q of P){const r=q.r*(1-((u*q.s*1.5+q.a)%1));g.fillStyle=`rgba(${c.fx},.85)`;g.fillRect(240+Math.cos(q.a+u*4)*r,185+Math.sin(q.a+u*4)*r*.8,2,2)}
  glow(240,185,40+u*60,`rgba(${c.fx},A)`,u*.6);grade(`rgb(${c.fx})`,'overlay',u*.25);g.drawImage(VIG,0,0);letter(1);if(Math.random()<u*.35)tone(70+Math.random()*50,.12,'sawtooth',.022);say(c.l2,now)}},
 {d:4200,f(t,u,now){const sh=u<.55?7*(1-u/.55):0;g.save();g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);B(now,1);
  const a=ease(cl((u-.1)/.5,0,1));off(()=>c.mon(240,122+(1-a)*10,1.9,1,u>.5,now));if(a<1)tint('#fff',(1-a)*.9);g.save();g.beginPath();g.rect(0,H-H*a*1.05,W,H);g.clip();g.drawImage(OFF,0,0);g.restore();
  if(a<1)glow(240,H-H*a,120,`rgba(${c.fx},A)`,.6);
  for(const d of DB){const v=u*1.4;if(v>1.2)continue;g.fillStyle=`rgba(${c.fx},.9)`;g.fillRect(240+d.vx*v,170+d.vy*v+260*v*v,d.s,d.s)}
  if(u<.07){g.fillStyle=`rgba(255,255,255,${1-u/.07})`;g.fillRect(-10,-10,W+20,H+20)}g.restore();g.drawImage(VIG,0,0);letter(1);
  if(!this._s){this._s=1;noise(.8,.18,c.nz||800);drone(c.dr||55,2.2,.05);tone(90,1.6,'square',.04,-40,.3)}say(c.l3,now)}},
 {d:3400,f(t,u,now){B(now,.6);grade('#000','source-over',.35);c.mon(240,122,1.9,1,true,now);const a=eo(cl(u*2,0,1));
  g.save();g.globalAlpha=a;g.textAlign='center';g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,196,W,48);g.fillStyle=lg(0,204,0,226,[[0,'#fff4b0'],[1,'#c88a20']]);g.font='bold 24px monospace';g.shadowColor='#000';g.shadowBlur=6;g.fillText(c.mn,240,222);
  g.shadowBlur=0;g.fillStyle='#e8e0d0';g.font='10px monospace';g.fillText(`Lv${c.lv} · ${c.ttl}`,240,237);g.restore();g.drawImage(VIG,0,0);letter(1);
  if(!this._s){this._s=1;[196,147,131,98].forEach((f,i)=>tone(f,.4,'square',.05,0,i*.13))}say('',now)}}]}
const book=()=>{g.fillStyle='#5a2a1a';g.fillRect(-3,-1,6,5);g.fillStyle='#e8dcc0';g.fillRect(-2.6,-.6,5.2,.6)},staff=c=>()=>{g.fillStyle=c||'#4a3018';g.fillRect(-.8,-26,1.6,36)},
 cup=()=>{poly([-2.4,-3,2.4,-3,1,1,-1,1],'#c8a040');g.fillRect(-.4,1,.8,2);glow(0,-3,4,'rgba(120,255,120,A)',.4)},quill=()=>{g.strokeStyle='#f0ece0';g.lineWidth=1.4;g.beginPath();g.moveTo(0,0);g.lineTo(5,-10);g.stroke()};
const BOSSES=[
 {t:'볼크 → 스켈레톤 로드',bg:'crypt',mn:'스켈레톤 로드',lv:15,ttl:'옛 기사단장',fx:'120,255,180',q:1,hum:(x,y,s,k)=>person(x,y,s,{robe:['#3a4a6a','#141c2a'],trim:'#d8b040',w:3,hat:'cap',beard:'#6a5a4a',skin:'#d8a888',rim:'#7affc0',a1:-.6,p1:book,k}),mon:skel,
  l1:'항만장 볼크「배급을 받으러 왔나? 묘지에 가면 빵이 있다고 했지… 너도 그 입 중 하나다.」',l2:'볼크의 몸이 바스러진다…',l3:'그 뒤의 어둠에서 녹슨 갑옷의 기사가 일어선다!'},
 {t:'이졸데 → 다크 위치',bg:'swamp',mn:'다크 위치',lv:29,ttl:'늪의 마녀',fx:'130,255,90',q:1,hum:(x,y,s,k)=>person(x,y,s,{robe:['#3a6a4a','#122a1a'],hat:'veil',hair:'#1a0e14',skin:'#e0c8b0',trim:'#c8e080',a1:-2.3,p1:cup,k,ec:'120,255,90'}),mon:witch,
  l1:'제사장 이졸데「늪의 신께서 신랑을 기다리신다. 도망칠 곳은 없어.」',l2:'이졸데의 몸이 덩굴처럼 비틀리며 부풀어 오른다…',l3:'늪의 마녀가 본모습을 드러냈다!'},
 {t:'익사자들 → 사하긴 프리스트',bg:'temple',mn:'사하긴 프리스트',lv:39,ttl:'바다 밑 신전의 사제',fx:'90,230,220',hum:(x,y,s,k)=>{for(const dx of[-60,0,60])person(x+dx,y+14,s*.8,{robe:['#1a3a4a','#081820'],hair:'#0a1418',skin:'#7a9aa0',a1:-2.9,a2:2.9,k:k*.9,ec:'255,240,120'})},mon:sahu,dr:45,
  l1:'가라앉은 신전. 익사자들이 바다 밑에서 끝없이 기도를 올린다…',l2:'신전의 물이 들끓는다. 기도하던 익사자들의 몸에 비늘이 돋는다…',l3:'익사자들의 기도를 먹고 자란 사하긴 프리스트가 떠올랐다!'},
 {t:'브란 → 오우거 족장',bg:'forest',mn:'오우거 족장',lv:45,ttl:'숲의 신',fx:'200,170,70',q:1,hum:(x,y,s,k)=>person(x,y,s,{robe:['#5a4a2a','#2a2010'],hat:'hood',beard:'#c8c8c0',bl:3,skin:'#c89878',w:1,a1:-.25,p1:staff(),k,ec:'255,210,60'}),mon:ogre,
  l1:'촌장 브란「아이들의 이름은 숲의 신께 맡겼다. 그 덕에 마을은 배가 부르지.」',l2:'브란의 몸이 나무껍질처럼 갈라지며 부풀어 오른다…',l3:'숲의 신이 계약자를 집어삼키고 본모습을 드러냈다!'},
 {t:'세베린 → 리치',bg:'ossuary',mn:'리치',lv:55,ttl:'백 년의 대심문관',fx:'120,150,255',q:1,hum:(x,y,s,k)=>person(x,y,s,{robe:['#e8e0d0','#8a8070'],trim:'#b02a2a',hat:'mitre',skin:'#c8b0a0',a1:-.3,p1:staff('#c8a040'),k,ec:'90,180,255'}),mon:lich,
  l1:'대심문관 세베린「고통은 잊으면 그만이다. 나는 그들을 구원했을 뿐.」',l2:'세베린의 살갗이 재처럼 흩어진다…',l3:'백 년 전에 이미 죽은 대심문관 — 리치가 본모습을 드러냈다!'},
 {t:'왕제 → 파라오 미라',bg:'tomb',mn:'파라오 미라',lv:65,ttl:'엘데라 3세의 동생',fx:'255,200,90',q:1,hum:(x,y,s,k)=>person(x,y,s,{robe:['#c8a040','#5a3a10'],trim:'#2a4aa8',hat:'mask',skin:'#b88a60',a1:-1.1,a2:1.1,k,ec:'255,200,40'}),mon:mummy,
  l1:'황금 가면의 왕제「형님의 영원에 비하면, 이 사막의 꿈은 작은 선물이지.」',l2:'황금 가면에 금이 가고, 모래가 왕제의 몸을 감는다…',l3:'붕대에 감긴 왕의 동생, 파라오 미라가 일어섰다!'},
 {t:'바르토 → 미노타우로스',bg:'cave',mn:'미노타우로스',lv:75,ttl:'검은 광맥의 주인',fx:'150,90,255',q:1,hum:(x,y,s,k)=>barto(x,y,s,k,k*3),mon:mino,nz:700,
  l1:'수석 장인 바르토「주인이시여… 이 눈을, 이 몸을 받으소서!」',l2:'바르토의 두 눈에서 검은 광석이 자라나 온몸을 뒤덮는다…',l3:'미궁의 주인이 계약자를 갑옷처럼 껴입고 일어섰다!'},
 {t:'카시안 → 염마 장군',bg:'crater',mn:'염마 장군',lv:85,ttl:'붉은 달의 집행자',fx:'255,110,40',q:1,hum:(x,y,s,k)=>person(x,y,s,{robe:['#2a3a5a','#0e1424'],trim:'#c8a040',hat:'scribe',hair:'#1a1a1a',skin:'#d8c0a0',a1:-1,p1:quill,k,ec:'255,160,40'}),mon:fgen,nz:500,
  l1:'궁정 서기 카시안「기록은 바뀌지 않습니다. 오늘 밤도, 기록대로.」',l2:'카시안이 붓을 꺾자 석판의 글자들이 불길로 타오른다…',l3:'기록 속에 봉인되어 있던 염마 장군이 서기의 몸을 찢고 나왔다!'},
 {t:'에일린 → 아이스 퀸',bg:'ice',mn:'아이스 퀸',lv:95,ttl:'왕비 에일린',fx:'150,220,255',q:1,hum:(x,y,s,k)=>person(x,y,s,{...QUEEN,a1:-.9,a2:.9,k,ec:'120,230,255'}),mon:iq,nz:3000,dr:110,
  l1:'왕비 에일린「…가지 마. 여기 있으면 아무도 너를 데려가지 못해.」',l2:'왕비의 숨결이 눈보라가 된다…',l3:'백 년의 냉기가 왕비를 감싸고 — 아이스 퀸이 깨어났다!'}];
// ===== 기억 조각 =====
function dream(now,col){grade(col,'soft-light',.4);g.save();g.globalCompositeOperation='screen';g.drawImage(DV,0,0);g.restore();motes(now,'rgba(255,250,230,.45)',22,-1,5);grade('#fff','overlay',Math.random()*.03)}
const MS=(draw,line,tc)=>({d:5800,f(t,u,now){g.save();draw(now,u,t);g.restore();dream(now,tc);g.drawImage(VIG,0,0);letter(1);if(!this._s){this._s=1;chime()}say(line,now)}});
function flower(x,y,r,k,now){if(k<=0)return;glow(x,y,r*1.6,'rgba(160,230,255,A)',.5*k);g.save();g.translate(x,y);g.rotate(now/4000);
 for(let L=0;L<2;L++){const rr=r*(L?.6:1)*k;for(let i=0;i<6;i++){g.save();g.rotate(i*1.047+L*.52);poly([0,0,rr*.32,-rr*.45,0,-rr,-rr*.32,-rr*.45],lg(0,0,0,-rr,[[0,L?'rgba(255,255,255,.95)':'rgba(120,190,240,.85)'],[1,'rgba(230,250,255,.95)']]));g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.6;g.beginPath();g.moveTo(0,0);g.lineTo(0,-rr*.9);g.stroke();g.restore()}}
 g.restore();g.fillStyle='#fff';g.beginPath();g.arc(x,y,r*.08*k+1,0,7);g.fill()}
function frostArm(x,y,a,len,k,dep){if(dep>3||len<4)return;const ex=x+Math.cos(a)*len*k,ey=y+Math.sin(a)*len*k*.7;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();
 for(let j=1;j<=2;j++){const t=j/3,bx=x+(ex-x)*t,by=y+(ey-y)*t;frostArm(bx,by,a+.9,len*.38,k,dep+1);frostArm(bx,by,a-.9,len*.38,k,dep+1)}}
function sigil(x,y,r,k,now){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(200,245,255,.9)';g.lineWidth=1;for(let i=0;i<6;i++){g.save();g.translate(x,y);g.rotate(i*1.047);g.translate(-x,-y);g.beginPath();g.moveTo(x,y);g.lineTo(x+r*k,y);g.stroke();for(let j=1;j<=3;j++){const bx=x+r*k*j/4,l=r*k*.22*(4-j)/3;g.beginPath();g.moveTo(bx,y);g.lineTo(bx+l*.7,y-l);g.moveTo(bx,y);g.lineTo(bx+l*.7,y+l);g.stroke()}g.restore()}g.restore();glow(x,y,r*1.4,'rgba(150,230,255,A)',(.5+.2*Math.sin(now/200))*k)}
const ROOM=BG([[0,'#0a0a1e'],[.7,'#1e1a34'],[1,'#2a2238']],x=>{g.fillStyle='#14101e';g.fillRect(0,206,W,64);g.fillStyle='#241c30';for(let i=0;i<W;i+=30)g.fillRect(i,206,1,64);
 g.fillStyle='#3a2a20';g.fillRect(34,46,84,104);g.fillStyle='#0a1430';g.fillRect(40,52,72,92);g.fillStyle='#3a2a20';g.fillRect(74,52,4,92);g.fillRect(40,96,72,4);
 g.fillStyle='#3a2418';g.fillRect(160,140,12,68);g.fillRect(330,172,8,36);g.fillStyle='#e8e0f0';g.fillRect(170,180,170,12);g.fillStyle='#fff';g.beginPath();g.ellipse(192,178,16,6,0,0,7);g.fill();
 g.fillStyle='#2a1a10';g.fillRect(380,170,60,6);g.fillRect(384,176,4,32);g.fillRect(432,176,4,32)});
const BLANKET=()=>{poly([214,178,342,178,346,198,210,198],lg(0,178,0,198,[[0,'#6a7ac8'],[1,'#2a3a7a']]));g.strokeStyle='rgba(255,255,255,.15)';for(let i=0;i<4;i++){g.beginPath();g.moveTo(230+i*30,180);g.lineTo(226+i*30,196);g.stroke()}};
function winNight(now,a=1){g.save();g.beginPath();g.rect(40,52,72,92);g.clip();glow(92,72,40,'rgba(220,230,255,A)',.5*a);g.fillStyle='#f0f4ff';g.beginPath();g.arc(92,72,8,0,7);g.fill();for(let i=0;i<20;i++){const q=PT[i];g.fillStyle='#fff';g.fillRect(40+q.x*72,52+((q.y*92+now/40*q.v)%92),1,1)}g.restore();g.fillStyle='#3a2a20';g.fillRect(74,52,4,92);g.fillRect(40,96,72,4)}
const GARDEN=BG([[0,'#2a2a5a'],[.6,'#8a7ab8'],[1,'#e8c8d8']],x=>{g.fillStyle='#3a3462';for(const[tx,tw,th]of[[60,30,90],[110,50,60],[350,40,100],[400,30,70]]){g.fillRect(tx,170-th,tw,th);poly([tx-4,170-th,tx+tw+4,170-th,tx+tw/2,150-th],'#2a2452')}g.fillStyle='#ffd890';for(let i=0;i<10;i++)g.fillRect(70+(i*41)%340,110+(i*13)%40,2,3);
 dgrad(x,200,H,[[0,'#e0eaf8'],[1,'#8aa0c8']],10);for(let i=0;i<8;i++){const hx=i*64;g.fillStyle='#1a3a2a';g.beginPath();g.ellipse(hx+20,198,30,12,0,0,7);g.fill();g.fillStyle='#f0f6ff';g.beginPath();g.ellipse(hx+20,190,26,5,0,0,7);g.fill()}});
const STUDY=BG([[0,'#140a06'],[.7,'#2a1a10'],[1,'#3a2414']],x=>{for(const sx of[10,360]){g.fillStyle='#1e120a';g.fillRect(sx,36,110,170);for(let r=0;r<5;r++){g.fillStyle='#3a2414';g.fillRect(sx,66+r*30,110,3);let bx=sx+4;while(bx<sx+104){const w=3+sr()*5;g.fillStyle=['#5a2a2a','#2a3a5a','#4a4a2a','#3a2a4a','#6a5a3a'][Math.floor(sr()*5)];g.fillRect(bx,44+r*30,w,22);bx+=w+1}}}});
const HALL=BG([[0,'#1a0c06'],[.6,'#5a2a12'],[1,'#8a4a1a']],x=>{g.fillStyle='#5a1a14';g.fillRect(170,36,140,110);g.strokeStyle='#d8a830';g.lineWidth=2;g.strokeRect(174,40,132,102);g.fillStyle='#e8b040';g.beginPath();g.arc(240,76,16,0,7);g.fill();
 g.fillStyle='#c87a2a';for(let i=0;i<3;i++){g.beginPath();g.moveTo(178,120+i*7);for(let xx=178;xx<=302;xx+=6)g.lineTo(xx,116+i*7+Math.sin(xx/14+i)*4);g.lineTo(302,140);g.lineTo(178,140);g.fill()}
 for(const px of[60,410]){g.fillStyle='#3a1a0a';g.fillRect(px,20,26,186);g.fillStyle='#6a3a1a';g.fillRect(px,20,4,186)}for(let r=0;r<4;r++)for(let c=0;c<16;c++){g.fillStyle=(r+c)%2?'#5a2a12':'#3a1a0a';g.fillRect(c*30,206+r*16,30,16)}});
const SCRIPT=BG([[0,'#0c0a08'],[.7,'#221a12'],[1,'#30261a']],x=>{g.fillStyle='#1a120c';g.fillRect(20,40,170,130);for(let r=0;r<5;r++)for(let c=0;c<10;c++){g.fillStyle='#d8c8a0';g.beginPath();g.arc(32+c*16,56+r*24,6,0,7);g.fill();g.fillStyle='#8a7a5a';g.beginPath();g.arc(32+c*16,56+r*24,2,0,7);g.fill()}});
const WALLB=BG([[0,'#2a1a4a'],[.5,'#c85a3a'],[1,'#ffc070']],x=>{g.fillStyle='#5a2a3a';g.beginPath();g.moveTo(0,180);for(let xx=0;xx<=W;xx+=20)g.lineTo(xx,165+Math.sin(xx/60)*8);g.lineTo(W,200);g.lineTo(0,200);g.fill();
 g.fillStyle='#3a2a2a';g.fillRect(0,200,W,70);for(let i=0;i<17;i++)g.fillRect(i*30,188,18,14);g.fillStyle='#2a1c1c';for(let r=0;r<4;r++)for(let c=0;c<16;c++)g.fillRect(c*30+(r%2)*15,206+r*16,1,14)});
const CORR=BG([[0,'#020208'],[1,'#0c0c1c']],x=>{poly([0,H,W,H,330,212,150,212],'#0e0e1a');g.fillStyle='#12121e';g.fillRect(150,60,180,152);g.fillStyle='#1a120a';g.fillRect(326,80,70,132);g.fillStyle='#0a0604';g.fillRect(332,86,58,126)});
const SOLD={robe:['#7a2a2a','#3a1010'],trim:'#c8a040',hat:'helm',skin:'#c89870'};
function soldier(x,y,s,a){person(x,y,s,{...SOLD,a1:a});const hx=x+(5-11*Math.sin(a))*s,hy=y+(7+11*Math.cos(a))*s;g.fillStyle='#6a4a2a';g.fillRect(hx-.6*s,hy-30*s,1.2*s,40*s);poly([hx-1.6*s,hy-30*s,hx+1.6*s,hy-30*s,hx,hy-36*s],'#e0e0e8')}
const CONT=[...Array(48)].map((_,i)=>{const a=i/48*6.283;return[240+Math.cos(a)*(120+Math.sin(a*3)*18+Math.cos(a*5)*12),132+Math.sin(a)*(70+Math.cos(a*4)*10)]});
const MAPC=BG([[0,'#d8c090'],[1,'#b89860']],x=>{g.fillStyle='rgba(90,60,30,.25)';for(let i=0;i<300;i++)g.fillRect(sr()*W,sr()*H,2,1);g.beginPath();CONT.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.closePath();g.fillStyle='#c8b080';g.fill();g.strokeStyle='#5a3a1a';g.lineWidth=1.4;g.stroke();
 g.fillStyle='#5a3a1a';for(let i=0;i<14;i++){const mx=170+sr()*140,my=100+sr()*60;poly([mx-4,my,mx+4,my,mx,my-6],'#6a4a2a')}poly([234,128,246,128,246,120,240,114,234,120],'#8a2a2a');
 const gr=g.createRadialGradient(240,135,100,240,135,300);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(60,30,10,.7)');g.fillStyle=gr;g.fillRect(0,0,W,H)});
const CRACK=[...Array(10)].map((_,i)=>{const a=i/10*6.283+.3;let px=240,py=132;const pts=[[px,py]];for(let j=0;j<6;j++){px+=Math.cos(a+(Math.random()-.5))*26;py+=Math.sin(a+(Math.random()-.5))*16;pts.push([px,py])}return pts});
const PAPER=BG([[0,'#e8dcc0'],[1,'#c8b890']],x=>{g.fillStyle='rgba(120,90,50,.18)';for(let i=0;i<400;i++)g.fillRect(sr()*W,sr()*H,3,1);g.strokeStyle='rgba(40,30,20,.25)';g.lineWidth=2;for(let r=0;r<3;r++){g.beginPath();for(let xx=60;xx<420;xx+=8)g.lineTo(xx,50+r*20+Math.sin(xx)*2);g.stroke()}});
const MEMS=[
 ['따뜻한 손',[MS((now,u)=>{g.drawImage(ROOM,0,0);winNight(now);flame(404,160,now,'#ffcc50','#fff4c0','255,150,60',90,.55);kid(230,159,2.2,{sit:1,a1:-.4});person(266,125,2.3,{...QUEEN,a2:1.15+Math.sin(now/400)*.2,smile:1});BLANKET();
   for(let i=0;i<5;i++){const k=((now/2600+i/5)%1);g.globalAlpha=Math.sin(k*3.14);g.fillStyle='#c8f0ff';g.font='10px monospace';g.fillText('♪',260-k*40+Math.sin(k*9+i)*6,118-k*70);g.globalAlpha=1}grade('#ff9a40','overlay',.08)},'…누군가 머리를 빗겨 준다. 차가운 손끝인데 이상하게 따뜻하다.','#ffb070'),
  MS((now,u)=>{zoom(1.5+u*.1,248,145);g.drawImage(ROOM,0,0);flame(404,160,now,'#ffcc50','#fff4c0','255,150,60',90,.55);kid(230,159,2.2,{sit:1,a1:-.4,happy:1});person(266,125,2.3,{...QUEEN,a2:1.15+Math.sin(now/400)*.2,smile:1});
   for(let i=0;i<6;i++){const k=((now/2600+i/6)%1);g.globalAlpha=Math.sin(k*3.14);g.fillStyle='#c8f0ff';g.font='8px monospace';g.fillText('❄',262-k*30,120-k*40);g.globalAlpha=1}},`「${NAME}, 가만히 있어 봐. 엄마가 노래 불러 줄게.」 서리처럼 맑은 목소리가 낮게 흥얼거린다.`,'#ffb070')]],
 ['얼음 꽃',[MS((now,u)=>{g.drawImage(GARDEN,0,0);person(262,145,2.3,{...QUEEN,a1:-1.3,smile:1});kid(215,190,2,{a1:-2.4});flower(298,160,14,eo(cl(u*1.4,0,1)),now);motes(now,'rgba(255,255,255,.9)',60,1,14)},'눈 내리는 성의 정원. 하얀 드레스의 여인이 손바닥을 펴자, 얼음으로 된 꽃이 피어난다.','#a0c0ff'),
  MS((now,u)=>{g.save();zoom(2,300,160);g.drawImage(GARDEN,0,0);g.restore();grade('#1a2a4a','multiply',.5);g.fillStyle='#e8d0c0';g.beginPath();g.ellipse(240,250,70,30,0,0,7);g.fill();g.fillStyle='rgba(120,60,40,.25)';g.beginPath();g.ellipse(250,256,60,20,0,0,7);g.fill();
   flower(240,150,70,1,now);for(let i=0;i<14;i++){const a=now/900+i*.45,r=80+Math.sin(now/500+i)*10;g.fillStyle=`rgba(255,255,255,${.5+.5*Math.sin(now/200+i)})`;g.fillRect(240+Math.cos(a)*r,150+Math.sin(a)*r*.6,2,2)}motes(now,'rgba(255,255,255,.9)',40,1,10)},'「이건 시들지 않는 꽃이야. 영원히 그대로 있지.」 여인은 웃었지만, 어딘가 쓸쓸해 보였다.','#a0c0ff')]],
 ['아버지의 지도',[MS((now,u)=>{g.drawImage(STUDY,0,0);flame(140,148,now,'#ffcc50','#fff4c0','255,150,60',110,.6);person(276,124,2.4,{robe:['#4a2a62','#1a0a28'],trim:'#c8a040',hat:'crown',beard:'#d0d0d8',bl:2,skin:'#d8b090',w:2,a1:.35});kid(250,166,1.8,{sit:1,happy:1,a1:-.6});
   poly([100,178,380,178,384,190,96,190],'#4a2a18');poly([150,177,330,177,342,189,138,189],'#d8c090');g.fillStyle='#2a1608';g.fillRect(96,190,288,22);g.fillStyle='#5a3a20';g.fillRect(96,190,288,2)},'큰 책상 위에 펼쳐진 지도. 왕관을 쓴 남자가 아이를 무릎에 앉히고 대륙을 손가락으로 짚는다.','#ffa860'),
  MS((now,u)=>{g.drawImage(MAPC,0,0);const fx=lerp(160,300,cl(u*1.6,0,1)),fy=132+Math.sin(u*9)*10;g.fillStyle='#d8b090';g.beginPath();g.ellipse(fx,fy,7,5,.4,0,7);g.fill();g.fillRect(fx,fy-4,60,9);
   if(u>.45){const k=cl((u-.45)/.4,0,1);g.strokeStyle='#1a0a04';g.lineWidth=1.6;for(const c of CRACK){g.beginPath();const n=Math.floor(k*(c.length-1))+1;c.slice(0,n).forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.stroke()}grade('#203060','multiply',k*.4)}},'「이 나라는 언젠가 무너진다, 아이야. 모든 것은 끝나지. …아버지는 끝나지 않는 방법을 찾을 거란다.」','#ffa860')]],
 ['황금 가면',[MS((now,u)=>{g.drawImage(HALL,0,0);g.save();g.globalCompositeOperation='lighter';poly([0,0,60,0,240,206,120,206],'rgba(255,210,120,.12)');g.restore();const b=Math.abs(Math.sin(now/250));
   person(285,147-b*4,2.3,{robe:['#c8a040','#5a3a10'],trim:'#2a4aa8',hat:'mask',skin:'#b88a60',a1:-2.5+Math.sin(now/250)*.2,a2:2.5-Math.sin(now/250)*.2});kid(200,192-Math.abs(Math.sin(now/200))*6,2,{happy:1,a1:-2.6,a2:2.6});
   for(let i=0;i<6;i++){const a=now/600+i,sx=200+Math.cos(a)*30,sy=160+Math.sin(a*1.3)*20;g.fillStyle='#fff0a0';g.fillRect(sx-2,sy,5,1);g.fillRect(sx,sy-2,1,5)}},'황금 가면을 쓴 사내가 「어흥」 하며 달려든다. 아이가 꺄르르 웃는다.','#ffc070'),
  MS((now,u)=>{g.drawImage(HALL,0,0);grade('#000','source-over',.3);person(240,142,7.5+u*.4,{robe:['#c8a040','#5a3a10'],trim:'#2a4aa8',hat:'mask',skin:'#b88a60',a1:-.2,a2:.2});glow(240,130,80,'rgba(255,200,90,A)',.25)},'「숙부는 사막 너머 보물 이야기를 해 주마. 형님께는 비밀이다.」 가면 너머 눈이 다정하다.','#ffc070')]],
 ['이름 쓰기',[MS((now,u)=>{g.drawImage(SCRIPT,0,0);flame(400,164,now,'#ffcc50','#fff4c0','255,150,60',100,.6);kid(240,150,1.9,{sit:1,a1:-1.2});person(290,122,2.3,{robe:['#2a3a5a','#0e1424'],trim:'#c8a040',hat:'scribe',hair:'#1a1a1a',skin:'#e0c8a8',a2:.9+Math.sin(now/300)*.08,smile:1});
   poly([140,178,400,178,404,190,136,190],'#3a2414');g.fillStyle='#e8dcc0';g.fillRect(205,180,80,7);g.fillStyle='#1a1208';g.fillRect(136,190,268,22)},'서기실의 먹 냄새. 젊은 서기가 아이의 손을 잡고 붓을 움직인다.','#ffb878'),
  MS((now,u)=>{g.drawImage(PAPER,0,0);const k=cl(u*1.6,0,1);g.save();g.beginPath();g.rect(0,0,120+k*260,H);g.clip();g.font='bold 72px serif';g.textAlign='center';g.fillStyle='#1a1410';g.fillText(nm(),240,170);g.restore();
   const bx=120+k*260,by=150+Math.sin(u*20)*10;if(k<1){g.save();g.translate(bx,by);g.rotate(.5);g.fillStyle='#4a2a18';g.fillRect(-2,-60,4,52);poly([-3,-8,3,-8,0,6],'#111');g.restore()}else glow(240,150,100,'rgba(255,220,140,A)',.3)},`「자, 이렇게. 「${NAME}」. 기록에 남는 이름은 영원히 사라지지 않습니다, 전하.」 젊은 카시안의 목소리다.`,'#ffb878')]],
 ['성벽의 병사들',[MS((now,u)=>{g.drawImage(WALLB,0,0);for(const px of[30,450]){g.fillStyle='#3a2a1a';g.fillRect(px,60,3,130);g.fillStyle='#a02a2a';g.beginPath();g.moveTo(px+3,64);for(let i=0;i<=8;i++)g.lineTo(px+3+i*5,64+Math.sin(now/200+i*.8)*3);for(let i=8;i>=0;i--)g.lineTo(px+3+i*5,90+Math.sin(now/200+i*.8)*3);g.fill()}
   const sa=lerp(-.2,-2.9,ease(cl(u*2,0,1)));for(const sx of[70,110,150])soldier(sx,154,1.9,sa);kid(240,121,1.9,{happy:1,a1:-2.6,a2:2.6});person(240,140,2.5,{...SOLD,w:3,a1:-2.2,a2:2.2});person(350,151,2.2,{robe:['#6a5a4a','#2a2018'],hat:'cloth',skin:'#d8a888',smile:1})},'성벽 위, 덩치 큰 백인대장이 아이를 목말 태운다. 병사들이 창을 높이 들어 경례한다.','#ffb060'),
  MS((now,u)=>{zoom(1.7,300,130);g.drawImage(WALLB,0,0);kid(240,121,1.9,{happy:1,a1:-2.6,a2:-1.2});person(240,140,2.5,{...SOLD,w:3,a1:-2.2,a2:2.2});person(350,151,2.2,{robe:['#6a5a4a','#2a2018'],hat:'cloth',skin:'#d8a888',smile:1,wink:u>.3,a2:2.4});
   const cx=338,cy=118;g.fillStyle='#e84a8a';g.beginPath();g.arc(cx,cy,3,0,7);g.fill();g.fillStyle='#fff';g.fillRect(cx-1,cy-1,1,1);glow(cx,cy,10,'rgba(255,200,230,A)',.5)},'병참장교 헬가가 몰래 사탕을 쥐여 주며 눈을 찡긋한다. 「왕비님께는 비밀입니다, 전하.」','#ffb060')]],
 ['잠들지 않는 왕',[MS((now,u)=>{g.drawImage(CORR,0,0);g.save();g.globalCompositeOperation='lighter';poly([332,86,342,86,342,212,120,270,60,270],'rgba(255,190,100,.22)');g.restore();
   poly([326,86,326,212,150,212,150,130],'rgba(255,190,100,.16)');off(()=>{king(250,170,2.3,{lift:0});person(205,172,2.2,{...QUEEN,a1:-1.2})});tint('#000',1);g.globalAlpha=.6;g.drawImage(OFF,30,-40,W*.85,H*.85);g.globalAlpha=1;
   kid(300,206,1.6,{robe:['#2a2a3a','#0a0a14']});glow(332,150,70,'rgba(255,170,80,A)',.3)},'한밤중, 아버지의 방에서 낮은 목소리들이 새어 나온다. 「…백성 전부를. 그리고 가장 귀한 것 하나를.」','#6080c0'),
  MS((now,u)=>{dgrad(g,0,H,[[0,'#3a2a1a'],[1,'#8a5a2a']],12);off(()=>{king(300,60,4.4,{lift:0});person(150,90+Math.sin(now/60)*1,3.6,{...QUEEN})});tint('#000',1);g.globalAlpha=.75;g.drawImage(OFF,0,0);g.globalAlpha=1;grade('#203060','multiply',.35)},'어머니의 목소리가 떨린다. 「그 아이만은 안 돼요.」 문틈 너머, 아버지는 대답하지 않았다.','#6080c0')]],
 ['흑일 전야',[MS((now,u)=>{g.drawImage(ROOM,0,0);winNight(now,1.4);kid(194,176,2,{rot:-1.57,sleep:1});BLANKET();person(222,144,2.3,{...QUEEN,rot:-.55,a2:.8});
   const k=cl((u-.3)/.5,0,1);if(k>0)sigil(196,170,10,k,now);grade('#3050c0','multiply',.35)},'어머니가 잠든 척하는 아이의 목덜미에 입을 맞춘다. 입술이 닿은 자리가 얼음처럼 차갑다.','#6a90e0'),
  MS((now,u)=>{g.fillStyle='#ecc8a4';g.fillRect(0,0,W,H);g.fillStyle='rgba(120,60,40,.25)';g.beginPath();g.ellipse(360,140,200,160,0,0,7);g.fill();g.fillStyle='#4a2a18';g.beginPath();g.ellipse(240,-40,300,90,0,0,7);g.fill();
   sigil(240,150,70,eo(cl(u*1.3,0,1)),now);motes(now,'rgba(220,245,255,.9)',40,-1,8);grade('#2040a0','soft-light',.5)},'「무슨 일이 있어도 너는 살아남아야 해. 시간이 너를 찾지 못하게… 엄마가 숨겨 줄게.」','#6a90e0')]]];
// ===== 기억 9: 검은 해 =====
seed=11;const CITY=[0,1,2].map(l=>mkc(W+200,H,x=>{const col=['#4a1424','#33101e','#1e0a14'][l],base=[170,186,200][l];x.fillStyle=col;let px=0;while(px<W+200){const w=6+sr()*18,h=10+sr()*(30+l*12);x.fillRect(px,base-h,w,H);if(sr()<.3)x.fillRect(px+w/2-1,base-h-8-sr()*10,2,12);if(l===2&&sr()<.25){x.fillStyle='#ff9a40';x.fillRect(px+2,base-h+4,1,1);x.fillStyle=col}px+=w+sr()*3}}));
const SKY1=BG([[0,'#12040e'],[.35,'#4a0a1c'],[.65,'#a41e1a'],[.85,'#e8602a'],[1,'#ffb050']]),SKYI=BG([[0,'#0e1a34'],[.5,'#3a6a9a'],[1,'#c8e8f8']]);
const ZIG=mkc(W+120,H,x=>{for(let i=0;i<7;i++){const w=210-i*24,y=226-i*14,cx=372;x.fillStyle='#2a0c10';x.fillRect(cx-w/2,y,w,16);x.fillStyle='#5a1a18';x.fillRect(cx-w/2,y,w,2);x.fillStyle='#160608';x.fillRect(cx+w/2-6,y,6,16)}x.fillStyle='#3a1010';x.fillRect(320,112,104,20);x.fillStyle='#8a2a20';x.fillRect(320,112,104,2)});
function ash(now){motes(now,'rgba(255,170,120,.7)',90,1,10)}
function blackSun(x,y,r,now,a=1){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<24;i++){const an=i/24*6.283+now/4000,l=r*(1.5+.35*Math.sin(now/300+i*1.7));g.strokeStyle=`rgba(255,${120+i%3*40},40,${.12*a})`;g.lineWidth=2;g.beginPath();g.moveTo(x+Math.cos(an)*r,y+Math.sin(an)*r);g.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);g.stroke()}g.restore();
 glow(x,y,r*2.6,'rgba(255,90,30,A)',.55*a);glow(x,y,r*1.4,'rgba(255,200,90,A)',.7*a);g.fillStyle='#050106';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(255,230,160,.9)';g.lineWidth=1;g.beginPath();g.arc(x,y,r+.5,0,7);g.stroke()}
const PROC=[...Array(40)].map((_,i)=>({x:-40-i*16-Math.random()*6,s:.9+Math.random()*.25,t:i%5===0,p:Math.random()*9})),FROST=[...Array(14)].map((_,i)=>({a:i/14*6.283+Math.random()*.2,l:50+Math.random()*90}));
const ALT=(hit)=>{g.fillStyle=hit?'#2a4a6a':'#200810';g.fillRect(0,170,W,100);poly([150,150,330,150,336,164,144,164],hit?'#c8e4f4':lg(0,150,0,164,[[0,'#d8d0c0'],[1,'#7a7068']]))};
const SUN=[
 {d:5200,f(t,u,now){const cam=ease(u)*60;g.drawImage(SKY1,0,0);blackSun(300-cam*.2,72-ease(cl(u*1.2,0,1))*26,26,now);[0,1,2].forEach(l=>g.drawImage(CITY[l],-cam*(.2+l*.25),0));g.save();g.translate(-cam,0);g.drawImage(ZIG,0,0);
  for(const tx of[300,444])figure(tx,118,1,'#1a0608',true,now/1000+tx);g.fillStyle='#14040a';g.fillRect(-20,226,W+120,60);for(const p of PROC){const x=p.x+u*260;if(x<-20||x>300)continue;figure(x,236+Math.sin(now/220+p.p)*.6,p.s,'#0a0206',p.t,now/1000+p.p)}g.restore();
  ash(now);grade('#ff4020','overlay',.12);g.drawImage(VIG,0,0);letter(1);say('하늘에 검은 해가 걸린다. 끝없는 행렬, 높은 제단. 아이는 울지 않는다. 아버지가 보고 있으니까.',now)}},
 {d:5200,f(t,u,now){g.save();zoom(1+ease(u)*.08,W/2,H/2);g.drawImage(SKY1,0,-60,W,H+60);blackSun(330,58,40,now);ALT(0);
  for(const tx of[110,370])flame(tx,121,now,'#ffcc50','#fff4c0','255,130,40',70,.5);child(190,148,2.2,.35+.25*Math.sin(now/240));king(286,104,2.7,{lift:ease(cl(u*1.3,0,1))});g.restore();ash(now);grade('#ff5020','overlay',.15);g.drawImage(VIG,0,0);letter(1);say('<span class="q">「마지막 하나가 모자라는구나.」</span>',now)}},
 {d:4600,f(t,u,now){const hit=u>.16,v=hit?(u-.16)/.84:0,sh=hit&&v<.25?(1-v*4)*5:0;g.save();g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);g.drawImage(SKY1,0,-60,W,H+60);if(hit){grade('#40c8ff','color',cl(v*1.8,0,.85));grade('#d8f4ff','soft-light',cl(v,0,.6))}ALT(hit);
  child(190,148,2.2,hit?1:.6);king(286+(hit?ease(cl(v*3,0,1))*14:0),104,2.7,{lift:hit?.2:1-ease(u/.16)*.8,rim:hit?'#a8e8ff':'#ff8a30',frost:hit?cl(v*1.5,0,.5):0});
  if(!hit){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(300,110);g.lineTo(lerp(300,196,u/.16),lerp(110,146,u/.16));g.stroke();g.restore()}
  else{g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(200,245,255,.85)';g.lineWidth=1;const k=eo(cl(v*1.4,0,1));for(const f of FROST)frostArm(178,144,f.a,f.l,k,0);g.restore();glow(178,144,40+v*180,'rgba(180,240,255,A)',.8*(1-v*.5));if(v<.1){g.fillStyle=`rgba(255,255,255,${1-v/.1})`;g.fillRect(0,0,W,H)}
   for(let i=0;i<60;i++){const a=i*2.39996,r=(v*260+i*3)%260;g.fillStyle='rgba(230,250,255,.9)';g.fillRect(178+Math.cos(a)*r,144+Math.sin(a)*r*.6,2,2)}}
  g.restore();g.drawImage(VIG,0,0);letter(1);if(hit&&!this._s){this._s=1;noise(.9,.16,3000);tone(1800,1,'triangle',.05,-1400);tone(2600,1.6,'sine',.03,-900,.1);tone(130,2,'sine',.08)}say(hit?'칼날이 내려오는 순간 — 목덜미에서 하얀 서리가 터져 나와 온몸을 덮는다.':'',now)}},
 {d:6400,f(t,u,now){g.drawImage(SKYI,0,0);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){g.strokeStyle=`rgba(${120+i*30},255,${200+i*10},.12)`;g.lineWidth=8;g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,40+i*10+Math.sin(x/50+now/700+i)*10);g.stroke()}g.restore();
  g.fillStyle='#8ab0cc';g.fillRect(0,170,W,100);poly([150,150,330,150,336,164,144,164],'#e8f6ff');poly([140,130,240,128,250,164,132,164],'rgba(235,250,255,.7)');child(190,148,2.2,.8);king(300,104,2.7,{lift:.2,rim:'#c8f0ff',frost:.75});
  const qx=lerp(-40,120,eo(cl(u*1.6,0,1)));queen(qx,118,2.1,u<.62?now/90:0);motes(now,'rgba(255,255,255,.85)',70,1,16);
  if(u<.4){g.save();g.globalAlpha=1-u/.4;g.fillStyle='#fff';g.font='bold 16px monospace';g.shadowColor='#4af';g.shadowBlur=6;g.fillText('「안 돼──!」',Math.max(30,qx-10),70);g.restore()}
  g.drawImage(VIG,0,0);g.fillStyle=`rgba(0,0,0,${cl((u-.85)/.15,0,1)})`;g.fillRect(0,0,W,H);letter(1);if(!this._s){this._s=1;drone(220,4,.02);tone(330,4,'sine',.02,0,.4)}
  say(u<.35?'멀리서 어머니의 비명이 들린다.':'…각인은 제물의 표식이 아니었다. 제물이 되지 않도록, 어머니가 새긴 서리의 봉인이었다.',now)}}];
// ===== 프롤로그 =====
const SKYS=BG([[0,'#02040a'],[.6,'#0a1424'],[1,'#14243a']]),SKYD=BG([[0,'#2a2a5a'],[.45,'#d87a8a'],[.62,'#ffc890'],[.64,'#3a6a8a'],[.78,'#6a9ab0'],[.8,'#e8d0a0'],[1,'#c8a878']],x=>{g.fillStyle='rgba(60,40,20,.25)';for(let i=0;i<200;i++)g.fillRect(sr()*W,218+sr()*52,2,1);g.fillStyle='#5a3a20';g.fillRect(320,222,40,4);g.fillRect(100,230,30,3);poly([380,226,396,222,398,226],'#4a2a14')});
function wave(now,y0,amp,col,spd,ph){g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=6)g.lineTo(x,y0+Math.sin(x/40+now/1000*spd+ph)*amp+Math.sin(x/17+now/600+ph)*amp*.3);g.lineTo(W,H);g.fill()}
function ship(x,y,s,t,br=0){g.save();g.translate(x,y);g.rotate(t);g.scale(s,s);poly([-22,0,22,0,16,10,-16,10],lg(0,0,0,10,[[0,'#5a3a20'],[1,'#1a0e06']]));g.fillStyle='#3a2414';g.fillRect(-1,-30+br*14,2,30-br*14);if(!br)poly([1,-28,16,-20,14,-4,1,-6],'#d8d0c0');else poly([1,-14,12,-8,4,-2],'#a89888');g.fillRect(-14,-16,2,16);poly([-12,-15,-4,-10,-12,-4],'#c8c0b0');g.restore()}
const HERO={robe:['#6a5a4a','#2a2018'],hair:'#5a3a24',skin:'#d8b090'};
const PRO=[
 {d:5000,f(t,u,now){g.drawImage(SKYS,0,0);const lt=(now%2600)<140;if(lt){grade('#c8d8ff','screen',.6);g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(320,20);g.lineTo(300,60);g.lineTo(318,70);g.lineTo(290,120);g.stroke()}
  wave(now,150,8,'#0a1a2a',1.5,0);ship(240+u*20,150+u*30,2,.25+u*.6,u>.4?1:0);wave(now,168,10,'#0c2034',2,1);wave(now,190,12,'#10263e',2.6,2);
  g.strokeStyle='rgba(180,200,230,.35)';g.lineWidth=1;for(let i=0;i<80;i++){const q=PT[i],x=(q.x*W+now/4)%W,y=(q.y*H+now/2*q.v)%H;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+12);g.stroke()}
  g.drawImage(VIG,0,0);letter(1);if(!this._s){this._s=1;noise(4,.06,500)}if(lt&&Math.random()<.2)noise(.6,.12,2000);say('',now)}},
 {d:5600,f(t,u,now){g.drawImage(SKYD,0,0);glow(240,168,80,'rgba(255,210,140,A)',.5);g.fillStyle='#ffe8b0';g.beginPath();g.arc(240,172,14,3.14,6.29);g.fill();for(let i=0;i<20;i++){g.fillStyle='rgba(255,240,200,.7)';g.fillRect(160+((i*37+now/30)%160),176+(i%6)*4,4,1)}
  const fx=lerp(60,170,(Math.sin(now/1200)+1)/2);poly([0,214,fx,212,fx+10,220,0,222],'rgba(255,255,255,.55)');person(250,214,1.9,{...HERO,rot:-1.57});
  for(let i=0;i<3;i++){const bx=(i*140+now/40)%W,by=60+i*14;g.strokeStyle='#2a1a2a';g.lineWidth=1;g.beginPath();g.moveTo(bx-4,by);g.lineTo(bx,by+2+Math.sin(now/200+i));g.lineTo(bx+4,by);g.stroke()}
  g.drawImage(VIG,0,0);letter(1);if(!this._s){this._s=1;noise(3,.03,400)}say('…파도 소리. 입안 가득 짠물 맛이 난다.',now)}},
 {d:5800,f(t,u,now){g.drawImage(SKYD,0,0);g.fillStyle='#ffe8b0';g.beginPath();g.arc(240,172,14,3.14,6.29);g.fill();const r=ease(cl(u*1.6,0,1));person(250,214-r*68,1.9,{...HERO,rot:-1.57*(1-r),a1:-.3,a2:.3});
  glow(250-1.9*2,214-r*68+1.9*4,14,'rgba(255,120,60,A)',.4+.3*Math.sin(now/150));g.drawImage(VIG,0,0);letter(1);say('눈을 뜨니 낯선 해안이다. 이름도, 여기까지 온 이유도 떠오르지 않는다. 다만 목덜미가 불에 덴 것처럼 욱신거린다.',now)}},
 {d:5600,f(t,u,now){g.drawImage(SKYD,0,0);grade('#401830','multiply',.35);g.fillStyle='#2a2040';g.beginPath();g.moveTo(300,176);for(let x=300;x<=W;x+=10)g.lineTo(x,168-Math.sin((x-300)/40)*8);g.lineTo(W,180);g.lineTo(300,180);g.fill();
  for(let i=0;i<7;i++){const lx=330+i*20,ly=164-(i%3)*4;g.fillStyle='#ffd890';g.fillRect(lx,ly,2,2);glow(lx,ly,8,'rgba(255,200,120,A)',.5+.3*Math.sin(now/300+i))}person(140,180,1.6,{...HERO,a1:-.2,a2:.2});
  const a=cl((u-.4)/.3,0,1);g.save();g.globalAlpha=a;g.textAlign='center';g.font='bold 20px monospace';g.fillStyle='#ffe8a0';g.shadowColor='#000';g.shadowBlur=6;g.fillText('하젤 항',390,130);g.restore();g.drawImage(VIG,0,0);letter(1);
  say('멀리 항구의 불빛이 보인다. <b>하젤 항</b>… 누군가에게 이곳이 어디인지 물어봐야겠다.',now)}}];
// ===== 석판 =====
const LINE='마지막 하나 — 짐의 피를 이은 아이';
const SLAB=mkc(W,H,x=>{dgrad(x,0,H,[[0,'#0c0406'],[.7,'#2a0a06'],[1,'#5a1a08']],10);seed=3;x.fillStyle='#2e2420';x.fillRect(110,30,260,200);const img=x.getImageData(110,30,260,200),d=img.data;for(let i=0;i<d.length;i+=4){const n=(sr()-.5)*28;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(img,110,30);
 x.fillStyle='#4a3a32';x.fillRect(110,30,260,3);x.fillStyle='#161010';x.fillRect(110,227,260,3);x.fillRect(367,30,3,200);for(let r=0;r<8;r++){let px=130;while(px<340){const w=6+sr()*10;x.fillStyle='#1a1210';x.fillRect(px,50+r*16,w,3);x.fillStyle='#3e322c';x.fillRect(px,53+r*16,w,1);px+=w+3+sr()*4}}});
const MOTE=[...Array(50)].map(()=>({a:Math.random()*6.283,r:80+Math.random()*120}));
function embers(now){for(let i=0;i<60;i++){const q=PT[i],y=H-((now/1000*(10+q.v*20)+q.p*40)%H),x=q.x*W+Math.sin(now/600+q.p)*8;g.fillStyle='rgba(255,150,40,.8)';g.fillRect(x,y,1,2)}}
function burnText(txt,x,y,size,n,now){g.save();g.font=`bold ${size}px monospace`;g.textAlign='center';const s=txt.slice(0,n);g.globalCompositeOperation='lighter';g.shadowColor='rgba(255,80,40,1)';g.shadowBlur=10+Math.sin(now/120)*3;g.fillStyle='rgba(255,80,40,.9)';g.fillText(s,x,y);g.shadowBlur=0;g.fillStyle='rgba(255,230,180,.7)';g.fillText(s,x,y);g.restore()}
const SLABS=[
 {d:4400,f(t,u,now){g.save();zoom(1+u*.05,W/2,H/2);g.drawImage(SLAB,0,0);glow(240,280,240,'rgba(255,90,20,A)',.4+.1*Math.sin(now/300));burnText(LINE,240,196,13,Math.floor(cl(u*1.5,0,1)*LINE.length),now);g.restore();embers(now);g.drawImage(VIG,0,0);letter(1);say('<span class="q">궁정 서기 카시안「읽어 드리지요. 마지막 줄을.」</span>',now)}},
 {d:5600,f(t,u,now){g.drawImage(SLAB,0,0);glow(240,280,240,'rgba(255,90,20,A)',.35*(1-u*.6));burnText(LINE,240,196,13,LINE.length,now);const a=eo(cl((u-.1)/.6,0,1));grade('#40a0ff','overlay',a*.25);
  for(const m of MOTE){const r=m.r*(1-a),x=240+Math.cos(m.a+now/1500)*r,y=118+Math.sin(m.a+now/1500)*r*.55;g.fillStyle=`rgba(210,245,255,${.4+.6*a})`;g.fillRect(x,y,1.5,1.5)}
  if(a>.05){glow(240,112,90*a,'rgba(150,220,255,A)',.6*a);g.save();g.globalAlpha=a;g.font='bold 40px monospace';g.textAlign='center';g.shadowColor='#8adfff';g.shadowBlur=18;g.fillStyle='#e8f8ff';g.fillText(nm(),240,128);g.restore()}
  if(u>.12&&!this._s){this._s=1;[523,659,784,1047,1319].forEach((f,i)=>tone(f,.7,'triangle',.035,0,i*.16))}embers(now);g.drawImage(VIG,0,0);letter(1);say(u<.15?'':`이름을 듣는 순간 목덜미의 각인이 불타듯 뜨거워졌다. — ${NAME}.`,now)}}];
// ===== 폭풍 해금 =====
const SEA=BG([[0,'#1a1a2a'],[.55,'#3a3a4a'],[.56,'#1a2a3a'],[1,'#0a1420']]),SKYB=BG([[0,'#3a7ac8'],[.45,'#a8d8f8'],[.55,'#ffe8b0'],[.56,'#2a6a9a'],[1,'#0e3a5a']]);
const CL=[...Array(80)].map(()=>({x:Math.random()*W,y:20+Math.random()*140,r:20+Math.random()*40,c:Math.random()}));
function clouds(now,split){for(const q of CL){const dx=(q.x<240?-1:1)*split*320+Math.sin(now/1500+q.r)*6;g.fillStyle=`rgb(${20+q.c*30|0},${20+q.c*30|0},${32+q.c*34|0})`;g.beginPath();g.arc(q.x+dx,q.y+Math.sin(now/900+q.x)*3,q.r,0,7);g.fill()}}
const ISL=[[60,80,26],[180,40,14],[300,100,32],[430,60,20]];
const STORM=[
 {d:4400,f(t,u,now){g.drawImage(SEA,0,0);clouds(now,0);if((now%1900)<120){grade('#c8d8ff','screen',.5);g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(150,40);g.lineTo(140,90);g.lineTo(155,95);g.lineTo(140,150);g.stroke()}
  wave(now,170,4,'#0e1c2a',1,0);ship(240,206+Math.sin(now/400)*2,1.4,Math.sin(now/500)*.12);wave(now,214,4,'#0a1622',1.4,1);g.drawImage(VIG,0,0);letter(1);if(!this._s){this._s=1;noise(4,.05,400)}say('폭풍이 앞을 가로막는다…',now)}},
 {d:4800,f(t,u,now){const k=ease(cl((u-.15)/.7,0,1));g.drawImage(SKYB,0,0);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=-1.57+(i-4)*.18+Math.sin(now/2000)*.05;poly([240,150,240+Math.cos(a-.04)*400,150+Math.sin(a-.04)*400,240+Math.cos(a+.04)*400,150+Math.sin(a+.04)*400],`rgba(255,230,160,${.12*k})`)}g.restore();
  glow(240,150,200*k,'rgba(255,230,160,A)',.6*k);clouds(now,k);ship(240,206+Math.sin(now/400)*2,1.4,Math.sin(now/500)*.08);if(u>.15&&u<.2){g.fillStyle=`rgba(255,255,255,${1-(u-.15)/.05})`;g.fillRect(0,0,W,H)}
  g.drawImage(VIG,0,0);letter(1);if(u>.15&&!this._s){this._s=1;[392,523,659,784].forEach((f,i)=>tone(f,1.2,'triangle',.035,0,i*.12));noise(1.5,.08,2500)}say('<span class="q">폭풍 장벽이 걷혔다!</span>',now)}},
 {d:5200,f(t,u,now){g.drawImage(SKYB,0,0);const a=ease(cl(u*1.5,0,1));for(const[ix,iw,ih]of ISL){g.globalAlpha=a;g.fillStyle='#2a4a3a';g.beginPath();g.ellipse(ix,151,iw/2,ih,0,3.14,6.29);g.fill();g.fillStyle='#ffe8a0';g.fillRect(ix-iw/2+4,150-ih*.6,iw*.2,1);g.fillStyle='#1a3a2a';for(let k=0;k<3;k++)g.fillRect(ix-6+k*6,151-ih-4,2,6);g.globalAlpha=1}
  for(let i=0;i<24;i++){g.fillStyle='rgba(255,250,220,.8)';g.fillRect((i*53+now/20)%W,158+(i%8)*12,5,1)}for(let i=0;i<4;i++){const bx=100+i*30+u*80,by=80+i*6;g.strokeStyle='#1a2a3a';g.beginPath();g.moveTo(bx-4,by);g.lineTo(bx,by+2+Math.sin(now/150+i));g.lineTo(bx+4,by);g.stroke()}
  ship(240,206+Math.sin(now/400)*2,1.4,Math.sin(now/500)*.06);g.drawImage(VIG,0,0);letter(1);say('짙은 폭풍에 갇혀 있던 섬들이 모습을 드러냈다.',now)}}];

// ===== 재생기 =====
const SC={pro:()=>PRO,slab:()=>SLABS,storm:()=>STORM};
MEMS.forEach((m,i)=>SC['mem'+i]=()=>m[1]);SC.mem8=()=>SUN;
const CARD={};MEMS.forEach((m,i)=>CARD['mem'+i]=[`기억 조각 ${i+1}`,m[0]]);CARD.mem8=['기억 조각 9','검은 해'];
BOSSES.forEach((b,i)=>SC['boss'+i]=()=>BOSS(b));
let S=null,key='',shot=0,t0=0,on=false,endCb=null,raf=0;
function card(t){const c=CARD[key];if(!c||shot||t>2800)return;const a=Math.min(t/500,1,(2800-t)/500);g.save();g.globalAlpha=a;g.textAlign='center';g.fillStyle='rgba(0,0,0,.45)';g.fillRect(140,44,200,46);g.fillStyle='#ffd84a';g.font='10px monospace';g.fillText(c[0],240,62);g.fillStyle='#fff';g.font='bold 16px monospace';g.shadowColor='#000';g.shadowBlur=4;g.fillText(c[1],240,82);g.restore()}
function finish(){if(!on)return;on=false;cancelAnimationFrame(raf);root.style.display='none';sub.innerHTML='';subT='';const f=endCb;endCb=null;try{f&&f()}catch(e){console.error(e)}}
function adv(){if(!on)return;if(shot<S.length-1){shot++;t0=performance.now();subT='';sub.innerHTML=''}else finish()}
function loop(now){if(!on)return;const s=S[shot],t=now-t0,u=cl(t/s.d,0,1);g.save();g.clearRect(0,0,W,H);try{s.f.call(s,t,u,now)}catch(e){console.error(e)}g.restore();card(t);
 if(t>s.d+500){if(shot<S.length-1){shot++;t0=now;subT='';sub.innerHTML=''}else if(t>s.d+1800){finish();return}}raf=requestAnimationFrame(loop)}
root.addEventListener('click',e=>{if(e.target.id==='cssk')finish();else adv()});
addEventListener('keydown',e=>{if(!on)return;e.stopImmediatePropagation();e.preventDefault();if(e.code==='Escape')finish();else if(e.code==='Space'||e.code==='Enter'||e.code==='KeyZ')adv()},true);
addEventListener('keyup',e=>{if(on)e.stopImmediatePropagation()},true);
window.CS={has:k=>!!SC[k],get playing(){return on},set name(v){NM=v||'아이'},
 play(k,cb){if(!SC[k]){cb&&cb();return}if(on)finish();key=k;S=SC[k]();S.forEach(s=>delete s._s);shot=0;subT='';sub.innerHTML='';endCb=cb;on=true;root.style.display='flex';t0=performance.now();raf=requestAnimationFrame(loop)}};
})();
