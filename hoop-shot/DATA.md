# 슛슛 농구 — 데이터 설명

`hoop-shot/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py hoop-shot` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

슛슛 농구 설정. 화면을 밑에서 위로 밀어 공을 던져요. time 초 동안 골을 많이 넣어요. 3골 연속이면 🔥 불꽃 모드(2배)! 시간이 지나면 골대가 움직여요. 길이 단위는 미터예요.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `time` | 숫자 | `60` | 한 판 시간 (초) |
| `hoop` | 묶음 (3개 항목) |  | 골대 |
| &nbsp;&nbsp;`hoop.dist` | 숫자 | `4.6` | 던지는 곳에서 골대까지 거리 |
| &nbsp;&nbsp;`hoop.h` | 숫자 | `3.05` | 골대 높이 |
| &nbsp;&nbsp;`hoop.r` | 숫자 | `0.23` | 림 반지름 |
| `ball` | 묶음 (3개 항목) |  | 공 |
| &nbsp;&nbsp;`ball.r` | 숫자 | `0.12` | 공 반지름 |
| &nbsp;&nbsp;`ball.g` | 숫자 | `9.8` | 떨어지는 힘 |
| &nbsp;&nbsp;`ball.bounce` | 숫자 | `0.55` | 림·판에 튀는 정도 |
| `stages` | 묶음 목록 (3개) |  | 시간에 따라 바뀌는 골대 움직임 |
| &nbsp;&nbsp;`stages[].at` | 숫자 | `60` | 남은 시간이 이 초 이하가 되면 |
| &nbsp;&nbsp;`stages[].move` | 숫자 | `0` | 골대가 좌우로 움직이는 폭 (미터) |
| &nbsp;&nbsp;`stages[].speed` | 숫자 | `0` | 움직이는 빠르기 |
| &nbsp;&nbsp;`stages[].say` | 글 | `""` | 알림 |
| `assist` | 숫자 | `0.8` | 도와주기 (0 그대로 ~ 1 언제나 골) |
| `fire` | 숫자 | `3` | 불꽃 모드가 되는 연속 골 수 |
| `levels` | 묶음 목록 (3개) |  | 컴퓨터 친구 실력 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"🐣 쉬움"` | 이름 |
| &nbsp;&nbsp;`levels[].rate` | 목록 (2개) | `[1.6, 2.4]` | 한 번 던지는 데 걸리는 초 [빠르게, 느리게] |
| &nbsp;&nbsp;`levels[].acc` | 숫자 | `0.45` | 골이 들어갈 확률 |
| `modes` | 묶음 목록 (7개) |  | 놀이 방법 |
| &nbsp;&nbsp;`modes[].name` | 글 | `"🙂 혼자 기록 도전"` | 버튼 이름 |
| &nbsp;&nbsp;`modes[].humans` | 숫자 | `1` | 사람 수 (여럿이면 차례로) |
| &nbsp;&nbsp;`modes[].bot` | 숫자 | `0` | 컴퓨터 친구 실력 번호 (없으면 혼자) |
| `players` | 묶음 목록 (4개) |  | 사람 이름과 색 |
| &nbsp;&nbsp;`players[].name` | 글 | `"1번"` | 이름 |
| &nbsp;&nbsp;`players[].c` | 글 | `"#ff5a5a"` | 색 |
| `bots` | 묶음 목록 (1개) |  | 컴퓨터 친구 |
| &nbsp;&nbsp;`bots[].name` | 글 | `"캥거루"` | 이름 |
| &nbsp;&nbsp;`bots[].e` | 글 | `"🦘"` | 이모지 |
| `ballColors` | 목록 (4개) | `["#ff8a3a", "#ff6a9a", "#ffc83a", "#6ac8…` | 공 색 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `55` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `72` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `200` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (2개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `0` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |

항목 39개 · 뜻이 적힌 항목 39개
