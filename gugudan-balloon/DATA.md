# 구구단 풍선 — 데이터 설명

`gugudan-balloon/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py gugudan-balloon` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerRound` | 숫자 | `20` | 한 판에서 푸는 문제 수 |
| `lives` | 숫자 | `5` | 목숨 수 |
| `speeds` | 묶음 목록 (3개) |  | 단계별 풍선 빠르기 |
| &nbsp;&nbsp;`speeds[].name` | 글 | `"느리게"` | 이름 |
| &nbsp;&nbsp;`speeds[].speed` | 숫자 | `60` | 빠르기 |
| `stampAfterCorrect` | 숫자 | `3` | 몇 번 맞히면 도장을 찍어 줄지 |
| `starThresholds` | 목록 (2개) | `[14, 18]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `endTitles` | 목록 (3개) | `["조금만 더 연습해요!", "잘했어요!", "참 잘했어요!"]` | 결과 화면 제목 (별 수에 따라) |
| `outOfLivesTitle` | 글 | `"하트를 다 썼어요"` | 하트를 다 썼을 때 제목 |
| `praise` | 목록 (5개) | `["딩동댕!", "정답!", "멋져요!", "최고!", "좋아요!"]` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `balloonColors` | 묶음 목록 (8개) |  | 풍선 색 |
| &nbsp;&nbsp;`balloonColors[].fill` | 글 | `"#ff5a6e"` | 풍선 색 |
| &nbsp;&nbsp;`balloonColors[].text` | 글 | `"#fff"` | 글 |

항목 13개 · 뜻이 적힌 항목 13개
