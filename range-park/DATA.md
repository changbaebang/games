# 어림 놀이공원 — 데이터 설명

`range-park/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py range-park` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["탑승 완료!", "딩동댕!", "범위 척척!", "정확해요!", "어…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "잘했어요!", "참 잘했어요!", "놀이…` | 결과 화면 제목 (별 수에 따라) |
| `rides` | 목록 (4개) | `[["롤러코스터", "🎢", "키", "cm"], ["바이킹", "🏴‍☠…` | 놀이기구 [이름, 이모지, …] |
| `kids` | 목록 (8개) | `["지우", "서준", "하린", "도윤", "민서", "예준", "수아…` | 아이 이름 |
| `roundStories` | 묶음 목록 (4개) |  | 어림하기 이야기 |
| &nbsp;&nbsp;`roundStories[].t` | 글 | `"사탕 {n}개를 한 봉지에 {u}개씩 담아 팔려고 해요. 모두 담으려면…` | 시간(초) |
| &nbsp;&nbsp;`roundStories[].mode` | 글 | `"up"` | 방식 |
| &nbsp;&nbsp;`roundStories[].unitWord` | 글 | `"봉지"` | 단위 말 |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"이상과 이하"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"이상·이하"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"그 수를 포함해요"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (2개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"ride"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].types` | 목록 (2개) | `["이상", "이하"]` | 이상·이하 같은 범위 종류 |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 18개 · 뜻이 적힌 항목 18개
