# 나이트 러시 — 데이터 설명

`night-rush/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py night-rush` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

나이트 러시 데이터. 속도 단위는 m/s(화면 km/h = ×3.6). cars: top 최고속도, accel 가속, grip 접지력(클수록 코너에서 덜 밀림), nitro 니트로 배율, price 가격. tracks: points는 [x, z, 높이] 조절점(순서대로 이어서 닫힌 길), laps 바퀴 수, aiTop 라이벌 최고속도, unlock은 앞 트랙 3등 안에 들면 열림. physics: slide 코너에서 바깥으로 밀리는 정도, assist 운전 도움이 밀림을 줄이는 비율, steerRate 핸들 세기. chase: 경찰 추격 모드(bustTime초 동안 붙잡히면 체포, escapeDist m 넘게 따돌리고 escapeTime초 버티면 탈출). rewards: 등수별 금화. features: boostPads 부스트 판 수, ramps 점프대 수(곧은 길에 자동 배치), padMult 부스트 판 속도 배율, takedownSpeed 이 속도(m/s)보다 세게 옆으로 들이받으면 테이크다운. tracks[].missions와 chaseMissions는 별 3개 미션(type: place 등수 이내, near 아슬아슬 횟수, jump 점프 횟수, boost 부스트 판, drift 드리프트 초, takedown 테이크다운, escape 탈출, survive 버틴 초). neon은 차 밑 네온 불빛, stars는 열리는 데 필요한 별 수.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `road` | 묶음 (3개 항목) |  | 도로 설정 |
| &nbsp;&nbsp;`road.half` | 숫자 | `9` | 도로 절반 너비 |
| &nbsp;&nbsp;`road.shoulder` | 숫자 | `2.4` | 갓길 너비(또는 색) |
| &nbsp;&nbsp;`road.lanes` | 목록 (4개) | `[-6.75, -2.25, 2.25, 6.75]` | 차선 가운데 위치 |
| `physics` | 묶음 (15개 항목) |  | 움직임 숫자 (중력·마찰 등) |
| &nbsp;&nbsp;`physics.brake` | 숫자 | `24` | 브레이크 힘 |
| &nbsp;&nbsp;`physics.offroadTop` | 숫자 | `0.6` | 풀밭에서 최고 빠르기 배율 |
| &nbsp;&nbsp;`physics.wallSlow` | 숫자 | `0.35` | 벽에 닿으면 남는 빠르기 비율 |
| &nbsp;&nbsp;`physics.steerRate` | 숫자 | `15` | 핸들 세기 |
| &nbsp;&nbsp;`physics.slide` | 숫자 | `0.3` | 코너에서 바깥으로 밀리는 정도 |
| &nbsp;&nbsp;`physics.assist` | 숫자 | `0.6` | 운전 도움이 밀림을 줄이는 비율 |
| &nbsp;&nbsp;`physics.driftSteer` | 숫자 | `1.5` | 드리프트 핸들 배율 |
| &nbsp;&nbsp;`physics.driftSlide` | 숫자 | `0.55` | 드리프트 미끄러짐 |
| &nbsp;&nbsp;`physics.driftDrag` | 숫자 | `0.1` | 드리프트 감속 |
| &nbsp;&nbsp;`physics.driftNitro` | 숫자 | `24` | 드리프트로 차는 니트로(초당) |
| &nbsp;&nbsp;`physics.nitroUse` | 숫자 | `28` | 니트로 쓰는 양(초당) |
| &nbsp;&nbsp;`physics.nitroStart` | 숫자 | `35` | 처음 니트로 양 |
| &nbsp;&nbsp;`physics.nearMissNitro` | 숫자 | `14` | 아슬아슬 피하면 니트로 |
| &nbsp;&nbsp;`physics.nearMissCoins` | 숫자 | `5` | 아슬아슬 피하면 금화 |
| &nbsp;&nbsp;`physics.bumpLoss` | 숫자 | `7` | 부딪히면 줄어드는 빠르기 |
| `cars` | 묶음 목록 (4개) |  | 차 목록 |
| &nbsp;&nbsp;`cars[].id` | 글 | `"street"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`cars[].name` | 글 | `"스트리트 GT"` | 이름 |
| &nbsp;&nbsp;`cars[].desc` | 글 | `"처음 받는 튼튼한 차"` | 설명 글 |
| &nbsp;&nbsp;`cars[].price` | 숫자 | `0` | 가격 |
| &nbsp;&nbsp;`cars[].top` | 숫자 | `52` | 최고속도 |
| &nbsp;&nbsp;`cars[].accel` | 숫자 | `12` | 가속 |
| &nbsp;&nbsp;`cars[].grip` | 숫자 | `1.0` | 접지력(클수록 코너에서 덜 밀림) |
| &nbsp;&nbsp;`cars[].nitro` | 숫자 | `1.3` | 니트로 배율 |
| &nbsp;&nbsp;`cars[].shape` | 글 | `"hatch"` | 모양 |
| `colors` | 목록 (8개) | `["#ff3b5c", "#2f8cff", "#ffd23f", "#33d1…` | 색 목록 |
| `rewards` | 묶음 (3개 항목) |  | 보상 |
| &nbsp;&nbsp;`rewards.place` | 목록 (6개) | `[300, 220, 170, 130, 100, 80]` | 등수 이내 |
| &nbsp;&nbsp;`rewards.chaseEscape` | 숫자 | `300` | 경찰을 따돌리면 금화 |
| &nbsp;&nbsp;`rewards.chasePerSec` | 숫자 | `2` | 추격 중 초당 금화 |
| `rivals` | 묶음 (8개 항목) |  | 라이벌 |
| &nbsp;&nbsp;`rivals.names` | 목록 (5개) | `["번개", "레드폭스", "네온", "터보", "섀도우"]` | 이름 목록 |
| &nbsp;&nbsp;`rivals.colors` | 목록 (5개) | `["#ffd23f", "#ff5a2a", "#22e0c8", "#9b6b…` | 색 목록 |
| &nbsp;&nbsp;`rivals.shapes` | 목록 (5개) | `["sport", "muscle", "hyper", "hatch", "s…` | 모양 목록 |
| &nbsp;&nbsp;`rivals.skill` | 목록 (5개) | `[1.0, 0.97, 0.94, 0.91, 0.88]` | 특기(또는 실력 배율) |
| &nbsp;&nbsp;`rivals.latMax` | 숫자 | `25` | 라이벌이 옆으로 움직이는 최대 폭 |
| &nbsp;&nbsp;`rivals.accel` | 숫자 | `11` | 가속 |
| &nbsp;&nbsp;`rivals.rubberBehind` | 숫자 | `1.08` | 뒤처진 라이벌 따라잡기 배율 |
| &nbsp;&nbsp;`rivals.rubberAhead` | 숫자 | `0.94` | 앞선 라이벌 늦추기 배율 |
| `traffic` | 묶음 (4개 항목) |  | 다른 차들 |
| &nbsp;&nbsp;`traffic.race` | 숫자 | `6` | 레이스에 나오는 다른 차 수 |
| &nbsp;&nbsp;`traffic.chase` | 숫자 | `11` | 경찰 추격 모드(bustTime초 동안 붙잡히면 체포, escapeDist m 넘게 따돌리고 escapeTime초 버티면 탈출) |
| &nbsp;&nbsp;`traffic.speed` | 목록 (2개) | `[13, 22]` | 빠르기 |
| &nbsp;&nbsp;`traffic.colors` | 목록 (6개) | `["#e8e8e8", "#4a5a7a", "#7a2a2a", "#2a6a…` | 색 목록 |
| `chase` | 묶음 (10개 항목) |  | 쫓는 거리 |
| &nbsp;&nbsp;`chase.policeStart` | 숫자 | `1` | 처음 경찰차 수 |
| &nbsp;&nbsp;`chase.policeMax` | 숫자 | `4` | 경찰차 최대 수 |
| &nbsp;&nbsp;`chase.reinforceEvery` | 숫자 | `18` | 경찰차가 늘어나는 간격(초) |
| &nbsp;&nbsp;`chase.policeTop` | 숫자 | `49` | 경찰차 최고 빠르기 |
| &nbsp;&nbsp;`chase.policeTopPerHeat` | 숫자 | `2.5` | 추격 단계마다 경찰 빠르기 증가 |
| &nbsp;&nbsp;`chase.bustRange` | 숫자 | `9` | 체포되는 거리 |
| &nbsp;&nbsp;`chase.bustTime` | 숫자 | `4.5` | 초 동안 붙잡히면 체포 |
| &nbsp;&nbsp;`chase.escapeDist` | 숫자 | `180` | m 넘게 따돌리고 escapeTime초 버티면 탈출) |
| &nbsp;&nbsp;`chase.escapeTime` | 숫자 | `10` | 초 버티면 탈출) |
| &nbsp;&nbsp;`chase.catchUpDist` | 숫자 | `320` | 멀리 떨어지면 경찰이 따라붙는 거리 |
| `themes` | 묶음 (3개 항목) |  | 색 묶음 목록 |
| &nbsp;&nbsp;`themes.<이름>` | 이름별 3개 | `city, coast, forest` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.sky` | 글 | `"#0b1030"` | 하늘 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.fog` | 글 | `"#1a2148"` | 안개 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.fogFar` | 숫자 | `360` | 안개가 다 덮는 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.ground` | 글 | `"#1b2130"` | 땅(색 또는 높이) |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.shoulder` | 글 | `"#2a2f3a"` | 갓길 너비(또는 색) |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.barrier` | 글 | `"#c9ced8"` | 울타리 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.skirt` | 글 | `"#3a4050"` | 길 옆면 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.hemi` | 숫자 | `0.75` | 하늘빛 밝기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.sun` | 숫자 | `0.35` | 햇빛 밝기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.scenery` | 글 | `"city"` | 길가 풍경 종류 |
| `tracks` | 묶음 목록 (3개) |  | 트랙 목록 |
| &nbsp;&nbsp;`tracks[].id` | 글 | `"city"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`tracks[].name` | 글 | `"네온 시티"` | 이름 |
| &nbsp;&nbsp;`tracks[].desc` | 글 | `"불빛 가득한 밤의 도심. 가운데 급커브 조심!"` | 설명 글 |
| &nbsp;&nbsp;`tracks[].theme` | 글 | `"city"` | 색 묶음 |
| &nbsp;&nbsp;`tracks[].laps` | 숫자 | `3` | 바퀴 수 |
| &nbsp;&nbsp;`tracks[].aiTop` | 숫자 | `44` | 라이벌 최고속도 |
| &nbsp;&nbsp;`tracks[].points` | 목록 (13개) | `[[0, 0], [0, 300], [40, 380], [140, 400]…` | [x, z, 높이] 조절점(순서대로 이어서 닫힌 길) |
| &nbsp;&nbsp;`tracks[].missions` | 묶음 목록 (3개) |  | 와 chaseMissions는 별 3개 미션(type: place 등수 이내, near 아슬아슬 횟수, jump 점프 횟수, boost 부스트 판, drift 드 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tracks[].missions[].type` | 글 | `"place"` | place 등수 이내 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tracks[].missions[].n` | 숫자 | `3` | 개수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tracks[].missions[].text` | 글 | `"3등 안에 들기"` | 글 |
| `features` | 묶음 (15개 항목) |  | 켜고 끄는 기능 |
| &nbsp;&nbsp;`features.boostPads` | 숫자 | `5` | 부스트 판 수 |
| &nbsp;&nbsp;`features.ramps` | 숫자 | `2` | 점프대 수(곧은 길에 자동 배치) |
| &nbsp;&nbsp;`features.padTime` | 숫자 | `1.4` | 부스터 판 지속(초) |
| &nbsp;&nbsp;`features.padMult` | 숫자 | `1.22` | 부스트 판 속도 배율 |
| &nbsp;&nbsp;`features.padAccel` | 숫자 | `22` | 부스터 판 가속 |
| &nbsp;&nbsp;`features.rampLen` | 숫자 | `9` | 점프대 길이 |
| &nbsp;&nbsp;`features.rampHeight` | 숫자 | `1.4` | 점프대 높이 |
| &nbsp;&nbsp;`features.jumpMin` | 숫자 | `20` | 점프가 되는 최소 빠르기 |
| &nbsp;&nbsp;`features.jumpLift` | 숫자 | `0.22` | 점프 높이 배율 |
| &nbsp;&nbsp;`features.airNitro` | 숫자 | `35` | 공중에서 차는 니트로 |
| &nbsp;&nbsp;`features.jumpCoins` | 숫자 | `5` | 점프 금화 |
| &nbsp;&nbsp;`features.takedownCoins` | 숫자 | `30` | 상대를 밀어내면 금화 |
| &nbsp;&nbsp;`features.takedownNitro` | 숫자 | `25` | 상대를 밀어내면 니트로 |
| &nbsp;&nbsp;`features.takedownSpeed` | 숫자 | `5` | 이 속도(m/s)보다 세게 옆으로 들이받으면 테이크다운 |
| &nbsp;&nbsp;`features.wreckTime` | 숫자 | `2.5` | 밀려난 차가 멈추는 시간(초) |
| `chaseMissions` | 묶음 목록 (3개) |  | 별 3개 미션(type: place 등수 이내, near 아슬아슬 횟수, jump 점프 횟수, boost 부스트 판, drift 드리프트 초, takedown 테 |
| &nbsp;&nbsp;`chaseMissions[].type` | 글 | `"escape"` | place 등수 이내 |
| &nbsp;&nbsp;`chaseMissions[].n` | 숫자 | `1` | 개수 |
| &nbsp;&nbsp;`chaseMissions[].text` | 글 | `"경찰 따돌리기"` | 글 |
| `neon` | 묶음 목록 (6개) |  | 차 밑 네온 불빛 |
| &nbsp;&nbsp;`neon[].name` | 글 | `"없음"` | 이름 |
| &nbsp;&nbsp;`neon[].color` | 없음 | `null` | 색 |
| &nbsp;&nbsp;`neon[].stars` | 숫자 | `0` | 열리는 데 필요한 별 수 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `64` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.near` | 숫자 | `0.5` | 카메라가 그리는 가장 가까운 거리 |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `1500` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.min` | 숫자 | `3` | 벽 때문에 카메라를 당길 때 가장 가까운 거리 |

항목 116개 · 뜻이 적힌 항목 116개
