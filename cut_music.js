// 컷신 전용 곡 25편 — 전부 오리지널 작곡. 곡 이름 = 컷신 키(cs_<키>). 반복 없음(loop:false).
// 표기·악기는 music.js와 동일. 일격·타이밍은 컷신 샷 전환 시각에 맞춰 설계(스텝 길이 = 60/bpm/4 초).
(() => {
  if (!window.SND) return;
  // 타악 롤: from~to 스텝 사이를 점점 빠르게 두드림
  const roll = (p, from, to) => { let t = from, g = 5, s = from ? `r:${from}` : ''; while (t < to) { s += ` ${p}:1 r:${Math.max(0, Math.round(g) - 1)}`; t += Math.round(g); g = Math.max(1, g * .86) } return s };
  // 보스 변신: 0~32 도입(성격) → 32~64 긴장 상승 → 64 일격(변신) → 72~112 여운
  const boss = o => ({
    bpm: 133.333, loop: false, chords: o.chords,
    mel: [...o.intro,
      { i: 'timp', v: .2, n: roll(o.root, 30, 64) },
      { i: 'impact', v: .08, n: `r:64 ${o.root}:8` }, { i: 'crash', v: .1, n: 'r:64 C4:8' },
      { i: 'brass', v: .15, n: `r:64 ${o.hit[0]}:20` }, { i: 'choir', v: .12, n: `r:64 ${o.hit[1]}:44` },
      ...o.after],
    pad: ['strings', .04], bass: [o.bass || 'pedal', 'bass', .28],
  });
  // 제단 악마 등장: 0~rv 도입 → rv 일격
  const altar = o => ({
    bpm: 104.35, loop: false, chords: o.chords,
    mel: [...o.intro,
      { i: 'timp', v: .2, n: roll(o.root, o.rv - 12, o.rv) },
      { i: 'impact', v: .085, n: `r:${o.rv} ${o.root}:8` }, { i: 'crash', v: .1, n: `r:${o.rv} C4:8` },
      { i: 'brass', v: .15, n: `r:${o.rv} ${o.hit[0]}:16` }, { i: 'choir', v: .12, n: `r:${o.rv} ${o.hit[1]}:40` },
      ...o.after],
    pad: ['strings', .04], bass: ['pedal', 'bass', .26],
  });

  SND.add({
    // ───── 프롤로그 22초: 파도 → 낯선 해안 → 항구의 불빛(희망)
    cs_pro: { bpm: 60, loop: false, chords: 'Am:16 F:16 C:16 G:16 F:16 G:16',
      mel: [{ i: 'flute', v: .15, n: 'r:20 E5:8 C5:4 D5:4 | E5:6 G5:2 E5:4 D5:4 | C5:12 r:4 | r:2 D5:2 E5:4 G5:8 A5:8 | G5:4 E5:4 C5:8' },
        { i: 'bell', v: .07, n: 'r:66 C6:6 E6:6 G6:6 C7:12' }, { i: 'brass', v: .09, n: 'r:66 C4+E4+G4:24' }],
      pad: ['strings', .04], bass: ['pedal', 'bass', .25], arp: [4, 'harp', .05] },

    // ───── 기억 조각 0~7 (11.6초, 샷 전환 5.8초)
    cs_mem0: { bpm: 90, loop: false, chords: 'C:16 Am:16 F:16 G:16 C:16', // 따뜻한 손
      mel: [{ i: 'flute', v: .16, n: 'E5:4 G5:4 C6:6 B5:2 | A5:4 G5:4 E5:8 | F5:4 A5:4 G5:6 E5:2 | D5:8 G5:8 | E5:8 C5:8' }],
      pad: ['strings', .04], bass: ['half', 'bass', .28], arp: [2, 'harp', .05] },
    cs_mem1: { bpm: 80, loop: false, chords: 'Dm:16 Bb:16 F:16 C:16 Dm:16', // 얼음 꽃
      mel: [{ i: 'bell', v: .1, n: 'D6:8 F6:4 A6:4 | G6:8 E6:8 | F6:8 A6:4 C7:4 | G6:8 E6:8 | D6:16' }],
      pad: ['strings', .04], bass: ['pedal', 'bass', .22], arp: [4, 'harp', .04, 1] },
    cs_mem2: { bpm: 76, loop: false, chords: 'Gm:16 Eb:16 Cm:16 D:16 Gm:16', // 아버지의 지도
      mel: [{ i: 'brass', v: .12, n: 'G3:8 Bb3:4 D4:4 | Eb4:8 D4:4 Bb3:4 | C4:8 Eb4:4 G4:4 | F#4:12 D4:4 | G4:16' }],
      pad: ['strings', .04], bass: ['march', 'pizz', .25] },
    cs_mem3: { bpm: 108, loop: false, chords: 'D:16 G:16 A:16 D:16 G:8 A:8 D:16', // 황금 가면
      mel: [{ i: 'flute', v: .16, n: 'D5:2 F#5:2 A5:4 F#5:2 D5:2 A4:4 | B4:2 D5:2 G5:4 D5:2 B4:2 G4:4 | A4:2 C#5:2 E5:4 A5:2 E5:2 C#5:4 | D5:4 F#5:4 A5:4 D6:4 | B5:4 G5:4 C#6:4 A5:4 | D6:16' }],
      pad: ['strings', .035], bass: ['march', 'pizz', .3], drum: 'k:4 h:2 h:2 s:4 h:4', dv: .1 },
    cs_mem4: { bpm: 72, loop: false, chords: 'Am:16 F:16 C:16 E:16', // 이름 쓰기
      mel: [{ i: 'harp', v: .1, n: 'A4:4 C5:4 E5:8 | F5:4 E5:4 C5:8 | C5:4 E5:4 G5:8 | E5:4 G#4:4 B4:8' },
        { i: 'bell', v: .08, n: 'r:28 E6:12 A6:16' }],
      pad: ['strings', .035], bass: ['pedal', 'bass', .22] },
    cs_mem5: { bpm: 96, loop: false, chords: 'F:16 Bb:16 C:16 Dm:16 F:16', // 성벽의 병사들
      mel: [{ i: 'brass', v: .15, n: 'F4:4 A4:2 C5:2 F5:8 | D5:4 Bb4:2 D5:2 F5:8 | E5:4 G5:4 C6:8 | A5:4 F5:4 D5:8 | F5:16' }],
      pad: ['strings', .04], bass: ['march', 'pizz', .3], drum: 't:4 s:2 s:2 t:4 r:4', dv: .12 },
    cs_mem6: { bpm: 70, loop: false, chords: 'Cm:16 Gb:16 Cm:16 G:16', // 잠들지 않는 왕
      mel: [{ i: 'choir', v: .1, n: 'C4+Eb4:16 Gb3+Db4:16 C4+Eb4:16 B3+D4:16' },
        { i: 'hat', v: .08, n: '(C4:1 r:7)*8' }, { i: 'bell', v: .07, n: 'r:34 Gb4:12' }],
      pad: ['strings', .03], bass: ['heart', 'bass', .3] },
    cs_mem7: { bpm: 64, loop: false, chords: 'Dm:16 Bb:16 Gm:16 A:16', // 검은 해 전날 밤
      mel: [{ i: 'choir', v: .1, n: 'D4+A4:16 Bb3+F4:16 G3+D4:16 A3+E4:16' },
        { i: 'harp', v: .09, n: 'r:24 A4:4 D5:4 F5:8 | E5:4 D5:4 A4:8 | D5:8 C5:4 A4:4' },
        { i: 'bell', v: .08, n: 'r:4 D5:8 r:8 A4:8' }, { i: 'timp', v: .12, n: '(D2:1 r:7)*8' }],
      pad: ['strings', .035], bass: ['pedal', 'bass', .25] },

    // ───── 기억 조각 8: 검은 해 (21.4초) 제단 → 봉인의 서리
    cs_mem8: { bpm: 60, loop: false, chords: 'Bm:21 G:21 F#:18 Bm:36',
      mel: [{ i: 'choir', v: .11, n: 'B2+F#3+B3:21 G2+D3+G3:21 F#2+C#3+F#3:18 B2+F#3+B3:36' },
        { i: 'timp', v: .14, n: '(B1:1 r:7)*12' }, { i: 'bell', v: .1, n: 'r:21 B3:12' },
        { i: 'impact', v: .09, n: 'r:42 B1:16' }, { i: 'crash', v: .11, n: 'r:42 C4:8' },
        { i: 'bell', v: .09, n: 'r:46 F#6:4 B6:4 D7:4 F#7:8' },
        { i: 'flute', v: .14, n: 'r:62 B5:8 A5:4 F#5:4 | G5:8 F#5:8' }],
      pad: ['strings', .04], bass: ['pedal', 'bass', .25] },

    // ───── 보스 변신 (11.4초) — 64스텝(7.2초)에 변신 일격
    cs_boss0: boss({ root: 'D2', hit: ['D3+A3+D4', 'D3+F3+A3'], bass: 'heart', // 항만장 볼크 → 녹슨 기사
      chords: 'Dm:32 Gm:16 A:16 Dm:16 Bb:16 A:8 Dm:8',
      intro: [{ i: 'pizz', v: .2, n: 'D3:4 r:4 A3:4 r:4 D3:4 r:4 F3:4 E3:4 | D3:4 r:4 G3:4 r:4 Bb3:4 A3:4 G3:4 F3:4' }],
      after: [{ i: 'brass', v: .16, n: 'r:72 D4:6 F4:2 A4:8 | G4:6 F4:2 E4:8 | D4:8' }] }),
    cs_boss1: boss({ root: 'E2', hit: ['E3+B3+E4', 'E3+G3+B3'], bass: 'swamp', // 이졸데(늪의 마녀)
      chords: 'Em:32 C:16 D:16 Em:16 C:16 B:16',
      intro: [{ i: 'flute', v: .17, n: 'E5:6 F#5:2 G5:8 | B5:6 A5:2 G5:8 | F#5:8 E5:8 | D#5:8 B4:8' }],
      after: [{ i: 'flute', v: .17, n: 'r:72 B4:8 E5:4 G5:4 | F#5:8 D#5:8 | E5:8' }] }),
    cs_boss2: boss({ root: 'A1', hit: ['A2+E3+A3', 'A3+C4+E4'], // 가라앉은 신전의 기도
      chords: 'Am:32 F:16 E:16 Am:16 F:16 E:16',
      intro: [{ i: 'choir', v: .12, n: 'A3:8 C4:8 B3:8 A3:8 | C4:8 E4:8 D4:8 B3:8' }, { i: 'bell', v: .07, n: '(A5:1 r:15)*4' }],
      after: [{ i: 'flute', v: .17, n: 'r:72 E5:8 A5:8 | G5:8 E5:8 | A5:8' }] }),
    cs_boss3: boss({ root: 'G2', hit: ['G2+D3+G3', 'G3+Bb3+D4'], bass: 'march', // 촌장 브란 → 숲의 신(잔치 → 불길)
      chords: 'G:32 C:16 D:16 Gm:16 Eb:16 D:8 Gm:8',
      intro: [{ i: 'flute', v: .16, n: 'G4:4 B4:4 D5:8 B4:4 G4:4 D5:8 | Eb5:4 C5:4 G4:8 Bb4:4 A4:4 D5:8' }],
      after: [{ i: 'brass', v: .15, n: 'r:72 D4:8 G4:8 | Bb4:8 A4:8 | G4:8' }] }),
    cs_boss4: boss({ root: 'C2', hit: ['C3+G3+C4', 'C3+Eb3+G3'], // 대심문관 세베린 → 리치(재)
      chords: 'Cm:32 Ab:16 G:16 Cm:16 Ab:16 G:8 Cm:8',
      intro: [{ i: 'strings', v: .09, n: 'G4:8 Eb4:8 C4:16 | Ab4:8 G4:8 F4:16' }, { i: 'harp', v: .06, n: '(C6:1 r:3 Eb6:1 r:3)*8' }],
      after: [{ i: 'brass', v: .16, n: 'r:72 G4:6 F4:2 Eb4:8 | D4:8 C4:8 | G3:8' }] }),
    cs_boss5: boss({ root: 'D2', hit: ['D3+A3+D4', 'D3+F3+A3'], // 황금 가면의 왕제 → 파라오 미라(사막)
      chords: 'Dm:32 Eb:16 Dm:16 Cm:16 Eb:8 Dm:24',
      intro: [{ i: 'flute', v: .16, n: 'D5:4 Eb5:2 F#5:2 G5:8 | F#5:4 Eb5:2 D5:2 A4:8 | Eb5:4 F#5:2 G5:2 A5:8 | G5:4 F#5:4 Eb5:8' },
        { i: 'tom', v: .12, n: '(D3:4 r:4 D3:2 D3:2 r:4)*4' }],
      after: [{ i: 'flute', v: .17, n: 'r:72 A5:4 G5:2 F#5:2 Eb5:8 | D5:16 | A4:8' }] }),
    cs_boss6: boss({ root: 'C2', hit: ['C3+Gb3+C4', 'C3+Eb3+Gb3'], bass: 'heart', // 수석 장인 바르토 → 미궁의 주인(흑광석)
      chords: 'Cm:32 Db:16 Cm:16 Gb:16 G:16 Cm:16',
      intro: [{ i: 'bell', v: .1, n: '(C3:2 r:6)*8' }, { i: 'kick', v: .12, n: '(C2:4 r:4)*8' }, { i: 'brass', v: .1, n: 'C3:16 Db3:16 C3:16 Gb3:16' }],
      after: [{ i: 'brass', v: .16, n: 'r:72 C4:4 Db4:4 Gb4:8 | G4:8 Eb4:8 | C4:8' }] }),
    cs_boss7: boss({ root: 'E2', hit: ['E3+B3+E4', 'E3+G3+B3'], bass: 'gallop', // 궁정 서기 카시안 → 염마 장군(불길)
      chords: 'Em:16 C:16 Am:16 B:16 Em:16 C:16 B:16',
      intro: [{ i: 'snare', v: .14, n: '(C4:2 C4:2 r:2 C4:2 C4:2 r:6)*4' },
        { i: 'brass', v: .13, n: 'E4:2 E4:2 G4:2 E4:2 B4:4 A4:4 | E4:2 E4:2 G4:2 E4:2 C5:4 B4:4 | A4:2 A4:2 C5:2 A4:2 E5:4 D5:4 | B4:2 B4:2 D#5:2 B4:2 F#5:4 E5:4' }],
      after: [{ i: 'brass', v: .16, n: 'r:72 E5:8 G5:4 B5:4 | A5:8 G5:8 | E5:8' }] }),
    cs_boss8: boss({ root: 'F#2', hit: ['F#3+C#4+F#4', 'F#3+A3+C#4'], // 왕비 에일린 → 아이스 퀸(자장가·서리)
      chords: 'F#m:32 D:16 E:16 F#m:16 D:16 C#:16',
      intro: [{ i: 'harp', v: .1, n: 'A4:4 C#5:4 F#5:8 | E5:4 C#5:4 A4:8 | B4:4 D5:4 F#5:8 | E5:8 C#5:8' }, { i: 'bell', v: .06, n: '(F#6:1 r:7)*8' }],
      after: [{ i: 'bell', v: .1, n: 'r:72 C#6:8 F#6:8 | E6:8 C#6:8 | A5:8' }] }),

    // ───── 석판(10초): 이름이 불리는 순간 낙인이 타오름 (32스텝 = 4.4초)
    cs_slab: { bpm: 109.09, loop: false, chords: 'Cm:32 Ab:16 G:16 Cm:24',
      mel: [{ i: 'choir', v: .08, n: 'C3+G3:32' }, { i: 'bell', v: .07, n: 'r:8 G4:8 r:8 Eb4:8' },
        { i: 'timp', v: .18, n: roll('C2', 20, 32) },
        { i: 'impact', v: .09, n: 'r:32 C2:8' }, { i: 'crash', v: .1, n: 'r:32 C4:8' }, { i: 'bell', v: .15, n: 'r:32 C5+G5:12' },
        { i: 'brass', v: .16, n: 'r:32 C3+G3+C4:16' }, { i: 'choir', v: .12, n: 'r:34 C4+Eb4+G4:50' },
        { i: 'strings', v: .08, n: 'r:36 C4:4 Eb4:4 G4:8 | Ab4:8 G4:8 | C5:16' }],
      pad: ['strings', .04], bass: ['heart', 'bass', .32] },

    // ───── 폭풍(14.4초): 폭풍 → 장벽이 걷힘(32스텝) → 섬들이 드러남(67스텝)
    cs_storm: { bpm: 109.09, loop: false, chords: 'Dm:32 Bb:16 D:19 G:16 A:16 D:13',
      mel: [{ i: 'timp', v: .18, n: roll('D2', 0, 32) },
        { i: 'impact', v: .1, n: 'r:14 D1:6 r:6 A0:6' }, { i: 'crash', v: .06, n: 'r:26 C4:6' },
        { i: 'brass', v: .13, n: 'r:32 D4+F#4+A4:20' },
        { i: 'harp', v: .07, n: 'r:32 D5:1 F#5:1 A5:1 D6:1 F#6:1 A6:1 D7:1' },
        { i: 'flute', v: .15, n: 'r:40 A5:4 F#5:4 D6:8 | C#6:4 A5:4 F#5:8' },
        { i: 'bell', v: .09, n: 'r:67 D6:4 F#6:4 A6:4 D7:12' },
        { i: 'flute', v: .16, n: 'r:70 A5:8 D6:8 F#6:8 A6:16' }],
      pad: ['strings', .04], bass: ['pedal', 'bass', .26], arp: [4, 'harp', .045, 0, 67] },

    // ───── 제단 악마 등장(8.8~11.2초) — 일격 시점에 맞춤
    cs_alt0: altar({ root: 'B1', rv: 32, hit: ['B2+F#3+B3', 'B3+D4+F#4'], chords: 'Bm:32 G:16 F#:24', // 세로스(수명·불꽃)
      intro: [{ i: 'bell', v: .08, n: '(B5:1 r:3)*8' }, { i: 'flute', v: .1, n: 'F#4:8 D4:8 B3:16' }],
      after: [{ i: 'brass', v: .16, n: 'r:34 B4:4 D5:4 F#5:8 | E5:8 C#5:8' }] }),
    cs_alt1: altar({ root: 'E2', rv: 32, hit: ['E3+B3+E4', 'E3+G3+B3'], chords: 'Em:32 C:16 B:24', // 므네(기억·책장)
      intro: [{ i: 'harp', v: .06, n: '(E5:1 G5:1 B5:1 E6:1 r:4)*4' }, { i: 'choir', v: .07, n: 'E4+G4+B4:32' }],
      after: [{ i: 'flute', v: .16, n: 'r:34 B5:6 A5:2 G5:4 E5:4 | F#5:8 D#5:8' }, { i: 'bell', v: .06, n: '(E6:1 r:7)*5' }] }),
    cs_alt2: altar({ root: 'D2', rv: 32, hit: ['D3+Ab3+D4', 'D3+F3+Ab3'], chords: 'Dm:32 Gb:16 A:24', // 옵트(눈·응시)
      intro: [{ i: 'pluck', v: .07, n: '(A5:1 r:7 Eb6:1 r:7)*2' }, { i: 'kick', v: .1, n: '(D2:2 r:2 D2:2 r:10)*2' }],
      after: [{ i: 'brass', v: .16, n: 'r:34 D4:4 Ab4:4 D5:8 | C5:4 Gb4:4 A4:8' }, { i: 'kick', v: .1, n: 'r:34 (D2:2 r:2 D2:2 r:10)*2' }] }),
    cs_alt3: altar({ root: 'G1', rv: 49, hit: ['G3+D4+G4', 'G3+Bb3+D4'], chords: 'Gm:48 Eb:16 D:24', // 누밀(이름·서약)
      intro: [{ i: 'choir', v: .09, n: 'G4:16 Bb4:16 D5:16' }, { i: 'bell', v: .07, n: 'r:8 D6:4 r:12 G6:4 r:12 Bb5:4' }],
      after: [{ i: 'flute', v: .16, n: 'r:56 D5:8 G5:8 | F5:4 Eb5:4 D5:8' }] }),
  });
})();
