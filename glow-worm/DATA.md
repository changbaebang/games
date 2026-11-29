# 빛지렁이 — 데이터 설명

`glow-worm/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py glow-worm` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

빛지렁이 데이터. arena: 둥근 경기장 반지름. worm: speed 기본 속도, boost 달리기 속도, turn 초당 회전(라디안), startLen 처음 길이, boostCost 달릴 때 초당 줄어드는 길이, seg 마디 간격. orbs: 경기장에 늘 있는 빛 알갱이 수와 하나의 길이 값. bots: 컴퓨터 지렁이 수와 이름. skins: 고를 수 있는 색 무늬.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `arena` | 숫자 | `70` | 둥근 경기장 반지름 |
| `worm` | 묶음 (7개 항목) |  | speed 기본 속도 |
| &nbsp;&nbsp;`worm.speed` | 숫자 | `6.5` | 기본 속도 |
| &nbsp;&nbsp;`worm.boost` | 숫자 | `13` | 달리기 속도 |
| &nbsp;&nbsp;`worm.turn` | 숫자 | `4.2` | 초당 회전(라디안) |
| &nbsp;&nbsp;`worm.startLen` | 숫자 | `12` | 처음 길이 |
| &nbsp;&nbsp;`worm.boostCost` | 숫자 | `2.2` | 달릴 때 초당 줄어드는 길이 |
| &nbsp;&nbsp;`worm.seg` | 숫자 | `0.45` | 마디 간격 |
| &nbsp;&nbsp;`worm.minBoostLen` | 숫자 | `8` | 달리기를 쓸 수 있는 최소 길이 |
| `orbs` | 묶음 (3개 항목) |  | 경기장에 늘 있는 빛 알갱이 수와 하나의 길이 값 |
| &nbsp;&nbsp;`orbs.count` | 숫자 | `520` | 개수 |
| &nbsp;&nbsp;`orbs.value` | 숫자 | `0.35` | 빛 알갱이 하나 값 |
| &nbsp;&nbsp;`orbs.deadValue` | 숫자 | `1.0` | 쓰러진 지렁이 알갱이 값 |
| `bots` | 묶음 (2개 항목) |  | 컴퓨터 친구 설정 |
| &nbsp;&nbsp;`bots.count` | 숫자 | `12` | 개수 |
| &nbsp;&nbsp;`bots.names` | 목록 (14개) | `["반짝이", "꿈틀이", "무지개", "슝슝", "콩콩", "번쩍", …` | 이름 목록 |
| `skins` | 목록 (8개) | `[["#ff4a8a", "#ffd23f"], ["#22d3ee", "#2…` | 모양(꾸미기) 목록 |

항목 17개 · 뜻이 적힌 항목 17개
