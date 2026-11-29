# 별빛 대난투 — 데이터 설명

`star-brawl/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py star-brawl` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

별빛 대난투 설정. fighters: 캐릭터(speed 달리기, jump 점프 힘, weight 무게 — 무거울수록 덜 날아감, power 공격력 배율, special 필살기 종류 shot 에너지탄 / dash 돌진 / spin 회전 공격, color 색, shape 모양). match: stocks 목숨 수, bots 컴퓨터 수, cpu 컴퓨터 실력(0~1). stage: 무대 바닥 반폭 half, 발판 platforms [가운데 x, 높이 y, 반폭], blast 화면 밖 한계.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `fighters` | 묶음 목록 (4개) |  | 캐릭터(speed 달리기, jump 점프 힘, weight 무게 — 무거울수록 덜 날아감, power 공격력 배율, special 필살기 종류 shot 에너지탄 |
| &nbsp;&nbsp;`fighters[].id` | 글 | `"spark"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`fighters[].name` | 글 | `"불꽃 꼬마"` | 이름 |
| &nbsp;&nbsp;`fighters[].color` | 글 | `"#ff6a3a"` | 색 |
| &nbsp;&nbsp;`fighters[].shape` | 글 | `"flame"` | 모양) |
| &nbsp;&nbsp;`fighters[].speed` | 숫자 | `8.6` | 달리기 |
| &nbsp;&nbsp;`fighters[].jump` | 숫자 | `15` | 점프 힘 |
| &nbsp;&nbsp;`fighters[].weight` | 숫자 | `0.9` | 무게 — 무거울수록 덜 날아감 |
| &nbsp;&nbsp;`fighters[].power` | 숫자 | `1.0` | 공격력 배율 |
| &nbsp;&nbsp;`fighters[].special` | 글 | `"dash"` | 필살기 종류 shot 에너지탄 / dash 돌진 / spin 회전 공격 |
| `match` | 묶음 (3개 항목) |  | 한 판 설정 |
| &nbsp;&nbsp;`match.stocks` | 숫자 | `3` | 목숨 수 |
| &nbsp;&nbsp;`match.bots` | 숫자 | `3` | 컴퓨터 수 |
| &nbsp;&nbsp;`match.cpu` | 숫자 | `0.6` | 컴퓨터 실력(0~1) |
| `stage` | 묶음 (3개 항목) |  | 단계 |
| &nbsp;&nbsp;`stage.half` | 숫자 | `8` | 절반 크기 |
| &nbsp;&nbsp;`stage.platforms` | 목록 (3개) | `[[-4.5, -3.4, 2], [4.5, -3.4, 2], [0, -6…` | [가운데 x, 높이 y, 반폭] |
| &nbsp;&nbsp;`stage.blast` | 묶음 (3개 항목) |  | 화면 밖 한계 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stage.blast.x` | 숫자 | `18` | 가로 위치 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stage.blast.top` | 숫자 | `-15` | 최고 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stage.blast.bottom` | 숫자 | `12` | 아래쪽 |

항목 21개 · 뜻이 적힌 항목 21개
