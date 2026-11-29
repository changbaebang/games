# 데이터 탐정단 — 데이터 설명

`data-detective/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py data-detective` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["사건 해결!", "딩동댕!", "추리 척척!", "정확해요!", "명…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "데이…` | 결과 화면 제목 (별 수에 따라) |
| `colors` | 묶음 (3개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.bar` | 글 | `"#5b8def"` | 막대 색 |
| &nbsp;&nbsp;`colors.hi` | 글 | `"#e8642a"` | 강조 색 |
| &nbsp;&nbsp;`colors.avg` | 글 | `"#2fa36b"` | 평균선 색 |
| `life` | 묶음 목록 (6개) |  | 생활 속 문제 |
| &nbsp;&nbsp;`life[].t` | 글 | `"식탁 한 개에 의자가 {k}개씩 있어요. 식탁 수를 □, 의자 수를 △…` | 시간(초) |
| &nbsp;&nbsp;`life[].op` | 글 | `"×"` | 연산 기호 |
| &nbsp;&nbsp;`life[].k` | 목록 (3개) | `[4, 6, 8]` | 곱하는 수 후보 |
| &nbsp;&nbsp;`life[].e` | 글 | `"🪑"` | 이모지 |
| `averageSets` | 묶음 목록 (4개) |  | 평균 문제 묶음 |
| &nbsp;&nbsp;`averageSets[].t` | 글 | `"{who}의 줄넘기 기록"` | 시간(초) |
| &nbsp;&nbsp;`averageSets[].u` | 글 | `"번"` | 단위 말 |
| &nbsp;&nbsp;`averageSets[].names` | 목록 (5개) | `["월", "화", "수", "목", "금"]` | 이름 목록 |
| `chances` | 목록 (10개) | `[["주사위를 굴리면 7 이 나올 거예요", 0], ["내일 해가 서쪽에…` | 가능성 문장 [문장, 답] |
| `chanceWords` | 목록 (5개) | `["불가능하다", "~아닐 것 같다", "반반이다", "~일 것 같다",…` | 가능성 말 (불가능하다~확실하다) |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"대응 관계 표"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"표"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"한 양이 변할 때 다른 양은?"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (2개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"tableFill"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].weight` | 숫자 | `0.7` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 27개 · 뜻이 적힌 항목 27개
