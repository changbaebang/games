# 도형 분류소 — 데이터 설명

`shape-sorter/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py shape-sorter` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["분류 완료!", "딩동댕!", "도형 박사!", "정확해요!", "날…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "도형…` | 결과 화면 제목 (별 수에 따라) |
| `colors` | 묶음 (4개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.fill` | 글 | `"#ffe9d6"` | 채우는 색 |
| &nbsp;&nbsp;`colors.edge` | 글 | `"#2b2f45"` | 가장자리 |
| &nbsp;&nbsp;`colors.mark` | 글 | `"#e8642a"` | 표시 색 |
| &nbsp;&nbsp;`colors.line` | 목록 (4개) | `["#e5533d", "#3d74e5", "#2fa36b", "#9b5d…` | 선 색 |
| `facts` | 목록 (14개) | `[["정사각형은 직사각형이에요", true, "네 각이 모두 직각이니까요…` | 알려 주는 사실·도움말 |
| `polygons` | 목록 (6개) | `[[3, "삼각형"], [4, "사각형"], [5, "오각형"], [6,…` | 다각형 [변 수, 이름] |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"변으로 삼각형 분류"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"변"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"이등변삼각형 · 정삼각형"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (2개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"triSide"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].weight` | 숫자 | `0.7` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 19개 · 뜻이 적힌 항목 19개
