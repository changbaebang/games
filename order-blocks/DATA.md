# 계산 순서 블록 — 데이터 설명

`order-blocks/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py order-blocks` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["블록 합체!", "딩동댕!", "순서 척척!", "정확해요!", "계…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "계산…` | 결과 화면 제목 (별 수에 따라) |
| `templates` | 묶음 (5개 항목) |  | 식 틀 (a,b,c 자리에 수가 들어가요) |
| &nbsp;&nbsp;`templates.addsub` | 목록 (6개) | `["a + b - c", "a - b + c", "a - b - c", …` | 그 종류의 식 틀 (a,b,c,d 자리에 수가 들어가요) |
| &nbsp;&nbsp;`templates.muldiv` | 목록 (4개) | `["a × b ÷ c", "a ÷ b × c", "a ÷ (b × c)"…` | 그 종류의 식 틀 (a,b,c,d 자리에 수가 들어가요) |
| &nbsp;&nbsp;`templates.asm` | 목록 (6개) | `["a + b × c", "a × b - c", "a - b × c", …` | 그 종류의 식 틀 (a,b,c,d 자리에 수가 들어가요) |
| &nbsp;&nbsp;`templates.asd` | 목록 (6개) | `["a + b ÷ c", "a ÷ b - c", "a - b ÷ c", …` | 그 종류의 식 틀 (a,b,c,d 자리에 수가 들어가요) |
| &nbsp;&nbsp;`templates.all` | 목록 (6개) | `["a + b × c ÷ d - e", "(a + b) × c - d ÷…` | 그 종류의 식 틀 (a,b,c,d 자리에 수가 들어가요) |
| `stories` | 묶음 목록 (5개) |  | 문장제 이야기 틀 ({a} 같은 자리에 숫자가 들어가요) |
| &nbsp;&nbsp;`stories[].t` | 글 | `"사과가 한 봉지에 {b}개씩 {a}봉지 있어요. 그중 {c}개를 먹었어…` | 시간(초) |
| &nbsp;&nbsp;`stories[].right` | 글 | `"a × b - c"` | 맞는 식 |
| &nbsp;&nbsp;`stories[].wrong` | 목록 (2개) | `["a × (b - c)", "a + b - c"]` | 헷갈리는 틀린 식 |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"덧셈·뺄셈"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"+ −"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"앞에서부터, 괄호는 먼저"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (2개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"order"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].set` | 글 | `"addsub"` | 맞추기 문제 수 |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 22개 · 뜻이 적힌 항목 22개
