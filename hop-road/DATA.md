# 폴짝 건너기 — 데이터 설명

`hop-road/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py hop-road` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

폴짝 건너기 데이터. rows: 줄 종류별로 나오는 정도(weight)와 몇 줄씩 이어 나오는지(group). road는 자동차 길(speed 최소~최대, 점수가 오를수록 speedPerRow만큼 빨라짐), river는 통나무 강, rail은 기찻길(기차 간격 초), grass는 나무가 있는 풀밭. camera.speed는 화면이 저절로 앞으로 가는 빠르기, idle초 동안 가만히 있으면 큰 새가 잡아가요. animals는 고를 수 있는 동물과 동전 가격.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `cols` | 숫자 | `4` | 칸(열) 수 |
| `rows` | 묶음 (4개 항목) |  | 줄(행) 수 또는 지도 줄 |
| &nbsp;&nbsp;`rows.grass` | 묶음 (3개 항목) |  | 나무가 있는 풀밭 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.grass.weight` | 숫자 | `3` | )와 몇 줄씩 이어 나오는지(group) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.grass.group` | 목록 (2개) | `[1, 2]` | 한 번에 이어지는 줄 수 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.grass.trees` | 목록 (2개) | `[0.15, 0.35]` | 나무 |
| &nbsp;&nbsp;`rows.road` | 묶음 (6개 항목) |  | 자동차 길(speed 최소~최대, 점수가 오를수록 speedPerRow만큼 빨라짐) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.road.weight` | 숫자 | `4` | )와 몇 줄씩 이어 나오는지(group) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.road.group` | 목록 (2개) | `[1, 4]` | 한 번에 이어지는 줄 수 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.road.speed` | 목록 (2개) | `[2.2, 4.2]` | 최소~최대 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.road.speedPerRow` | 숫자 | `0.012` | 만큼 빨라짐) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.road.gap` | 목록 (2개) | `[3.5, 7]` | 사이 간격 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.road.truck` | 숫자 | `0.3` | 트럭이 나올 확률 |
| &nbsp;&nbsp;`rows.river` | 묶음 (5개 항목) |  | 통나무 강 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.river.weight` | 숫자 | `2.2` | )와 몇 줄씩 이어 나오는지(group) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.river.group` | 목록 (2개) | `[1, 3]` | 한 번에 이어지는 줄 수 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.river.speed` | 목록 (2개) | `[1.3, 2.6]` | 최소~최대 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.river.log` | 목록 (2개) | `[2, 4]` | 통나무 길이 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.river.gap` | 목록 (2개) | `[1.8, 3.5]` | 사이 간격 |
| &nbsp;&nbsp;`rows.rail` | 묶음 (5개 항목) |  | 기찻길(기차 간격 초) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.rail.weight` | 숫자 | `1` | )와 몇 줄씩 이어 나오는지(group) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.rail.group` | 목록 (2개) | `[1, 2]` | 한 번에 이어지는 줄 수 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.rail.every` | 목록 (2개) | `[3.5, 7]` | 몇 번마다(또는 몇 초마다) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.rail.warn` | 숫자 | `1.4` | 경고 시간(초) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rows.rail.trainSpeed` | 숫자 | `45` | 기차 빠르기 |
| `coinChance` | 숫자 | `0.08` | 동전 나올 확률 |
| `camera` | 묶음 (3개 항목) |  | 카메라 위치 설정 |
| &nbsp;&nbsp;`camera.speed` | 숫자 | `0.45` | 최소~최대 |
| &nbsp;&nbsp;`camera.speedPerRow` | 숫자 | `0.004` | 만큼 빨라짐) |
| &nbsp;&nbsp;`camera.idle` | 숫자 | `9` | 초 동안 가만히 있으면 큰 새가 잡아가요 |
| `animals` | 묶음 목록 (5개) |  | 동물 목록 |
| &nbsp;&nbsp;`animals[].id` | 글 | `"chick"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`animals[].name` | 글 | `"삐약이"` | 이름 |
| &nbsp;&nbsp;`animals[].price` | 숫자 | `0` | 값(금화) |
| &nbsp;&nbsp;`animals[].body` | 글 | `"#ffe14a"` | 몸 색 |
| &nbsp;&nbsp;`animals[].head` | 글 | `"#ffe14a"` | 머리 색 |
| &nbsp;&nbsp;`animals[].beak` | 글 | `"#ff9a1c"` | 부리 색 |
| &nbsp;&nbsp;`animals[].ears` | 글 | `"long"` | 귀 모양 |
| &nbsp;&nbsp;`animals[].belly` | 글 | `"#ffffff"` | 배 색 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `40` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `52` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `200` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (2개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.mode` | 글 | `"xray"` | xray 면 카메라를 당기지 않고 윤곽만 보여줘요 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.up` | 숫자 | `0.3` | 머리 쪽 검사 높이 |

항목 47개 · 뜻이 적힌 항목 47개
