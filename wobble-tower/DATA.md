# 흔들 탑 빼기 — 데이터 설명

`wobble-tower/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py wobble-tower` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

흔들 탑 빼기 설정. 블록 탑(levels 층, 층마다 3개)에서 돌아가며 블록을 하나 빼서 맨 위에 올려요. 뺄 때마다 risk 에 따라 탑이 무너질 수 있어요. 무너뜨린 사람이 걸려요.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `title` | 글 | `"흔들 탑 빼기"` | 처음 화면 제목 |
| `intro` | 글 | `"나무 블록 탑에서 돌아가며 블록을 하나씩 쏙 빼서 맨 위에 올려요. 탑…` | 처음 화면 설명 |
| `levels` | 숫자 | `12` | 처음 탑 층수 |
| `block` | 묶음 (3개 항목) |  | 블록 크기 |
| &nbsp;&nbsp;`block.l` | 숫자 | `3` | 긴 쪽 길이 |
| &nbsp;&nbsp;`block.w` | 숫자 | `1` | 폭 |
| &nbsp;&nbsp;`block.h` | 숫자 | `0.6` | 높이 |
| `risk` | 묶음 (5개 항목) |  | 무너질 확률 (0~1) |
| &nbsp;&nbsp;`risk.edgeOnly` | 숫자 | `0.85` | 층에 가장자리 블록 하나만 남을 때 |
| &nbsp;&nbsp;`risk.middleOnly` | 숫자 | `0.05` | 층에 가운데 블록 하나만 남을 때 |
| &nbsp;&nbsp;`risk.twoEdges` | 숫자 | `0.01` | 가운데를 빼서 양쪽 두 개가 남을 때 |
| &nbsp;&nbsp;`risk.edgeAndMid` | 숫자 | `0.05` | 가장자리를 빼서 가운데와 한쪽이 남을 때 |
| &nbsp;&nbsp;`risk.perLevel` | 숫자 | `0.002` | 탑이 한 층 높아질 때마다 더해지는 확률 |
| `colors` | 목록 (7개) | `["#e8c48a", "#dcb47a", "#f0d4a0", "#ffc8…` | 블록 색 (나무 색과 파스텔) |
| `botSkill` | 숫자 | `0.7` | 컴퓨터 친구가 안전한 블록을 고르는 정도 (0 아무거나 ~ 1 가장 안전한 것) |
| `botThink` | 목록 (2개) | `[1.0, 2.0]` | 컴퓨터 친구가 생각하는 초 [가장 짧게, 가장 길게] |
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
| `rules` | 묶음 (2개 항목) |  | 규칙 고르기 |
| &nbsp;&nbsp;`rules.lose` | 글 | `"탑을 무너뜨린 사람이 져요 (원래 규칙)"` | 규칙 설명 |
| &nbsp;&nbsp;`rules.win` | 글 | `"탑을 무너뜨린 사람이 이겨요"` | 규칙 설명 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `50` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `66` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `200` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (5개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `13` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.4` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `10` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `26` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `64` | ＋/－ 버튼 위치(화면 위에서 px) |

항목 41개 · 뜻이 적힌 항목 41개
