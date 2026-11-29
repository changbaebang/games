# 똑딱 시계 — 데이터 설명

`tick-clock/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py tick-clock` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "정답!", "멋져요!", "최고예요!", "잘했어요!"]` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "완벽…` | 결과 화면 제목 (별 수에 따라) |
| `stages` | 묶음 목록 (5개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"정각과 30분"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"정각과 30분"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"몇 시 · 몇 시 30분"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].grade` | 글 | `"1학년 복습"` | 단계 목록에 함께 보이는 학년 |
| &nbsp;&nbsp;`stages[].minutes` | 글 | `"half"` | 나오는 분(half 30분 단위 등) |
| &nbsp;&nbsp;`stages[].snap` | 숫자 | `30` | 바늘이 맞춰지는 분 간격 |
| &nbsp;&nbsp;`stages[].plan` | 묶음 (2개 항목) |  | 문제 종류별 개수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].plan.read` | 숫자 | `5` | 읽기 문제 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].plan.set` | 숫자 | `5` | 맞추기 문제 수 |
| &nbsp;&nbsp;`stages[].grade3` | 참/거짓 | `true` | 3학년 내용이 섞인 단계 |
| `minuteLists` | 묶음 (3개 항목) |  | 단계별 나오는 분 목록 |
| &nbsp;&nbsp;`minuteLists.before` | 목록 (4개) | `[40, 45, 50, 55]` | '몇 시 몇 분 전' 문제에 쓰는 분 |
| &nbsp;&nbsp;`minuteLists.after` | 목록 (11개) | `[15, 20, 25, 30, 35, 40, 45, 50, 70, 80,…` | '○분 뒤' 문제의 시간 |
| &nbsp;&nbsp;`minuteLists.elapsed` | 목록 (13개) | `[20, 25, 30, 35, 40, 45, 50, 55, 65, 70,…` | 걸린 시간 문제의 시간 |

항목 19개 · 뜻이 적힌 항목 19개
