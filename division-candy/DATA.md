# 나눗셈 사탕 — 데이터 설명

`division-candy/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py division-candy` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "공평하게 나눴어요!", "나눗셈 척척!", "정확해요!…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "나눗…` | 결과 화면 제목 (별 수에 따라) |
| `candies` | 목록 (6개) | `["🍬", "🍭", "🍪", "🍓", "🍫", "🧁"]` | 사탕 이모지 |
| `friends` | 목록 (6개) | `["🐰", "🐻", "🐱", "🐶", "🦊", "🐼"]` | 친구 이모지 |
| `stages` | 묶음 목록 (8개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"똑같이 나누기"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"똑같이 나누기"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"접시를 눌러 사탕을 나눠 담아요"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].grade` | 글 | `"3학년"` | 단계 목록에 함께 보이는 학년 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (1개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"share"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].groups` | 목록 (2개) | `[2, 5]` | 묶음 수 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].each` | 목록 (2개) | `[2, 5]` | 한 묶음에 든 수 범위 |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |
| `stories` | 묶음 목록 (6개) |  | 문장제 이야기 틀 ({a} 같은 자리에 숫자가 들어가요) |
| &nbsp;&nbsp;`stories[].text` | 글 | `"{n}명이 차 한 대에 {m}명씩 타요. 모두 타려면 차가 몇 대 필요…` | 글 |
| &nbsp;&nbsp;`stories[].unit` | 글 | `"대"` | 단위 말 |
| &nbsp;&nbsp;`stories[].mode` | 글 | `"ceil"` | 방식 |
| &nbsp;&nbsp;`stories[].why` | 글 | `"남은 {r}명도 타야 하니 한 대가 더 필요해요"` | 나머지를 어떻게 하는지 설명 |
| `bigStories` | 묶음 목록 (4개) |  | 큰 수 나눗셈 이야기 |
| &nbsp;&nbsp;`bigStories[].t` | 글 | `"사탕 {a}개를 {b}명이 똑같이 나누어 가지면 한 명이 몇 개씩 갖고…` | 시간(초) |
| &nbsp;&nbsp;`bigStories[].e` | 글 | `"🍬"` | 이모지 |
| &nbsp;&nbsp;`bigStories[].qu` | 글 | `"개씩"` | 몫 단위 |
| &nbsp;&nbsp;`bigStories[].ru` | 글 | `"개"` | 나머지 단위 |

항목 26개 · 뜻이 적힌 항목 26개
