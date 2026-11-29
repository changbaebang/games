# 약수 배수 정원 — 데이터 설명

`factor-garden/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py factor-garden` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["꽃이 피었어요!", "딩동댕!", "약수 배수 척척!", "정확해요!…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "약수…` | 결과 화면 제목 (별 수에 따라) |
| `colors` | 묶음 (4개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.dot` | 글 | `"#f0a020"` | 점 색 |
| &nbsp;&nbsp;`colors.hi` | 글 | `"#2fa36b"` | 강조 색 |
| &nbsp;&nbsp;`colors.cell` | 글 | `"#fff"` | 한 칸 크기 |
| &nbsp;&nbsp;`colors.mark` | 글 | `"#ffe08a"` | 표시 색 |
| `gcdStories` | 묶음 목록 (3개) |  | 최대공약수 이야기 |
| &nbsp;&nbsp;`gcdStories[].t` | 글 | `"사탕 {a}개와 초콜릿 {b}개를 남김없이 최대한 많은 친구에게 똑같이…` | 시간(초) |
| &nbsp;&nbsp;`gcdStories[].u` | 글 | `"명"` | 단위 말 |
| &nbsp;&nbsp;`gcdStories[].e` | 글 | `"🍬"` | 이모지 |
| `lcmStories` | 묶음 목록 (3개) |  | 최소공배수 이야기 |
| &nbsp;&nbsp;`lcmStories[].t` | 글 | `"버스는 {a}분마다, 지하철은 {b}분마다 출발해요. 오전 9시에 함께…` | 시간(초) |
| &nbsp;&nbsp;`lcmStories[].u` | 글 | `"분 뒤"` | 단위 말 |
| &nbsp;&nbsp;`lcmStories[].e` | 글 | `"🚌"` | 이모지 |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"약수"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"약수"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"나누어떨어지게 하는 수"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (3개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"factorList"` | 종류 |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 24개 · 뜻이 적힌 항목 24개
