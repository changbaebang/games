# 박자 점프 — 데이터 설명

`beat-jump/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py beat-jump` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

박자 점프 데이터. levels의 rows는 위에서부터 아래까지 한 줄씩 그린 맵(맨 아래 줄은 바닥, 맨 위 줄은 천장). # 블록(위에 올라탈 수 있고 옆에 부딪히면 끝), ^ 바닥 가시, v 천장 가시, _ 노란 점프판(높이 뜀), o 공중 링(닿은 채 누르면 한 번 더 점프), G 중력 뒤집기, N 중력 되돌리기, * 별(모으기), E 도착. speed는 초당 칸 수, jump 점프 힘, gravity 중력. bpm 음악 빠르기, notes는 베이스 음(반음 단위).

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `physics` | 묶음 (5개 항목) |  | 움직임 숫자 (중력·마찰 등) |
| &nbsp;&nbsp;`physics.speed` | 숫자 | `8.4` | 초당 칸 수 |
| &nbsp;&nbsp;`physics.jump` | 숫자 | `17.5` | 점프 힘 |
| &nbsp;&nbsp;`physics.gravity` | 숫자 | `70` | 중력 |
| &nbsp;&nbsp;`physics.pad` | 숫자 | `24` | 노란 판 점프 힘 |
| &nbsp;&nbsp;`physics.orb` | 숫자 | `17` | 링 점프 힘 |
| `levels` | 묶음 목록 (3개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"첫 박자"` | 이름 |
| &nbsp;&nbsp;`levels[].bpm` | 숫자 | `120` | 음악 빠르기 |
| &nbsp;&nbsp;`levels[].color` | 글 | `"#2f8cff"` | 색 |
| &nbsp;&nbsp;`levels[].bg` | 글 | `"#0e1a40"` | 배경 색 |
| &nbsp;&nbsp;`levels[].notes` | 목록 (8개) | `[0, 0, 7, 5, 3, 3, 5, 7]` | 베이스 음(반음 단위) |
| &nbsp;&nbsp;`levels[].rows` | 목록 (10개) | `["######################################…` | 위에서부터 아래까지 한 줄씩 그린 맵(맨 아래 줄은 바닥, 맨 위 줄은 천장) |

항목 13개 · 뜻이 적힌 항목 13개
