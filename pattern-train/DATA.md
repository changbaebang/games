# 규칙 기차 — 데이터 설명

`pattern-train/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py pattern-train` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "칙칙폭폭!", "규칙을 찾았어요!", "멋져요!", "…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "규칙…` | 결과 화면 제목 (별 수에 따라) |
| `colors` | 묶음 목록 (5개) |  | 색 목록 |
| &nbsp;&nbsp;`colors[].name` | 글 | `"빨강"` | 이름 |
| &nbsp;&nbsp;`colors[].adj` | 글 | `"빨간"` | 꾸미는 말(빨간 등) |
| &nbsp;&nbsp;`colors[].hex` | 글 | `"#ff5a5f"` | 색 |
| `shapes` | 묶음 목록 (5개) |  | 모양 목록 |
| &nbsp;&nbsp;`shapes[].name` | 글 | `"동그라미"` | 이름 |
| &nbsp;&nbsp;`shapes[].svg` | 글 | `"<circle cx='24' cy='24' r='17'/>"` | 모양 그림(SVG) |
| `emojiSets` | 목록 (4개) | `[["🍎", "🍌", "🍇", "🍊"], ["🐶", "🐱", "🐰", "…` | 이모지 묶음 |
| `stages` | 묶음 목록 (5개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"반복 무늬"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"반복 무늬"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"되풀이되는 모양 찾기 · 2학년"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].choices` | 숫자 | `3` | 보기 수 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (1개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"repeat"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].units` | 목록 (4개) | `["AB", "ABC", "AAB", "ABB"]` | 단위 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].length` | 목록 (2개) | `[6, 8]` | 길이 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].missing` | 글 | `"last"` | 빈칸 위치 |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 23개 · 뜻이 적힌 항목 23개
