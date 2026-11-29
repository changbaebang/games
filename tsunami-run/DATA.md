# 쓰나미 탈출 말랑이 — 데이터 설명

`tsunami-run/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py tsunami-run` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

쓰나미 탈출 말랑이(3D) 설정. length 길 길이, width 길 너비. rar 등급(from 그 거리부터, inc 초당 금화). crit 말랑이 30마리. waves 파도(h 높이, speed 빠르기, need 이 색 이상 높은 곳이면 안전). safe 피난 언덕(h 높이, w 나오는 비율). waveEvery 파도 사이 시간(초). mut 특별 무늬. speed 빠르기 단계, carry 들 수 있는 수, slots 기지 자리 수. rebirth 다시 태어나기. offlineMax 꺼져 있을 때 버는 최대 시간(초).

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `length` | 숫자 | `600` | 길이 |
| `width` | 숫자 | `20` | 너비 |
| `rar` | 묶음 목록 (6개) |  | 등급(from 그 거리부터, inc 초당 금화) |
| &nbsp;&nbsp;`rar[].id` | 글 | `"common"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`rar[].name` | 글 | `"흔함"` | 이름 |
| &nbsp;&nbsp;`rar[].c` | 글 | `"#9aa0a8"` | 색 |
| &nbsp;&nbsp;`rar[].from` | 숫자 | `0` | 그 거리부터 |
| &nbsp;&nbsp;`rar[].inc` | 목록 (2개) | `[3, 8]` | 초당 금화) |
| `crit` | 묶음 목록 (30개) |  | 말랑이 30마리 |
| &nbsp;&nbsp;`crit[].id` | 글 | `"common0"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`crit[].name` | 글 | `"말랑콩"` | 이름 |
| &nbsp;&nbsp;`crit[].rar` | 글 | `"common"` | 등급(from 그 거리부터, inc 초당 금화) |
| &nbsp;&nbsp;`crit[].c` | 글 | `"#c8a878"` | 색 |
| &nbsp;&nbsp;`crit[].ear` | 글 | `"round"` | 귀 모양 |
| `perZone` | 숫자 | `10` | 구역마다 말랑이 수 |
| `waves` | 묶음 목록 (4개) |  | 몰려오는 무리(웨이브) 목록 |
| &nbsp;&nbsp;`waves[].name` | 글 | `"작은 파도"` | 이름 |
| &nbsp;&nbsp;`waves[].h` | 숫자 | `2.6` | 높이 |
| &nbsp;&nbsp;`waves[].speed` | 숫자 | `15` | 빠르기 |
| &nbsp;&nbsp;`waves[].w` | 숫자 | `6` | 너비 |
| &nbsp;&nbsp;`waves[].from` | 숫자 | `0` | 그 거리부터 |
| &nbsp;&nbsp;`waves[].need` | 글 | `"초록"` | 이 색 이상 높은 곳이면 안전) |
| &nbsp;&nbsp;`waves[].c` | 글 | `"#5ad86a"` | 색 |
| `waveEvery` | 목록 (2개) | `[18, 26]` | 파도 사이 시간(초) |
| `firstWave` | 숫자 | `30` | 첫 파도까지 시간(초) |
| `warnTime` | 숫자 | `4` | 파도 경고 시간(초) |
| `mut` | 묶음 목록 (3개) |  | 특별 무늬 |
| &nbsp;&nbsp;`mut[].id` | 글 | `"gold"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`mut[].name` | 글 | `"황금"` | 이름 |
| &nbsp;&nbsp;`mut[].x` | 숫자 | `2` | 가로 위치 |
| &nbsp;&nbsp;`mut[].p` | 숫자 | `0.07` | 확률(0~1) |
| &nbsp;&nbsp;`mut[].c` | 글 | `"#ffd23f"` | 색 |
| `speed` | 묶음 (5개 항목) |  | 빠르기 |
| &nbsp;&nbsp;`speed.base` | 숫자 | `9` | 시작 값 |
| &nbsp;&nbsp;`speed.step` | 숫자 | `0.6` | 한 번에 늘어나는 값 |
| &nbsp;&nbsp;`speed.max` | 숫자 | `25` | 최대값 |
| &nbsp;&nbsp;`speed.cost` | 숫자 | `15` | 값(금화) |
| &nbsp;&nbsp;`speed.grow` | 숫자 | `1.42` | 늘어나는 배율 |
| `carry` | 묶음 (2개 항목) |  | 들 수 있는 수 |
| &nbsp;&nbsp;`carry.vals` | 목록 (6개) | `[1, 2, 3, 4, 5, 6]` | 값 목록 |
| &nbsp;&nbsp;`carry.cost` | 목록 (6개) | `[0, 120, 1200, 12000, 120000, 1200000]` | 값(금화) |
| `slots` | 묶음 (2개 항목) |  | 기지 자리 수 |
| &nbsp;&nbsp;`slots.vals` | 목록 (6개) | `[6, 8, 10, 12, 14, 16]` | 값 목록 |
| &nbsp;&nbsp;`slots.cost` | 목록 (6개) | `[0, 250, 3000, 30000, 300000, 3000000]` | 값(금화) |
| `rebirth` | 묶음 (3개 항목) |  | 다시 태어나기 |
| &nbsp;&nbsp;`rebirth.cost` | 숫자 | `3000000` | 값(금화) |
| &nbsp;&nbsp;`rebirth.grow` | 숫자 | `4` | 늘어나는 배율 |
| &nbsp;&nbsp;`rebirth.bonus` | 숫자 | `0.5` | 보너스 |
| `offlineMax` | 숫자 | `7200` | 꺼져 있을 때 버는 최대 시간(초) |
| `sparkle` | 묶음 (2개 항목) |  | 반짝 무늬 |
| &nbsp;&nbsp;`sparkle.every` | 숫자 | `150` | 몇 번마다(또는 몇 초마다) |
| &nbsp;&nbsp;`sparkle.len` | 숫자 | `30` | 길이 |
| `safe` | 묶음 목록 (3개) |  | 안전한 곳 |
| &nbsp;&nbsp;`safe[].h` | 숫자 | `3` | 높이 |
| &nbsp;&nbsp;`safe[].c` | 글 | `"#5ad86a"` | 색 |
| &nbsp;&nbsp;`safe[].name` | 글 | `"초록"` | 이름 |
| &nbsp;&nbsp;`safe[].w` | 숫자 | `5` | 너비 |
| `player` | 묶음 (2개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `9.5` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `26` | 중력 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `62` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `500` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (7개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `11` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.42` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `6` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `20` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.1` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.2` | 가장 높은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `170` | ＋/－ 버튼 위치(화면 위에서 px) |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.min` | 숫자 | `2` | 벽 때문에 카메라를 당길 때 가장 가까운 거리 |

항목 75개 · 뜻이 적힌 항목 75개
