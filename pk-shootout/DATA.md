# 뻥뻥 승부차기 — 데이터 설명

`pk-shootout/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py pk-shootout` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

뻥뻥 승부차기 설정. 번갈아 kicks 번씩 차요. 찰 때는 골대 안 원하는 곳을 밀어 차고(세기·방향), 막을 때는 공이 오는 쪽으로 골키퍼를 날려요. 골이 더 많으면 이겨요. 같으면 한 번씩 더 차요(서든데스). 길이 단위는 미터.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `kicks` | 숫자 | `5` | 한 사람이 차는 횟수 |
| `goal` | 묶음 (3개 항목) |  | 골대 |
| &nbsp;&nbsp;`goal.w` | 숫자 | `7.32` | 골대 너비 |
| &nbsp;&nbsp;`goal.h` | 숫자 | `2.44` | 골대 높이 |
| &nbsp;&nbsp;`goal.dist` | 숫자 | `11` | 공에서 골대까지 거리 |
| `ball` | 묶음 (2개 항목) |  | 공 |
| &nbsp;&nbsp;`ball.r` | 숫자 | `0.11` | 공 반지름 |
| &nbsp;&nbsp;`ball.speed` | 숫자 | `26` | 가장 센 슛 빠르기 |
| `keeper` | 묶음 (2개 항목) |  | 골키퍼 |
| &nbsp;&nbsp;`keeper.reach` | 숫자 | `1.25` | 팔을 뻗어 막는 거리 |
| &nbsp;&nbsp;`keeper.dive` | 숫자 | `7.5` | 몸을 날리는 빠르기 |
| `saveWin` | 숫자 | `0.55` | 내가 막을 때 공을 보는 시간 늘이기 (느린 화면 배수) |
| `levels` | 묶음 목록 (3개) |  | 컴퓨터 친구 실력 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"🐣 쉬움"` | 이름 |
| &nbsp;&nbsp;`levels[].guess` | 숫자 | `0.25` | 골키퍼 방향 맞히기 |
| &nbsp;&nbsp;`levels[].react` | 목록 (2개) | `[0.45, 0.6]` | 골키퍼 반응 [빠르게, 느리게] |
| &nbsp;&nbsp;`levels[].miss` | 숫자 | `0.25` | 키커 실수 |
| &nbsp;&nbsp;`levels[].corner` | 숫자 | `0.4` | 키커 구석 노리기 |
| `modes` | 묶음 목록 (4개) |  | 놀이 방법 |
| &nbsp;&nbsp;`modes[].name` | 글 | `"🤖 컴퓨터 친구와 (쉬움)"` | 버튼 이름 |
| &nbsp;&nbsp;`modes[].humans` | 숫자 | `1` | 사람 수 |
| &nbsp;&nbsp;`modes[].level` | 숫자 | `0` | 컴퓨터 친구 실력 번호 |
| `players` | 묶음 목록 (2개) |  | 사람 이름과 색 |
| &nbsp;&nbsp;`players[].name` | 글 | `"1번"` | 이름 |
| &nbsp;&nbsp;`players[].c` | 글 | `"#ff5a5a"` | 색 |
| `bot` | 묶음 (3개 항목) |  | 컴퓨터 친구 |
| &nbsp;&nbsp;`bot.name` | 글 | `"펭귄"` | 이름 |
| &nbsp;&nbsp;`bot.c` | 글 | `"#3a8aff"` | 색 |
| &nbsp;&nbsp;`bot.e` | 글 | `"🐧"` | 이모지 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `52` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `70` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `300` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (2개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `0` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |

항목 37개 · 뜻이 적힌 항목 37개
