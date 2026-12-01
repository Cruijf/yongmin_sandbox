// 배경음악 9곡 — 전부 오리지널 작곡 (SFC 젤다풍 편성: 금관 리드·현 패드·하프·팀파니)
// 표기: 음이름+옥타브:길이(16분음표 단위), r=쉼표, (…)*n=반복, |=마디 구분(무시)
// chords에서 패드·베이스·아르페지오·타악기가 자동 생성됨 (audio.js gen())
SND.add({
  // 초원 섬(봄·낮) — F장조 행진곡풍
  meadow: { bpm: 126, chords: 'F:16 Bb:8 C:8 F:16 Gm:8 C:8 F:16 Bb:8 Am:8 Gm:8 C:8 F:16 | Bb:16 C:16 F:16 Dm:16 Gm:16 C:8 F:8 Gm:8 C:8 F:16',
    mel: [{ i: 'brass', v: .16, n: 'F4:6 C5:2 C5:4 A4:2 C5:2 | D5:4 C5:2 A4:2 G4:8 | A4:4 Bb4:2 C5:2 F5:6 E5:2 | D5:2 C5:2 Bb4:2 A4:2 G4:4 r:4 | F4:6 C5:2 C5:4 A4:2 C5:2 | D5:4 F5:2 E5:2 D5:4 C5:4 | Bb4:4 A4:2 G4:2 C5:4 E4:4 | F4:12 r:4 | Bb4:4 D5:4 F5:6 D5:2 | C5:4 E5:4 G5:8 | A4:4 C5:4 F5:6 E5:2 | D5:12 r:4 | Bb4:4 D5:4 G5:6 F5:2 | E5:4 D5:2 C5:2 A4:4 C5:4 | G4:4 A4:2 Bb4:2 E5:4 D5:2 E5:2 | F5:8 C5:8' }],
    pad: ['strings', .045], bass: ['march', 'pizz', .3], arp: [2, 'harp', .05], drum: '(t:4 s:2 s:2 t:4 r:4)*1', dv: .16 },
  // 늪지 섬 — D단조, 플루트·피치카토, 안개 낀 느낌
  swamp: { bpm: 88, chords: 'Dm:16 Am:16 Bb:16 C:8 A:8 Dm:16 Gm:16 Bb:8 C:8 Dm:16 | F:16 C:16 Gm:16 A:16',
    mel: [{ i: 'flute', v: .18, n: 'r:4 D5:4 F5:4 E5:2 D5:2 | C5:6 A4:2 E5:8 | D5:4 C5:2 Bb4:2 F4:8 | G4:4 A4:4 C#5:8 | r:4 D5:4 A5:4 G5:2 F5:2 | G5:6 F5:2 D5:8 | F5:4 D5:4 E5:4 C5:4 | D5:16 | A4:4 C5:4 F5:6 E5:2 | E5:4 D5:2 C5:2 G4:8 | Bb4:4 D5:4 G5:4 F5:2 D5:2 | E5:4 C#5:4 A4:8' }],
    pad: ['strings', .035], bass: ['swamp', 'pizz', .32], arp: [4, 'harp', .035] },
  // 산호 섬(여름) — G장조, 마림바 리드, 칼립소 리듬
  coral: { bpm: 112, chords: 'G:16 C:16 D:16 G:16 Em:16 C:16 Am:8 D:8 G:16 | C:16 G:16 Am:16 D:16',
    mel: [{ i: 'pluck', v: .2, n: 'B4:3 D5:3 G5:2 r:2 F#5:2 E5:2 D5:2 | E5:3 C5:3 G4:2 r:2 A4:2 C5:2 E5:2 | F#5:3 E5:3 D5:2 r:2 A4:2 B4:2 C5:2 | B4:6 A4:2 G4:8 | G5:3 E5:3 B4:2 r:2 B4:2 D5:2 E5:2 | G5:3 E5:3 C5:2 r:2 E5:2 G5:2 A5:2 | G5:4 E5:2 C5:2 F#5:4 D5:2 A4:2 | G5:12 r:4 | E5:2 G5:2 E5:2 C5:2 r:4 E5:2 D5:2 | D5:2 B4:2 G4:4 r:4 B4:2 C5:2 | C5:2 E5:2 A5:4 G5:2 E5:2 C5:2 E5:2 | D5:4 F#5:4 A5:4 r:4' },
      { i: 'flute', v: .06, n: '(r:16)*8 | G4:16 | B4:16 | C5:16 | A4:16' }],
    pad: ['strings', .03], bass: ['calypso', 'bass', .33], drum: 'h:2 h:2 s:2 h:2 h:2 h:2 s:2 h:2', dv: .13 },
  // 밤(모든 섬) · 던전 — A단조, 하프 아르페지오
  night: { bpm: 66, chords: 'Am:16 F:16 G:16 Em:16 Am:16 Dm:16 F:16 E:16',
    mel: [{ i: 'flute', v: .12, n: 'E5:8 C5:4 B4:4 | A4:8 C5:4 F5:4 | G5:6 F5:2 D5:8 | E5:16 | A5:8 G5:4 E5:4 | F5:8 E5:4 D5:4 | C5:6 D5:2 A4:8 | G#4:8 B4:8' }],
    pad: ['strings', .03], bass: ['pedal', 'bass', .25], arp: [2, 'harp', .055] },
  // 전투 — E단조, 오스티나토 베이스 + 금관
  battle: { bpm: 152, chords: 'Em:16 Em:16 C:16 D:16 Em:16 Em:16 C:8 D:8 B:16 | Am:16 Em:16 Am:16 B:16',
    mel: [{ i: 'brass', v: .15, n: 'E5:2 r:2 E5:2 G5:2 B5:4 A5:2 G5:2 | F#5:4 E5:2 D5:2 E5:8 | E5:2 r:2 E5:2 G5:2 C6:4 B5:2 A5:2 | B5:4 A5:2 F#5:2 D5:8 | G5:2 r:2 G5:2 B5:2 E6:4 D6:2 B5:2 | C6:4 B5:2 A5:2 B5:8 | G5:4 E5:4 A5:4 F#5:4 | D#5:8 F#5:8 | A5:6 G5:2 E5:4 C5:4 | B4:4 E5:4 G5:8 | A5:4 C6:4 B5:4 A5:4 | B5:4 A5:4 F#5:4 D#5:4' }],
    pad: ['strings', .04], bass: ['ost', 'bass', .36], drum: 't:2 h:2 s:2 h:2 t:2 t:2 s:2 h:2', dv: .2 },
  // 던전 — C단조, 삼전음(Gb)·반음 충돌, 종소리 + 심장 박동 베이스
  dungeon: { bpm: 58, chords: 'Cm:16 Dbmaj7:16 Cm:16 Gb:16 Fm:16 Db:16 Cm:16 Bdim:16',
    mel: [{ i: 'bell', v: .07, n: 'r:8 G5:8 | r:8 Ab5:4 C6:4 | r:12 Eb5:4 | r:8 Db5:4 C5:4 | r:8 Ab5:8 | r:8 F5:4 G5:4 | r:12 B4:4 | D5:8 r:8' },
      { i: 'flute', v: .08, n: 'C4:16 | Db4:16 | Eb4:8 D4:8 | Db4:16 | C4:16 | Ab3:16 | G3:16 | Ab3:8 G3:8' }],
    pad: ['strings', .035], bass: ['heart', 'bass', .4] },
  // 항해 — C장조 6/8 (한 마디 = 12)
  sea: { bpm: 96, chords: 'C:12 F:12 C:12 G:12 Am:12 F:12 G:12 C:12 | F:12 C:12 Dm:6 G:6 C:12',
    mel: [{ i: 'brass', v: .13, n: 'G4:4 C5:2 E5:4 G5:2 | A5:6 F5:4 C5:2 | E5:4 D5:2 C5:4 E5:2 | D5:10 r:2 | E5:4 A5:2 C6:4 A5:2 | G5:4 F5:2 A5:6 | G5:4 D5:2 B4:4 D5:2 | C5:10 r:2 | A4:4 C5:2 F5:4 A5:2 | G5:4 E5:2 C5:6 | D5:4 F5:2 B4:4 D5:2 | C5:12' }],
    pad: ['strings', .045], bass: ['waltz', 'bass', .3], arp: [2, 'harp', .04], drum: 't:12', dv: .12 },
  // 승리 팡파르 (1회)
  fanfare: { bpm: 150, loop: false, chords: 'C:8 F:8 G:8 C:14',
    mel: [{ i: 'brass', v: .18, n: 'C5:2 C5:2 C5:2 E5:6 D5:2 F5:6 E5:2 G5:4 C6:12' }, { i: 'brass', v: .1, n: 'G4:6 A4:2 A4:6 C5:2 B4:6 D5:2 E5:14' }],
    pad: ['strings', .05], drum: 't:2 t:2 t:2 r:2 t:8 r:8 t:2 t:2 t:2 t:2 r:6', dv: .2 },
  // 레벨 업 (1회)
  levelup: { bpm: 140, loop: false, chords: 'C:4 D:4 G:14',
    mel: [{ i: 'harp', v: .16, n: 'C5:1 E5:1 G5:1 C6:1 D5:1 F#5:1 A5:1 D6:1 G5:2 B5:2 D6:2 G6:8' }, { i: 'brass', v: .16, n: 'r:8 G4:2 B4:2 D5:2 G5:8' }],
    pad: ['strings', .04] },
});
