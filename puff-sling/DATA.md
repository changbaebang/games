# 솜뭉치 날리기 — 데이터 설명

`puff-sling/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py puff-sling` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

솜뭉치 날리기 설정. birds: 솜뭉치 종류(red 보통, yellow 탭하면 쌩 빨라짐, blue 탭하면 셋으로 나뉨, black 탭하면 쾅 폭발). materials: 재료별 단단함(hp)과 무게(density). levels: blocks [재료, 가운데 x, 가운데 y, 너비, 높이, 기울기], targets 투덜 버섯 [x, y, 반지름], hills 언덕 [가운데 x, 가운데 y, 너비, 높이]. 땅 높이 600, 새총 x 200.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `materials` | 묶음 (3개 항목) |  | 재료별 단단함(hp)과 무게(density) |
| &nbsp;&nbsp;`materials.<이름>` | 이름별 3개 | `wood, ice, stone` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`materials.<이름>.hp` | 숫자 | `60` | )과 무게(density) |
| &nbsp;&nbsp;&nbsp;&nbsp;`materials.<이름>.density` | 숫자 | `0.0012` | 밀도(무겁기) |
| &nbsp;&nbsp;&nbsp;&nbsp;`materials.<이름>.color` | 글 | `"#d8a060"` | 색 |
| `birds` | 묶음 (4개 항목) |  | 솜뭉치 종류(red 보통, yellow 탭하면 쌩 빨라짐, blue 탭하면 셋으로 나뉨, black 탭하면 쾅 폭발) |
| &nbsp;&nbsp;`birds.<이름>` | 이름별 4개 | `red, yellow, blue, black` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`birds.<이름>.name` | 글 | `"콩콩"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`birds.<이름>.color` | 글 | `"#ff5a4a"` | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`birds.<이름>.r` | 숫자 | `17` | 행(줄) 또는 반지름 |
| `power` | 숫자 | `0.2` | 힘 |
| `ground` | 숫자 | `600` | 땅(색 또는 높이) |
| `sling` | 목록 (2개) | `[200, 470]` | 새총 위치 [x, y] |
| `levels` | 묶음 목록 (6개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"첫 발사"` | 이름 |
| &nbsp;&nbsp;`levels[].birds` | 목록 (3개) | `["red", "red", "red"]` | 솜뭉치 종류(red 보통, yellow 탭하면 쌩 빨라짐, blue 탭하면 셋으로 나뉨, black 탭하면 쾅 폭발) |
| &nbsp;&nbsp;`levels[].blocks` | 목록 (6개) | `[["wood", 950.0, 550.0, 20, 100, 0], ["w…` | [재료, 가운데 x, 가운데 y, 너비, 높이, 기울기] |
| &nbsp;&nbsp;`levels[].targets` | 목록 (3개) | `[[1000, 580, 20], [1000, 460, 20], [1000…` | 투덜 버섯 [x, y, 반지름] |
| &nbsp;&nbsp;`levels[].hills` | 목록 (0개) | `[]` | 언덕 [가운데 x, 가운데 y, 너비, 높이] |

항목 19개 · 뜻이 적힌 항목 19개
