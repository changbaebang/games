# 하품 하마 — 데이터 설명

`hippo-teeth/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py hippo-teeth` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

하품 하마 설정. 하마 아랫니(teeth)를 돌아가며 하나씩 눌러요. 숨은 아픈 이(sore)를 누르면 하마가 앙! 입을 닫아요. modes 는 처음 화면 고르기, bots 는 컴퓨터 친구, rules 는 고를 수 있는 규칙.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `title` | 글 | `"하품 하마"` | 처음 화면 제목 |
| `intro` | 글 | `"하마가 입을 쩌억 벌리고 하품해요. 돌아가며 이를 하나씩 꾹 눌러요. …` | 처음 화면 설명 |
| `teeth` | 숫자 | `12` | 아랫니 수 |
| `sore` | 숫자 | `1` | 아픈 이 수 (보통 1개) |
| `openAngle` | 숫자 | `1.0` | 입을 벌린 각도 (라디안) |
| `hippo` | 묶음 (3개 항목) |  | 하마 색 |
| &nbsp;&nbsp;`hippo.c` | 글 | `"#a890e0"` | 하마 몸 색 |
| &nbsp;&nbsp;`hippo.c2` | 글 | `"#ff8aa8"` | 입 속 색 |
| &nbsp;&nbsp;`hippo.c3` | 글 | `"#d8c8f8"` | 배·볼 색 |
| `botThink` | 목록 (2개) | `[0.8, 1.8]` | 컴퓨터 친구가 생각하는 초 [가장 짧게, 가장 길게] |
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
| &nbsp;&nbsp;`rules.lose` | 글 | `"아픈 이를 누른 사람이 져요 (원래 규칙)"` | 규칙 설명 |
| &nbsp;&nbsp;`rules.win` | 글 | `"아픈 이를 찾은 사람이 이겨요"` | 규칙 설명 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `45` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `62` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `100` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (5개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `9` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `1.1` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `6` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `14` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `64` | ＋/－ 버튼 위치(화면 위에서 px) |

항목 35개 · 뜻이 적힌 항목 35개
