# 장난꾸러기를 찾아라 — 데이터 설명

`prank-mystery/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py prank-mystery` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

장난꾸러기를 찾아라 설정. maps 지도(# 벽, . 바닥, f 가구, c 사탕 나오는 곳). round 시간(초). cell 한 칸 크기. npcs 동물 친구들. roles 역할 설명. reward 금화. shop 꾸미기.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `cell` | 숫자 | `2` | 한 칸 크기 |
| `wallH` | 숫자 | `3` | 벽 높이 |
| `round` | 숫자 | `150` | 한 판 설정 |
| `intro` | 숫자 | `4` | 시작 안내 시간(초) |
| `speed` | 숫자 | `6.2` | 빠르기 |
| `jump` | 숫자 | `8.5` | 점프 힘 |
| `gravity` | 숫자 | `26` | 중력 |
| `maps` | 묶음 목록 (2개) |  | 지도 목록 |
| &nbsp;&nbsp;`maps[].name` | 글 | `"인형의 집"` | 이름 |
| &nbsp;&nbsp;`maps[].grid` | 목록 (16개) | `["######################", "#.....#.....…` | 지도 칸 (글자 하나가 한 칸) |
| `npcs` | 묶음 목록 (7개) |  | 컴퓨터 친구 목록 |
| &nbsp;&nbsp;`npcs[].name` | 글 | `"토토"` | 이름 |
| &nbsp;&nbsp;`npcs[].c` | 글 | `"#f4ecec"` | 색 |
| &nbsp;&nbsp;`npcs[].ear` | 글 | `"long"` | 귀 모양 |
| `reward` | 묶음 (6개 항목) |  | 보상 |
| &nbsp;&nbsp;`reward.candy` | 숫자 | `1` | 사탕 하나당 금화 |
| &nbsp;&nbsp;`reward.win` | 숫자 | `15` | 이기는 조건(점수) |
| &nbsp;&nbsp;`reward.hero` | 숫자 | `25` | 영웅이 되어 이기면 금화 |
| &nbsp;&nbsp;`reward.detective` | 숫자 | `20` | 탐정으로 이기면 금화 |
| &nbsp;&nbsp;`reward.prankster` | 숫자 | `25` | 장난꾸러기로 이기면 금화 |
| &nbsp;&nbsp;`reward.tag` | 숫자 | `3` | 한 명 간지럼 태우면 금화 |
| `shop` | 묶음 목록 (5개) |  | 가게 물건 목록 |
| &nbsp;&nbsp;`shop[].id` | 글 | `"hatY"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`shop[].name` | 글 | `"👒 노란 모자"` | 이름 |
| &nbsp;&nbsp;`shop[].price` | 숫자 | `60` | 값(금화) |
| &nbsp;&nbsp;`shop[].hat` | 글 | `"#ffd23f"` | 모자 |
| &nbsp;&nbsp;`shop[].bub` | 글 | `"#ff8ad8"` | 비눗방울 색 |
| &nbsp;&nbsp;`shop[].fea` | 글 | `"rainbow"` | 깃털 색 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `62` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `76` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `300` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (6개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `12` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.98` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `5` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `22` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.5` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.4` | 가장 높은 높이각 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.mode` | 글 | `"xray"` | xray 면 카메라를 당기지 않고 윤곽만 보여줘요 |

항목 42개 · 뜻이 적힌 항목 42개
