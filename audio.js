// 사운드 엔진 — WebAudio 합성(파일 없음). SFC풍 음색(금관·현·하프·팀파니) + 에코
// 공개 API: SND.play(효과음) · SND.bgm(곡|null) · SND.jingle(곡) · SND.rain(bool) · SND.set({b,s}) · SND.tone/noise(구 코드 호환)
(() => {
  'use strict';
  let ac = null, master, bgmBus, sfxBus, punchBus, dst, echoIn, NB;
  const lv = v => Math.max(0, Math.min(1, +v || 0)); // 볼륨 0~1 (예전 저장값 1/0 호환)
  const opt = (() => { try { return Object.assign({ b: 1, s: 1 }, JSON.parse(localStorage.getItem('sbx_snd'))) } catch (e) { return { b: 1, s: 1 } } })();
  const SONGS = {};

  function init() {
    if (ac) return ac;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    ac = new C();
    master = ac.createGain(); master.gain.value = .8; const cp = ac.createDynamicsCompressor(); cp.threshold.value = -6; cp.ratio.value = 3; cp.attack.value = .003; cp.release.value = .25; master.connect(cp); cp.connect(ac.destination); // 클리핑 방지
    bgmBus = ac.createGain(); bgmBus.gain.value = .7 * lv(opt.b); bgmBus.connect(master);
    sfxBus = ac.createGain(); sfxBus.gain.value = .9 * lv(opt.s); sfxBus.connect(master);
    // 전투용 펀치 버스: 소프트 새츄레이션으로 배음·밀도를 더해 같은 피크에서도 더 크고 묵직하게 들림
    const sh = ac.createWaveShaper(), cv = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 2.4) / Math.tanh(2.4) } sh.curve = cv; sh.oversample = '2x';
    punchBus = ac.createGain(); punchBus.connect(sh); sh.connect(sfxBus); dst = sfxBus;
    // SNES 에코: 딜레이 + 피드백 + 저역 통과
    echoIn = ac.createGain(); const dl = ac.createDelay(1), fb = ac.createGain(), lp = ac.createBiquadFilter(), wet = ac.createGain();
    dl.delayTime.value = .27; fb.gain.value = .32; lp.type = 'lowpass'; lp.frequency.value = 2200; wet.gain.value = .35;
    echoIn.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(master);
    const es = ac.createGain(); es.gain.value = .25; bgmBus.connect(es); es.connect(echoIn);
    NB = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    setInterval(() => sched(), 25);
    return ac;
  }
  // 모바일: touchstart·터치 pointerdown은 '사용자 활성화'로 인정되지 않아 AudioContext가 계속 suspended → touchend·pointerup·click에서도 해제.
  // iOS는 'interrupted' 상태(통화·잠금 복귀)도 있고, 무음 스위치가 켜져 있으면 Web Audio가 묵음이라 audioSession을 playback으로 지정.
  const unlock = () => {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch (e) {}
    if (init() && ac.state !== 'running') { const r = ac.resume(); if (r && r.catch) r.catch(() => {}) }
  };
  ['pointerdown', 'pointerup', 'keydown', 'touchstart', 'touchend', 'click'].forEach(e => addEventListener(e, unlock, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else { const r = ac.resume(); if (r && r.catch) r.catch(() => {}) } });

  // ---------- 기본 부품 ----------
  const mf = m => 440 * Math.pow(2, (m - 69) / 12);
  function osc(type, f, t, end, det = 0) { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.start(t); o.stop(end + .05); return o }
  function amp(t, a, v, hold, rel, dest) { // ADSR 단순형: 어택 → 유지 → 지수 감쇠
    const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.setValueAtTime(v, t + Math.max(a, hold)); g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(a, hold) + rel); g.connect(dest); return g;
  }
  function filt(type, f, q = .7) { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b }
  function nsrc(t, dur) { const s = ac.createBufferSource(); s.buffer = NB; s.start(t, Math.random() * 1.5, dur + .05); return s }

  // ---------- 악기 (t, midi, 길이초, 음량, 출력) ----------
  const VO = {
    brass(t, m, d, v, out) { const f = mf(m), g = amp(t, .025, v, d, .12, out), lp = filt('lowpass', f * 1.5, 2.5);
      lp.frequency.setValueAtTime(f * 1.5, t); lp.frequency.linearRampToValueAtTime(Math.min(f * 7, 6000), t + .05); lp.frequency.linearRampToValueAtTime(Math.min(f * 3.5, 4000), t + .25);
      lp.connect(g); [-7, 7].forEach(dt => osc('sawtooth', f, t, t + d + .12, dt).connect(lp)) },
    strings(t, m, d, v, out) { const f = mf(m), g = amp(t, .16, v, d, .35, out), lp = filt('lowpass', 1700); lp.connect(g);
      [-12, 0, 11].forEach(dt => osc('sawtooth', f, t, t + d + .35, dt).connect(lp)) },
    flute(t, m, d, v, out) { const f = mf(m), g = amp(t, .06, v, d, .14, out), o = osc('sine', f, t, t + d + .14), o2 = osc('triangle', f, t, t + d + .14), g2 = ac.createGain();
      g2.gain.value = .25; o2.connect(g2).connect(g); o.connect(g);
      const l = osc('sine', 5.2, t, t + d + .14), lg = ac.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .012, t + Math.min(.35, d)); l.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency) },
    harp(t, m, d, v, out) { const f = mf(m), r = Math.min(1.6, d + .9), g = amp(t, .004, v, .01, r, out); osc('triangle', f, t, t + r).connect(g);
      const g2 = amp(t, .004, v * .3, .01, r * .5, out); osc('sine', f * 2, t, t + r).connect(g2) },
    pluck(t, m, d, v, out) { const f = mf(m), g = amp(t, .003, v, .01, .45, out); osc('sine', f, t, t + .5).connect(g);
      const g2 = amp(t, .002, v * .35, .005, .07, out); osc('sine', f * 4, t, t + .1).connect(g2) },
    bass(t, m, d, v, out) { const f = mf(m), g = amp(t, .01, v, d * .85, .08, out); osc('triangle', f, t, t + d + .1).connect(g) },
    pizz(t, m, d, v, out) { const f = mf(m), g = amp(t, .005, v, .02, .28, out), lp = filt('lowpass', f * 4); lp.connect(g); osc('sawtooth', f, t, t + .32).connect(lp) },
    timp(t, m, d, v, out) { const f = mf(m), g = amp(t, .005, v, .02, .75, out), o = osc('sine', f, t, t + .8); o.frequency.setValueAtTime(f * 1.4, t); o.frequency.exponentialRampToValueAtTime(f, t + .05); o.connect(g);
      const ng = amp(t, .002, v * .5, .01, .1, out), lp = filt('lowpass', 350); nsrc(t, .12).connect(lp).connect(ng) },
    snare(t, m, d, v, out) { const g = amp(t, .002, v, .01, .14, out), bp = filt('bandpass', 2000, .8); nsrc(t, .16).connect(bp).connect(g);
      const g2 = amp(t, .002, v * .6, .01, .06, out); osc('triangle', 190, t, t + .08).connect(g2) },
    choir(t, m, d, v, out) { const f = mf(m), g = amp(t, .22, v, d, .4, out), l = osc('sine', 4.8, t, t + d + .4), lg = ac.createGain(); lg.gain.value = f * .008; l.connect(lg);
      const mix = ac.createGain(); [[800, 1], [1150, .6], [2900, .25]].forEach(([ff, gv]) => { const b = filt('bandpass', ff, 6), gg = ac.createGain(); gg.gain.value = gv * 3; mix.connect(b).connect(gg).connect(g) }); // '아' 포먼트
      [-9, 9].forEach(dt => { const o = osc('sawtooth', f, t, t + d + .4, dt); lg.connect(o.frequency); o.connect(mix) }) },
    bell(t, m, d, v, out) { const f = mf(m); [[1, 1, 2.4], [2.76, .4, 1.1], [5.4, .2, .5]].forEach(([r, a, dc]) => { const g = amp(t, .002, v * a, .01, dc, out); osc('sine', f * r, t, t + dc).connect(g) }) },
    kick(t, m, d, v, out) { const g = amp(t, .002, v * 1.6, .01, .28, out), o = osc('sine', 120, t, t + .3); o.frequency.exponentialRampToValueAtTime(42, t + .2); o.connect(g) },
    tom(t, m, d, v, out) { const g = amp(t, .003, v * 1.4, .01, .4, out), o = osc('sine', 115, t, t + .45); o.frequency.exponentialRampToValueAtTime(68, t + .3); o.connect(g);
      const ng = amp(t, .002, v * .4, .01, .08, out); nsrc(t, .1).connect(filt('lowpass', 600)).connect(ng) },
    impact(t, m, d, v, out) { const g = amp(t, .002, v * 9, .08, 1.2, out), o = osc('sine', 75, t, t + 1.2); o.frequency.exponentialRampToValueAtTime(32, t + .9); o.connect(g); // 오케스트라 일격용 저음 폭발
      const ng = amp(t, .001, v * 5, .03, .6, out); nsrc(t, .7).connect(filt('lowpass', 2500)).connect(ng) },
    crash(t, m, d, v, out) { const g = amp(t, .002, v * 1.2, .02, 1.6, out), hp = filt('highpass', 4500); nsrc(t, 1.7).connect(hp).connect(g) },
    hat(t, m, d, v, out) { const g = amp(t, .001, v, .005, .04, out), hp = filt('highpass', 7000); nsrc(t, .05).connect(hp).connect(g) },
  };

  // ---------- 악보 해석 ----------
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const note = s => { const r = /^([A-G])([#b]?)(-?\d)$/.exec(s); return r ? 12 * (+r[3] + 1) + PC[r[1]] + (r[2] === '#' ? 1 : r[2] === 'b' ? -1 : 0) : null };
  const expand = s => { let p; do { p = s; s = s.replace(/\(([^()]*)\)\*(\d+)/g, (_, a, n) => (' ' + a).repeat(+n)) } while (s !== p); return s.replace(/\|/g, ' ').trim().split(/\s+/).filter(Boolean) };
  function parse(str) { let t = 0; const ev = []; for (const tk of expand(str)) { const [n, l] = tk.split(':'), len = +l; if (n !== 'r') ev.push([t, len, n.split('+').map(x => /^[a-z]$/.test(x) ? x : note(x))]); t += len } return { ev, len: t } }
  const QUAL = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], dim: [0, 3, 6], sus4: [0, 5, 7], maj7: [0, 4, 7, 11] };
  function chords(str) { let t = 0; return expand(str).map(tk => { const [c, l] = tk.split(':'), r = /^([A-G][#b]?)(.*)$/.exec(c), o = { t, len: +l, pc: note(r[1] + '0') - 12, iv: QUAL[r[2]] }; t += o.len; return o }) }
  const BASS = { // [길이, 도수] 1=근음 5=5도 8=옥타브 0=쉼
    march: [[4, 1], [4, 5], [4, 1], [4, 5]], half: [[8, 1], [8, 5]], pedal: [[16, 1]], ost: [[2, 1], [2, 8], [2, 1], [2, 8], [2, 1], [2, 8], [2, 5], [2, 8]],
    heart: [[2, 1], [2, 1], [12, 0]], gallop: [[2, 1], [1, 1], [1, 1]],
    calypso: [[3, 1], [3, 1], [2, 5], [4, 1], [4, 5]], swamp: [[4, 1], [4, 0], [4, 5], [4, 0]], waltz: [[6, 1], [6, 5]],
  };
  function gen(sg) { // 코드 진행에서 반주(패드·베이스·아르페지오·타악) 자동 생성
    const ch = [], C = chords(sg.chords), tot = C.reduce((a, c) => a + c.len, 0), at = t => C.find(c => t >= c.t && t < c.t + c.len) || C[C.length - 1];
    for (const m of sg.mel || []) { const p = parse(m.n); ch.push({ i: m.i, v: m.v, ev: p.ev, len: p.len }) }
    if (sg.pad) ch.push({ i: sg.pad[0], v: sg.pad[1], len: tot, ev: C.map(c => [c.t, c.len, c.iv.slice(0, 3).map(x => { let n = 48 + c.pc + x; return n < 52 ? n + 12 : n })]) });
    if (sg.bass) { const P = BASS[sg.bass[0]], ev = []; for (const c of C) { let t = c.t; while (t < c.t + c.len) for (const [l, dg] of P) { if (t >= c.t + c.len) break; if (dg) ev.push([t, Math.min(l, c.t + c.len - t), [36 + c.pc + (dg === 5 ? c.iv[2] : dg === 8 ? 12 : 0)]]); t += l } }
      ch.push({ i: sg.bass[1] || 'bass', v: sg.bass[2] || .35, len: tot, ev }) }
    if (sg.arp) { const [st, ins, v, oc = 0, from = 0] = sg.arp, ev = [], seq = [0, 1, 2, 3, 4, 3, 2, 1]; let k = 0;
      for (let t = from; t < tot; t += st) { const c = at(t), tn = [0, 1, 2].map(j => c.iv[j]).concat([12, 12 + c.iv[1]]); ev.push([t, st, [60 + oc * 12 + c.pc + tn[seq[k++ % 8]] - (c.pc > 4 ? 12 : 0)]]) }
      ch.push({ i: ins, v, len: tot, ev }) }
    if (sg.drum) { const p = parse(sg.drum), ev = []; for (let o = 0; o < tot; o += p.len) for (const [t, l, n] of p.ev) if (o + t < tot) ev.push([o + t, l, n.map(x => x === 't' ? ['timp', 36 + at(o + t).pc] : x)]);
      ch.push({ i: 'drum', v: sg.dv || .3, len: tot, ev }) }
    return { ch, tot, step: 60 / sg.bpm / 4, loop: sg.loop !== false, from: sg.loopFrom || 0 }; // loopFrom: 도입부(1회) 이후 반복 시작 지점
  }

  // ---------- 시퀀서 ----------
  let cur = null, want = null, jEnd = 0, pv = null; // pv = 설정 메뉴 미리듣기 곡
  const DR = { s: 'snare', h: 'hat', k: 'kick', o: 'tom', c: 'crash', x: 'impact' };
  function start(name, isJ) {
    const sg = SONGS[name]; if (!sg) return null; sg._g = sg._g || gen(sg);
    const g = ac.createGain(); g.gain.setValueAtTime(.0001, ac.currentTime); g.gain.linearRampToValueAtTime(1, ac.currentTime + (isJ ? .02 : .4)); g.connect(bgmBus);
    return { name, s: sg._g, g, t0: ac.currentTime + .08, pos: sg._g.ch.map(() => ({ i: 0, n: 0 })) };
  }
  function stop(p, f = .5) { if (!p) return; const t = ac.currentTime; p.g.gain.cancelScheduledValues(t); p.g.gain.setValueAtTime(p.g.gain.value, t); p.g.gain.linearRampToValueAtTime(.0001, t + f); setTimeout(() => p.g.disconnect(), f * 1000 + 2500) }
  function sched(force) {
    if (!ac || (!force && ac.state !== 'running')) return;
    const now = ac.currentTime;
    if (!cur && now >= jEnd && want) cur = start(want);
    if (!cur) return;
    const s = cur.s, hor = now + .15;
    s.ch.forEach((c, k) => { const ps = cur.pos[k]; if (!c.ev.length) return;
      for (;;) { if (ps.i >= c.ev.length) { if (!s.loop) return; ps.i = c.ev.findIndex(e => e[0] >= s.from); ps.n++; if (ps.i < 0) return }
        const [st, l, ns] = c.ev[ps.i], L = c.len - s.from, t = cur.t0 + (ps.n ? c.len + (ps.n - 1) * L + st - s.from : st) * s.step; if (t > hor) break; ps.i++;
        if (t < now - .05) continue;
        for (const n of ns) { if (c.i === 'drum') { if (Array.isArray(n)) VO.timp(t, n[1], .3, c.v * 1.1, cur.g); else if (DR[n]) VO[DR[n]](t, 0, .1, c.v, cur.g) } else VO[c.i](t, n, l * s.step * .95, c.v, cur.g) } } });
    if (!s.loop && now > cur.t0 + s.tot * s.step + 1.5) { stop(cur, .1); cur = null }
  }

  // 타격 순간 BGM을 잠깐 낮춰(덕킹) 효과음이 뚫고 나오게 함: 같은 음량이라도 타격이 훨씬 세게 들린다
  function duck(d = .6, t = .25, dl = 0) { if (!ac || !opt.b) return; const f = () => { const b = .7 * lv(opt.b), n = ac.currentTime, g = bgmBus.gain; g.cancelScheduledValues(n); g.setValueAtTime(b * d, n); g.linearRampToValueAtTime(b, n + t) }; dl > 0 ? setTimeout(f, dl * 1000) : f() }
  // ---------- 효과음 헬퍼 ----------
  let sg = 1, pvr = 1; // 효과음별 음량 보정(GAIN) / 재생마다 음정 미세 변화(단조로움 방지)
  const GAIN = { skill: 3, slash: 3, miss: 3, enc: 4, craft: 3, win: 3, heal: 3, harvest: 3, pickup: 6, coin: 4, chest: 3, sleep: 3, wipe: 4, menu: 3, close: 4, cursor: 4, ehit: 2.4, magic: 1, discover: 2.5, bite: 2, water: 2, crit: 1.3, hit: 2.2, super: 2, weak: 2.5, chop: .8 };
  function tn(f, d, o = {}) { if (!ac) return; const t = ac.currentTime + (o.dl || 0), out = o.ech ? (() => { const x = ac.createGain(); x.connect(dst); const e = ac.createGain(); e.gain.value = .5; x.connect(e).connect(echoIn); return x })() : dst;
    const g = amp(t, o.a || .003, (o.v || .05) * sg, o.h || .01, d, out), oo = osc(o.type || 'square', f * pvr, t, t + d + .05); if (o.to) oo.frequency.exponentialRampToValueAtTime(Math.max(20, o.to * pvr), t + d); oo.connect(g) }
  function nz(d, o = {}) { if (!ac) return; const t = ac.currentTime + (o.dl || 0), g = amp(t, o.a || .003, (o.v || .2) * sg, o.h || .01, d, dst), b = filt(o.ft || 'lowpass', o.ff || 1500, o.q || .7);
    if (o.ff2) b.frequency.exponentialRampToValueAtTime(o.ff2, t + d); nsrc(t, d + (o.h || 0)).connect(b).connect(g) }
  const arp = (ns, gap, o) => ns.forEach((n, i) => tn(mf(note(n)), o.d || .25, Object.assign({}, o, { dl: (o.dl || 0) + i * gap })));
  const PUNCH = new Set(['slash', 'hit', 'crit', 'ehit', 'heavy', 'super', 'weak']), DUCK = { hit: [.7, .16], ehit: [.72, .16], crit: [.4, .4], heavy: [.35, .5], super: [.55, .35] };
  const VAR = { hit: .12, ehit: .1, slash: .1, crit: .06, miss: .12, heavy: .08 };
  const SFX = {
    // 타격: 저음 쿵(몸통) + 노이즈 타격 + 고음 딱(찰나) 3층. i = 강도(기본 1)
    slash: (i = 1) => { nz(.16, { v: .3, ft: 'bandpass', ff: 600, ff2: 4200, q: 1.4 }); tn(1500, .09, { type: 'sawtooth', v: .025, to: 450 }); tn(3400, .05, { type: 'sine', v: .03, dl: .06, to: 1800 }) },
    hit: (i = 1) => { tn(150 * (.8 + i * .2), .18, { type: 'sine', v: .3 * i, to: 44 }); tn(62, .22, { type: 'sine', v: .3, to: 34 }); nz(.14, { v: .5, ff: 2400, ff2: 220 }); nz(.06, { v: .45, ft: 'bandpass', ff: 3200, ff2: 900, q: 1 }); tn(2400, .03, { v: .06 }); tn(1100, .05, { type: 'sawtooth', v: .05, to: 300 }) },
    crit: (i = 1) => { tn(110, .5, { type: 'sine', v: .5, to: 30 }); tn(55, .45, { type: 'sine', v: .4, to: 28 }); nz(.38, { v: .65, ff: 4000, ff2: 150 }); tn(1900, .18, { type: 'square', v: .07, to: 600 }); tn(3300, .24, { type: 'sine', v: .07, dl: .02, to: 2400, ech: 1 });
      tn(85, .32, { type: 'sine', v: .35, dl: .1, to: 28 }); nz(.2, { v: .35, ft: 'bandpass', ff: 1200, ff2: 400, q: 2, dl: .1 }); tn(1568, .5, { type: 'triangle', v: .05, dl: .08, ech: 1 }); tn(2349, .45, { type: 'triangle', v: .04, dl: .12, ech: 1 }) },
    ehit: (i = 1) => { tn(210, .22, { type: 'sine', v: .34, to: 56 }); tn(70, .25, { type: 'sine', v: .28, to: 34 }); nz(.16, { v: .38, ff: 1500, ff2: 180 }); tn(340, .18, { type: 'sawtooth', v: .06, dl: .05, to: 140 }); nz(.06, { v: .3, ft: 'bandpass', ff: 2000, ff2: 700, q: 1 }) },
    heavy: () => { tn(78, .7, { type: 'sine', v: .6, to: 24 }); tn(46, .6, { type: 'sine', v: .45, to: 24 }); nz(.6, { v: .6, ff: 1200, ff2: 60 }); nz(.07, { v: .5, ft: 'bandpass', ff: 2500, ff2: 600 }); tn(52, .5, { type: 'sawtooth', v: .09, dl: .02, to: 28 }); nz(.25, { v: .25, ft: 'bandpass', ff: 600, ff2: 200, dl: .12 }) },
    // 효과가 굉장했다 / 별로: 약점을 찌르는 쾌감의 상승 스팅 / 맥빠지는 하강음
    super: () => { tn(98, .35, { type: 'sine', v: .4, to: 40 }); nz(.2, { v: .4, ft: 'bandpass', ff: 3000, ff2: 900, q: 1 }); arp(['G5', 'D6', 'G6', 'B6', 'D7'], .045, { type: 'triangle', v: .06, d: .35, ech: 1, dl: .04 }); tn(3500, .3, { type: 'sine', v: .05, dl: .2, to: 5000, ech: 1 }) },
    weak: () => { tn(220, .3, { type: 'triangle', v: .12, to: 110 }); nz(.2, { v: .2, ft: 'bandpass', ff: 900, ff2: 300, q: 1.5 }); tn(165, .25, { type: 'sine', v: .1, dl: .12, to: 80 }) },
    miss: () => nz(.18, { v: .18, ft: 'bandpass', ff: 2600, ff2: 600, q: 2 }),
    magic: () => { arp(['C5', 'E5', 'G#5', 'C6', 'E6', 'G#6'], .045, { type: 'triangle', v: .05, d: .3, ech: 1 }); nz(.45, { v: .07, ft: 'highpass', ff: 3500, ff2: 8000 }) },
    heal: () => arp(['G5', 'C6', 'E6', 'G6', 'C7'], .06, { type: 'triangle', v: .05, d: .35, ech: 1 }),
    enc: () => { nz(.4, { v: .25, ft: 'bandpass', ff: 300, ff2: 4500, q: 3 }); tn(110, .4, { type: 'sawtooth', v: .05, to: 520 }) },
    craft: () => { [0, .15].forEach(dl => { tn(2200, .12, { v: .035, dl }); tn(3300, .18, { type: 'sine', v: .05, dl }) }); tn(1046, .4, { type: 'triangle', v: .06, dl: .32, ech: 1 }) },
    win: () => { tn(784, .07, { v: .04 }); tn(1046, .07, { v: .04, dl: .07 }); tn(1568, .35, { type: 'triangle', v: .07, dl: .14, ech: 1 }) },
    lvl: () => jingle('levelup'),
    skill: () => { tn(392, .09, { type: 'square', v: .04 }); tn(523, .09, { type: 'square', v: .04, dl: .09 }); tn(659, .09, { type: 'square', v: .04, dl: .18 });
      arp(['G5', 'C6', 'E6', 'G6', 'C7'], .07, { type: 'triangle', v: .06, d: .5, dl: .3, ech: 1 }); tn(2093, .6, { type: 'sine', v: .05, dl: .65, ech: 1 }); nz(.7, { v: .05, ft: 'highpass', ff: 5000, ff2: 9500, dl: .35 }) },
    chop: () => { tn(170, .1, { type: 'triangle', v: .35, to: 105 }); nz(.08, { v: .3, ff: 900 }); tn(620, .03, { v: .025 }) },
    mine: () => { tn(1900, .06, { v: .045, to: 1500 }); tn(2900, .12, { type: 'triangle', v: .05 }); nz(.06, { v: .25, ft: 'highpass', ff: 2500 }) },
    dig: () => { nz(.13, { v: .32, ff: 700, ff2: 220 }); tn(120, .06, { type: 'triangle', v: .15 }) },
    grass: () => { nz(.09, { v: .22, ft: 'highpass', ff: 3000, ff2: 6500 }); nz(.06, { v: .12, ft: 'bandpass', ff: 1800, dl: .04 }) },
    water: () => { for (let i = 0; i < 4; i++) tn(450 + Math.random() * 400, .06, { type: 'sine', v: .08, to: 1100, dl: i * .045 }); nz(.28, { v: .1, ff: 1500 }) },
    plant: () => { tn(300, .09, { type: 'sine', v: .14, to: 520 }); nz(.05, { v: .12, ff: 600 }) },
    harvest: () => { tn(660, .06, { v: .04 }); tn(990, .2, { type: 'triangle', v: .07, dl: .06, ech: 1 }) },
    place: () => { tn(140, .09, { type: 'triangle', v: .28, to: 85 }); nz(.06, { v: .2, ff: 1200 }) },
    pickup: () => { tn(1318, .05, { v: .03 }); tn(1760, .1, { v: .03, dl: .05 }) },
    coin: () => { tn(1568, .05, { v: .03 }); tn(2093, .18, { type: 'triangle', v: .05, dl: .05, ech: 1 }) },
    chest: () => { tn(85, .35, { type: 'sawtooth', v: .035, to: 150, a: .1 }); arp(['C5', 'G5', 'C6', 'E6'], .09, { type: 'triangle', v: .06, d: .4, dl: .38, ech: 1 }) },
    splash: () => { nz(.45, { v: .3, ff: 2600, ff2: 380 }); tn(260, .16, { type: 'sine', v: .12, to: 115 }) },
    bite: () => { nz(.2, { v: .2, ff: 2000, ff2: 400 }); tn(1200, .05, { v: .04, dl: .05 }); tn(1200, .05, { v: .04, dl: .14 }) },
    sleep: () => arp(['G5', 'E5', 'C5', 'G4'], .32, { type: 'triangle', v: .05, d: .7, ech: 1 }),
    discover: () => { arp(['D5', 'A5', 'F#5', 'D6', 'E6', 'A6'], .08, { type: 'triangle', v: .06, d: .5, ech: 1 }); nz(.8, { v: .05, ft: 'highpass', ff: 5000, ff2: 9000, dl: .3 }) },
    wipe: () => arp(['E5', 'C5', 'A4', 'F4', 'D#4'], .18, { type: 'square', v: .04, d: .4, ech: 1 }),
    menu: () => tn(880, .06, { v: .03, to: 1320 }),
    close: () => tn(1320, .06, { v: .03, to: 880 }),
    cursor: () => tn(1760, .025, { v: .022 }),
    thunder: () => { if (!ac) return; const t = ac.currentTime; nz(.18, { v: .5, ft: 'highpass', ff: 1200, ff2: 300 });
      const g = ac.createGain(), lp = filt('lowpass', 220); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.9, t + .08);
      for (let k = 1; k < 14; k++) g.gain.setValueAtTime(.9 * Math.pow(.78, k) * (.6 + Math.random() * .6), t + .08 + k * .18);
      g.gain.exponentialRampToValueAtTime(.0001, t + 3.2); nsrc(t, 3.3).connect(lp).connect(g).connect(sfxBus); tn(48, 2.2, { type: 'sine', v: .25, to: 32, a: .1 }) },
  };

  // ---------- 비 (루프) ----------
  let rainG = null;
  function rain(on) {
    if (!ac) return; const t = ac.currentTime;
    if (on && !rainG) { rainG = ac.createGain(); rainG.gain.setValueAtTime(.0001, t); rainG.gain.linearRampToValueAtTime(.22, t + 2.5); rainG.connect(sfxBus);
      const mk = (ty, f, v) => { const s = ac.createBufferSource(); s.buffer = NB; s.loop = true; const b = filt(ty, f, .5), g = ac.createGain(); g.gain.value = v; s.connect(b).connect(g).connect(rainG); s.start(t, Math.random()); rainG._s = (rainG._s || []).concat(s) };
      mk('lowpass', 900, 1); mk('highpass', 5000, .35); }
    else if (!on && rainG) { const g = rainG; rainG = null; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(.0001, t + 3); setTimeout(() => { g._s.forEach(s => s.stop()); g.disconnect() }, 3200) }
  }

  function jingle(name) { if (!init()) return; const sg = SONGS[name]; if (!sg) return; stop(cur, .08); cur = start(name, true); jEnd = ac.currentTime + cur.s.tot * cur.s.step + .3 }

  window.SND = {
    songs: SONGS, sfx: Object.keys(SFX), _gen: gen, _sched: sched,
    add(o) { Object.assign(SONGS, o) },
    ac: () => init(), out: () => (init(), sfxBus),
    play(k, ...a) { if (!init() || !opt.s) return; sg = GAIN[k] || 1; pvr = VAR[k] ? 1 + (Math.random() - .5) * VAR[k] : 1; dst = PUNCH.has(k) ? punchBus : sfxBus; if (DUCK[k]) duck(DUCK[k][0], DUCK[k][1]); try { SFX[k] && SFX[k](...a) } catch (e) { } sg = 1; pvr = 1; dst = sfxBus },
    // 스킬 효과음 키트: SND.kit(fn,gain,vari) 안에서 tn/nz/arp 등 사용 (skill_sfx.js)
    kit(fn, g = 1, vari = .1) { if (!init() || !opt.s) return; sg = g; pvr = 1 + (Math.random() - .5) * vari; dst = punchBus; try { fn({ tn, nz, arp, note, mf, duck, ac, echoIn, sfxBus, rnd: Math.random }) } catch (e) { console.error('snd', e) } sg = 1; pvr = 1; dst = sfxBus },
    preview(k) { pv = k || null; if (k && ac) { stop(cur); cur = null; jEnd = 0 } },
    bgm(name) { want = pv || name || null; if (!ac || cur && cur.name === want || ac.currentTime < jEnd) return; stop(cur); cur = want ? start(want) : null },
    jingle(n) { try { jingle(n) } catch (e) { } },
    // 컷신 곡: 필드 BGM을 끊고 재생(컷신이 끝나거나 건너뛰면 cueEnd로 페이드아웃 → 필드 BGM 복귀)
    cue(n) { try { if (!init() || !SONGS[n]) return; stop(cur, .5); cur = start(n, true); jEnd = ac.currentTime + cur.s.tot * cur.s.step + .3 } catch (e) { } },
    cueEnd() { try { if (!ac) return; stop(cur, .9); cur = null; jEnd = 0 } catch (e) { } },
    rain(on) { try { rain(!!on && !!opt.s) } catch (e) { } },
    get: () => Object.assign({}, opt), playing: () => cur ? cur.name : null,
    set(o) { Object.assign(opt, o); try { localStorage.setItem('sbx_snd', JSON.stringify(opt)) } catch (e) { } if (!ac) return; const t = ac.currentTime;
      bgmBus.gain.setTargetAtTime(.7 * lv(opt.b), t, .05); sfxBus.gain.setTargetAtTime(.9 * lv(opt.s), t, .05) },
    tone(f, d, type = 'square', v = .05, sl = 0, dl = 0) { if (!init() || !opt.s) return; tn(f, d, { type, v, dl, to: sl ? Math.max(30, f + sl) : 0 }) },
    noise(d, v = .08) { if (!init() || !opt.s) return; nz(d, { v: v * 2.5, ff: 6000 }) },
  };
})();
