# 단위 탐험대 — 데이터 설명

`unit-quest/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py unit-quest` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

어림 문제의 물건: [그림, 이름, 약 몇, 단위]. 단위는 length(mm·cm·m·km), volume(mL·L), weight(g·kg·t) 중 하나

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "단위 감각 최고!", "정확해요!", "탐험 성공!",…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "단위…` | 결과 화면 제목 (별 수에 따라) |
| `objects` | 묶음 (3개 항목) |  | 재는 물건 목록 |
| &nbsp;&nbsp;`objects.length` | 목록 (12개) | `[["✏️", "연필의 길이", 15, "cm"], ["🐜", "개미의 …` | mm·cm·m·km |
| &nbsp;&nbsp;`objects.volume` | 목록 (8개) | `[["🥛", "물컵에 담기는 물", 200, "mL"], ["🧃", "작…` | mL·L |
| &nbsp;&nbsp;`objects.weight` | 목록 (10개) | `[["🍎", "사과 한 개", 300, "g"], ["🍉", "수박 한 …` | (g·kg·t) 중 하나 |
| `units` | 묶음 (3개 항목) |  | 단위 목록 |
| &nbsp;&nbsp;`units.length` | 목록 (4개) | `["mm", "cm", "m", "km"]` | mm·cm·m·km |
| &nbsp;&nbsp;`units.volume` | 목록 (2개) | `["mL", "L"]` | mL·L |
| &nbsp;&nbsp;`units.weight` | 목록 (3개) | `["g", "kg", "t"]` | (g·kg·t) 중 하나 |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"길이 어림하기"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"길이 어림"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"mm·cm·m·km 중 알맞은 것"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].grade` | 글 | `"2~3학년"` | 단계 목록에 함께 보이는 학년 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (1개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"estimate"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].measure` | 글 | `"length"` | 재는 것(length 길이 등) |

항목 20개 · 뜻이 적힌 항목 20개
