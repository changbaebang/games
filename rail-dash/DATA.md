# 철길 질주 — 데이터 설명

`rail-dash/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py rail-dash` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

철길 질주 데이터. speed: 시작 속도·최고 속도(m/s)·초당 빨라지는 양. lanes: 세 줄의 x 위치. player: jump 점프 힘, gravity 중력, slide 구르기 시간(초). chunks: 앞쪽에 차례로 붙는 40m짜리 구간. items는 [종류, 줄(0 왼쪽·1 가운데·2 오른쪽, 화면 기준), 구간 안 z 위치, 추가값]. 종류: train(멈춘 기차, 추가값=길이), ramp(앞에 오르막이 달린 기차, 위로 달릴 수 있음), move(마주 오는 기차, 길이), low(낮은 울타리: 점프), high(높은 막대: 구르기), coins(동전 줄, 추가값=개수), arc(점프 높이에 동전 아치), power(아이템 상자). tier가 클수록 빨라진 뒤에 나온다. powers: 자석·제트팩·점프 신발·두 배 점수, time은 1레벨 시간, perLevel은 레벨마다 늘어나는 시간. missions: 세 개를 다 하면 점수 배수가 1 오른다.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `speed` | 묶음 (3개 항목) |  | 빠르기 |
| &nbsp;&nbsp;`speed.start` | 숫자 | `15` | 처음 값 |
| &nbsp;&nbsp;`speed.max` | 숫자 | `32` | 최대값 |
| &nbsp;&nbsp;`speed.accel` | 숫자 | `0.14` | 가속 |
| `lanes` | 목록 (3개) | `[2.6, 0, -2.6]` | 줄(차선) 위치 또는 수 |
| `player` | 묶음 (4개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `13` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `40` | 중력 |
| &nbsp;&nbsp;`player.slide` | 숫자 | `0.75` | 구르기 시간(초) |
| &nbsp;&nbsp;`player.sneakerJump` | 숫자 | `17` | 점프 신발 점프 힘 |
| `trainTop` | 숫자 | `3.4` | 기차 지붕 높이 |
| `chunks` | 묶음 목록 (11개) |  | 앞쪽에 차례로 붙는 40m짜리 구간 |
| &nbsp;&nbsp;`chunks[].tier` | 숫자 | `0` | 가 클수록 빨라진 뒤에 나온다 |
| &nbsp;&nbsp;`chunks[].items` | 목록 (3개) | `[["coins", 1, 6, 8], ["low", 0, 20], ["t…` | [종류, 줄(0 왼쪽·1 가운데·2 오른쪽, 화면 기준), 구간 안 z 위치, 추가값] |
| `powers` | 묶음 목록 (4개) |  | 특별 능력(아이템) |
| &nbsp;&nbsp;`powers[].id` | 글 | `"magnet"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`powers[].name` | 글 | `"자석"` | 이름 |
| &nbsp;&nbsp;`powers[].color` | 글 | `"#ff4a6a"` | 색 |
| &nbsp;&nbsp;`powers[].time` | 숫자 | `8` | 1레벨 시간 |
| &nbsp;&nbsp;`powers[].perLevel` | 숫자 | `2` | 레벨마다 늘어나는 시간 |
| &nbsp;&nbsp;`powers[].cost` | 목록 (5개) | `[0, 150, 300, 600, 1000]` | 값(금화) |
| `missions` | 묶음 목록 (9개) |  | 미션 목록 |
| &nbsp;&nbsp;`missions[].type` | 글 | `"coins"` | 종류 |
| &nbsp;&nbsp;`missions[].n` | 숫자 | `100` | 개수 |
| &nbsp;&nbsp;`missions[].text` | 글 | `"한 판에 동전 100개"` | 글 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `62` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `300` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.mode` | 글 | `"xray"` | xray 면 카메라를 당기지 않고 윤곽만 보여줘요 |

항목 32개 · 뜻이 적힌 항목 32개
