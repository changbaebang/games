# 팽이 대전 회오리 — 데이터 설명

`spin-arena/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py spin-arena` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `note` | 글 | `"팽이 부품·상대·규칙·물리 숫자. 바꾸면 바로 반영돼요. 이름과 디자인…` | 메모 |
| `rules` | 묶음 (3개 항목) |  | 규칙 |
| &nbsp;&nbsp;`rules.winPoints` | 숫자 | `4` | 이기는 점수 |
| &nbsp;&nbsp;`rules.points` | 묶음 (4개 항목) |  | 점수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rules.points.spin` | 숫자 | `1` | 끝내기 종류별 점수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rules.points.out` | 숫자 | `2` | 끝내기 종류별 점수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rules.points.burst` | 숫자 | `2` | 끝내기 종류별 점수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rules.points.xout` | 숫자 | `3` | 끝내기 종류별 점수 |
| &nbsp;&nbsp;`rules.timeLimit` | 숫자 | `60` | 한 판 제한 시간(초) |
| `arena` | 묶음 (5개 항목) |  | 경기장 |
| &nbsp;&nbsp;`arena.radius` | 숫자 | `180` | 반지름 |
| &nbsp;&nbsp;`arena.slope` | 숫자 | `0.8` | 가운데로 미끄러지는 기울기 |
| &nbsp;&nbsp;`arena.pockets` | 묶음 목록 (3개) |  | 구멍(아웃 자리) |
| &nbsp;&nbsp;&nbsp;&nbsp;`arena.pockets[].a` | 숫자 | `210` | 구멍 각도(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`arena.pockets[].w` | 숫자 | `18` | 너비 |
| &nbsp;&nbsp;&nbsp;&nbsp;`arena.pockets[].type` | 글 | `"out"` | 종류 |
| &nbsp;&nbsp;`arena.outSpeed` | 숫자 | `40` | 밖으로 튕겨 나가는 빠르기 |
| &nbsp;&nbsp;`arena.rail` | 묶음 (4개 항목) |  | 레일 |
| &nbsp;&nbsp;&nbsp;&nbsp;`arena.rail.from` | 숫자 | `205` | 시작 위치(또는 시작 단계) |
| &nbsp;&nbsp;&nbsp;&nbsp;`arena.rail.to` | 숫자 | `335` | 끝 |
| &nbsp;&nbsp;&nbsp;&nbsp;`arena.rail.boost` | 숫자 | `340` | 레일 대시 힘 |
| &nbsp;&nbsp;&nbsp;&nbsp;`arena.rail.cool` | 숫자 | `1.1` | 레일 다시 쓰기까지(초) |
| `physics` | 묶음 (15개 항목) |  | 움직임 숫자 (중력·마찰 등) |
| &nbsp;&nbsp;`physics.drag` | 숫자 | `0.32` | 공기 저항 |
| &nbsp;&nbsp;`physics.spinDecay` | 숫자 | `2.3` | 회전이 줄어드는 속도 |
| &nbsp;&nbsp;`physics.moveDecay` | 숫자 | `0.0015` | 움직임이 줄어드는 속도 |
| &nbsp;&nbsp;`physics.restitution` | 숫자 | `0.85` | 부딪힐 때 튕김 |
| &nbsp;&nbsp;`physics.kick` | 숫자 | `120` | 부딪힘 세기 |
| &nbsp;&nbsp;`physics.hitSpin` | 숫자 | `0.6` | 부딪히면 줄어드는 회전 |
| &nbsp;&nbsp;`physics.hitBurst` | 숫자 | `1.2` | 버스트 쌓이는 정도 |
| &nbsp;&nbsp;`physics.mobAccel` | 숫자 | `48` | 끌어서 조종하는 가속 |
| &nbsp;&nbsp;`physics.turn` | 숫자 | `1.5` | 회전 |
| &nbsp;&nbsp;`physics.wobbleAt` | 숫자 | `22` | 흔들리기 시작하는 회전 |
| &nbsp;&nbsp;`physics.steer` | 숫자 | `150` | 조종 힘 |
| &nbsp;&nbsp;`physics.steerCost` | 숫자 | `0.8` | 조종하면 줄어드는 회전 |
| &nbsp;&nbsp;`physics.gaugeHit` | 숫자 | `14` | 부딪히면 차는 필살기 게이지 |
| &nbsp;&nbsp;`physics.gaugeDash` | 숫자 | `8` | 대시로 차는 게이지 |
| &nbsp;&nbsp;`physics.gaugeTime` | 숫자 | `3.5` | 초당 차는 게이지 |
| `rings` | 묶음 목록 (6개) |  | 팽이 고리 목록 |
| &nbsp;&nbsp;`rings[].id` | 글 | `"claw"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`rings[].name` | 글 | `"번개 발톱"` | 이름 |
| &nbsp;&nbsp;`rings[].word` | 글 | `"번개"` | 이름 말 |
| &nbsp;&nbsp;`rings[].shape` | 글 | `"claw"` | 모양 |
| &nbsp;&nbsp;`rings[].atk` | 숫자 | `9` | 공격력 |
| &nbsp;&nbsp;`rings[].def` | 숫자 | `4` | 방어력 |
| &nbsp;&nbsp;`rings[].skill` | 글 | `"dash"` | 특기(또는 실력 배율) |
| &nbsp;&nbsp;`rings[].desc` | 글 | `"갈고리 세 개로 세게 쳐요"` | 설명 글 |
| &nbsp;&nbsp;`rings[].locked` | 참/거짓 | `true` | 처음엔 잠겨 있어요 |
| `weights` | 묶음 목록 (3개) |  | 팽이 무게 판 목록 |
| &nbsp;&nbsp;`weights[].id` | 글 | `"light"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`weights[].name` | 글 | `"가벼운 몸통"` | 이름 |
| &nbsp;&nbsp;`weights[].mass` | 숫자 | `0.8` | 무게 |
| &nbsp;&nbsp;`weights[].sta` | 숫자 | `0.95` | 지구력(오래 돌기) |
| &nbsp;&nbsp;`weights[].spd` | 숫자 | `1.25` | 빠르기 |
| &nbsp;&nbsp;`weights[].def` | 숫자 | `-1` | 방어력 |
| &nbsp;&nbsp;`weights[].desc` | 글 | `"빠르지만 잘 밀려요"` | 설명 글 |
| `tips` | 묶음 목록 (5개) |  | 팽이 날 목록 |
| &nbsp;&nbsp;`tips[].id` | 글 | `"sharp"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`tips[].name` | 글 | `"뾰족 축"` | 이름 |
| &nbsp;&nbsp;`tips[].sta` | 숫자 | `1.35` | 지구력(오래 돌기) |
| &nbsp;&nbsp;`tips[].mob` | 숫자 | `0.35` | 빠르기 |
| &nbsp;&nbsp;`tips[].fric` | 숫자 | `0.5` | 마찰 |
| &nbsp;&nbsp;`tips[].gear` | 숫자 | `0` | 기어 강도 |
| &nbsp;&nbsp;`tips[].desc` | 글 | `"가운데서 오래 버텨요 (레일 ✕)"` | 설명 글 |
| &nbsp;&nbsp;`tips[].locked` | 참/거짓 | `true` | 처음엔 잠겨 있어요 |
| &nbsp;&nbsp;`tips[].atk` | 숫자 | `1` | 공격력 |
| `emblems` | 목록 (8개) | `[["호랑이", "🐯"], ["독수리", "🦅"], ["상어", "🦈"]…` | 문장 [이름, 이모지] |
| `colors` | 목록 (7개) | `["#e5533d", "#3d74e5", "#2fa36b", "#9b5d…` | 색 목록 |
| `skills` | 묶음 (4개 항목) |  | 필살기 목록 |
| &nbsp;&nbsp;`skills.<이름>` | 이름별 4개 | `dash, shield, charge, storm` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`skills.<이름>.name` | 글 | `"돌진"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`skills.<이름>.desc` | 글 | `"상대에게 힘껏 달려들어 세게 박아요"` | 설명 글 |
| `opponents` | 묶음 목록 (4개) |  | 상대 목록 |
| &nbsp;&nbsp;`opponents[].title` | 글 | `"1회전"` | 제목 |
| &nbsp;&nbsp;`opponents[].who` | 글 | `"옆 반 민준"` | 이름 |
| &nbsp;&nbsp;`opponents[].name` | 글 | `"꼬마 회오리"` | 이름 |
| &nbsp;&nbsp;`opponents[].emblem` | 글 | `"🐰"` | 문장 |
| &nbsp;&nbsp;`opponents[].color` | 글 | `"#7cc6ff"` | 색 |
| &nbsp;&nbsp;`opponents[].ring` | 글 | `"wing"` | 고리 |
| &nbsp;&nbsp;`opponents[].weight` | 글 | `"mid"` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;`opponents[].tip` | 글 | `"ball"` | 도움말 |
| &nbsp;&nbsp;`opponents[].power` | 목록 (2개) | `[0.5, 0.75]` | 힘 |
| &nbsp;&nbsp;`opponents[].aggro` | 숫자 | `0.2` | 쫓기 시작하는 거리(또는 공격성) |
| &nbsp;&nbsp;`opponents[].skillDelay` | 목록 (2개) | `[3, 8]` | 필살기 쓰는 시간 범위(초) |
| `finishText` | 묶음 (5개 항목) |  | 끝내기 종류별 말 |
| &nbsp;&nbsp;`finishText.spin` | 글 | `"스핀 피니시!"` | 끝내기 말 |
| &nbsp;&nbsp;`finishText.out` | 글 | `"아웃 피니시!"` | 끝내기 말 |
| &nbsp;&nbsp;`finishText.burst` | 글 | `"버스트 피니시!"` | 끝내기 말 |
| &nbsp;&nbsp;`finishText.xout` | 글 | `"슈퍼 아웃 피니시!"` | 끝내기 말 |
| &nbsp;&nbsp;`finishText.draw` | 글 | `"무승부! 다시!"` | 끝내기 말 |
| `hitWords` | 목록 (5개) | `["쾅!", "콰직!", "팡!", "쿵!", "탁!"]` | 부딪힐 때 나오는 말 |
| `countWords` | 목록 (4개) | `["셋", "둘", "하나", "슛!"]` | 셋·둘·하나 구호 |

항목 92개 · 뜻이 적힌 항목 92개
