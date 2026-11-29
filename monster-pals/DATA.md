# 몬스터 친구들 — 데이터 설명

`monster-pals/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py monster-pals` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

몬스터 친구들 데이터. types: 속성과 색, chart: 공격 속성 → 맞는 속성 배율(2 아주 좋음, 0.5 별로). moves: 기술(power 위력, heal 체력 회복 비율). species: 몬스터(hp 체력, atk 공격, def 방어, spd 빠르기, shape 모양, moves 레벨이 오르며 배우는 기술 순서). map: # 나무·벽, " 풀숲(야생 몬스터가 나와요), ~ 물, H 회복 센터, T 트레이너(위치는 trainerPos), L 관장, S 출발. wild: 풀숲에서 나오는 몬스터와 레벨 범위. trainers: 트레이너 이름과 몬스터들 [종류, 레벨]. quest: 안내 단계(trainLv 트레이너에 도전하기 전 키울 레벨, rec 트레이너별 추천 레벨, tutFoe 연습 대결 상대). start.potions 처음 회복약, shop.potion 회복약 값.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `types` | 묶음 (6개 항목) |  | 이상·이하 같은 범위 종류 |
| &nbsp;&nbsp;`types.<이름>` | 이름별 6개 | `fire, water, grass, bolt, rock, wind` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`types.<이름>.name` | 글 | `"불"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`types.<이름>.color` | 글 | `"#ff6a3a"` | 색 |
| `chart` | 묶음 (6개 항목) |  | 속성 상성 (공격 → 맞는 쪽 배율) |
| &nbsp;&nbsp;`chart.fire` | 묶음 (4개 항목) |  | 그 속성 공격의 상성 배율 묶음 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.fire.grass` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.fire.water` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.fire.rock` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.fire.fire` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;`chart.water` | 묶음 (4개 항목) |  | 그 속성 공격의 상성 배율 묶음 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.water.fire` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.water.rock` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.water.grass` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.water.water` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;`chart.grass` | 묶음 (5개 항목) |  | 그 속성 공격의 상성 배율 묶음 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.grass.water` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.grass.rock` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.grass.fire` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.grass.wind` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.grass.grass` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;`chart.bolt` | 묶음 (4개 항목) |  | 그 속성 공격의 상성 배율 묶음 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.bolt.water` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.bolt.wind` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.bolt.rock` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.bolt.grass` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;`chart.rock` | 묶음 (4개 항목) |  | 그 속성 공격의 상성 배율 묶음 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.rock.fire` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.rock.wind` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.rock.bolt` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.rock.grass` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;`chart.wind` | 묶음 (3개 항목) |  | 그 속성 공격의 상성 배율 묶음 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.wind.grass` | 숫자 | `2` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.wind.bolt` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chart.wind.rock` | 숫자 | `0.5` | 맞는 쪽 속성에 대한 배율 (2 잘 통함, 0.5 덜 통함) |
| `moves` | 묶음 (14개 항목) |  | 기술(power 위력, heal 체력 회복 비율) |
| &nbsp;&nbsp;`moves.<이름>` | 이름별 14개 | `tackle, ember, flame, bubble, wave, leaf…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`moves.<이름>.name` | 글 | `"몸통 박치기"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`moves.<이름>.type` | 글 | `"rock"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`moves.<이름>.power` | 숫자 | `35` | 위력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`moves.<이름>.heal` | 숫자 | `0.35` | 체력 회복 비율) |
| `species` | 묶음 (12개 항목) |  | 몬스터(hp 체력, atk 공격, def 방어, spd 빠르기, shape 모양, moves 레벨이 오르며 배우는 기술 순서) |
| &nbsp;&nbsp;`species.<이름>` | 이름별 12개 | `bulmung, pongdang, ipsae, jjirit, doldol, hwihwi…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.name` | 글 | `"불멍이"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.type` | 글 | `"fire"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.shape` | 글 | `"dog"` | 모양 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.hp` | 숫자 | `44` | 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.atk` | 숫자 | `52` | 공격 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.def` | 숫자 | `40` | 방어 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.spd` | 숫자 | `55` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.moves` | 목록 (4개) | `["tackle", "ember", "flame", "heal"]` | 기술(power 위력, heal 체력 회복 비율) |
| &nbsp;&nbsp;&nbsp;&nbsp;`species.<이름>.color` | 글 | `"#ff7a3a"` | 색 |
| `starters` | 목록 (3개) | `["bulmung", "pongdang", "ipsae"]` | 처음 고르는 몬스터 |
| `encounter` | 숫자 | `0.13` | 풀숲 한 걸음마다 만날 확률 |
| `wild` | 묶음 목록 (2개) |  | 야생 몬스터 |
| &nbsp;&nbsp;`wild[].from` | 숫자 | `0` | 시작 위치(또는 시작 단계) |
| &nbsp;&nbsp;`wild[].list` | 목록 (5개) | `["jjirit", "doldol", "hwihwi", "kongnamu…` | 목록 |
| &nbsp;&nbsp;`wild[].lv` | 목록 (2개) | `[2, 4]` | 필요한 단계 |
| `trainers` | 묶음 (5개 항목) |  | 트레이너 목록 |
| &nbsp;&nbsp;`trainers.<이름>` | 이름별 5개 | `T1, T2, T3, T4, L` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`trainers.<이름>.name` | 글 | `"꼬마 민수"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`trainers.<이름>.say` | 글 | `"내 몬스터랑 붙어 보자!"` | 하는 말 |
| &nbsp;&nbsp;&nbsp;&nbsp;`trainers.<이름>.team` | 목록 (2개) | `[["doldol", 4], ["hwihwi", 5]]` | 몬스터 [이름, 레벨] |
| &nbsp;&nbsp;&nbsp;&nbsp;`trainers.<이름>.prize` | 숫자 | `40` | 이기면 받는 금화 |
| `map` | 목록 (22개) | `["################################", "#.…` | 지도 |
| `trainerPos` | 묶음 (5개 항목) |  | 트레이너 위치 [x, y] |
| &nbsp;&nbsp;`trainerPos.T1` | 목록 (2개) | `[29, 1]` | 트레이너(또는 관장 L) 위치 [x, y] |
| &nbsp;&nbsp;`trainerPos.T2` | 목록 (2개) | `[15, 6]` | 트레이너(또는 관장 L) 위치 [x, y] |
| &nbsp;&nbsp;`trainerPos.T3` | 목록 (2개) | `[16, 11]` | 트레이너(또는 관장 L) 위치 [x, y] |
| &nbsp;&nbsp;`trainerPos.T4` | 목록 (2개) | `[23, 16]` | 트레이너(또는 관장 L) 위치 [x, y] |
| &nbsp;&nbsp;`trainerPos.L` | 목록 (2개) | `[28, 19]` | 트레이너(또는 관장 L) 위치 [x, y] |
| `learn` | 목록 (4개) | `[1, 1, 4, 8]` | 기술 배우는 레벨 |
| `shop` | 묶음 (2개 항목) |  | 가게 물건 목록 |
| &nbsp;&nbsp;`shop.ball` | 숫자 | `20` | 몬스터 공 값 |
| &nbsp;&nbsp;`shop.potion` | 숫자 | `15` | 회복약 값 |
| `start` | 묶음 (4개 항목) |  | 처음 값 |
| &nbsp;&nbsp;`start.coins` | 숫자 | `60` | 금화 |
| &nbsp;&nbsp;`start.balls` | 숫자 | `5` | 처음 공 수 |
| &nbsp;&nbsp;`start.level` | 숫자 | `5` | 단계 |
| &nbsp;&nbsp;`start.potions` | 숫자 | `3` | 처음 회복약 |
| `quest` | 묶음 (3개 항목) |  | 진행 안내 설정 |
| &nbsp;&nbsp;`quest.trainLv` | 숫자 | `7` | 트레이너에 도전하기 전 키울 레벨 |
| &nbsp;&nbsp;`quest.rec` | 묶음 (5개 항목) |  | 트레이너별 추천 레벨 |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.rec.T1` | 숫자 | `6` | 그 트레이너에게 가기 좋은 레벨 |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.rec.T2` | 숫자 | `8` | 그 트레이너에게 가기 좋은 레벨 |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.rec.T3` | 숫자 | `9` | 그 트레이너에게 가기 좋은 레벨 |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.rec.T4` | 숫자 | `11` | 그 트레이너에게 가기 좋은 레벨 |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.rec.L` | 숫자 | `13` | 그 트레이너에게 가기 좋은 레벨 |
| &nbsp;&nbsp;`quest.tutFoe` | 묶음 (3개 항목) |  | 연습 대결 상대) |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.tutFoe.bulmung` | 글 | `"kongnamu"` | 첫 몬스터별 연습 상대 |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.tutFoe.pongdang` | 글 | `"bulssi"` | 첫 몬스터별 연습 상대 |
| &nbsp;&nbsp;&nbsp;&nbsp;`quest.tutFoe.ipsae` | 글 | `"pongdang"` | 첫 몬스터별 연습 상대 |

항목 92개 · 뜻이 적힌 항목 92개
