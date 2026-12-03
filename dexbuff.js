// ---------- 도감 버프 + 보스 교감 천장 ----------
// 섬별 도감 카드 5/9/13종 → 그 섬 버프 1/2/3단계. 장착 1개, 교체는 마을에서만.
// 저장: hero.dxb(장착 섬 번호), hero.dxp({도감번호:교감 실패 횟수}). 전투·생활 쪽 연결은 index.html.
window.DXB=(()=>{
const NEED=[5,9,13];
const L=[ // [이름, 단계별 %, 설명]
 ['동행의 바람',[10,20,30],v=>`테이밍 확률 +${v}%`],
 ['늪의 내성',[25,50,75],v=>`독에 걸릴 확률 −${v}%`],
 ['조류의 축복',[15,30,50],v=>`낚시 고급·희귀 어종 가중치 +${v}%`],
 ['숲의 손길',[10,18,25],v=>`채집·벌목 때 ${v}% 확률로 1개 추가`],
 ['망자의 유예',[20,35,50],v=>`치명적인 일격을 ${v}% 확률로 HP 1로 버팀 (전투당 1회)`],
 ['대상의 감각',[5,10,15],v=>`전투 금화 +${v}%`],
 ['광맥의 눈',[10,20,30],v=>`몬스터 재료·보석 드롭 +${v}%`],
 ['잿불의 투지',[5,8,12],v=>`HP 50% 이하일 때 주는 피해 +${v}%`],
 ['서리 장막',[5,10,15],v=>`전투 첫 3턴 동안 직접 피해 −${v}%`],
 ['낙인의 공명',[1,2,3],v=>`매 턴 MP ${v}% 회복`]];
let A=null,open=false;
const H=()=>A&&A.hero(),B=()=>A&&A.B();
const count=k=>DEX.filter(e=>e.k===k&&e.area!=='X'&&DX.c.includes(e.no)).length;
const tier=k=>{const n=count(k);return NEED.filter(x=>n>=x).length};
const eq=()=>{const h=H();return h&&h.dxb>=0&&tier(h.dxb)?h.dxb:-1};
// 장착 중인 섬 k 버프의 비율(0~1). 미장착이면 0
const r=k=>eq()===k?L[k][1][tier(k)-1]/100:0;
// 아군이 받는 직접 피해 보정(서리 장막·망자의 유예). 독·화상 지속피해에는 쓰지 않음
function inc(t,n){const b=B();if(!b||!t.ref||t.hp<=0)return n;
 const f=r(8);if(f&&(b._dxt||0)<3)n=Math.max(1,Math.round(n*(1-f)));
 const s=r(4);if(s&&!b._dxs&&n>=t.hp&&Math.random()<s){b._dxs=1;b._dxm=t.name;n=t.hp-1}
 return n}
async function told(){const b=B();if(!b||!b._dxm)return;const n=b._dxm;b._dxm=null;await A.say(`✦ 망자의 유예! ${n}${A.josa(n,'은','는')} HP 1로 버텼다!`)}
async function poisonBlock(t){if(!t.ref||Math.random()>=r(1))return false;await A.say(`✦ 늪의 내성이 ${t.name}의 중독을 막았다!`);return true}
// --- 보스 교감 천장: 기본 확률 유지, 실패 15회 이후 시도마다 +2%p, 30번째 확정. 카드가 없을 때만 ---
const PITY=30,SOFT=15;
const isBoss=d=>!!d&&(d.area==='DB'||d.area==='NB');
const dexOf=e=>DEXN[String(e.base||'').replace(/^정예 /,'')];
function boss(list){for(const e of list){const d=!e.noTame&&dexOf(e);if(isBoss(d))return{e,d}}return null}
const fails=no=>{const h=H();return h&&h.dxp&&h.dxp[no]||0};
function rate(d,base){if(DX.c.includes(d.no))return base;const n=fails(d.no);return n+1>=PITY?1:base+Math.max(0,n-SOFT+1)*.02}
function fail(d){if(DX.c.includes(d.no))return'';const h=H(),m=h.dxp||(h.dxp={});m[d.no]=Math.min(PITY-1,(m[d.no]||0)+1);
 return`📖 ${d.n}와의 교감 ${m[d.no]}/${PITY}`+(m[d.no]>=PITY-1?' — 다음에는 반드시 마음이 통한다!':'')}
// 카드 획득 처리. 버프 단계가 오르면 안내 문구를 돌려줌
function card(d){const k=d.area==='X'?-1:d.k,t0=k<0?0:tier(k),nc=dexCard(d.no),h=H();if(h&&h.dxp)delete h.dxp[d.no];
 const t1=k<0?0:tier(k);return{nc,up:t1>t0?` ✦ 도감 버프 「${L[k][0]}」 ${t1}단계 ${t0?'강화':'해금'}!`:''}}
// --- 도감 탭 패널 ---
function css(){if(document.getElementById('dbcss'))return;const s=document.createElement('style');s.id='dbcss';s.textContent=`
.dbh{display:flex;gap:6px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:6px}.dbh b{color:#ffd84a}
#mbody .dbh button,#mbody .dbr button{padding:3px 8px!important;font-size:var(--fs-s);flex:none}
.dbr{display:flex;gap:6px;align-items:center;justify-content:space-between;padding:4px 6px;border:2px solid #fff2;border-radius:4px;margin-bottom:3px}
.dbr.on{border-color:#ffd84a}.dbr.off{opacity:.6}.dbr small{display:block;color:#aab}.dbr i{font-style:normal;color:#ffd84a}
.dbl{margin-bottom:8px}`;document.head.appendChild(s)}
function panel(el){css();const h=H();if(!h)return;const k=eq(),inT=A.inTown(),star=t=>'★'.repeat(t)+'☆'.repeat(3-t);
 let s=`<div class="dbh"><span>도감 버프: <b>${k<0?'없음':`${L[k][0]} ${star(tier(k))}`}</b>${k<0?'':` <small>${L[k][2](L[k][1][tier(k)-1])}</small>`}</span><button data-o="1">${open?'접기':'버프 목록'}</button></div>`;
 if(open){s+=`<div class="dbl"><div class="note">섬별 카드 ${NEED.join('·')}종에서 1·2·3단계. 한 번에 하나만 장착하며 <b>마을에서만</b> 교체할 수 있다.${inT?'':' (지금은 마을 밖)'}</div>`+
  L.map((b,i)=>{const t=tier(i),n=count(i),on=k===i;return`<div class="dbr${on?' on':''}${t?'':' off'}"><span>${i+1}. ${b[0]} <i>${star(t)}</i> ${n}/13<small>${DEX_ISLE[i]} · ${b[2](t?b[1][t-1]:b[1].join('/'))}${t&&t<3?` → 다음 ${NEED[t]}종`:''}</small></span><button data-e="${i}"${t&&inT?'':' disabled'}>${on?'해제':'장착'}</button></div>`}).join('')+'</div>'}
 el.innerHTML=s;
 el.querySelector('[data-o]').onclick=()=>{open=!open;panel(el)};
 el.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>{if(!A.inTown())return panel(el);const i=+x.dataset.e;h.dxb=eq()===i?-1:i;A.save();panel(el)})}
return{L,NEED,PITY,init:a=>{A=a},count,tier,eq,r,inc,told,poisonBlock,isBoss,dexOf,boss,fails,rate,fail,card,panel}
})();
