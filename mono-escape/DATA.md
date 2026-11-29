# 흑백 저택 탈출 — 데이터 설명

`mono-escape/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py mono-escape` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

흑백 저택 탈출 설정. tile 한 칸 크기. hp 하트. levels 저택 크기(rw×rh 방 개수), mons 뿔뿔이 수, mspeed 돌아다니는 빠르기, chase 쫓는 빠르기, sight 보이는 거리(칸), hear 달리기 소리가 들리는 거리(칸). walk/run 내 빠르기. pry 판자 하나 떼는 시간(초), search 서랍장 뒤지는 시간. radar 레이더가 보여 주는 시간과 다시 쓰는 시간. sat 열쇠마다 돌아오는 색.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `tile` | 숫자 | `44` | 한 칸 크기(px) |
| `hp` | 숫자 | `3` | 체력 |
| `walk` | 숫자 | `150` | 걷는 빠르기 |
| `run` | 숫자 | `225` | 달리는 빠르기 |
| `levels` | 묶음 목록 (3개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"작은 저택"` | 이름 |
| &nbsp;&nbsp;`levels[].rw` | 숫자 | `4` | ×rh 방 개수) |
| &nbsp;&nbsp;`levels[].rh` | 숫자 | `3` | 방 개수) |
| &nbsp;&nbsp;`levels[].mons` | 숫자 | `1` | 뿔뿔이 수 |
| &nbsp;&nbsp;`levels[].mspeed` | 숫자 | `80` | 돌아다니는 빠르기 |
| &nbsp;&nbsp;`levels[].chase` | 숫자 | `160` | 쫓는 빠르기 |
| &nbsp;&nbsp;`levels[].sight` | 숫자 | `8` | 보이는 거리(칸) |
| &nbsp;&nbsp;`levels[].hear` | 숫자 | `7` | 달리기 소리가 들리는 거리(칸) |
| `pry` | 숫자 | `1.0` | 판자 하나 떼는 시간(초) |
| `boards` | 숫자 | `3` | 판자 수 |
| `search` | 숫자 | `0.8` | 서랍장 뒤지는 시간 |
| `radar` | 묶음 (2개 항목) |  | 레이더 (show 보이는 시간, cool 다시 쓰기까지) |
| &nbsp;&nbsp;`radar.show` | 숫자 | `8` | 레이더 보이는 시간(초) |
| &nbsp;&nbsp;`radar.cool` | 숫자 | `25` | 레이더 다시 쓰기까지(초) |
| `keys` | 묶음 목록 (4개) |  | 열쇠 목록 |
| &nbsp;&nbsp;`keys[].id` | 글 | `"red"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`keys[].name` | 글 | `"빨강"` | 이름 |
| &nbsp;&nbsp;`keys[].c` | 글 | `"#ff4a5a"` | 색 |
| `sat` | 목록 (5개) | `[0.06, 0.3, 0.55, 0.8, 1]` | 열쇠마다 돌아오는 색 |

항목 24개 · 뜻이 적힌 항목 24개
