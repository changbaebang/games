# 넓이 농장 — 데이터 설명

`area-farm/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py area-farm` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["딩동댕!", "밭을 잘 일궜어요!", "넓이 척척!", "정확해요!"…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "넓이…` | 결과 화면 제목 (별 수에 따라) |
| `colors` | 묶음 (5개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.field` | 글 | `"#7fc96b"` | 밭 색 |
| &nbsp;&nbsp;`colors.fieldEdge` | 글 | `"#3f8a3a"` | 밭 테두리 색 |
| &nbsp;&nbsp;`colors.grid` | 글 | `"#d6c9a8"` | 지도 칸 (글자 하나가 한 칸) |
| &nbsp;&nbsp;`colors.soil` | 글 | `"#f3e7c9"` | 흙 색 |
| &nbsp;&nbsp;`colors.mark` | 글 | `"#ef6a3a"` | 표시 색 |
| `stages` | 묶음 목록 (8개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"모눈 넓이 세기"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"넓이 세기"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"1 cm² 가 몇 개?"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (1개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"countArea"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].cells` | 목록 (2개) | `[4, 12]` | 칸 수 범위 |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 18개 · 뜻이 적힌 항목 18개
