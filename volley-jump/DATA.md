# 통통 배구 — 데이터 설명

`volley-jump/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py volley-jump` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

통통 배구 설정. 옆에서 보는 배구예요. 공이 내 쪽 바닥에 떨어지면 상대가 1점, 상대 쪽에 떨어지면 내가 1점. 점프해서 공중에서 치기 버튼을 누르면 스파이크! 먼저 win 점을 내면 이겨요. 좌표는 가로 480, 세로 300 기준이에요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `win` | 숫자 | `11` | 이기는 점수 |
| `court` | 묶음 (5개 항목) |  | 코트 |
| &nbsp;&nbsp;`court.w` | 숫자 | `480` | 가로 |
| &nbsp;&nbsp;`court.h` | 숫자 | `300` | 세로 |
| &nbsp;&nbsp;`court.ground` | 숫자 | `268` | 바닥 높이(y) |
| &nbsp;&nbsp;`court.netH` | 숫자 | `96` | 네트 높이 (바닥에서) |
| &nbsp;&nbsp;`court.netW` | 숫자 | `8` | 네트 두께 |
| `ball` | 묶음 (4개 항목) |  | 공 |
| &nbsp;&nbsp;`ball.r` | 숫자 | `17` | 공 반지름 |
| &nbsp;&nbsp;`ball.g` | 숫자 | `520` | 공이 떨어지는 힘 |
| &nbsp;&nbsp;`ball.bounce` | 숫자 | `330` | 공이 몸에 맞고 튀는 힘 |
| &nbsp;&nbsp;`ball.max` | 숫자 | `620` | 공 가장 빠른 빠르기 |
| `player` | 묶음 (4개 항목) |  | 선수 |
| &nbsp;&nbsp;`player.r` | 숫자 | `27` | 선수 몸 반지름 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `230` | 걷는 빠르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `430` | 점프 힘 |
| &nbsp;&nbsp;`player.g` | 숫자 | `980` | 선수가 떨어지는 힘 |
| `spike` | 묶음 (3개 항목) |  | 스파이크 |
| &nbsp;&nbsp;`spike.power` | 숫자 | `560` | 스파이크 공 빠르기 |
| &nbsp;&nbsp;`spike.reach` | 숫자 | `58` | 스파이크가 닿는 거리 |
| &nbsp;&nbsp;`spike.cool` | 숫자 | `0.35` | 스파이크 다시 쓰는 초 |
| `chars` | 묶음 목록 (2개) |  | 선수 모양 (왼쪽, 오른쪽) |
| &nbsp;&nbsp;`chars[].name` | 글 | `"통통 토끼"` | 이름 |
| &nbsp;&nbsp;`chars[].c` | 글 | `"#ffb8d0"` | 몸 색 |
| &nbsp;&nbsp;`chars[].c2` | 글 | `"#fff4f8"` | 배 색 |
| &nbsp;&nbsp;`chars[].ear` | 글 | `"long"` | 귀 모양 (long 토끼귀, round 곰귀) |
| `levels` | 묶음 목록 (3개) |  | 컴퓨터 친구 실력 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"🐣 쉬움"` | 버튼 이름 |
| &nbsp;&nbsp;`levels[].react` | 숫자 | `0.32` | 공을 보고 움직이는 늦음 (초) |
| &nbsp;&nbsp;`levels[].spike` | 숫자 | `0.25` | 스파이크를 노리는 확률 |
| &nbsp;&nbsp;`levels[].err` | 숫자 | `28` | 자리를 잘못 잡는 정도 |

항목 31개 · 뜻이 적힌 항목 31개
