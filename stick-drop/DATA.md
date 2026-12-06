# 구슬 쏙 막대 빼기 — 데이터 설명

`stick-drop/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py stick-drop` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

구슬 쏙 막대 빼기 설정. 투명한 통에 막대(sticks 개)를 엇갈려 꽂고 그 위에 구슬(marbles 개)을 올려요. 돌아가며 막대를 하나씩 빼요. 받쳐 주는 막대가 없어진 구슬은 떨어져 막대를 뺀 사람에게 가요. 떨어진 구슬이 가장 적은 사람이 이겨요.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `title` | 글 | `"구슬 쏙 막대 빼기"` | 처음 화면 제목 |
| `intro` | 글 | `"투명한 통에 막대가 엇갈려 꽂혀 있고 위에 구슬이 가득! 돌아가며 막대…` | 처음 화면 설명 |
| `sticks` | 숫자 | `24` | 막대 수 |
| `marbles` | 숫자 | `22` | 구슬 수 |
| `tube` | 묶음 (2개 항목) |  | 통 크기 |
| &nbsp;&nbsp;`tube.r` | 숫자 | `2` | 통 반지름 |
| &nbsp;&nbsp;`tube.h` | 숫자 | `7` | 통 높이 |
| `stickZone` | 목록 (2개) | `[2.6, 4.6]` | 막대를 꽂는 높이 [아래, 위] |
| `hold` | 숫자 | `0.3` | 구슬이 막대 위에 걸리는 거리 (클수록 잘 안 떨어져요) |
| `stickColors` | 목록 (3개) | `["#ff5a5a", "#3a8aff", "#2ab87a"]` | 막대 색 |
| `marbleColors` | 목록 (5개) | `["#ffd23f", "#ff8ac8", "#7ad0ff", "#a8e0…` | 구슬 색 |
| `botSkill` | 숫자 | `0.65` | 컴퓨터 친구가 안전한 막대를 고르는 정도 (0 아무거나 ~ 1 가장 안전한 것) |
| `botThink` | 목록 (2개) | `[0.9, 1.6]` | 컴퓨터 친구가 생각하는 초 [가장 짧게, 가장 길게] |
| `modes` | 묶음 목록 (5개) |  | 처음 화면의 놀이 방법 |
| &nbsp;&nbsp;`modes[].name` | 글 | `"🤖 컴퓨터 친구 1명과"` | 버튼 이름 |
| &nbsp;&nbsp;`modes[].humans` | 숫자 | `1` | 사람 수 (한 기기에서 돌아가며) |
| &nbsp;&nbsp;`modes[].bots` | 숫자 | `1` | 컴퓨터 친구 수 |
| `players` | 묶음 목록 (4개) |  | 사람 이름과 색 |
| &nbsp;&nbsp;`players[].name` | 글 | `"1번"` | 이름 |
| &nbsp;&nbsp;`players[].c` | 글 | `"#ff5a5a"` | 색 |
| `bots` | 묶음 목록 (3개) |  | 컴퓨터 친구 |
| &nbsp;&nbsp;`bots[].name` | 글 | `"토끼"` | 이름 |
| &nbsp;&nbsp;`bots[].c` | 글 | `"#ff8ac8"` | 색 |
| &nbsp;&nbsp;`bots[].e` | 글 | `"🐰"` | 이모지 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `48` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `64` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `200` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (5개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `15` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.42` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `9` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `24` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `64` | ＋/－ 버튼 위치(화면 위에서 px) |

항목 35개 · 뜻이 적힌 항목 35개
