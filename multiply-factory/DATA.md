# 곱셈 공장 — 데이터 설명

`multiply-factory/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py multiply-factory` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["공장 가동!", "딩동댕!", "곱셈 척척!", "정확해요!", "생…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "곱셈…` | 결과 화면 제목 (별 수에 따라) |
| `colors` | 묶음 (7개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.<이름>` | 이름별 7개 | `ten, one, edge, a, b, c…` | 이름마다 같은 모양의 값 |
| `stories` | 묶음 목록 (6개) |  | 문장제 이야기 틀 ({a} 같은 자리에 숫자가 들어가요) |
| &nbsp;&nbsp;`stories[].t` | 글 | `"한 상자에 사탕이 {a}개씩 들어 있어요. {b}상자에는 모두 몇 개일…` | 시간(초) |
| &nbsp;&nbsp;`stories[].unit` | 글 | `"개"` | 단위 말 |
| &nbsp;&nbsp;`stories[].e` | 글 | `"🍬"` | 이모지 |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"몇십·몇백 곱하기"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"몇십"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"3×4=12 이면 30×4=120"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (2개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"tens"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].weight` | 숫자 | `0.8` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 18개 · 뜻이 적힌 항목 18개
