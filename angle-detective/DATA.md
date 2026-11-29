# 각도 탐정 — 데이터 설명

`angle-detective/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py angle-detective` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "명탐정이네요!", "정확해요!", "찾았다!", "멋져…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "명탐…` | 결과 화면 제목 (별 수에 따라) |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"각도기로 재기"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"각도기 읽기"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"안쪽 눈금? 바깥쪽 눈금?"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].grade` | 글 | `"4학년"` | 단계 목록에 함께 보이는 학년 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (1개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"read"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].step` | 숫자 | `5` | 한 번에 늘어나는 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].min` | 숫자 | `10` | 최소값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].max` | 숫자 | `170` | 최대값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].baseLeftChance` | 숫자 | `0.5` | 기준선이 왼쪽에 올 확률 |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |
| `words` | 묶음 (7개 항목) |  | 화면에 쓰는 각 이름 말 |
| &nbsp;&nbsp;`words.acute` | 글 | `"예각"` | 각 이름 말 |
| &nbsp;&nbsp;`words.right` | 글 | `"직각"` | 각 이름 말 |
| &nbsp;&nbsp;`words.obtuse` | 글 | `"둔각"` | 각 이름 말 |
| &nbsp;&nbsp;`words.left` | 글 | `"왼쪽 각"` | 각 이름 말 |
| &nbsp;&nbsp;`words.rightSide` | 글 | `"오른쪽 각"` | 각 이름 말 |
| &nbsp;&nbsp;`words.same` | 글 | `"크기가 같아요"` | 각 이름 말 |
| &nbsp;&nbsp;`words.polygonNames` | 묶음 (3개 항목) |  | 변 수별 다각형 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`words.polygonNames.5` | 글 | `"오각형"` | 다각형 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`words.polygonNames.6` | 글 | `"육각형"` | 다각형 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`words.polygonNames.8` | 글 | `"팔각형"` | 다각형 이름 |

항목 27개 · 뜻이 적힌 항목 27개
