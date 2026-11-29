# 동전 가게 — 데이터 설명

`coin-shop/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py coin-shop` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `maxCoinsOnTray` | 숫자 | `40` | 쟁반에 올릴 수 있는 동전 최대 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "정확해요!", "고마워요!", "최고예요!", "잘했어…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "최고…` | 결과 화면 제목 (별 수에 따라) |
| `stages` | 묶음 목록 (5개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"10원과 100원"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"10원 · 100원"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"세 자리 수만큼 내기 · 2학년"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].mode` | 글 | `"pay"` | 방식 |
| &nbsp;&nbsp;`stages[].coins` | 목록 (2개) | `[100, 10]` | 금화 |
| &nbsp;&nbsp;`stages[].showTotal` | 참/거짓 | `true` | 합계를 보여줘요 |
| &nbsp;&nbsp;`stages[].price` | 묶음 (4개 항목) |  | 값(금화) |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].price.min` | 숫자 | `100` | 최소값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].price.max` | 숫자 | `990` | 최대값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].price.step` | 숫자 | `10` | 한 번에 늘어나는 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].price.avoidRoundHundreds` | 숫자 | `0.7` | 딱 떨어지는 백 원 값을 피할 확률 |
| &nbsp;&nbsp;`stages[].grade3` | 참/거짓 | `true` | 3학년 내용이 섞인 단계 |
| &nbsp;&nbsp;`stages[].paidWith` | 묶음 목록 (2개) |  | 손님이 내는 돈 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].paidWith[].money` | 숫자 | `500` | 돈(원) |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].paidWith[].chance` | 숫자 | `0.3` | 확률(0~1) |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].paidWith[].price` | 묶음 (3개 항목) |  | 값(금화) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`stages[].paidWith[].price.min` | 숫자 | `110` | 최소값 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`stages[].paidWith[].price.max` | 숫자 | `470` | 최대값 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`stages[].paidWith[].price.step` | 숫자 | `10` | 한 번에 늘어나는 값 |
| `items` | 목록 (24개) | `[["🍎", "사과"], ["🍌", "바나나"], ["🥛", "우유"],…` | 아이템 목록 |
| `customers` | 목록 (12개) | `["🐰", "🐻", "🐱", "🐶", "🦊", "🐼", "🐨", "🐷",…` | 손님 이모지 |

항목 27개 · 뜻이 적힌 항목 27개
