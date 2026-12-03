// 전투 효과음: 스킬 연출(skill_fx*.js 모티브 40종) × 속성 질감(29팔레트) + 상태이상·능력변화·부활·쓰러짐·보스 충전.
// 스킬 데이터(235종)는 건드리지 않고 연출 모티브를 감싸서 소리를 붙인다. 소리는 audio.js의 WebAudio 합성(파일 0KB).
// 다중 타격은 K.n(몇 번째 타)에 따라 음정이 올라가고, 재생마다 ±5% 음정이 흔들려 단조롭지 않다.
(()=>{
if(!window.SKFX||!window.SND||!SND.kit)return;
const M=SKFX.M,R=Math.random;
// ---- 모티브별 소리: (k=소리키트, K=연출정보, T=음정배율, G=범위공격 감쇠) ----
// k.tn(주파수,길이,{type,v,to,dl,ech}) 톤 / k.nz(길이,{v,ft,ff,ff2,q,dl}) 노이즈 / k.arp(음목록,간격,{...})
const boom=(k,T,dl=0,s=1)=>{k.tn(85*T,.5*s,{type:'sine',v:.55,to:26,dl});k.tn(48*T,.5*s,{type:'sine',v:.4,to:24,dl});k.nz(.45*s,{v:.62,ff:2800,ff2:90,dl});k.nz(.3*s,{v:.25,ft:'bandpass',ff:500,ff2:180,dl:dl+.08});k.nz(.05,{v:.4,ft:'bandpass',ff:3000,ff2:900,dl});k.duck(.4,.3+.3*s,dl)};
const thump=(k,T,dl=0,w=1)=>{k.tn(130*T,.16,{type:'sine',v:.32*w,to:42,dl});k.tn(60*T,.2,{type:'sine',v:.25*w,to:34,dl});k.nz(.1,{v:.45*w,ff:2000,ff2:220,dl});k.duck(.72,.18,dl)};
const swish=(k,T,dl=0,a=500,b=3000)=>k.nz(.16,{v:.2,ft:'bandpass',ff:a*T,ff2:b*T,q:1.2,dl});
const SF={
 burst:(k,K,T)=>{k.tn(900*T,.09,{type:'triangle',v:.07,to:280});k.nz(.1,{v:.22,ff:3200,ff2:500})},
 tackle:(k,K,T)=>{swish(k,T,0,300,1200);thump(k,T,.12)},
 slash:(k,K,T)=>{k.nz(.16,{v:.28,ft:'bandpass',ff:800*T,ff2:5200*T,q:1.5,dl:.06});k.tn(2600*T,.24,{type:'sine',v:.03,to:3400*T,dl:.1,ech:1})},
 claw:(k,K,T)=>{for(let i=0;i<3;i++)k.nz(.08,{v:.24,ft:'bandpass',ff:(2600+i*450)*T,ff2:1100,q:2,dl:.1+i*.055})},
 bite:(k,K,T)=>{[.12,.2].forEach((d,i)=>{k.nz(.05,{v:.36,ft:'highpass',ff:2000,dl:d});k.tn((240-i*50)*T,.08,{type:'square',v:.05,to:90,dl:d})})},
 thrust:(k,K,T)=>{swish(k,T,.02,1800,5500);k.tn(320*T,.1,{v:.06,to:120,dl:.12});k.nz(.05,{v:.3,ft:'bandpass',ff:2400,q:2,dl:.12})},
 punch:(k,K,T)=>{swish(k,T,0,400,1600);thump(k,T,.11,1.2);k.nz(.04,{v:.25,ft:'highpass',ff:3000,dl:.11})},
 smash:(k,K,T)=>{swish(k,T,0,200,900);boom(k,T*.8,.15,.9);k.nz(.05,{v:.4,ft:'bandpass',ff:2500,dl:.15})},
 dive:(k,K,T)=>{k.tn(2400*T,.32,{type:'sine',v:.05,to:500});thump(k,T,.3,1.1)},
 proj:(k,K,T)=>{const d=(K.o.ms||320)/1000;swish(k,T,0,500,2600);k.tn(600*T,.15,{type:'triangle',v:.05,to:1200});k.tn(260*T,.1,{type:'sine',v:.15,to:90,dl:d});k.nz(.08,{v:.25,dl:d,ff:2400,ff2:300})},
 beam:(k,K,T)=>{k.tn(220*T,.55,{type:'sawtooth',v:.045,to:340*T,a:.04});k.tn(441*T,.55,{type:'square',v:.02,to:670*T});k.nz(.55,{v:.14,ft:'bandpass',ff:1500,ff2:3200,q:2})},
 bolt:(k,K,T)=>{for(let i=0;i<4;i++)k.nz(.035,{v:.3,ft:'highpass',ff:3000,dl:i*.035});k.tn(1900*T,.12,{type:'sawtooth',v:.05,to:200});k.nz(.45,{v:.3,ff:700,ff2:70,dl:.1})},
 erupt:(k,K,T)=>{k.nz(.5,{v:.35,ff:200,ff2:900});k.tn(60*T,.5,{type:'sawtooth',v:.08,to:130});boom(k,T,.35,.8)},
 pillar:(k,K,T)=>{k.tn(200*T,.4,{type:'sawtooth',v:.05,to:900});k.nz(.4,{v:.2,ft:'bandpass',ff:300,ff2:3000,q:1.5});boom(k,T,.28,.7)},
 rain:(k,K,T)=>{for(let i=0;i<9;i++)k.nz(.04,{v:.16,ft:'highpass',ff:3000,dl:i*.07+R()*.04});[.15,.4,.6].forEach(d=>thump(k,T*(.8+R()*.4),d,.6))},
 quake:(k,K,T)=>{k.nz(.8,{v:.4,ff:160,ff2:60});k.tn(50*T,.8,{type:'sine',v:.32,to:28});[.1,.3,.5].forEach(d=>k.tn(70*T,.15,{type:'sine',v:.25,to:30,dl:d}))},
 wave:(k,K,T)=>{k.nz(.8,{v:.32,ft:'bandpass',ff:300,ff2:1800,q:.8,a:.3});k.nz(.5,{v:.2,ft:'highpass',ff:3000,dl:.4})},
 vortex:(k,K,T)=>{k.tn(300*T,.7,{type:'sawtooth',v:.04,to:900*T});k.nz(.7,{v:.2,ft:'bandpass',ff:400,ff2:2400,q:2})},
 breath:(k,K,T)=>{k.nz(.55,{v:.3,ft:'bandpass',ff:700*T,ff2:2200*T,q:.7,a:.05});k.tn(110*T,.55,{type:'sawtooth',v:.07,to:70})},
 pulse:(k,K,T)=>{k.tn(200*T,.5,{type:'sine',v:.14,to:80});k.tn(400*T,.4,{type:'sine',v:.07,to:160,dl:.12});k.tn(600*T,.3,{type:'sine',v:.04,to:240,dl:.24})},
 explode:(k,K,T)=>boom(k,T,0,K.o&&K.o.big?1.3:1),
 nova:(k,K,T)=>{k.tn(200*T,.26,{type:'sawtooth',v:.05,to:1300*T});boom(k,T,.26,1.1)},
 eclipse:(k,K,T)=>{k.tn(70*T,.95,{type:'sawtooth',v:.07,to:48});k.tn(75*T,.95,{type:'sawtooth',v:.05});k.nz(.8,{v:.12,ff:300,ff2:100})},
 drain:(k,K,T)=>{[0,.14].forEach(d=>k.tn(1200*T,.28,{type:'sine',v:.06,to:300,dl:d}));k.nz(.32,{v:.1,ft:'bandpass',ff:800,ff2:300,q:3})},
 whip:(k,K,T)=>{k.nz(.07,{v:.42,ft:'highpass',ff:2500,dl:.06});k.tn(2800*T,.08,{type:'sawtooth',v:.05,to:600,dl:.06})},
 wrap:(k,K,T)=>{k.tn(180*T,.45,{type:'sawtooth',v:.03,to:140});k.nz(.45,{v:.1,ft:'bandpass',ff:500,ff2:300,q:4})},
 spore:(k,K,T)=>{for(let i=0;i<3;i++)k.nz(.13,{v:.2,ff:1300,ff2:400,dl:i*.1})},
 hypno:(k,K,T)=>{k.tn(500*T,.65,{type:'sine',v:.06,to:380});k.tn(506*T,.65,{type:'sine',v:.06,to:386})},
 glare:(k,K,T)=>{k.tn(1500*T,.22,{type:'square',v:.05,to:1000});k.tn(1587*T,.22,{type:'square',v:.04,to:1060})},
 curse:(k,K,T)=>{k.tn(147*T,.65,{type:'sawtooth',v:.05,to:130});k.tn(208*T,.65,{type:'sawtooth',v:.04,to:185});k.nz(.5,{v:.08,ff:400,ff2:150})},
 sigil:(k,K,T)=>k.arp(['A4','C5','E5','A5'],.07,{type:'triangle',v:.05,d:.3,ech:1}),
 buff:(k,K,T)=>k.arp(['C5','E5','G5','C6'],.06,{type:'triangle',v:.05,d:.3,ech:1}),
 shield:(k,K,T)=>{k.tn(1800*T,.3,{type:'sine',v:.07,ech:1});k.tn(2700*T,.25,{type:'sine',v:.04,dl:.03})},
 heal:(k,K,T)=>k.arp(['G5','C6','E6','G6'],.07,{type:'triangle',v:.05,d:.35,ech:1}),
 steal:(k,K,T)=>{k.tn(1400*T,.06,{v:.04});k.tn(2100*T,.2,{type:'triangle',v:.06,dl:.06})},
 sprout:(k,K,T)=>{k.tn(300*T,.25,{type:'sine',v:.07,to:900});k.nz(.15,{v:.1,ft:'bandpass',ff:2000,ff2:3500,q:2,dl:.1})}
};
// ---- 속성 질감: 착탄 직후 얹는 짧은 소리 ----
const EL={
 불꽃:(k,T,d)=>{for(let i=0;i<3;i++)k.nz(.03,{v:.24,ft:'highpass',ff:2500,dl:d+i*.04});k.nz(.3,{v:.14,ff:1500,ff2:300,dl:d})},
 물:(k,T,d)=>{for(let i=0;i<3;i++)k.tn((500+i*130)*T,.1,{type:'sine',v:.05,to:1100,dl:d+i*.05})},
 풀:(k,T,d)=>k.nz(.25,{v:.14,ft:'bandpass',ff:3500,q:.8,dl:d}),
 전기:(k,T,d)=>{for(let i=0;i<3;i++)k.nz(.02,{v:.28,ft:'highpass',ff:4000,dl:d+i*.03});k.tn(2400*T,.1,{type:'square',v:.03,to:300,dl:d})},
 얼음:(k,T,d)=>{k.tn(3000*T,.22,{type:'sine',v:.05,dl:d,ech:1});k.tn(4200*T,.16,{type:'sine',v:.035,dl:d+.03})},
 격투:(k,T,d)=>k.tn(100*T,.15,{type:'sine',v:.2,to:40,dl:d}),
 독:(k,T,d)=>{for(let i=0;i<3;i++)k.tn((250+i*60)*T,.12,{type:'sine',v:.06,to:520,dl:d+i*.07})},
 땅:(k,T,d)=>k.nz(.3,{v:.25,ff:220,ff2:80,dl:d}),
 비행:(k,T,d)=>k.nz(.25,{v:.15,ft:'bandpass',ff:1200,ff2:3500,q:1,dl:d}),
 에스퍼:(k,T,d)=>{k.tn(700*T,.35,{type:'sine',v:.05,to:500,dl:d});k.tn(707*T,.35,{type:'sine',v:.05,to:505,dl:d})},
 벌레:(k,T,d)=>{for(let i=0;i<5;i++)k.tn(3500*T,.03,{v:.03,dl:d+i*.04})},
 바위:(k,T,d)=>{k.nz(.2,{v:.3,ff:800,ff2:150,dl:d});k.tn(90*T,.15,{type:'sine',v:.2,to:40,dl:d})},
 고스트:(k,T,d)=>k.tn(500*T,.5,{type:'sine',v:.05,to:200,dl:d,ech:1}),
 드래곤:(k,T,d)=>{k.tn(95*T,.45,{type:'sawtooth',v:.07,to:55,dl:d});k.nz(.4,{v:.2,ft:'bandpass',ff:500,ff2:1500,dl:d})},
 악:(k,T,d)=>k.tn(60*T,.5,{type:'sawtooth',v:.06,to:40,dl:d}),
 강철:(k,T,d)=>{[1100,1650,2370].forEach((f,i)=>k.tn(f*T,.35-i*.05,{type:'sine',v:.05-i*.01,dl:d,ech:i<1}))},
 페어리:(k,T,d)=>k.arp(['E6','G6','B6','E7'],.04,{type:'triangle',v:.03,d:.2,ech:1,dl:d}),
 성:(k,T,d)=>{k.tn(1568*T,.4,{type:'triangle',v:.05,dl:d,ech:1});k.tn(2093*T,.35,{type:'triangle',v:.03,dl:d+.04})},
 마:(k,T,d)=>{k.tn(220*T,.5,{type:'sine',v:.05,dl:d});k.tn(311*T,.5,{type:'sine',v:.04,dl:d})},
 피:(k,T,d)=>k.tn(300*T,.18,{type:'sine',v:.06,to:120,dl:d}),
 뼈:(k,T,d)=>{k.nz(.03,{v:.3,ft:'bandpass',ff:1800,dl:d});k.nz(.03,{v:.25,ft:'bandpass',ff:1500,dl:d+.06})},
 거미:(k,T,d)=>{for(let i=0;i<4;i++)k.nz(.02,{v:.15,ft:'highpass',ff:5000,dl:d+i*.045})},
 붕대:(k,T,d)=>k.nz(.3,{v:.12,ft:'bandpass',ff:900,q:2,dl:d}),
 먹:(k,T,d)=>k.tn(60*T,.5,{type:'sawtooth',v:.06,to:40,dl:d}),
 잠:(k,T,d)=>k.tn(220*T,.6,{type:'sine',v:.04,to:150,dl:d}),
 증기:(k,T,d)=>k.nz(.4,{v:.15,ft:'highpass',ff:4000,dl:d}),
 혀:(k,T,d)=>k.tn(200*T,.15,{type:'sine',v:.06,to:400,dl:d}),
 금:(k,T,d)=>{k.tn(2000*T,.05,{v:.03,dl:d});k.tn(3000*T,.2,{type:'triangle',v:.05,dl:d+.05})}
};
// ---- 속성 발동음(시전·발사 순간의 속성 고유 소리). 속성이 소리의 주인공이 되도록 크게 낸다 ----
const CE={
 불꽃:(k,T)=>{k.nz(.5,{v:.3,ft:'bandpass',ff:300*T,ff2:2200*T,q:.8,a:.06});for(let i=0;i<5;i++)k.nz(.03,{v:.3,ft:'highpass',ff:2800,dl:.05+i*.07})},
 물:(k,T)=>{k.tn(300*T,.4,{type:'sine',v:.08,to:900*T});for(let i=0;i<4;i++)k.tn((500+i*170)*T,.1,{type:'sine',v:.07,to:1300,dl:.05+i*.07});k.nz(.4,{v:.12,ft:'bandpass',ff:1200,ff2:3500,q:1})},
 풀:(k,T)=>{k.nz(.45,{v:.2,ft:'bandpass',ff:3000,ff2:5000,q:.7,a:.1});k.tn(400*T,.3,{type:'sine',v:.05,to:700*T,dl:.05})},
 전기:(k,T)=>{k.tn(400*T,.35,{type:'sawtooth',v:.05,to:2400*T});for(let i=0;i<6;i++)k.nz(.025,{v:.35,ft:'highpass',ff:4000,dl:.04+i*.05})},
 얼음:(k,T)=>{k.tn(2000*T,.5,{type:'sine',v:.06,to:4200*T,ech:1});k.tn(3100*T,.4,{type:'sine',v:.05,dl:.08,ech:1});k.nz(.3,{v:.12,ft:'highpass',ff:6000,a:.1})},
 격투:(k,T)=>{k.nz(.1,{v:.4,ft:'bandpass',ff:900*T,ff2:500,q:1.5});k.tn(180*T,.12,{type:'sawtooth',v:.08,to:90})},
 독:(k,T)=>{for(let i=0;i<4;i++)k.tn((220+i*50)*T,.14,{type:'sine',v:.09,to:520,dl:i*.08});k.nz(.4,{v:.1,ft:'bandpass',ff:500,ff2:900,q:3})},
 땅:(k,T)=>{k.nz(.5,{v:.4,ff:180,ff2:90});k.tn(55*T,.5,{type:'sine',v:.3,to:35})},
 비행:(k,T)=>k.nz(.45,{v:.28,ft:'bandpass',ff:600*T,ff2:4000*T,q:1,a:.08}),
 에스퍼:(k,T)=>{k.tn(400*T,.5,{type:'sine',v:.08,to:1000*T});k.tn(406*T,.5,{type:'sine',v:.08,to:1010*T});k.tn(1200*T,.4,{type:'sine',v:.04,dl:.1,to:600})},
 벌레:(k,T)=>{k.tn(180*T,.5,{type:'sawtooth',v:.05,to:200*T});for(let i=0;i<7;i++)k.tn(3600*T,.03,{v:.05,dl:i*.05})},
 바위:(k,T)=>{k.nz(.4,{v:.35,ff:500,ff2:120});k.tn(80*T,.3,{type:'sine',v:.25,to:40})},
 고스트:(k,T)=>{k.tn(300*T,.7,{type:'sine',v:.08,to:700*T,ech:1,a:.2});k.tn(304*T,.7,{type:'sine',v:.07,to:690*T,ech:1,a:.2})},
 드래곤:(k,T)=>{k.tn(140*T,.6,{type:'sawtooth',v:.1,to:70,a:.05});k.tn(142*T,.6,{type:'square',v:.05,to:72});k.nz(.55,{v:.28,ft:'bandpass',ff:500,ff2:1600,q:.7})},
 악:(k,T)=>{k.tn(65*T,.7,{type:'sawtooth',v:.09,to:45,a:.15});k.tn(98*T,.7,{type:'sawtooth',v:.05,to:70,a:.15});k.nz(.6,{v:.15,ff:300,ff2:100})},
 강철:(k,T)=>{k.nz(.3,{v:.25,ft:'bandpass',ff:3500,ff2:1500,q:3});[1320,1980,2790].forEach((f,i)=>k.tn(f*T,.4,{type:'sine',v:.06-i*.012,dl:.04,ech:i<1}))},
 페어리:(k,T)=>k.arp(['C6','E6','G6','C7','E7'],.05,{type:'triangle',v:.06,d:.3,ech:1}),
 성:(k,T)=>{k.tn(523*T,.7,{type:'triangle',v:.06,a:.15,ech:1});k.tn(659*T,.7,{type:'triangle',v:.05,a:.15,ech:1});k.tn(784*T,.7,{type:'triangle',v:.05,a:.15,ech:1})},
 마:(k,T)=>{k.tn(196*T,.7,{type:'sine',v:.07,a:.15});k.tn(277*T,.7,{type:'sine',v:.06,a:.15});k.nz(.5,{v:.08,ft:'bandpass',ff:800,q:4})},
 피:(k,T)=>{k.tn(260*T,.3,{type:'sine',v:.09,to:100});k.nz(.25,{v:.12,ft:'bandpass',ff:500,q:3})},
 뼈:(k,T)=>{for(let i=0;i<4;i++)k.nz(.03,{v:.35,ft:'bandpass',ff:1700+i*100,dl:i*.06})},
 거미:(k,T)=>{for(let i=0;i<6;i++)k.nz(.02,{v:.2,ft:'highpass',ff:5000,dl:i*.04})},
 증기:(k,T)=>k.nz(.5,{v:.25,ft:'highpass',ff:3500,a:.08}),
 금:(k,T)=>{k.tn(1800*T,.06,{v:.05});k.tn(2700*T,.25,{type:'triangle',v:.07,dl:.06,ech:1})}
};
// 질감을 얹지 않는 모티브(지원/상태 계열) · 착탄까지의 지연(초)
// 모티브별 음량 보정(톤 위주 소리는 노이즈 위주 소리보다 작게 들리므로 키움)
const GM={beam:2.2,vortex:2.4,slash:2.6,claw:2.8,thrust:2.4,whip:1.4,heal:3,buff:3,shield:3,sigil:3,steal:3,sprout:2.8,hypno:2.6,glare:2.6,curse:2.4,drain:2.6,wrap:2.6,eclipse:2.2,pulse:1.8,spore:1.6};
const CONTACT_M=new Set(['tackle','slash','claw','bite','thrust','punch','smash','whip']);
const HEAVY=new Set(['smash','explode','nova','erupt','pillar','quake','breath','eclipse']);
const NOEL=new Set(['buff','shield','heal','steal','sprout','sigil','hypno','glare','curse','eclipse','drain','wrap']);
const LAND={tackle:.14,slash:.14,claw:.14,bite:.14,thrust:.14,punch:.14,smash:.16,dive:.3,beam:.3,bolt:.1,erupt:.35,pillar:.28,rain:.3,quake:.2,wave:.4,vortex:.3,breath:.3,pulse:.2,explode:.05,nova:.26,spore:.2};
function snd(m,K){
 const f=SF[m];if(!f)return;
 const area=K.area&&!K.first,P=1+.055*Math.min(K.n||0,6),pw=K.ms&&K.ms.m&&K.ms.m.pw||1,g=(K.z>1?1.25:1)*(area?.5:1)*2.6*(GM[m]||1)*(.85+.14*Math.min(pw,5)),ld=(m==='proj'&&K.o.ms?K.o.ms/1000:LAND[m])||.12;
 const en=elOf(K),el=!NOEL.has(m)&&en&&en!=='노말'?en:null;
 // 속성이 소리의 주인공: 속성 소리 ×2.2(발동+착탄), 동작 소리는 ×.7로 리듬·길이만 담당(타격 쿵은 유지)
 const sc=(k,v)=>({tn:(f,d,o={})=>k.tn(f,d,Object.assign({},o,{v:(o.v||.05)*v})),nz:(d,o={})=>k.nz(d,Object.assign({},o,{v:(o.v||.2)*v})),arp:(n,gp,o={})=>k.arp(n,gp,Object.assign({},o,{v:(o.v||.05)*v})),duck:k.duck});
 SND.kit(k=>{const km=el?sc(k,.7):k;f(km,K,P);
  if(el){const ke=sc(k,2.2);if(CE[el]&&!CONTACT_M.has(m)&&!area)CE[el](ke,P);if(EL[el]&&!area)EL[el](ke,P,ld);else if(EL[el]&&area)EL[el](sc(k,1),P,ld)}
  if(!area&&!NOEL.has(m)&&!HEAVY.has(m)){if(pw>=3)boom(k,P*.9,ld,.55);if(pw>=4.5){k.nz(.5,{v:.35,ft:'bandpass',ff:4500,ff2:700,q:.6,dl:ld});k.tn(1500*P,.4,{type:'sine',v:.05,ech:1,dl:ld})}}},g,.1)}
// 팔레트 이름 역추적(SKFX.palOf는 색 배열만 돌려주므로 PAL과 대조)
function elOf(K){for(const n in SKFX.PAL)if(SKFX.PAL[n]===K.c)return n;return null}
for(const m in SF){const o=M[m];if(!o)continue;M[m]=function(K){try{snd(m,K)}catch(e){}return o.apply(this,arguments)}}
// ---- 상태이상 · 능력 변화 · 부활 ----
const ST={
 psn:k=>{for(let i=0;i<3;i++)k.tn((260+i*70)*1,.14,{type:'sine',v:.07,to:560,dl:i*.08});k.nz(.3,{v:.08,ft:'bandpass',ff:700,q:3})},
 brn:k=>{k.nz(.4,{v:.22,ft:'bandpass',ff:600,ff2:2800,q:1});for(let i=0;i<4;i++)k.nz(.03,{v:.22,ft:'highpass',ff:3000,dl:.1+i*.05})},
 par:k=>{for(let i=0;i<5;i++)k.nz(.025,{v:.3,ft:'highpass',ff:3500,dl:i*.045});k.tn(1800,.25,{type:'square',v:.04,to:250})},
 slp:k=>k.arp(['E5','C5','A4','F4'],.15,{type:'triangle',v:.05,d:.5,ech:1}),
 frz:k=>{k.tn(3200,.3,{type:'sine',v:.06,to:2400,ech:1});k.tn(4400,.2,{type:'sine',v:.04,dl:.05});k.nz(.12,{v:.18,ft:'highpass',ff:5000,dl:.1})},
 cnf:k=>{k.tn(500,.5,{type:'sine',v:.06,to:300});k.tn(530,.5,{type:'sine',v:.06,to:700});k.tn(400,.5,{type:'triangle',v:.04,to:600,dl:.1})}
};
const _st=SKFX.status;SKFX.status=function(S,u,s){try{SND.kit(ST[s]||(()=>{}),{psn:3.2,slp:3,cnf:3,brn:1.6,par:1.4,frz:1.8}[s]||2,.06)}catch(e){}return _st.apply(this,arguments)};
const _rk=SKFX.rank;SKFX.rank=function(S,u,s,d){try{SND.kit(k=>d>0?k.arp(['G4','C5','E5','G5'].slice(0,2+Math.min(2,d)),.06,{type:'triangle',v:.06,d:.25,ech:1}):k.arp(['E5','C5','A4','F4'].slice(0,2+Math.min(2,-d)),.07,{type:'sawtooth',v:.04,d:.25}),3.2,.04)}catch(e){}return _rk.apply(this,arguments)};
const _rv=SKFX.revive;SKFX.revive=function(){try{SND.kit(k=>{k.arp(['C5','E5','G5','C6','E6','G6','C7'],.07,{type:'triangle',v:.05,d:.45,ech:1});k.tn(262,.9,{type:'sine',v:.07,a:.2});k.tn(392,.9,{type:'sine',v:.05,a:.2})},3.4,.03)}catch(e){}return _rv.apply(this,arguments)};
// ---- 쓰러짐 · 보스 충전 ----
if(window.BFX){
 const _d=BFX.die;BFX.die=function(S,u){try{const b=u&&u.big>1;SND.kit(k=>{if(b){for(let i=0;i<5;i++)boom(k,.8+R()*.4,i*.15,.5);boom(k,.7,.8,1.3)}else{k.tn(700,.35,{type:'triangle',v:.07,to:150});k.nz(.3,{v:.2,ff:2500,ff2:200,dl:.05});k.arp(['C6','E6','G6','C7'],.05,{type:'sine',v:.03,d:.3,ech:1,dl:.1})}},b?2.4:4.5,.08)}catch(e){}return _d.apply(this,arguments)};
 const _dn=BFX.down;BFX.down=function(){try{SND.kit(k=>{k.tn(420,.55,{type:'sawtooth',v:.05,to:90});k.nz(.3,{v:.2,ff:900,ff2:120});k.tn(110,.3,{type:'sine',v:.2,to:40,dl:.1})},2,.05)}catch(e){}return _dn.apply(this,arguments)};
 const _bc=BFX.bossCharge;BFX.bossCharge=function(){try{SND.kit(k=>{k.tn(55,.8,{type:'sawtooth',v:.08,to:140});k.nz(.65,{v:.25,ft:'bandpass',ff:200,ff2:2200,q:1.5});boom(k,.7,.75,1.4);k.nz(.5,{v:.25,ft:'highpass',ff:4000,ff2:6000,dl:.75})},2.4,.03)}catch(e){}return _bc.apply(this,arguments)}}
// ---- 타격 정지(S.hit) 중 큰 일격에 묵직한 저음 추가 (크리티컬 150ms 이상은 game-level 'crit'이 담당) ----
if(window.BTL){let last=0;const _c=BTL.create;BTL.create=function(){const S=_c.apply(this,arguments);if(S&&S.hit){const h=S.hit;S.hit=function(ms){const n=performance.now();if(ms>=85&&ms<150&&n-last>150){last=n;SND.play('heavy')}return h.apply(this,arguments)}}return S}}
})();
