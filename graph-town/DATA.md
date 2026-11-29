# 그래프 마을 — 데이터 설명

`graph-town/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py graph-town` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "그래프 박사!", "한눈에 쏙!", "정확해요!", "…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "그래…` | 결과 화면 제목 (별 수에 따라) |
| `colors` | 묶음 (7개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.<이름>` | 이름별 7개 | `bar, barEdge, hi, line, grid, axis…` | 이름마다 같은 모양의 값 |
| `names` | 목록 (16개) | `["지우", "서준", "하린", "도윤", "민서", "예준", "수아…` | 이름 목록 |
| `topics` | 묶음 목록 (6개) |  | 표·막대그래프 주제 |
| &nbsp;&nbsp;`topics[].title` | 글 | `"좋아하는 과일"` | 제목 |
| &nbsp;&nbsp;`topics[].what` | 글 | `"과일"` | 무엇을 세는지 |
| &nbsp;&nbsp;`topics[].unit` | 글 | `"명"` | 단위 말 |
| &nbsp;&nbsp;`topics[].items` | 목록 (5개) | `[["사과", "🍎"], ["바나나", "🍌"], ["포도", "🍇"],…` | 아이템 목록 |
| `pictureTopics` | 묶음 목록 (4개) |  | 그림그래프 주제 |
| &nbsp;&nbsp;`pictureTopics[].title` | 글 | `"마을별 사과 수확량"` | 제목 |
| &nbsp;&nbsp;`pictureTopics[].q` | 글 | `"사과 수확량"` | 질문 글 |
| &nbsp;&nbsp;`pictureTopics[].what` | 글 | `"마을"` | 무엇을 세는지 |
| &nbsp;&nbsp;`pictureTopics[].unit` | 글 | `"상자"` | 단위 말 |
| &nbsp;&nbsp;`pictureTopics[].icon` | 글 | `"🍎"` | 아이콘(이모지) |
| &nbsp;&nbsp;`pictureTopics[].items` | 목록 (4개) | `["가 마을", "나 마을", "다 마을", "라 마을"]` | 아이템 목록 |
| `lineTopics` | 묶음 목록 (4개) |  | 꺾은선그래프 주제 |
| &nbsp;&nbsp;`lineTopics[].title` | 글 | `"강낭콩 키"` | 제목 |
| &nbsp;&nbsp;`lineTopics[].y` | 글 | `"키"` | 세로(높이) 위치 |
| &nbsp;&nbsp;`lineTopics[].unit` | 글 | `"cm"` | 단위 말 |
| &nbsp;&nbsp;`lineTopics[].verb` | 글 | `"자랐"` | 늘어나는 말(자랐 등) |
| &nbsp;&nbsp;`lineTopics[].xs` | 목록 (6개) | `["1주", "2주", "3주", "4주", "5주", "6주"]` | 가로축 이름 |
| &nbsp;&nbsp;`lineTopics[].base` | 목록 (1개) | `[0]` | 시작 값 |
| &nbsp;&nbsp;`lineTopics[].tick` | 목록 (2개) | `[1, 2]` | 눈금 간격 후보 |
| &nbsp;&nbsp;`lineTopics[].up` | 참/거짓 | `true` | 늘어나는 모양 |
| &nbsp;&nbsp;`lineTopics[].mid` | 참/거짓 | `true` | 중간 눈금 표시 |
| `whichGraph` | 묶음 목록 (9개) |  | 알맞은 그래프 고르기 문제 |
| &nbsp;&nbsp;`whichGraph[].q` | 글 | `"반 친구들이 좋아하는 색깔 비교하기"` | 상황 글 |
| &nbsp;&nbsp;`whichGraph[].a` | 글 | `"막대그래프"` | 알맞은 그래프 |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"자료를 표로"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"표"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"세어서 표를 채워요"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (3개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"tally"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].weight` | 숫자 | `1.2` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 40개 · 뜻이 적힌 항목 40개
