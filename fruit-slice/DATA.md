# 과일 쓱싹 — 데이터 설명

`fruit-slice/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py fruit-slice` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

과일 쓱싹 설정. fruits: 과일(겉 색 skin, 속 색 flesh, 씨 seed, 크기 r, 점수 pts). bomb: 폭탄이 나올 확률(처음 → 최대). classic: 놓쳐도 되는 과일 수. timeAttack: 시간(초). waves: 처음 한 번에 나오는 과일 수와 간격(초) — 시간이 갈수록 빨라져요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `fruits` | 묶음 목록 (8개) |  | 과일 목록 |
| &nbsp;&nbsp;`fruits[].id` | 글 | `"water"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`fruits[].name` | 글 | `"수박"` | 이름 |
| &nbsp;&nbsp;`fruits[].skin` | 글 | `"#3a9a3a"` | 껍질 색 |
| &nbsp;&nbsp;`fruits[].stripe` | 글 | `"#2a6a2a"` | 줄무늬 색 |
| &nbsp;&nbsp;`fruits[].flesh` | 글 | `"#ff4a5a"` | 속살 색 |
| &nbsp;&nbsp;`fruits[].seed` | 글 | `"#222"` | 무작위 시작값 |
| &nbsp;&nbsp;`fruits[].r` | 숫자 | `46` | 행(줄) 또는 반지름 |
| &nbsp;&nbsp;`fruits[].pts` | 숫자 | `1` | 점수 |
| &nbsp;&nbsp;`fruits[].rare` | 숫자 | `0.04` | 드물게 나올 확률 |
| `bomb` | 묶음 (2개 항목) |  | 폭탄이 나올 확률(처음 → 최대) |
| &nbsp;&nbsp;`bomb.start` | 숫자 | `0.06` | 처음 값 |
| &nbsp;&nbsp;`bomb.max` | 숫자 | `0.2` | 최대값 |
| `classic` | 묶음 (1개 항목) |  | 놓쳐도 되는 과일 수 |
| &nbsp;&nbsp;`classic.lives` | 숫자 | `3` | 목숨 수 |
| `timeAttack` | 묶음 (2개 항목) |  | 시간(초) |
| &nbsp;&nbsp;`timeAttack.time` | 숫자 | `60` | 시간(초) |
| &nbsp;&nbsp;`timeAttack.bombPenalty` | 숫자 | `10` | 60초 모드에서 폭탄을 자르면 줄어드는 점수 |
| `waves` | 묶음 (3개 항목) |  | 몰려오는 무리(웨이브) 목록 |
| &nbsp;&nbsp;`waves.count` | 목록 (2개) | `[1, 4]` | 개수 |
| &nbsp;&nbsp;`waves.gap` | 목록 (2개) | `[1.6, 0.7]` | 사이 간격 |
| &nbsp;&nbsp;`waves.ramp` | 숫자 | `90` | 점점 어려워지는 데 걸리는 시간(초) |

항목 22개 · 뜻이 적힌 항목 22개
