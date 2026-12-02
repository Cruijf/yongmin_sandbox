// ---------- 몬스터 도감 UI (킹덤스토리식 카드) ----------
// index.html 메뉴 › 도감 탭에서 dexRender(el,{art,mini}) 호출. 카드 = 테이밍한 몬스터, 그림자 = 만나기만 한 몬스터.
(()=>{
const RC=['#8a8a8a','#5fbf4a','#3f8fe0','#a659e8','#f0b020','#ef4040'];
const FC={sl:'#3ec06a',be:'#c07838',bu:'#93b020',pl:'#3f9d36',fl:'#4fb0e0',aq:'#2a74d0',hu:'#d09a58',ud:'#8f7fb0',de:'#c03050',ma:'#7f8898',dr:'#e05a28',sp:'#e8b828'};
// 9×9 픽셀 아이콘 (계열·타입)
const G={sl:'....#.......###.....#####...#######..##.#.##.##################.#######..........',be:'.#..#..#..#..#..#..........#.#####.#..#####...#######..#######...#####...........',bu:'..#...#.....#.#.....#####...#######.##.###.##.###.###.##.###.##.#######...#...#..',pl:'.....####...######..####.##.####.###.###.####.##.####...#####...#.......#........',fl:'#........##.......###......####...#..########..#######...######.....###..........',aq:'............###....######.###.###############.######.#...###.....................',hu:'...###......###.......#.....#######.#.#####.#..#####....##.##....##.##...###.###.',ud:'..#####...#######.###########..#..####..#..##.#######...##.##....#.#.#...........',de:'#.......###.....##.#######..#######..#.###.#..#######...#...#.....###............',ma:'...###....#######..##.#.##.####.#######...#######.####.##.#.##..#######....###...',dr:'.#.....#..##...##...#####...#######.##.###.###########.##...##..#######...#.#.#..',sp:'....#.......##.......###.....####.#..###.###..##..###.###...###.##...##...#####..','일반':'..###...#####.##...####...####...##.#####...###..','돌격':'......#.....##....##.#..##...###.....#.....#.#...','방어':'################.#.#####.###.#####...###.....#...','주술':'...#......#...#######.#####...###...##.##.#.....#'};
const ico=(k,col,w)=>{w=w||Math.round(Math.sqrt(G[k].length));const c=document.createElement('canvas');c.width=c.height=w;const g=c.getContext('2d');g.fillStyle=col||'#fff';
 [...G[k]].forEach((ch,i)=>{if(ch==='#')g.fillRect(i%w,i/w|0,1,1)});return c.toDataURL()};
const IC={};const icon=k=>IC[k]||(IC[k]=ico(k));
let flt='all',sel=0,api=null;const PC={};
function portrait(e,st){const key=e.no+'_'+st;if(PC[key])return PC[key];const a=api.art(e.n);if(!a)return'';
 const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.drawImage(a,0,0);
 if(st==='s'){g.globalCompositeOperation='source-in';g.fillStyle='#2a1f2c';g.fillRect(0,0,32,32)}return PC[key]=c.toDataURL()}
const st=e=>DX.c.includes(e.no)?'c':DX.s.includes(e.no)?'s':'u',no3=n=>String(n).padStart(3,'0');
function where(e){if(e.area==='X')return e.n==='크라켄'?'먼 바다 · 크라켄의 소용돌이':'바다 · 유령선';return DEX_ISLE[e.k]+' · '+DEX_AREA[e.area]}
function card(e,big){const s=st(e),r=s==='c'?RC[e.rank]:'#6b6358',img=s!=='u'?`<img class="dxp" src="${portrait(e,s)}">`:'<div class="dxq">?</div>';
 return`<div class="dxc ${s}${big?' big':''}" data-n="${e.no}" style="--rc:${r}">${img}<i class="dxno">${no3(e.no)}</i>`+
 (s==='c'?`<span class="dxi" style="background:${FC[e.fam]}"><img src="${icon(e.fam)}"></span><span class="dxi t"><img src="${icon(e.type)}"></span>`:'')+
 `<b class="dxn">${s==='u'?'???':e.n}</b></div>`}
function css(){if(document.getElementById('dxcss'))return;const t=document.createElement('style');t.id='dxcss';t.textContent=`
.dxh{display:flex;flex-wrap:wrap;gap:3px;align-items:center;margin-bottom:6px}.dxh .sum{width:100%;margin-bottom:3px}.dxh .sum b{color:#ffd84a}
#mbody .dxh button{padding:2px 6px!important;font-size:var(--fs-s);min-width:26px}#mbody .dxh button.on{color:#ffd84a;border-color:#ffd84a}
.dxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px}
.dxc{position:relative;aspect-ratio:3/4;border-radius:8px;border:3px solid var(--rc);background:radial-gradient(circle at 50% 38%,#fbecc4 0,#e3c48a 55%,#b88a52 100%);
 box-shadow:inset 0 0 0 2px rgba(255,255,255,.45),0 0 0 1px #000,0 2px 0 #0008;overflow:hidden;cursor:pointer;box-sizing:border-box}
.dxc.s{background:radial-gradient(circle at 50% 38%,#cdbf9f,#8f8268)}.dxc.u{background:#3a3540;cursor:default}
.dxc .dxp{position:absolute;left:4%;top:9%;width:92%;image-rendering:pixelated}
.dxc.c .dxp{filter:drop-shadow(0 0 1px #fff)}
.dxq{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:30px;color:#6b6358;font-weight:bold}
.dxno{position:absolute;right:4px;top:2px;font:bold 10px sans-serif;font-style:normal;color:#5a3a18;text-shadow:0 0 2px #fff}.dxc.u .dxno{color:#888;text-shadow:none}
.dxi{position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;border:2px solid #241608;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.dxi img{width:14px;image-rendering:pixelated}.dxi.t{top:25px;background:#3a2a1a}.dxi.t img{width:10px}
.dxn{position:absolute;left:0;right:0;bottom:0;padding:10px 2px 3px;text-align:center;font-size:var(--fs-s);color:#fff;line-height:1.1;
 background:linear-gradient(transparent,rgba(30,18,8,.75));text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000;word-break:keep-all}
.dxc.big{width:150px;flex:none;cursor:default}.dxc.big .dxn{font-size:var(--fs-m)}.dxc.big .dxi{width:28px;height:28px}.dxc.big .dxi img{width:18px}.dxc.big .dxi.t{top:34px}
.dxd{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start}.dxd .inf{flex:1;min-width:150px;line-height:1.7}.dxd .inf small{color:#aab}.dxst{color:#ffd84a;letter-spacing:1px}
.dxty{display:inline-block;padding:0 6px;border-radius:3px;color:#fff;font-size:12px;text-shadow:0 1px 0 #000a}.dxd .ds{margin-top:4px;padding:6px;border:2px solid #fff4;border-radius:4px}`;document.head.appendChild(t)}
function list(el){const L=DEX.filter(e=>flt==='all'||(flt==='x'?e.area==='X':e.area!=='X'&&e.k===+flt));
 const nc=DX.c.length,ns=DX.s.length;
 el.innerHTML=`<div class="dxh"><div class="sum">카드 <b>${nc}</b>/${DEX.length} · 발견 ${ns} · 달성 ${Math.floor(nc/DEX.length*100)}%</div>`+
 [['all','전체'],...DEX_ISLE.map((n,k)=>[String(k),String(k+1)]),['x','전설']].map(([k,n])=>`<button data-f="${k}" class="${flt===k?'on':''}" title="${k==='all'||k==='x'?n:DEX_ISLE[+k]}">${n}</button>`).join('')+
 `</div><div class="dxg">${L.map(e=>card(e)).join('')}</div><div class="note" style="margin-top:6px">만난 몬스터는 그림자로 남고, 동료로 삼으면 카드를 얻는다. 동료를 놓아줘도 카드는 남는다.</div>`;
 el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;list(el)});
 el.querySelectorAll('.dxc:not(.u)').forEach(c=>c.onclick=()=>{sel=+c.dataset.n;detail(el)})}
function detail(el){const e=DEX[sel-1],s=st(e),own=s==='c';
 el.innerHTML=`<div class="dxh"><button data-b="1">← 목록</button><button data-m="-1">◀</button><button data-m="1">▶</button></div><div class="dxd">${card(e,1)}<div class="inf">
 <div><small>No.</small>${no3(e.no)} <b>${e.n}</b></div><div class="dxst">${'★'.repeat(e.rank)}<span style="color:#555">${'★'.repeat(5-e.rank)}</span></div>
 <div><small>계열</small> ${DEX_FAM[e.fam]} · <small>타입</small> ${e.type}</div>${window.MSK?`<div><small>속성</small> ${MSK.types(e.n).map(t=>`<span class="dxty" style="background:${MSK.TC[t]}">${t}</span>`).join(' ')}</div>`:''}<div><small>서식지</small> ${where(e)}</div><div><small>Lv</small> ${window.MLV?MLV(e.lv):e.lv}</div>
 <div class="ds">${own?e.d:'동료로 삼으면 자세한 기록이 남는다.'}</div>${own&&window.MSK&&MSK.MON[e.n]?`<div class="ds"><small>고유기</small> <b>${MSK.MON[e.n][2][0]}</b><br><small>${MSK.desc({t:MSK.MON[e.n][2][1],c:MSK.MON[e.n][2][2],pw:MSK.MON[e.n][2][3],tg:MSK.MON[e.n][2][4],ef:MSK.MON[e.n][2][5]})}</small>${MSK.BOS[e.n]?`<br><small>보스 전용기</small> <b>${MSK.BOS[e.n][0]}</b>`:''}</div>`:''}</div></div>`;
 el.querySelector('[data-b]').onclick=()=>list(el);
 el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{let n=sel;do{n=(n-1+ +b.dataset.m+DEX.length)%DEX.length+1}while(st(DEX[n-1])==='u'&&n!==sel);sel=n;detail(el)})}
window.dexRender=(el,a)=>{api=a;css();list(el)};
})();
