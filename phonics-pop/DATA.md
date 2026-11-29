# 파닉스 팝 — 데이터 설명

`phonics-pop/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py phonics-pop` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `questionsPerStage` | 숫자 | `10` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 목록 (3개) | `[6, 8, 10]` | 별 1·2·3개를 받는 맞힌 개수(또는 비율) 기준 |
| `praise` | 목록 (5개) | `["Great!", "Good job!", "딩동댕!", "Excelle…` | 맞혔을 때 나오는 칭찬 말 (무작위) |
| `endTitles` | 목록 (4개) | `["한 번 더 해 볼까요?", "Good!", "Very good!", …` | 결과 화면 제목 (별 수에 따라) |
| `voice` | 묶음 (2개 항목) |  | 읽어 주기 목소리 설정 |
| &nbsp;&nbsp;`voice.lang` | 글 | `"en-US"` | 읽기 언어 |
| &nbsp;&nbsp;`voice.rate` | 숫자 | `0.8` | 비율 |
| `letters` | 글 | `"ABCDEFGHIJKLMNOPQRSTUVWXYZ"` | 글자 목록 |
| `lookAlike` | 묶음 (26개 항목) |  | 헷갈리기 쉬운 짝 |
| &nbsp;&nbsp;`lookAlike.<이름>` | 이름별 26개 | `b, d, p, q, m, n…` | 이름마다 같은 모양의 값 |
| `starts` | 묶음 (25개 항목) |  | 첫소리 문제 |
| &nbsp;&nbsp;`starts.<이름>` | 이름별 25개 | `a, b, c, d, e, f…` | 이름마다 같은 모양의 값 |
| `cvc` | 목록 (40개) | `[["cat", "🐱", "캣"], ["hat", "🎩", "햇"], […` | 짧은 단어 [단어, 그림, 읽는 법] |
| `families` | 묶음 (12개 항목) |  | 끝소리 묶음 |
| &nbsp;&nbsp;`families.<이름>` | 이름별 12개 | `at, an, ap, en, et, ig…` | 이름마다 같은 모양의 값 |
| `digraphs` | 목록 (12개) | `[["ship", "🚢", "쉽", "sh"], ["shell", "🐚"…` | 두 글자 소리 단어 |
| `vowelTips` | 묶음 (5개 항목) |  | 모음 읽는 법 도움말 |
| &nbsp;&nbsp;`vowelTips.a` | 글 | `"a 는 짧게 '애' (cat 캣)"` | 그 모음 읽는 법 도움말 |
| &nbsp;&nbsp;`vowelTips.e` | 글 | `"e 는 짧게 '에' (bed 베드)"` | 그 모음 읽는 법 도움말 |
| &nbsp;&nbsp;`vowelTips.i` | 글 | `"i 는 짧게 '이' (pig 피그)"` | 그 모음 읽는 법 도움말 |
| &nbsp;&nbsp;`vowelTips.o` | 글 | `"o 는 짧게 '아'에 가까워요 (hot 핫, pot 팟)"` | 그 모음 읽는 법 도움말 |
| &nbsp;&nbsp;`vowelTips.u` | 글 | `"u 는 짧게 '어' (sun 선)"` | 그 모음 읽는 법 도움말 |
| `stages` | 묶음 목록 (6개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"알파벳 이름"` | 이름 |
| &nbsp;&nbsp;`stages[].short` | 글 | `"알파벳"` | 짧은 이름 |
| &nbsp;&nbsp;`stages[].sub` | 글 | `"듣고 고르기, 대문자·소문자"` | 작은 설명 글 |
| &nbsp;&nbsp;`stages[].kinds` | 묶음 목록 (2개) |  | 종류 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].kind` | 글 | `"letterHear"` | 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`stages[].kinds[].weight` | 숫자 | `1.3` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;`stages[].challenge` | 참/거짓 | `true` | true 면 단계 목록에 '도전' 표시가 붙는 어려운 단계 |

항목 30개 · 뜻이 적힌 항목 30개
