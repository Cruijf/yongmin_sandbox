// 몬스터 속성·스킬·상태이상 (포켓몬식 18속성) — index.html IIFE 안에서 MSK.init(api)로 연결
(()=>{
const TY=['노말','불꽃','물','풀','전기','얼음','격투','독','땅','비행','에스퍼','벌레','바위','고스트','드래곤','악','강철','페어리'];
const TC={노말:'#a8a878',불꽃:'#f08030',물:'#6890f0',풀:'#78c850',전기:'#f8d030',얼음:'#98d8d8',격투:'#c03028',독:'#a040a0',땅:'#e0c068',비행:'#a890f0',에스퍼:'#f85888',벌레:'#a8b820',바위:'#b8a038',고스트:'#705898',드래곤:'#7038f8',악:'#705848',강철:'#b8b8d0',페어리:'#ee99ac'};
// 공격 속성 → 방어 속성 배율 (1이 아닌 것만)
const CH={
노말:{바위:.5,강철:.5,고스트:0},
불꽃:{불꽃:.5,물:.5,풀:2,얼음:2,벌레:2,바위:.5,드래곤:.5,강철:2},
물:{불꽃:2,물:.5,풀:.5,땅:2,바위:2,드래곤:.5},
풀:{불꽃:.5,물:2,풀:.5,독:.5,땅:2,비행:.5,벌레:.5,바위:2,드래곤:.5,강철:.5},
전기:{물:2,풀:.5,전기:.5,땅:0,비행:2,드래곤:.5},
얼음:{불꽃:.5,물:.5,풀:2,얼음:.5,땅:2,비행:2,드래곤:2,강철:.5},
격투:{노말:2,얼음:2,독:.5,비행:.5,에스퍼:.5,벌레:.5,바위:2,고스트:0,악:2,강철:2,페어리:.5},
독:{풀:2,독:.5,땅:.5,바위:.5,고스트:.5,강철:0,페어리:2},
땅:{불꽃:2,전기:2,풀:.5,독:2,비행:0,벌레:.5,바위:2,강철:2},
비행:{풀:2,전기:.5,격투:2,벌레:2,바위:.5,강철:.5},
에스퍼:{격투:2,독:2,에스퍼:.5,악:0,강철:.5},
벌레:{불꽃:.5,풀:2,격투:.5,독:.5,비행:.5,에스퍼:2,고스트:.5,악:2,강철:.5,페어리:.5},
바위:{불꽃:2,얼음:2,격투:.5,땅:.5,비행:2,벌레:2,강철:.5},
고스트:{노말:0,에스퍼:2,고스트:2,악:.5},
드래곤:{드래곤:2,강철:.5,페어리:0},
악:{격투:.5,에스퍼:2,고스트:2,악:.5,페어리:.5},
강철:{불꽃:.5,물:.5,전기:.5,얼음:2,바위:2,강철:.5,페어리:2},
페어리:{불꽃:.5,격투:2,독:.5,드래곤:2,악:2,강철:.5}};
const eff=(a,ts)=>{let m=1;if(a&&CH[a])for(const t of ts||[]){const v=CH[a][t];if(v!=null)m*=v}return m};
// 스킬 = [이름, 분류(p물리 s특수 x변화 h회복), 위력배율, 대상(e적1 E적전체 s자신 A아군전체), 효과]
// 효과 토큰: psn/brn/par/slp/frz/cnf+확률 · atk/df/agi±n(%확률) · @=자신 · dr흡수% rc반동% hl회복% m최소-최대회 crt급소 ac명중%
//  half(HP절반) fix(레벨 고정피해) gold(금화) exe(빈사 2배) seed(씨앗) curs(저주) rg(재생) spk(가시) shd(결계) cure haze rev rag boom
const TSK={
노말:[['돌격','p',1.2,'e',''],['위협의 포효','x',0,'E','atk-1'],['전투 의식','x',0,'s','@atk+2'],['파멸의 일격','p',2.4,'e','rc25']],
불꽃:[['화염 파편','s',1.2,'e','brn10'],['저주받은 불꽃','x',0,'e','brn100 ac85'],['작열 광선','s',1.7,'e','brn10'],['불의 심판','s',1.5,'E','brn30 ac85']],
물:[['수압 사격','s',1.2,'e',''],['샘물의 은총','h',0,'s','hl30 rg'],['격랑','s',1.3,'E',''],['해신의 분노','s',2.2,'e','ac80']],
풀:[['가시 덩굴','p',1.2,'e',''],['꿈결 가루','x',0,'e','slp100 ac75'],['생명 착취','s',1.4,'e','dr50'],['낙엽 소용돌이','s',2.4,'e','@atk-2 ac90']],
전기:[['정전기 방전','s',1.2,'e','par10'],['뇌사슬','x',0,'e','par100 ac90'],['천둥 화살','s',1.7,'e','par10'],['낙뢰 강림','s',2.2,'e','par30 ac70']],
얼음:[['얼음 파편','p',1.2,'e',''],['서리 장막','x',0,'A','shd'],['빙결 광선','s',1.7,'e','frz10'],['백색 폭풍','s',1.5,'E','frz20 ac80']],
격투:[['파쇄권','p',1.2,'e','df-1%50'],['강체 수련','x',0,'s','@atk+1 @df+1'],['맹룡 난타','p',1.9,'e','@df-1'],['폭렬권','p',2.0,'e','cnf100 ac55']],
독:[['독가시','p',1.1,'e','psn30'],['사독','x',0,'e','psn100 ac90'],['역겨운 점액','s',1.6,'e','psn30'],['독무 살포','s',1.5,'E','psn30 ac80']],
땅:[['진흙 투척','s',1.0,'e','agi-1'],['지축 진동','p',1.0,'E','agi-1'],['지맥 폭발','s',1.7,'e','df-1%20'],['지각 변동','p',1.7,'E','']],
비행:[['부리 찌르기','p',1.2,'e',''],['깃털 눈보라','x',0,'e','atk-2'],['바람 칼날','s',1.6,'e',''],['매의 돌격','p',2.4,'e','rc33']],
에스퍼:[['염력','s',1.2,'e','cnf10'],['몽환의 눈빛','x',0,'e','slp100 ac60'],['정신 파쇄','s',1.7,'e','df-1%10'],['정신 붕괴','s',2.4,'e','@atk-2 ac90']],
벌레:[['갉아먹기','p',1.2,'e',''],['끈끈한 실','x',0,'E','agi-2'],['십자 절단','p',1.7,'e',''],['돌진 뿔창','p',2.2,'e','ac85']],
바위:[['낙석','p',1.2,'e',''],['돌 감옥','p',1.0,'e','agi-1'],['암석 폭우','p',1.4,'E','ac90'],['암창 돌출','p',2.1,'e','crt ac80']],
고스트:[['차가운 손길','p',1.0,'e','par30'],['요사한 안광','x',0,'e','cnf100'],['암흑 구체','s',1.7,'e','df-1%20'],['망령 강습','p',2.2,'e','']],
드래곤:[['용의 한숨','s',1.2,'e','par30'],['용혈 각성','x',0,'s','@atk+1 @agi+1'],['용아 일격','p',1.8,'e',''],['진노한 용','p',2.6,'e','rag']],
악:[['암야의 이빨','p',1.2,'e',''],['위선의 눈물','x',0,'e','df-2'],['분쇄 턱','p',1.7,'e','df-1%20'],['파멸의 어둠','s',2.1,'e','']],
강철:[['강철 손톱','p',1.1,'e','@atk+1%10'],['철벽 태세','x',0,'s','@df+2'],['철퇴 박치기','p',1.8,'e',''],['유성 철권','p',2.2,'e','@atk+1%20 ac90']],
페어리:[['요정의 숨결','s',1.2,'e',''],['달의 은총','h',0,'s','hl50'],['마력의 빛','s',1.4,'E',''],['월광 강림','s',2.2,'e','atk-1%30']]};
// 종별 속성(최대 2, 앞이 주속성) + 고유기 [이름, 속성, 분류, 위력, 대상, 효과]
const MON={
'슬라임':['물',0,['끈적 덮치기','물','p',1.0,'e','@df+1%50']],
'뿔토끼':['노말',0,['뿔 찌르기','노말','p',1.3,'e','crt']],
'자이언트 래트':['노말','악',['포식자의 송곳니','노말','x',0,'e','half ac90']],
'킬러 비':['벌레','독',['쌍침 찌르기','벌레','p',.7,'e','m2-2 psn20']],
'맨드레이크':['풀','고스트',['죽음의 비명','고스트','s',1.0,'E','cnf20']],
'포이즌 머시룸':['풀','독',['독 포자','독','x',0,'E','psn60']],
'스켈레톤':['고스트',0,['뼈다귀 부메랑','땅','p',.7,'e','m2-2']],
'구울':['고스트','악',['썩은 손톱','독','p',1.2,'e','dr30 psn20']],
'둠 아머':['강철','고스트',['빈 갑옷 태세','강철','x',0,'s','@df+2 @atk+1%30']],
'스켈레톤 로드':['고스트','악',['뼈의 군령','고스트','x',0,'s','@atk+1 @df+1']],
'킹 슬라임':['물',0,['왕의 무게','물','p',1.6,'e','agi-1']],
'젤리피시':['물','독',['찌릿 촉수','전기','p',1.0,'e','par30']],
'플라잉 피시':['물','비행',['수면 도약','비행','p',1.2,'e','crt']],
'리자드맨':['격투','물',['늪 창술','격투','p',1.3,'e','df-1%30']],
'머드맨':['땅','물',['진흙 범벅','땅','s',1.0,'E','agi-1%50']],
'블러드 모스키토':['벌레','비행',['흡혈','벌레','p',1.1,'e','dr50']],
'와일드 하운드':['노말','악',['무리 사냥','악','p',.6,'e','m2-3']],
'도깨비불':['불꽃','고스트',['홀리는 불빛','불꽃','x',0,'e','cnf60 brn30']],
'픽시':['페어리','비행',['꽃가루 치유','페어리','h',0,'A','hl25 cure']],
'포이즌 토드':['물','독',['독침 혓바닥','독','p',1.2,'e','psn50 agi-1%30']],
'케이브 스파이더':['벌레','악',['거미줄 감기','벌레','x',0,'e','agi-2 par30']],
'마이코니드 메이지':['풀','에스퍼',['최면 포자','풀','x',0,'E','slp40']],
'다크 위치':['악','에스퍼',['저주 인형','고스트','x',0,'e','curs']],
'히드라':['드래곤','독',['세 머리 독니','독','p',.6,'e','m3-3 psn20']],
'시 서펜트':['물','드래곤',['휘감아 조이기','노말','p',1.0,'e','agi-1 df-1%30']],
'머맨 주술사':['물','에스퍼',['물의 축복','물','h',0,'A','hl20']],
'킬러 크랩':['물','강철',['거대 집게 철퇴','물','p',1.5,'e','crt']],
'버블 슬라임':['물',0,['거품 방울','물','s',1.0,'E','agi-1%30']],
'도둑갈매기':['비행','악',['소매치기','악','p',.8,'e','gold']],
'하피':['비행','노말',['홀리는 노래','노말','x',0,'E','slp35']],
'세이렌':['물','페어리',['세이렌의 노래','페어리','x',0,'E','cnf60']],
'아머 셸':['물','바위',['껍질 숨기','물','x',0,'s','@df+2 hl25']],
'사하긴':['물','격투',['작살 투척','물','p',1.4,'e','crt ac90']],
'피라냐맨':['물','악',['피라냐 이빨','악','p',.5,'e','m2-5']],
'가고일':['바위','비행',['석상 굳히기','바위','x',0,'s','@df+3 @agi-2']],
'사하긴 프리스트':['물','에스퍼',['심해의 기도','물','h',0,'A','hl30']],
'킹 크랩':['물','강철',['거품 갑주','물','x',0,'s','@df+1 @atk+1']],
'킬러 샤크':['물','악',['피 냄새','악','p',1.3,'e','exe']],
'자이언트 옥토퍼스':['물',0,['먹물 뿌리기','물','s',.8,'E','agi-1 atk-1%30']],
'숲 고블린':['풀','악',['나무 위 저격','풀','p',1.3,'e','crt ac95']],
'트렌트':['풀','땅',['뿌리 내리기','풀','x',0,'s','rg @df+1']],
'킬러 맨티스':['벌레','격투',['쌍낫 베기','벌레','p',.9,'e','m2-2 crt']],
'멧돼지':['노말','땅',['맹돌진','노말','p',1.8,'e','rc25']],
'오크 전사':['격투','악',['전투 함성','격투','x',0,'s','@atk+2']],
'버섯 마법사':['풀','페어리',['씨뿌리기','풀','x',0,'e','seed']],
'노움 광부':['땅','강철',['곡괭이 일격','땅','p',1.3,'e','df-1%50']],
'웨어울프':['악','격투',['광폭화','악','x',0,'s','@atk+2 @df-1']],
'포이즌 모스':['벌레','독',['독 인분','독','x',0,'E','psn40 par20']],
'오우거 족장':['격투','땅',['몽둥이 난타','격투','p',.8,'e','m2-3']],
'그리폰':['비행','격투',['급강하','비행','p',1.9,'e','ac85']],
'맨타 레이':['전기','물',['방전 활공','전기','s',1.2,'E','par20']],
'포이즌 해마':['독','물',['독 거품 분사','독','s',1.0,'E','psn30']],
'해골 병사':['고스트','격투',['뼈 방패','강철','x',0,'A','shd']],
'좀비':['고스트','독',['감염 물기','독','p',1.0,'e','psn100 ac85']],
'고스트':['고스트',0,['죽음의 응시','고스트','x',0,'e','fix']],
'잿빛 늑대':['악',0,['울부짖음','악','x',0,'E','atk-1']],
'망령 까마귀':['비행','고스트',['흉조','고스트','x',0,'e','atk-1 agi-1']],
'무덤 골렘':['바위','고스트',['묘석 투하','바위','p',1.6,'e','agi-1%30']],
'미라':['고스트','악',['붕대 휘감기','노말','p',.8,'e','agi-2']],
'듀라한':['고스트','강철',['목 없는 돌격','고스트','p',1.7,'e','crt rc15']],
'관 미믹':['고스트','악',['관 뚜껑 닫기','고스트','p',1.4,'e','slp30']],
'리치':['고스트','에스퍼',['영혼 흡수','고스트','s',1.3,'e','dr60']],
'본 드래곤':['드래곤','고스트',['뼈 브레스','드래곤','s',1.4,'E','df-1%20']],
'해골 물고기':['물','고스트',['뼈 지느러미','물','p',1.1,'e','crt']],
'유령 해파리':['고스트','독',['저승 빛','고스트','s',1.0,'E','cnf20']],
'모래 전갈':['독','땅',['독침 꼬리','독','p',1.3,'e','psn40 crt']],
'샌드 웜':['땅','벌레',['통째로 삼키기','땅','p',1.6,'e','dr30']],
'킹 코브라':['독',0,['독사의 시선','노말','x',0,'e','par100 ac90']],
'사막 매':['비행','불꽃',['열풍 강하','불꽃','p',1.4,'e','brn20']],
'램프의 진':['에스퍼','비행',['소원','에스퍼','h',0,'A','hl30']],
'모래 마녀':['땅','에스퍼',['모래 폭풍','땅','s',1.1,'E','agi-1%30']],
'스카라베':['벌레','에스퍼',['태양 굴리기','불꽃','p',1.3,'e','brn20']],
'자칼 전사':['땅','악',['사냥개의 창','악','p',1.2,'e','df-1 atk-1%30']],
'스핑크스':['에스퍼','바위',['수수께끼','에스퍼','x',0,'e','cnf100 atk-1']],
'파라오 미라':['땅','고스트',['황금 가면','강철','x',0,'s','@df+2 cure']],
'앤트 라이온':['벌레','땅',['개미지옥','땅','x',0,'E','agi-2']],
'가시복':['물','독',['가시 부풀리기','독','x',0,'s','@df+1 spk']],
'모래 상어':['땅','드래곤',['모래 잠행','땅','p',1.6,'e','crt']],
'동굴 박쥐':['비행','독',['박쥐의 괴성','노말','x',0,'e','cnf100 ac70']],
'보석 슬라임':['바위','페어리',['보석 광채','페어리','x',0,'A','shd @df+1']],
'코볼트':['땅','악',['곡괭이 난타','땅','p',.7,'e','m2-3']],
'검은 기사':['강철','악',['어둠의 검','악','p',1.5,'e','dr25']],
'미믹':['악','강철',['보물 미끼','악','p',1.0,'e','gold slp30']],
'강철 갑충':['벌레','강철',['강철 박치기','강철','p',1.5,'e','@df+1%30']],
'트롤':['바위','격투',['재생','노말','x',0,'s','rg hl20']],
'바실리스크':['독','바위',['석화의 눈','바위','x',0,'e','par100 df-1 ac80']],
'크리스탈 골렘':['바위','에스퍼',['프리즘 광선','에스퍼','s',1.3,'E','cnf20']],
'미노타우로스':['격투','노말',['미궁 돌진','격투','p',1.9,'e','rc20 crt']],
'케이브 드레이크':['드래곤','바위',['땅울림','땅','p',1.3,'E','agi-1%30']],
'앵무조개':['바위','물',['나선 껍질','물','x',0,'s','@df+1 @agi+1']],
'심해 아귀':['물','전기',['유혹의 빛','전기','x',0,'E','cnf50']],
'화산 도마뱀':['불꽃',0,['열 흡수','불꽃','x',0,'s','hl30 @atk+1']],
'마그마 슬라임':['불꽃','땅',['용암 폭발','불꽃','s',3.0,'E','boom']],
'용암 골렘':['바위','불꽃',['마그마 주먹','불꽃','p',1.6,'e','brn30']],
'헬하운드':['불꽃','노말',['지옥불 송곳니','불꽃','p',1.3,'e','brn30 crt']],
'불새':['불꽃','비행',['불꽃 날개','불꽃','s',1.2,'E','brn20']],
'용암 술사':['불꽃','땅',['분화 의식','불꽃','x',0,'s','@atk+1 @agi+1']],
'임프':['악','불꽃',['삼지창 장난','악','p',.6,'e','m2-3 brn10']],
'샐러맨더':['불꽃','드래곤',['불꽃 꼬리','불꽃','p',1.4,'e','brn40']],
'이프리트':['불꽃','격투',['작열 주먹','불꽃','p',1.8,'e','brn30 rc10']],
'염마 장군':['불꽃','악',['염마참','불꽃','p',2.0,'e','brn30 crt']],
'레드 드래곤':['드래곤','불꽃',['용의 위압','드래곤','x',0,'E','atk-1 agi-1']],
'화산 거북':['물','불꽃',['증기 분출','물','s',1.1,'E','brn20']],
'용암 장어':['전기','불꽃',['열전류','전기','s',1.2,'e','par30 brn10']],
'설인':['얼음','노말',['눈사태','얼음','p',1.6,'e','frz10']],
'펭귄 기사':['얼음','물',['얼음 창 돌격','얼음','p',1.4,'e','crt frz10']],
'설녀':['얼음','고스트',['차가운 입맞춤','얼음','x',0,'e','slp70']],
'얼음 늑대':['얼음','악',['얼음 송곳니','얼음','p',1.3,'e','frz15']],
'매머드':['얼음','땅',['엄니 들이받기','땅','p',1.8,'e','rc15']],
'빙산 거북':['바위','얼음',['빙산 껍질','얼음','x',0,'s','@df+2 rg']],
'아이스 레이스':['고스트','얼음',['서리 원한','얼음','s',1.0,'e','frz20 dr30']],
'서리 거인':['얼음','격투',['서리 도끼','얼음','p',1.8,'e','frz10 crt']],
'빙결 가고일':['얼음','비행',['얼음 석상','얼음','x',0,'s','@df+2 @atk+1']],
'아이스 퀸':['얼음','에스퍼',['영구 동토','얼음','s',1.3,'E','frz20']],
'프로스트 드래곤':['드래곤','얼음',['절대영도 브레스','얼음','s',1.6,'E','frz15']],
'바다코끼리':['물','얼음',['얼음 깨기','얼음','p',1.4,'e','df-1%50']],
'아이스 서펜트':['얼음','드래곤',['얼음 조이기','얼음','p',1.0,'e','agi-2 frz10']],
'고대 수호자':['바위','강철',['수호 결계','강철','x',0,'A','shd']],
'발키리':['격투','비행',['전사의 혼','격투','x',0,'A','atk+1']],
'키메라':['노말','불꽃',['삼두 브레스','불꽃','s',1.0,'E','brn20 psn20']],
'폭풍 비룡':['전기','드래곤',['폭풍 날개','비행','s',1.3,'E','@agi+1']],
'세계수 정령':['페어리','풀',['생명의 이슬','풀','h',0,'A','hl40 cure']],
'심연의 마도사':['에스퍼','악',['심연의 문','악','s',1.6,'E','df-1%30']],
'타락 천사':['악','비행',['검은 깃털','악','s',1.2,'E','cnf30']],
'만티코어':['악','독',['독 꼬리 창','독','p',1.4,'e','psn50 crt']],
'그리모어':['에스퍼','고스트',['금단의 주문','고스트','s',1.8,'E','rc20']],
'원초의 용':['드래곤','에스퍼',['태초의 포효','드래곤','x',0,'E','atk-1 df-1']],
'제물의 그림자':['악','에스퍼',['검은 해의 속삭임','악','s',1.5,'E','df-1%30']],
'불꽃 임프':['불꽃','악',['지옥불 투척','불꽃','s',1.1,'e','brn30']],
'가시 마귀':['독','악',['가시 폭풍','독','p',1.1,'E','psn30']],
'뼈 기사':['고스트','강철',['망자의 일격','고스트','p',1.5,'e','df-1%30']],
'피의 사제':['악','에스퍼',['피의 서약','악','s',1.2,'e','dr50']],
'지옥견':['불꽃','악',['지옥의 송곳니','불꽃','p',1.3,'e','brn20 crt']],
'세로스':['불꽃','고스트',['꺼져 가는 불꽃','불꽃','s',1.3,'E','brn30']],
'므네':['에스퍼','고스트',['넘겨지는 책장','에스퍼','s',1.2,'E','cnf20']],
'옵트':['악','에스퍼',['감지 못하는 눈','악','p',1.4,'e','crt']],
'누밀':['고스트','얼음',['이름 없는 서약','강철','x',0,'s','@df+2 @atk+1']],
'황금 고래':['물','땅',['고래 분수','물','h',0,'A','hl30']],
'씨 드래곤':['드래곤','물',['대해일','물','s',1.5,'E','agi-1%30']],
'유령 선원':['고스트','물',['닻 휘두르기','강철','p',1.2,'e','agi-1%30']],
'유령 검사':['고스트','강철',['망령 검무','고스트','p',.7,'e','m2-3']],
'망령 선장':['고스트','악',['유령선 호령','고스트','x',0,'A','atk+1']],
'크라켄':['물','악',['먹물 폭풍','물','s',1.0,'E','agi-2']]};
// 보스 전용기 (일반 몬스터·펫은 쓰지 않음). 1~3섬 보스 6종은 기존 보스 스킬(BSK)을 그대로 사용
const BOS={
'오우거 족장':['대지 분쇄','땅','p',1.4,'E','agi-1'],
'그리폰':['폭풍 발톱','비행','p',.9,'e','m3-3 crt'],
'리치':['죽음의 선고','고스트','x',0,'E','curs'],
'본 드래곤':['망자 소생','고스트','x',0,'s','rev @atk+1'],
'파라오 미라':['황금 역병','독','s',1.2,'E','psn60'],
'앤트 라이온':['사구 붕괴','땅','p',1.5,'E','agi-2'],
'미노타우로스':['분노의 도끼','격투','p',2.6,'e','rag'],
'케이브 드레이크':['암반 브레스','바위','s',1.5,'E','df-1%30'],
'염마 장군':['염옥','불꽃','s',1.6,'E','brn40'],
'레드 드래곤':['용염','불꽃','s',1.9,'E','brn30'],
'아이스 퀸':['얼음 궁전','얼음','x',0,'A','shd hl25'],
'프로스트 드래곤':['빙하기','얼음','s',1.7,'E','frz25'],
'원초의 용':['창세의 빛','드래곤','s',2.0,'E','haze'],
'제물의 그림자':['검은 해의 입맞춤','악','s',2.0,'E','cnf30 dr30'],
'세로스':['명줄 태우기','불꽃','s',1.9,'E','curs brn40'],
'므네':['망각의 책장','에스퍼','s',1.8,'E','cnf40 df-1%40'],
'옵트':['천 개의 시선','악','s',1.7,'E','agi-2 cnf30'],
'누밀':['이름 지우기','고스트','s',1.9,'E','haze df-1%50'],
'망령 선장':['망자의 닻','고스트','p',2.2,'e','agi-2'],
'크라켄':['심해 소용돌이','물','s',1.5,'E','agi-1 par20']};
// 세계관 부적합 스킬 정리: '-' = 해당 종에서 제외, 문자열 = 그 종 전용 표시 이름(효과 동일)
const FIX={
'슬라임':{'수압 사격':'점액 투척','샘물의 은총':'점액 재생','격랑':'점액 파도','해신의 분노':'-'},
'킹 슬라임':{'수압 사격':'점액 투척','샘물의 은총':'점액 재생','격랑':'점액 파도','해신의 분노':'-'},
'버블 슬라임':{'수압 사격':'거품 사격','격랑':'거품 파도','샘물의 은총':'-','해신의 분노':'-'},
'마그마 슬라임':{'진흙 투척':'용암 투척','지맥 폭발':'용암 분출','지축 진동':'-'},
'뿔토끼':{'위협의 포효':'-','전투 의식':'-','파멸의 일격':'필사의 돌진'},
'자이언트 래트':{'전투 의식':'-','위선의 눈물':'-','파멸의 일격':'-'},
'킬러 비':{'끈끈한 실':'-','십자 절단':'-','역겨운 점액':'-'},
'포이즌 머시룸':{'가시 덩굴':'-','낙엽 소용돌이':'-','독가시':'-'},
'구울':{'위선의 눈물':'-'},'스켈레톤 로드':{'위선의 눈물':'-'},
'젤리피시':{'샘물의 은총':'-','해신의 분노':'-'},
'플라잉 피시':{'부리 찌르기':'-','깃털 눈보라':'-','샘물의 은총':'-','해신의 분노':'-'},
'리자드맨':{'샘물의 은총':'-'},'머드맨':{'샘물의 은총':'-'},
'블러드 모스키토':{'끈끈한 실':'-','십자 절단':'-','깃털 눈보라':'-'},
'와일드 하운드':{'전투 의식':'-','위선의 눈물':'-','파멸의 일격':'-'},
'픽시':{'부리 찌르기':'-','깃털 눈보라':'-'},
'포이즌 토드':{'샘물의 은총':'-','해신의 분노':'-'},
'케이브 스파이더':{'위선의 눈물':'-','돌진 뿔창':'-'},
'마이코니드 메이지':{'가시 덩굴':'-','낙엽 소용돌이':'-'},
'다크 위치':{'암야의 이빨':'-','분쇄 턱':'-'},
'시 서펜트':{'샘물의 은총':'-'},
'킬러 크랩':{'샘물의 은총':'-'},
'도둑갈매기':{'위선의 눈물':'-','암야의 이빨':'-','분쇄 턱':'-'},
'하피':{'전투 의식':'-'},
'아머 셸':{'샘물의 은총':'-'},'사하긴':{'샘물의 은총':'-'},
'피라냐맨':{'샘물의 은총':'-','위선의 눈물':'-','해신의 분노':'-'},
'가고일':{'깃털 눈보라':'-'},
'킹 크랩':{'샘물의 은총':'-'},'킬러 샤크':{'샘물의 은총':'-','위선의 눈물':'-'},
'자이언트 옥토퍼스':{'샘물의 은총':'-'},
'숲 고블린':{'꿈결 가루':'-','생명 착취':'-'},
'킬러 맨티스':{'끈끈한 실':'-','파쇄권':'-','맹룡 난타':'-'},
'멧돼지':{'전투 의식':'-'},'오크 전사':{'위선의 눈물':'-'},
'버섯 마법사':{'가시 덩굴':'-','낙엽 소용돌이':'-'},
'웨어울프':{'위선의 눈물':'-'},
'포이즌 모스':{'끈끈한 실':'-','십자 절단':'-','돌진 뿔창':'-','역겨운 점액':'-','독가시':'-'},
'그리폰':{'파쇄권':'-','강체 수련':'-','맹룡 난타':'-'},
'맨타 레이':{'샘물의 은총':'-'},'포이즌 해마':{'샘물의 은총':'-'},
'잿빛 늑대':{'위선의 눈물':'-','파멸의 어둠':'-'},
'미라':{'위선의 눈물':'-','암야의 이빨':'-','분쇄 턱':'-'},
'해골 물고기':{'샘물의 은총':'-','해신의 분노':'-'},
'샌드 웜':{'끈끈한 실':'-','십자 절단':'-'},
'램프의 진':{'부리 찌르기':'-','깃털 눈보라':'-'},
'스카라베':{'끈끈한 실':'-'},'앤트 라이온':{'끈끈한 실':'-'},
'가시복':{'샘물의 은총':'-','해신의 분노':'-'},
'동굴 박쥐':{'부리 찌르기':'-','깃털 눈보라':'-'},
'검은 기사':{'암야의 이빨':'-','분쇄 턱':'-'},
'강철 갑충':{'끈끈한 실':'-'},
'앵무조개':{'샘물의 은총':'-'},'심해 아귀':{'샘물의 은총':'-','해신의 분노':'-'},
'헬하운드':{'전투 의식':'-'},'화산 거북':{'샘물의 은총':'-'},
'설인':{'전투 의식':'-'},'펭귄 기사':{'샘물의 은총':'-'},'얼음 늑대':{'위선의 눈물':'-'},'바다코끼리':{'샘물의 은총':'-'},
'발키리':{'부리 찌르기':'-'},'키메라':{'전투 의식':'-'},
'심연의 마도사':{'암야의 이빨':'-','분쇄 턱':'-'},
'타락 천사':{'암야의 이빨':'-','분쇄 턱':'-','부리 찌르기':'-'},
'황금 고래':{'진흙 투척':'-'},'씨 드래곤':{'샘물의 은총':'-'},
'유령 선원':{'샘물의 은총':'-'},'망령 선장':{'암야의 이빨':'-','분쇄 턱':'-'},
'크라켄':{'샘물의 은총':'-','위선의 눈물':'-'}};
// 레벨 구간별 해금: 주속성 1·26·51·76, 부속성 26·51·76
const PL=[1,26,51,76],SL=[26,51,76];
const HSK={fire:'불꽃',blaze:'불꽃',holy:'페어리',curse:'독',tide:'물'};  // 주인공 주문 속성 (일반 공격·물리기는 무속성)

const tok=ef=>(ef||'').split(' ').filter(Boolean);
const RKN={atk:'공격력',df:'방어력',agi:'민첩성'},STN={psn:'독',brn:'화상',par:'마비',slp:'잠듦',frz:'얼음'};
function desc(m){const C={p:'물리',s:'특수',x:'변화',h:'회복'}[m.c],G={e:'적 1',E:'적 전체',s:'자신',A:'아군 전체'}[m.tg],o=[];
 for(const t of tok(m.ef)){let r;
  if(r=t.match(/^(psn|brn|par|slp|frz|cnf)(\d+)$/))o.push((STN[r[1]]||'혼란')+(r[2]==='100'?'':' '+r[2]+'%'));
  else if(r=t.match(/^(@)?(atk|df|agi)([+-]\d)(?:%(\d+))?$/))o.push((r[1]?'자신 ':'')+RKN[r[2]]+(r[3][0]==='+'?'↑':'↓').repeat(Math.abs(+r[3]))+(r[4]?' '+r[4]+'%':''));
  else if(r=t.match(/^dr(\d+)$/))o.push('흡수 '+r[1]+'%');else if(r=t.match(/^rc(\d+)$/))o.push('반동');else if(r=t.match(/^hl(\d+)$/))o.push('HP '+r[1]+'% 회복');
  else if(r=t.match(/^m(\d)-(\d)$/))o.push(r[1]===r[2]?r[1]+'회 공격':r[1]+'~'+r[2]+'회 공격');else if(r=t.match(/^ac(\d+)$/))o.push('명중 '+r[1]+'%');
  else o.push({crt:'급소↑',half:'HP 절반 깎기',fix:'레벨만큼 고정 피해',gold:'금화 훔치기',exe:'HP 절반 이하 적에 2배',seed:'씨앗: 매 턴 HP 흡수',curs:'저주: 매 턴 HP 1/4 감소',rg:'재생: 매 턴 회복',spk:'가시: 물리 공격자 반격',shd:'결계: 받는 피해 반감 3턴',cure:'상태이상 회복',haze:'모든 능력 변화 초기화',rev:'쓰러진 동료 부활',rag:'사용 후 혼란',boom:'자폭'}[t]||t)}
 return`${m.t||'무속성'} · ${C}${m.pw?' ×'+m.pw:''} · ${G}${o.length?' · '+o.join(', '):''}`}

window.MSK={TY,TC,CH,eff,TSK,MON,BOS,FIX,desc,types:n=>{const r=MON[String(n||'').replace(/^정예 /,'')];return r?[r[0],r[1]].filter(Boolean):[]},
init(A){const{SK,PET_SK,R,ri,rnd,cl,josa}=A,gB=()=>A.B(),V=(...x)=>{try{A.vfx&&A.vfx(...x)}catch(e){console.error(e)}};let SC=0;const say=t=>(SC++,A.say(t));
 // --- 스킬 등록 ---
 const reg=(id,a,t,cost,boss)=>{const[n,c,pw,tg,ef]=a,m={n,t,c,pw,tg,ef};SK[id]={n,cost,tgt:{e:'enemy',E:'all',s:'self',A:'party'}[tg],kind:c==='p'?'phys':c==='h'?'heal':'mag',mon:1,boss:boss||0,m}};
 const TID=(t,i)=>'mt'+TY.indexOf(t)+'_'+i,COST=[3,5,8,12];
 TY.forEach(t=>TSK[t].forEach((a,i)=>reg(TID(t,i),a,t,L=>COST[i]+(L/10|0))));
 const LIST={},FM=window.SKFX&&SKFX.MAP;
 const pick=(n,t,i)=>{const o=TSK[t][i],f=(FIX[n]||{})[o[0]];if(f==='-')return null;if(!f)return TID(t,i);
  const id=TID(t,i)+'~'+n;if(!SK[id]){reg(id,[f,...o.slice(1)],t,L=>COST[i]+(L/10|0));if(FM&&FM[o[0]]&&!FM[f])FM[f]=FM[o[0]]}return id};
 for(const n in MON){const[p,s,g]=MON[n],sid='ms_'+n;
  reg(sid,[g[0],g[2],g[3],g[4],g[5]],g[1],L=>6+(L/10|0));
  const L=[[sid,1],...PL.map((l,i)=>[pick(n,p,i),l])];if(s)SL.forEach((l,i)=>L.push([pick(n,s,i),l]));
  for(let i=L.length;i--;)if(!L[i][0])L.splice(i,1);L.sort((a,b)=>a[1]-b[1]);LIST[n]=L;
  PET_SK[n]=[...(PET_SK[n]||[]),...L]}
 for(const n in BOS){const g=BOS[n];reg('mb_'+n,[g[0],g[2],g[3],g[4],g[5]],g[1],()=>0,1)}
 for(const k in HSK)if(SK[k])SK[k].t=HSK[k];
 // --- 유닛 상태 ---
 const nm=u=>String(u.base||u.name||'').replace(/^정예 /,'');
 function mi(u){if(u._mi)return u;u._mi=1;u._rk={atk:0,df:0,agi:0};u._b={atk:u.atk,df:u.df,agi:u.agi};u._vs={};
  if(u.ref){u._ty=u.pet?MSK.types(u.name):[]}else{const n=nm(u);u._ty=MSK.types(n);u._sk=(LIST[n]||[]).filter(x=>u.lv>=x[1]).map(x=>x[0]);if(u.boss&&BOS[n])u._sk.push('mb_'+n)}return u}
 const rm=n=>n>=0?(2+n)/2:2/(2-n);
 function rc(u){const b=u._b;u.atk=Math.max(1,Math.round(b.atk*rm(u._rk.atk)*(u._sx==='brn'?.5:1)));u.df=Math.max(1,Math.round(b.df*rm(u._rk.df)));u.agi=Math.max(1,Math.round(b.agi*rm(u._rk.agi)*(u._sx==='par'?.5:1)))}
 window.MSK.cure=(t,k)=>{mi(t);const ok=k==='all'?!!(t._sx||t._cf>0):t._sx===k;if(!ok)return false;t._sx=null;if(k==='all')t._cf=0;rc(t);return true};
 const P=u=>!!u.ref,foes=u=>{const B=gB();return P(u)?A.liveE():B.party.filter(p=>p.hp>0)},mates=u=>{const B=gB();return P(u)?B.party.filter(p=>p.hp>0):A.liveE()};
 const side=u=>P(u)?'P':'E';
 const IMM={brn:'불꽃',frz:'얼음',par:'전기'};
 async function setSt(t,s){mi(t);if(t.hp<=0)return;
  if(s==='cnf'){if(t._cf>0)return;t._cf=ri(2,4);V('st',t,'cnf');await say(`${t.name}${josa(t.name,'은','는')} 혼란에 빠졌다!`);return}
  if(t._sx)return;if(t._ty.includes(IMM[s])||(s==='psn'&&(t._ty.includes('독')||t._ty.includes('강철'))))return;
  if(s==='psn'&&A.psnBlock&&await A.psnBlock(t))return;
  t._sx=s;if(s==='slp')t._sc=ri(1,3);rc(t);V('st',t,s);
  await say(t.name+josa(t.name,'은','는')+' '+{psn:'독에 걸렸다!',brn:'화상을 입었다!',par:'마비되어 움직이기 어려워졌다!',slp:'잠들어 버렸다!',frz:'얼어붙었다!'}[s])}
 async function rank(t,k,d){mi(t);if(t.hp<=0)return;const o=t._rk[k],n=cl(o+d,-6,6);
  if(n===o){await say(`${t.name}의 ${RKN[k]}은 더 이상 ${d>0?'오르지':'떨어지지'} 않는다!`);return}t._rk[k]=n;rc(t);V('rk',t,k,d);
  await say(`${t.name}의 ${RKN[k]}이 ${Math.abs(d)>1?'크게 ':''}${d>0?'올랐다!':'떨어졌다!'}`)}
 async function hurt(t,n){const B=gB();if(t.hp<=0)return;
  if(!P(t)){await A.hitE(t,n,'heavy');return}
  if(A.inc)n=A.inc(t,n);t.hp=Math.max(0,t.hp-n);A.SFX.ehit();A.pmFx(t,'hurt');A.popNum(t.el,n,'red');A.shake();
  await say(`${t.name}${josa(t.name,'은','는')} ${n}의 데미지를 입었다!`);if(A.told)await A.told();if(t.hp<=0){await say(`${t.name}${josa(t.name,'은','는')} 쓰러졌다!`);if(window.nbrRev)await window.nbrRev(t)}}
 async function tickHurt(t,n,why){if(t.hp<=0)return;const B0=gB(),ms0=B0._ms;B0._ms=null;try{n=Math.max(1,Math.min(Math.round(n),t.hp));t.hp-=n;
  if(P(t)){A.pmFx(t,'hurt');A.popNum(t.el,n,'red')}else{A.popNum(t.el,n);if(t.hp<=0){gB().last=t;t.el&&t.el.classList.add('dead');try{A.fxDissolve(t)}catch(e){}}}
  await say(`${t.name}${josa(t.name,'은','는')} ${why} ${n}의 데미지를 입었다!`);if(t.hp<=0)await say(`${t.name}${josa(t.name,'은','는')} 쓰러졌다!`)}finally{B0._ms=ms0}}
 async function heal(t,n){n=Math.min(Math.round(n),t.maxhp-t.hp);if(t.hp<=0||n<=0)return;t.hp+=n;A.SFX.heal();V('heal',t,n);if(P(t))A.pmFx(t,'healfx');await say(`${t.name}의 HP가 ${n} 회복되었다!`)}
 const effMsg=async(m,t)=>{if(m>1){A.SFX.super&&A.SFX.super();await say('효과가 굉장했다!')}else if(m>0&&m<1){A.SFX.weak&&A.SFX.weak();await say('효과가 별로인 듯하다…')}};
 async function wipe(){const B=gB();if(B.done||!B.party.every(p=>p.hp<=0))return false;B.done=1;A.SFX.wipe();const g=A.countInv('gold'),lost=Math.floor(g/2);if(lost)A.removeItem('gold',lost);B.tone='cs';
  await say(`주인공 일행은 전멸했다… 금화 ${lost}개를 잃었다.`);A.endBattle('dead');return true}
 // --- 스킬 실행 ---
 async function use(u,id,pick){const B=gB(),s=SK[id],m=s.m,T=tok(m.ef);mi(u);B._pk=pick;
  B.tone=P(u)?'cp':'ce';B._mon=1;B._ms={id,m,u,boss:!!s.boss,hc:new Map()};try{return await use0(u,m,T)}finally{B._mon=0;B._ms=null}}
 async function use0(u,m,T){const B=gB();await say(`${u.name}의 ${m.n}!`);A.flash(TC[m.t]||'#fff');if(m.c!=='p')A.SFX.magic();
  const pick=B._pk,sc0=SC;let tg=m.tg==='e'?[pick&&pick.hp>0&&foes(u).includes(pick)?pick:foes(u)[ri(0,foes(u).length-1)]]:m.tg==='E'?foes(u):m.tg==='s'?[u]:mates(u);tg=tg.filter(Boolean);if(B._ms)B._ms.tg=tg;
  let tot=0;const ac=+((T.find(x=>/^ac\d+$/.test(x))||'ac100').slice(2))/100;
  for(const t of tg){mi(t);const foe=P(t)!==P(u);
   if(foe&&(m.c==='p'||m.c==='s'||m.c==='x')){const hit=(m.c==='p'?A.hitChk(u,t):R()<.97)&&R()<ac;
    if(!hit){V('miss',u,t);A.SFX.miss();await say(`${t.name}에게는 맞지 않았다!`);continue}}
   const e0=!foe?1:m.c==='x'&&m.t!=='전기'?1:eff(m.t,t._ty);
   if(foe&&e0===0){await say(`${t.name}에게는 효과가 없는 것 같다…`);continue}
   if(!(m.c==='p'||m.c==='s'||T.includes('half')||T.includes('fix')))V('apply',u,t);
   if(m.c==='p'||m.c==='s'||T.includes('half')||T.includes('fix')){
    const mh=T.find(x=>/^m\d-\d$/.test(x)),hits=mh?ri(+mh[1],+mh[3]):1;let dn=0;
    if(m.c!=='x')await effMsg(e0,t);
    for(let h=0;h<hits&&t.hp>0;h++){let n;
     if(T.includes('half'))n=Math.max(1,t.hp>>1);else if(T.includes('fix'))n=u.lv;
     else{const sh=B._sh&&B._sh[side(t)]>0?.5:1,cr=T.includes('crt')?.25:1/24;let c2=R()<cr;
      n=Math.max(1,A.dmg(u.atk,m.c==='s'?t.df*.85:t.df,false)[0])*m.pw*(m.tg==='E'&&tg.length>1?.75:1);n=Math.max(1,Math.round(n*e0*sh*(c2?1.5:1)*(T.includes('exe')&&t.hp<t.maxhp/2?2:1)));
      if(c2){A.flash('#fffef0');await say('급소에 맞았다!')}}
     tot+=Math.min(n,t.hp);await hurt(t,n);dn++;
     if(t._spk>0&&m.c==='p'&&u.hp>0){await tickHurt(u,u.maxhp/8,'가시에 찔려')}}
    if(hits>1&&dn)await say(`${dn}번 맞았다!`);
    if(t._sx==='frz'&&m.t==='불꽃'&&t.hp>0){t._sx=null;await say(`${t.name}의 얼음이 녹았다!`)}}
   if(t.hp<=0)continue;
   for(const x of T){let r;
    if(r=x.match(/^(psn|brn|par|slp|frz|cnf)(\d+)$/)){if(R()*100<+r[2])await setSt(t,r[1]);if(t._sx)break}}
   for(const x of T){let r=x.match(/^(atk|df|agi)([+-]\d)(?:%(\d+))?$/);if(r&&(!r[3]||R()*100<+r[3]))await rank(t,r[1],+r[2])}
   for(const x of T){let r=x.match(/^hl(\d+)$/);if(r)await heal(t,t.maxhp*r[1]/100)}
   if(T.includes('cure')&&(t._sx||t._cf)){t._sx=null;t._cf=0;rc(t);await say(`${t.name}의 상태가 회복되었다!`)}
   if(T.includes('seed')){if(t._vs.seed||t._ty.includes('풀'))await say('그러나 효과가 없었다!');else{t._vs.seed=u;await say(`${t.name}에게 씨앗을 심었다!`)}}
   if(T.includes('curs')){if(t._vs.curs)await say('그러나 효과가 없었다!');else{t._vs.curs=1;await say(`${t.name}${josa(t.name,'은','는')} 저주를 받았다!`)}}
   if(T.includes('rg')){t._vs.rg=4;await say(`${t.name}의 몸을 재생의 기운이 감쌌다.`)}
   if(T.includes('spk')){t._spk=4;await say(`${t.name}의 몸에 가시가 돋았다!`)}
   if(T.includes('gold')){if(P(u)){const g=Math.max(1,u.lv*3|0);A.add('gold',g);await say(`금화 ${g}개를 훔쳤다!`)}else{const g=Math.min(A.countInv('gold'),u.lv*4|0);if(g>0){A.removeItem('gold',g);await say(`금화 ${g}개를 도둑맞았다!`)}}}}
  // 자신·전체 효과
  if(T.includes('shd')){B._sh=B._sh||{};B._sh[side(u)]=3;await say(`${P(u)?'아군':'적'} 전체를 결계가 감쌌다!`)}
  if(T.includes('haze')){for(const x of[...B.party,...B.en])if(x._mi){x._rk={atk:0,df:0,agi:0};rc(x)}await say('모든 능력 변화가 원래대로 돌아갔다!')}
  if(T.includes('rev')){const d=B.en.filter(x=>x.hp<=0&&x!==u&&!x.sea);if(!P(u)&&d.length){const x=d[ri(0,d.length-1)];x.hp=Math.round(x.maxhp/2);x.el&&x.el.classList.remove('dead');if(x._u){x._u.gone=false;x._u.dying=0;x._u.dead=false;x._u.al=1}V('rev',x);await say(`${x.name}${josa(x.name,'이','가')} 되살아났다!`)}}
  for(const x of T){let r=x.match(/^@(atk|df|agi)([+-]\d)(?:%(\d+))?$/);if(r&&u.hp>0&&(!r[3]||R()*100<+r[3]))await rank(u,r[1],+r[2])}
  for(const x of T){let r;if(u.hp<=0)break;
   if((r=x.match(/^dr(\d+)$/))&&tot)await heal(u,tot*r[1]/100);
   if((r=x.match(/^rc(\d+)$/))&&tot)await tickHurt(u,tot*r[1]/100,'반동으로')}
  if(T.includes('rag')&&u.hp>0&&!u._cf){u._cf=ri(2,3);await say(`${u.name}${josa(u.name,'은','는')} 지쳐서 혼란에 빠졌다!`)}
  if((m.c==='x'||m.c==='h')&&SC===sc0)await say('그러나 아무 일도 일어나지 않았다.');
  if(T.includes('boom')&&u.hp>0){u.hp=0;if(!P(u)){u.el&&u.el.classList.add('dead');B.last=u}await say(`${u.name}${josa(u.name,'은','는')} 쓰러졌다!`)}
  return wipe()}
 // 행동 가능 여부 (잠듦·얼음·마비·혼란)
 async function canAct(u){mi(u);
  if(u._sx==='slp'){if(--u._sc<=0){u._sx=null;await say(`${u.name}${josa(u.name,'은','는')} 눈을 떴다!`)}else{V('st',u,'slp');await say(`${u.name}${josa(u.name,'은','는')} 쿨쿨 잠들어 있다.`);return false}}
  if(u._sx==='frz'){if(R()<.2){u._sx=null;await say(`${u.name}의 얼음이 녹았다!`)}else{V('st',u,'frz');await say(`${u.name}${josa(u.name,'은','는')} 얼어붙어 움직일 수 없다!`);return false}}
  if(u._sx==='par'&&R()<.25){V('st',u,'par');await say(`${u.name}${josa(u.name,'은','는')} 몸이 저려서 움직일 수 없다!`);return false}
  if(u._cf>0){if(--u._cf<=0){await say(`${u.name}의 혼란이 풀렸다!`)}else{V('st',u,'cnf');await say(`${u.name}${josa(u.name,'은','는')} 혼란에 빠져 있다!`);
   if(R()<1/3){const n=Math.max(1,A.dmg(u.atk*.8,u.df,false)[0]);await say('영문도 모른 채 자신을 공격했다!');if(P(u))await hurt(u,n);else await tickHurt(u,n,'스스로');return false}}}
  return true}
 // 적 AI: 쓸 만한 스킬만 골라 일정 확률로 사용
 function choose(e){const B=gB(),L=e._sk||[];if(!L.length||R()>=(MSK.rate!=null?MSK.rate:e.boss?.5:.4))return null;const F=foes(e),c=[];
  for(const id of L){const m=SK[id].m,T=tok(m.ef),st=T.some(x=>/^(psn|brn|par|slp|frz)/.test(x)),w=SK[id].boss?3:1;
   if(m.c==='h'&&!(m.tg==='A'?mates(e).some(x=>x.hp<x.maxhp*.5):e.hp<e.maxhp*.5))continue;
   if(m.c==='x'){if(st&&m.tg==='e'&&F.every(x=>x._sx))continue;if(T.some(x=>/^cnf/.test(x))&&!st&&F.every(x=>x._cf>0))continue;
    if(T.includes('shd')&&B._sh&&B._sh.E>0)continue;if(T.includes('curs')&&F.every(x=>x._vs&&x._vs.curs))continue;if(T.includes('seed')&&F.every(x=>x._vs&&x._vs.seed))continue;
    if(T.includes('rev')&&!B.en.some(x=>x.hp<=0&&x!==e&&!x.sea))continue;
    const up=T.map(x=>x.match(/^@(atk|df|agi)\+/)).filter(Boolean);if(up.length&&up.every(r=>e._rk[r[1]]>=2))continue;
    if(T.includes('rg')&&e._vs.rg>0)continue;if(T.includes('spk')&&e._spk>0)continue}
   if(T.includes('boom')&&e.hp>e.maxhp*.4)continue;
   for(let i=0;i<w;i++)c.push(id)}
  if(!c.length)return null;const id=c[ri(0,c.length-1)],m=SK[id].m;
  let t=null;if(m.tg==='e'){const T=tok(m.ef),st=m.c==='x'&&T.some(x=>/^(psn|brn|par|slp|frz)/.test(x));const G=st?F.filter(x=>!x._sx):F;t=G[ri(0,G.length-1)]}
  return[id,t]}
 // 턴 종료: 독·화상·씨앗·저주·재생·결계
 async function endTurn(){const B=gB();if(!B||B.done)return false;
  for(const u of[...B.party,...B.en]){if(!u._mi||u.hp<=0)continue;
   if(u._sx==='psn')await tickHurt(u,u.maxhp/8,'독 때문에');else if(u._sx==='brn')await tickHurt(u,u.maxhp/16,'화상 때문에');
   if(u.hp>0&&u._vs.seed){const n=Math.max(1,Math.min(u.hp,u.maxhp/8|0));await tickHurt(u,n,'씨앗에 HP를 빼앗겨');const s=u._vs.seed;if(s.hp>0)await heal(s,n)}
   if(u.hp>0&&u._vs.curs)await tickHurt(u,u.maxhp/4,'저주 때문에');
   if(u.hp>0&&u._vs.rg>0){u._vs.rg--;await heal(u,u.maxhp/8)}
   if(u._spk>0)u._spk--}
  if(B._sh)for(const k in B._sh)if(B._sh[k]>0&&--B._sh[k]===0)await say(`${k==='P'?'아군':'적'}의 결계가 사라졌다.`);
  if(await wipe())return true;if(!A.liveE().length){await A.victory();return true}return false}
 // --- 래퍼 ---
 return{
  ea:f=>async function(e){const B=gB();if(!B||B.done||!B.party.some(p=>p.hp>0))return true;mi(e);if(!(await canAct(e)))return false;const c=choose(e);
   if(!c){if(B._sh&&B._sh.P>0){const a=e.atk,s=e.sp;e.atk=Math.round(a*.6);if(s)e.sp=[s[0]*.5|0,s[1]*.5|0];try{return await f.apply(this,arguments)}finally{e.atk=a;e.sp=s}}return f.apply(this,arguments)}
   e.el&&(e.el.classList.remove('lunge'),void e.el.offsetWidth,e.el.classList.add('lunge'));return use(e,c[0],c[1])},
  pa:f=>async function(m,c){const B=gB();if(!c||B.done)return f.apply(this,arguments);mi(m);if(!(await canAct(m)))return;
   const s=c.k==='sk'&&SK[c.s];if(s&&s.mon){const cost=s.cost(m.lv);if(m.mp<cost){await say('MP가 모자라다!');return}m.mp-=cost;await use(m,c.s,c.t);return}
   B._at=s&&s.t||null;try{return await f.apply(this,arguments)}finally{B._at=null}},
  he:f=>async function(e,n,k){const B=gB();if(B&&B._at){mi(e);const m=eff(B._at,e._ty);if(m===0){await say(`${e.name}에게는 효과가 없는 것 같다…`);return}
   if(B._sh&&B._sh.E>0)n*=.5;n=Math.max(1,Math.round(n*m));await effMsg(m,e);await f.call(this,e,n,k);
   if(e._sx==='frz'&&B._at==='불꽃'&&e.hp>0){e._sx=null;await say(`${e.name}의 얼음이 녹았다!`)}return}
   if(B&&!B._mon&&B._sh&&B._sh.E>0)n=Math.max(1,Math.round(n*.5));return f.call(this,e,n,k)},
  at:f=>async function(){if(await endTurn())return;return f.apply(this,arguments)},
  sb:f=>function(){const r=f.apply(this,arguments),B=gB();if(B){B._sh={P:0,E:0};[...B.party,...B.en].forEach(mi);B.party.forEach(m=>{if(m.ref&&m.ref.sx&&m.hp>0&&(m.ref.sx==='psn'||m.ref.sx==='brn')){m._sx=m.ref.sx;rc(m)}})}return r},
  st:f=>function(id,u,L){const s=SK[id];if(s&&s.mon)return desc(s.m);const r=f.apply(this,arguments);return s&&s.t?r+` · ${s.t}`:r},
  rp:f=>function(){f.apply(this,arguments);const B=gB();if(!B)return;B.party.forEach(m=>{const d=m.el&&m.el.querySelector('.nm');if(!d)return;
   const b=[m._sx&&STN[m._sx],m._cf>0&&'혼란'].filter(Boolean);d.innerHTML=m.name.replace(/</g,'')+(b.length?` <span class="mst">${b.join('·')}</span>`:'')})},
  mi,use,canAct,endTurn}}};
})();
