# 파티 보드게임 — 데이터 설명

`party-board/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py party-board` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

파티 보드게임 설정. rounds 라운드 수, starCost 별 값, startCoins 처음 코인, blue/red 파란칸·빨간칸 코인, prize 미니게임 등수별 코인, boardW·boardH 보드 가로세로(둘레 칸 수 = board 글자 수), dice 주사위 최대 눈, board 칸 종류(B 파란 +코인, R 빨간 -코인, ? 이벤트, S 출발) — 보드를 한 바퀴 도는 순서, players 이름과 색, events 이벤트 칸 내용.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `rounds` | 숫자 | `10` | 판 목록 |
| `starCost` | 숫자 | `20` | 별 값 |
| `startCoins` | 숫자 | `10` | 처음 코인 |
| `blue` | 숫자 | `3` | /red 파란칸·빨간칸 코인 |
| `red` | 숫자 | `3` | 파란칸·빨간칸 코인 |
| `prize` | 목록 (4개) | `[10, 5, 2, 0]` | 이기면 받는 금화 |
| `board` | 글 | `"SBB?BRBB?BBRB?BBRB?BBRBB"` | 판 설정 |
| `players` | 묶음 목록 (4개) |  | 참가자 |
| &nbsp;&nbsp;`players[].name` | 글 | `"나"` | 이름 |
| &nbsp;&nbsp;`players[].color` | 글 | `"#ff7a3a"` | 색 |
| `events` | 묶음 목록 (6개) |  | 이벤트 목록 |
| &nbsp;&nbsp;`events[].t` | 글 | `"coin"` | 시간(초) |
| &nbsp;&nbsp;`events[].v` | 숫자 | `6` | 늘거나 줄어드는 코인 수 |
| &nbsp;&nbsp;`events[].msg` | 글 | `"보물 상자! 코인 6개"` | 나오는 말 |
| `minigames` | 묶음 목록 (4개) |  | 미니게임 목록 |
| &nbsp;&nbsp;`minigames[].id` | 글 | `"mash"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`minigames[].name` | 글 | `"연타 달리기"` | 이름 |
| &nbsp;&nbsp;`minigames[].how` | 글 | `"화면을 마구 두드려 먼저 깃발까지!"` | 하는 방법 설명 |
| `boardW` | 숫자 | `9` | ·boardH 보드 가로세로(둘레 칸 수 = board 글자 수) |
| `boardH` | 숫자 | `5` | 보드 가로세로(둘레 칸 수 = board 글자 수) |
| `dice` | 숫자 | `10` | 주사위 최대 눈 |

항목 21개 · 뜻이 적힌 항목 21개
