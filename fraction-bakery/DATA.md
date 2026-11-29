# 분수 빵집 — 데이터 설명

`fraction-bakery/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py fraction-bakery` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["맛있게 완성!", "딩동댕!", "분수 척척!", "정확해요!", "…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "분수…` | 결과 화면 제목 (별 수에 따라) |
| `items` | 목록 (6개) | `[["쿠키", "🍪"], ["컵케이크", "🧁"], ["도넛", "🍩"]…` | 아이템 목록 |
| `colors` | 묶음 (4개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.cake` | 글 | `"#f7b267"` | 케이크 색 |
| &nbsp;&nbsp;`colors.cakeEdge` | 글 | `"#8a5a2b"` | 케이크 테두리 색 |
| &nbsp;&nbsp;`colors.empty` | 글 | `"#fff3e3"` | 빈 칸 색 |
| &nbsp;&nbsp;`colors.box` | 글 | `"#ffd9a8"` | 상자 색 |
| `measures` | 묶음 목록 (6개) |  | 길이·들이 분수 문제 |
| &nbsp;&nbsp;`measures[].whole` | 글 | `"1 m"` | 전체 크기 |
| &nbsp;&nbsp;`measures[].total` | 숫자 | `100` | 전체 양 |
| &nbsp;&nbsp;`measures[].unit` | 글 | `"cm"` | 단위 말 |
| &nbsp;&nbsp;`measures[].dens` | 목록 (4개) | `[2, 4, 5, 10]` | 나눌 수 후보 |
| `stories` | 묶음 목록 (3개) |  | 문장제 이야기 틀 ({a} 같은 자리에 숫자가 들어가요) |
| &nbsp;&nbsp;`stories[].t` | 글 | `"빵집에 {item} {n}개가 있어요. 그중 {f}{eul} 팔았어요.…` | 시간(초) |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"분수만큼은 얼마 ①"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"묶음"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"12개의 1/3 은 몇 개?"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (2개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"unitOfSet"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].weight` | 숫자 | `0.7` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 25개 · 뜻이 적힌 항목 25개
