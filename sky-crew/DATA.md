# 비행선 장난꾸러기 — 데이터 설명

`sky-crew/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py sky-crew` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

비행선 장난꾸러기 설정. grid 지도(# 벽, . 바닥, D 문, E 비상 버튼 탁자, f 상자, v 환풍구). rooms 방 이름과 칸 범위(행 r, 열 c). stations 미션 자리와 미니게임 종류. fix 방해 고치는 자리(lights 불, crit 위기 버튼 2곳). rules 규칙(초). vision 시야 거리. animals 동물 친구. lines 회의 말풍선. tasks 미니게임 이름.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `cell` | 숫자 | `2` | 한 칸 크기 |
| `wallH` | 숫자 | `2.6` | 벽 높이 |
| `speed` | 숫자 | `5.6` | 빠르기 |
| `npcSpeed` | 숫자 | `0.78` | 동물 친구 빠르기 배율(내 빠르기 기준) |
| `rules` | 묶음 (12개 항목) |  | 규칙 |
| &nbsp;&nbsp;`rules.killCd` | 숫자 | `20` | 얼리기 쿨타임(초) |
| &nbsp;&nbsp;`rules.firstCd` | 숫자 | `12` | 시작 뒤 첫 얼리기까지(초) |
| &nbsp;&nbsp;`rules.saboCd` | 숫자 | `30` | 방해 작전 쿨타임(초) |
| &nbsp;&nbsp;`rules.discuss` | 숫자 | `14` | 회의 이야기 시간(초) |
| &nbsp;&nbsp;`rules.vote` | 숫자 | `26` | 투표 시간(초) |
| &nbsp;&nbsp;`rules.tasksPer` | 숫자 | `5` | 선원 한 명의 미션 수 |
| &nbsp;&nbsp;`rules.npcTask` | 목록 (2개) | `[7, 12]` | 동물이 미션 하나 하는 시간 범위(초) |
| &nbsp;&nbsp;`rules.doorTime` | 숫자 | `10` | 문 잠그기 지속(초) |
| &nbsp;&nbsp;`rules.critTime` | 숫자 | `40` | 엔진 위기 제한 시간(초) |
| &nbsp;&nbsp;`rules.lightsTime` | 숫자 | `0` | (쓰지 않음) |
| &nbsp;&nbsp;`rules.meetings` | 숫자 | `1` | 한 사람이 비상 버튼 누를 수 있는 횟수 |
| &nbsp;&nbsp;`rules.imps` | 숫자 | `1` | 기본 장난꾸러기 수 |
| `vision` | 묶음 (3개 항목) |  | 시야 거리 |
| &nbsp;&nbsp;`vision.crew` | 숫자 | `8` | 선원 시야 |
| &nbsp;&nbsp;`vision.imp` | 숫자 | `11.5` | 장난꾸러기 시야 |
| &nbsp;&nbsp;`vision.dark` | 숫자 | `3.4` | 불이 꺼졌을 때 선원 시야 |
| `grid` | 목록 (26개) | `["##################################", "…` | 지도 칸 (글자 하나가 한 칸) |
| `rooms` | 묶음 목록 (9개) |  | 방 이름과 칸 범위(행 r, 열 c) |
| &nbsp;&nbsp;`rooms[].id` | 글 | `"A1"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`rooms[].name` | 글 | `"엔진실"` | 이름 |
| &nbsp;&nbsp;`rooms[].r0` | 숫자 | `1` | 방 위쪽 행 |
| &nbsp;&nbsp;`rooms[].c0` | 숫자 | `1` | 방 왼쪽 열 |
| &nbsp;&nbsp;`rooms[].r1` | 숫자 | `6` | 방 아래쪽 행 |
| &nbsp;&nbsp;`rooms[].c1` | 숫자 | `8` | 방 오른쪽 열 |
| &nbsp;&nbsp;`rooms[].doors` | 목록 (4개) | `[[3, 9], [4, 9], [7, 4], [7, 5]]` | 방 문 칸 [행, 열] |
| `vents` | 묶음 목록 (8개) |  | 환풍구 목록 |
| &nbsp;&nbsp;`vents[].id` | 글 | `"vA1"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`vents[].cell` | 목록 (2개) | `[2, 2]` | 한 칸 크기 |
| &nbsp;&nbsp;`vents[].links` | 목록 (1개) | `["vA2"]` | 이어진 환풍구 |
| `stations` | 묶음 목록 (18개) |  | 미션 자리와 미니게임 종류 |
| &nbsp;&nbsp;`stations[].id` | 글 | `"s1"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`stations[].cell` | 목록 (2개) | `[2, 6]` | 한 칸 크기 |
| &nbsp;&nbsp;`stations[].game` | 글 | `"fuel"` | 미니게임 종류 (tasks 의 이름) |
| `fix` | 묶음 (2개 항목) |  | 방해 고치는 자리(lights 불, crit 위기 버튼 2곳) |
| &nbsp;&nbsp;`fix.lights` | 목록 (2개) | `[15, 7]` | 불 켜는 판 자리 [행, 열] |
| &nbsp;&nbsp;`fix.crit` | 목록 (2개) | `[[6, 2], [6, 31]]` | 엔진 위기 버튼 2곳 [[행, 열], [행, 열]] |
| `tasks` | 묶음 (9개 항목) |  | 미니게임 이름 |
| &nbsp;&nbsp;`tasks.<이름>` | 이름별 9개 | `wires, card, trash, numbers, download, fuel…` | 이름마다 같은 모양의 값 |
| `animals` | 묶음 목록 (10개) |  | 동물 목록 |
| &nbsp;&nbsp;`animals[].id` | 글 | `"rab"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`animals[].name` | 글 | `"토끼"` | 이름 |
| &nbsp;&nbsp;`animals[].e` | 글 | `"🐰"` | 이모지 |
| &nbsp;&nbsp;`animals[].c` | 글 | `"#f4ecec"` | 색 |
| &nbsp;&nbsp;`animals[].ear` | 글 | `"long"` | 귀 모양 |
| `lines` | 묶음 (13개 항목) |  | 말풍선 대사 묶음 |
| &nbsp;&nbsp;`lines.<이름>` | 이름별 13개 | `report, button, saw, vent, scan, with…` | 이름마다 같은 모양의 값 |
| `shop` | 묶음 목록 (4개) |  | 가게 물건 목록 |
| &nbsp;&nbsp;`shop[].id` | 글 | `"hY"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`shop[].name` | 글 | `"👒 노란 모자"` | 이름 |
| &nbsp;&nbsp;`shop[].price` | 숫자 | `40` | 값(금화) |
| &nbsp;&nbsp;`shop[].hat` | 글 | `"#ffd23f"` | 모자 |
| `reward` | 묶음 (4개 항목) |  | 보상 |
| &nbsp;&nbsp;`reward.task` | 숫자 | `2` | 미션 하나 금화 |
| &nbsp;&nbsp;`reward.win` | 숫자 | `20` | 이기는 조건(점수) |
| &nbsp;&nbsp;`reward.impWin` | 숫자 | `30` | 장난꾸러기로 이기면 금화 |
| &nbsp;&nbsp;`reward.eject` | 숫자 | `8` | 진짜 장난꾸러기를 내보내면 금화 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `55` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `70` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `300` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (5개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `14` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `1.08` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `7` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `26` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `60` | ＋/－ 버튼 위치(화면 위에서 px) |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.mode` | 글 | `"xray"` | xray 면 카메라를 당기지 않고 윤곽만 보여줘요 |

항목 74개 · 뜻이 적힌 항목 74개
