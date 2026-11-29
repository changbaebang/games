# 잉크 땅따먹기 — 데이터 설명

`ink-turf/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py ink-turf` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

잉크 땅따먹기 데이터. 4대4로 2분 동안 바닥을 우리 팀 물감으로 더 많이 칠하면 이겨요. map: # 벽, a 우리 팀 출발, b 상대 팀 출발 (위가 상대, 아래가 우리). weapons: kind shot(물총)·roller(롤러: 지나가며 넓게 칠함)·lob(물감 폭탄 던지기), dmg 피해, range 사거리(칸), cd 쏘는 간격(초), cost 잉크 소모, paint 칠하는 반지름. ink: 잉크통 회복 속도, 수영하면 더 빨리 참. swimSpeed 우리 물감 위에서 수영할 때 속도 배율, enemyInkSlow 상대 물감 위 속도 배율.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `match` | 묶음 (3개 항목) |  | 한 판 설정 |
| &nbsp;&nbsp;`match.time` | 숫자 | `120` | 시간(초) |
| &nbsp;&nbsp;`match.respawn` | 숫자 | `2.5` | 다시 나타나기까지 시간(초) |
| &nbsp;&nbsp;`match.teamSize` | 숫자 | `4` | 팀 인원 |
| `player` | 묶음 (7개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.hp` | 숫자 | `100` | 체력 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `3.6` | 빠르기 |
| &nbsp;&nbsp;`player.swimSpeed` | 숫자 | `1.9` | 우리 물감 위에서 수영할 때 속도 배율 |
| &nbsp;&nbsp;`player.enemyInkSlow` | 숫자 | `0.55` | 상대 물감 위 속도 배율 |
| &nbsp;&nbsp;`player.inkRefill` | 숫자 | `14` | 잉크 차는 속도 |
| &nbsp;&nbsp;`player.swimRefill` | 숫자 | `45` | 수영할 때 잉크 차는 속도 |
| &nbsp;&nbsp;`player.regen` | 숫자 | `30` | 회복 속도 |
| `weapons` | 묶음 목록 (3개) |  | 무기 목록 |
| &nbsp;&nbsp;`weapons[].id` | 글 | `"shot"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`weapons[].name` | 글 | `"물총"` | 이름 |
| &nbsp;&nbsp;`weapons[].color` | 글 | `"#ff8a2a"` | 색 |
| &nbsp;&nbsp;`weapons[].kind` | 글 | `"shot"` | shot(물총)·roller(롤러: 지나가며 넓게 칠함)·lob(물감 폭탄 던지기) |
| &nbsp;&nbsp;`weapons[].dmg` | 숫자 | `28` | 피해 |
| &nbsp;&nbsp;`weapons[].range` | 숫자 | `5.5` | 사거리(칸) |
| &nbsp;&nbsp;`weapons[].cd` | 숫자 | `0.13` | 쏘는 간격(초) |
| &nbsp;&nbsp;`weapons[].cost` | 숫자 | `1.6` | 잉크 소모 |
| &nbsp;&nbsp;`weapons[].paint` | 숫자 | `0.55` | 칠하는 반지름 |
| &nbsp;&nbsp;`weapons[].speed` | 숫자 | `16` | 빠르기 |
| &nbsp;&nbsp;`weapons[].flick` | 숫자 | `3.2` | 휘두르는 거리 |
| `teams` | 묶음 목록 (2개) |  | 팀 색과 이름 |
| &nbsp;&nbsp;`teams[].name` | 글 | `"주황 팀"` | 이름 |
| &nbsp;&nbsp;`teams[].color` | 글 | `"#ff7a1c"` | 색 |
| &nbsp;&nbsp;`teams[].ink` | 글 | `"#ff9a3a"` | 잉크통 회복 속도 |
| `botNames` | 목록 (10개) | `["콩이", "뽀짝", "방울", "몽실", "찰떡", "보리", "구름…` | 컴퓨터 친구 이름 |
| `map` | 목록 (28개) | `["....b.b.b.b.........", "..............…` | 지도 |

항목 30개 · 뜻이 적힌 항목 30개
