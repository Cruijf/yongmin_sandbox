/* 오프라인 지원: 설치 시 모든 파일을 미리 캐시.
   HTML·JS는 네트워크 우선(온라인이면 항상 최신), 실패 시 캐시. 이미지는 캐시 우선.
   새 파일(js·이미지)을 추가하면 아래 CORE/IMGS 목록에 넣고 VER을 올릴 것. */
const VER='v7',CACHE='sbx-'+VER;
const CORE=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "audio.js", "battle_bg.js", "battle_demo_sprites.js", "battle_fx.js", "battle_stage.js", "cutscene.js", "cut_music.js", "dex.js", "dexbuff.js", "expand_data.js", "field_gfx.js", "hero_gfx.js", "mon_art.js", "mon_data.js", "mon_skill.js", "music.js", "room_gfx.js", "skill_fx.js", "skill_fx2.js", "skill_fx_map.js", "skill_sfx.js", "story_art.js", "dungeon_v2.js", "town_data.js", "town_gfx.js"];
const IMGS=["cut/alt0_1.webp", "cut/alt1_1.webp", "cut/alt2_1.webp", "cut/alt3_1.webp", "cut/boss0_1.webp", "cut/boss0_2.webp", "cut/boss1_1.webp", "cut/boss1_2.webp", "cut/boss2_1.webp", "cut/boss2_2.webp", "cut/boss3_1.webp", "cut/boss3_2.webp", "cut/boss4_1.webp", "cut/boss4_2.webp", "cut/boss5_1.webp", "cut/boss5_2.webp", "cut/boss6_1.webp", "cut/boss6_2.webp", "cut/boss7_1.webp", "cut/boss7_2.webp", "cut/boss8_1.webp", "cut/boss8_2.webp", "cut/mem0_1.webp", "cut/mem1_1.webp", "cut/mem2_1.webp", "cut/mem3_1.webp", "cut/mem4_1.webp", "cut/mem5_1.webp", "cut/mem6_1.webp", "cut/mem7_1.webp", "cut/mem8_1.webp", "cut/mem8_2.webp", "cut/mem8_3.webp", "cut/mem8_4.webp", "cut/pro_1.webp", "cut/pro_2.webp", "cut/pro_3.webp", "cut/pro_4.webp", "cut/slab_1.webp", "cut/storm_1.webp", "cut/storm_2.webp"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await Promise.all(IMGS.map(u=>c.add(u).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sbx-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const key=new Request(u.origin+u.pathname);const img=/\.(webp|png|jpe?g|gif)$/i.test(u.pathname);
e.respondWith((async()=>{const c=await caches.open(CACHE);
if(img){const m=await c.match(key);if(m)return m}
try{const res=await fetch(r);if(res&&res.ok)c.put(key,res.clone());return res}
catch(err){const m=await c.match(key)||(r.mode==='navigate'?await c.match('index.html'):null);if(m)return m;throw err}})())});
