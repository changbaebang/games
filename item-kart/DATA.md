# 아이템 카트 — 데이터 설명

`item-kart/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py item-kart` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

아이템 카트 데이터. 속도 단위 m/s. drivers: 고를 수 있는 동물 드라이버(top 최고속도, accel 가속, grip 접지력, price 금화). items: 아이템 상자에서 나오는 아이템과 등수별 확률(weights: [1등, 중간, 꼴찌]). itemBoxes 줄 수, spinTime 맞으면 빙글 도는 시간. tracks: points 조절점, laps, aiTop 라이벌 최고속도, missions 별 3개(type: place 등수, hit 아이템 맞히기, boost 부스트 판, jump 점프). 나머지는 나이트 러시와 같다.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `road` | 묶음 (3개 항목) |  | 도로 설정 |
| &nbsp;&nbsp;`road.half` | 숫자 | `8` | 도로 절반 너비 |
| &nbsp;&nbsp;`road.shoulder` | 숫자 | `2.2` | 갓길 너비(또는 색) |
| &nbsp;&nbsp;`road.lanes` | 목록 (4개) | `[-6, -2, 2, 6]` | 차선 가운데 위치 |
| `physics` | 묶음 (15개 항목) |  | 움직임 숫자 (중력·마찰 등) |
| &nbsp;&nbsp;`physics.brake` | 숫자 | `22` | 브레이크 힘 |
| &nbsp;&nbsp;`physics.offroadTop` | 숫자 | `0.6` | 풀밭에서 최고 빠르기 배율 |
| &nbsp;&nbsp;`physics.wallSlow` | 숫자 | `0.35` | 벽에 닿으면 남는 빠르기 비율 |
| &nbsp;&nbsp;`physics.steerRate` | 숫자 | `14` | 핸들 세기 |
| &nbsp;&nbsp;`physics.slide` | 숫자 | `0.3` | 코너에서 밀리는 정도 |
| &nbsp;&nbsp;`physics.assist` | 숫자 | `0.6` | 운전 도움(밀림 줄이기) |
| &nbsp;&nbsp;`physics.driftSteer` | 숫자 | `1.5` | 드리프트 핸들 배율 |
| &nbsp;&nbsp;`physics.driftSlide` | 숫자 | `0.55` | 드리프트 미끄러짐 |
| &nbsp;&nbsp;`physics.driftDrag` | 숫자 | `0.1` | 드리프트 감속 |
| &nbsp;&nbsp;`physics.driftNitro` | 숫자 | `24` | 드리프트로 차는 부스터(초당) |
| &nbsp;&nbsp;`physics.nitroUse` | 숫자 | `28` | 부스터 쓰는 양(초당) |
| &nbsp;&nbsp;`physics.nitroStart` | 숫자 | `0` | 처음 부스터 양 |
| &nbsp;&nbsp;`physics.nearMissNitro` | 숫자 | `14` | 아슬아슬 피하면 부스터 |
| &nbsp;&nbsp;`physics.nearMissCoins` | 숫자 | `5` | 아슬아슬 피하면 금화 |
| &nbsp;&nbsp;`physics.bumpLoss` | 숫자 | `7` | 부딪히면 줄어드는 빠르기 |
| `cars` | 묶음 목록 (4개) |  | 차 목록 |
| &nbsp;&nbsp;`cars[].id` | 글 | `"bunny"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`cars[].name` | 글 | `"토끼 토토"` | 이름 |
| &nbsp;&nbsp;`cars[].desc` | 글 | `"가볍고 가속이 빨라요"` | 설명 글 |
| &nbsp;&nbsp;`cars[].price` | 숫자 | `0` | 금화) |
| &nbsp;&nbsp;`cars[].top` | 숫자 | `36` | 최고속도 |
| &nbsp;&nbsp;`cars[].accel` | 숫자 | `13` | 가속 |
| &nbsp;&nbsp;`cars[].grip` | 숫자 | `1.05` | 접지력 |
| &nbsp;&nbsp;`cars[].nitro` | 숫자 | `1.0` | 부스터 |
| &nbsp;&nbsp;`cars[].shape` | 글 | `"kart"` | 모양 |
| &nbsp;&nbsp;`cars[].animal` | 글 | `"bunny"` | 운전하는 동물 |
| &nbsp;&nbsp;`cars[].fur` | 글 | `"#ffffff"` | 털 색 |
| `colors` | 목록 (8개) | `["#ff3b5c", "#2f8cff", "#ffd23f", "#33d1…` | 색 목록 |
| `rewards` | 묶음 (1개 항목) |  | 보상 |
| &nbsp;&nbsp;`rewards.place` | 목록 (6개) | `[200, 150, 110, 80, 60, 40]` | 등수 |
| `rivals` | 묶음 (9개 항목) |  | 라이벌 |
| &nbsp;&nbsp;`rivals.names` | 목록 (5개) | `["펭펭", "폭스", "부엉", "돼지", "판다"]` | 이름 목록 |
| &nbsp;&nbsp;`rivals.animals` | 목록 (5개) | `["penguin", "fox", "owl", "pig", "panda"]` | 동물 목록 |
| &nbsp;&nbsp;`rivals.furs` | 목록 (5개) | `["#2a2f3a", "#ff7a2a", "#a07850", "#ffb0…` | 라이벌 동물 색 |
| &nbsp;&nbsp;`rivals.colors` | 목록 (5개) | `["#2f8cff", "#ff5a2a", "#a0e04a", "#ff7a…` | 색 목록 |
| &nbsp;&nbsp;`rivals.skill` | 목록 (5개) | `[1.0, 0.97, 0.95, 0.93, 0.91]` | 특기(또는 실력 배율) |
| &nbsp;&nbsp;`rivals.latMax` | 숫자 | `22` | 라이벌이 옆으로 움직이는 최대 폭 |
| &nbsp;&nbsp;`rivals.accel` | 숫자 | `10` | 가속 |
| &nbsp;&nbsp;`rivals.rubberBehind` | 숫자 | `1.1` | 뒤처진 라이벌 따라잡기 배율 |
| &nbsp;&nbsp;`rivals.rubberAhead` | 숫자 | `0.95` | 앞선 라이벌 늦추기 배율 |
| `traffic` | 묶음 (4개 항목) |  | 다른 차들 |
| &nbsp;&nbsp;`traffic.race` | 숫자 | `0` | 레이스에 나오는 다른 차 수 |
| &nbsp;&nbsp;`traffic.chase` | 숫자 | `0` | 쫓는 거리 |
| &nbsp;&nbsp;`traffic.speed` | 목록 (2개) | `[10, 14]` | 빠르기 |
| &nbsp;&nbsp;`traffic.colors` | 목록 (1개) | `["#888"]` | 색 목록 |
| `themes` | 묶음 (3개 항목) |  | 색 묶음 목록 |
| &nbsp;&nbsp;`themes.<이름>` | 이름별 3개 | `candy, jungle, rainbow` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.sky` | 글 | `"#ffd6ec"` | 하늘 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.fog` | 글 | `"#ffe6f4"` | 안개 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.fogFar` | 숫자 | `420` | 안개가 다 덮는 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.ground` | 글 | `"#ffb3d9"` | 땅(색 또는 높이) |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.shoulder` | 글 | `"#fff0a0"` | 갓길 너비(또는 색) |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.barrier` | 글 | `"#ffffff"` | 울타리 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.skirt` | 글 | `"#e890c0"` | 길 옆면 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.hemi` | 숫자 | `0.95` | 하늘빛 밝기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.sun` | 숫자 | `0.6` | 햇빛 밝기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.scenery` | 글 | `"candy"` | 길가 풍경 종류 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.rainbow` | 참/거짓 | `true` | 무지개 장식 |
| `tracks` | 묶음 목록 (3개) |  | 트랙 목록 |
| &nbsp;&nbsp;`tracks[].id` | 글 | `"candy"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`tracks[].name` | 글 | `"사탕 마을"` | 이름 |
| &nbsp;&nbsp;`tracks[].desc` | 글 | `"알록달록 사탕 나라의 첫 레이스"` | 설명 글 |
| &nbsp;&nbsp;`tracks[].theme` | 글 | `"candy"` | 색 묶음 |
| &nbsp;&nbsp;`tracks[].laps` | 숫자 | `3` | 바퀴 수 |
| &nbsp;&nbsp;`tracks[].aiTop` | 숫자 | `34` | 라이벌 최고속도 |
| &nbsp;&nbsp;`tracks[].points` | 목록 (10개) | `[[0, 0], [0, 220], [60, 300], [160, 300]…` | 조절점 |
| &nbsp;&nbsp;`tracks[].missions` | 묶음 목록 (3개) |  | 별 3개(type: place 등수, hit 아이템 맞히기, boost 부스트 판, jump 점프) |
| &nbsp;&nbsp;&nbsp;&nbsp;`tracks[].missions[].type` | 글 | `"place"` | place 등수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tracks[].missions[].n` | 숫자 | `3` | 개수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tracks[].missions[].text` | 글 | `"3등 안에 들기"` | 글 |
| `features` | 묶음 (15개 항목) |  | 켜고 끄는 기능 |
| &nbsp;&nbsp;`features.boostPads` | 숫자 | `4` | 트랙의 부스터 판 수 |
| &nbsp;&nbsp;`features.ramps` | 숫자 | `1` | 점프대 수 |
| &nbsp;&nbsp;`features.padTime` | 숫자 | `1.4` | 부스터 판 지속(초) |
| &nbsp;&nbsp;`features.padMult` | 숫자 | `1.3` | 부스터 판 빠르기 배율 |
| &nbsp;&nbsp;`features.padAccel` | 숫자 | `20` | 부스터 판 가속 |
| &nbsp;&nbsp;`features.rampLen` | 숫자 | `9` | 점프대 길이 |
| &nbsp;&nbsp;`features.rampHeight` | 숫자 | `1.4` | 점프대 높이 |
| &nbsp;&nbsp;`features.jumpMin` | 숫자 | `16` | 점프가 되는 최소 빠르기 |
| &nbsp;&nbsp;`features.jumpLift` | 숫자 | `0.3` | 점프 높이 배율 |
| &nbsp;&nbsp;`features.airNitro` | 숫자 | `35` | 공중에서 차는 부스터 |
| &nbsp;&nbsp;`features.jumpCoins` | 숫자 | `5` | 점프 금화 |
| &nbsp;&nbsp;`features.takedownCoins` | 숫자 | `30` | 상대를 밀어내면 금화 |
| &nbsp;&nbsp;`features.takedownNitro` | 숫자 | `25` | 상대를 밀어내면 부스터 |
| &nbsp;&nbsp;`features.takedownSpeed` | 숫자 | `5` | 밀어내기가 되는 빠르기 차이 |
| &nbsp;&nbsp;`features.wreckTime` | 숫자 | `2.5` | 밀려난 차가 멈추는 시간(초) |
| `neon` | 묶음 목록 (6개) |  | 네온 장식 |
| &nbsp;&nbsp;`neon[].name` | 글 | `"없음"` | 이름 |
| &nbsp;&nbsp;`neon[].color` | 없음 | `null` | 색 |
| &nbsp;&nbsp;`neon[].stars` | 숫자 | `0` | 별 개수 |
| `items` | 묶음 (9개 항목) |  | 아이템 목록 |
| &nbsp;&nbsp;`items.spinTime` | 숫자 | `1.3` | 맞으면 빙글 도는 시간 |
| &nbsp;&nbsp;`items.boxRows` | 숫자 | `3` | 아이템 상자 줄 수 |
| &nbsp;&nbsp;`items.respawn` | 숫자 | `3` | 다시 나타나기까지 시간(초) |
| &nbsp;&nbsp;`items.list` | 묶음 목록 (7개) |  | 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.list[].id` | 글 | `"peel"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.list[].name` | 글 | `"바나나 껍질"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.list[].weights` | 목록 (3개) | `[5, 2, 0]` | [1등, 중간, 꼴찌]) |
| &nbsp;&nbsp;`items.ballSpeed` | 숫자 | `22` | 통통 볼 빠르기 |
| &nbsp;&nbsp;`items.rocketSpeed` | 숫자 | `20` | 추적 로켓 빠르기 |
| &nbsp;&nbsp;`items.starTime` | 숫자 | `6` | 무적 별 지속(초) |
| &nbsp;&nbsp;`items.shieldTime` | 숫자 | `10` | 방패 지속(초) |
| &nbsp;&nbsp;`items.candyTime` | 숫자 | `1.3` | 사탕(멈춤) 지속(초) |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `64` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.near` | 숫자 | `0.5` | 카메라가 그리는 가장 가까운 거리 |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `1500` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.min` | 숫자 | `3` | 벽 때문에 카메라를 당길 때 가장 가까운 거리 |

항목 116개 · 뜻이 적힌 항목 116개
