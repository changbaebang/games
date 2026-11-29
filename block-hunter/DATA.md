# 블록 헌터 — 데이터 설명

`block-hunter/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py block-hunter` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

블록 헌터 데이터. modes는 난이도별 배율. weapons는 무기(dmg 최소~최대, range 사거리, arc 공격 각도(도, 360은 한 바퀴), cd 공격 간격(초), knock 밀치기, ranged=true면 마법탄). 같은 무기를 다시 주우면 레벨이 오르고 피해가 perLevel만큼 늘어난다. layouts는 웨이브마다 차례로 바뀌는 지형: rows는 18x18 칸의 높이(. 또는 0~4, 한 칸 높이 1.2), chests는 상자 [열,행], trees는 나무 [열,행], spawn은 시작 칸. 점프로 한 칸 높이를 오를 수 있다. themes는 지형 색. drops는 몬스터가 떨어뜨리는 아이템 확률. shop은 웨이브 사이 휴식 가게. groundSlow가 있는 테마는 맨 아래(높이 0) 칸에서 그 배율로 느려진다(물). waves.clearCoins [기본, 웨이브당]은 웨이브를 깰 때 주는 금화, hurryAfter초가 지나면 남은 몬스터가 모두 쫓아온다.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `modes` | 묶음 (3개 항목) |  | 난이도(방식)별 설정 |
| &nbsp;&nbsp;`modes.<이름>` | 이름별 3개 | `easy, normal, hard` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.name` | 글 | `"쉬움"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.desc` | 글 | `"몬스터가 약하고 느려요"` | 설명 글 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.monsterHp` | 숫자 | `0.7` | 몬스터 체력 배율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.monsterDmg` | 숫자 | `0.55` | 몬스터 공격 배율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.monsterSpeed` | 숫자 | `0.85` | 몬스터 빠르기 배율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.chaseChance` | 숫자 | `0.35` | 몬스터가 쫓아올 확률 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.playerHp` | 숫자 | `130` | 내 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.waveHeal` | 숫자 | `40` | 웨이브가 끝나면 회복하는 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`modes.<이름>.coinMult` | 숫자 | `1.2` | 금화 배율 |
| `player` | 묶음 (11개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `6.5` | 빠르기 |
| &nbsp;&nbsp;`player.runSpeed` | 숫자 | `10` | 달리기 빠르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `10.2` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `28` | 중력 |
| &nbsp;&nbsp;`player.regenPerSec` | 숫자 | `4` | 초당 체력 회복 |
| &nbsp;&nbsp;`player.regenDelay` | 숫자 | `4` | 맞은 뒤 회복 시작까지(초) |
| &nbsp;&nbsp;`player.critChance` | 숫자 | `0.15` | 치명타 확률 |
| &nbsp;&nbsp;`player.critMult` | 숫자 | `2` | 치명타 피해 배율 |
| &nbsp;&nbsp;`player.dashSpeed` | 숫자 | `26` | 구르기 빠르기 |
| &nbsp;&nbsp;`player.dashTime` | 숫자 | `0.16` | 구르기 시간(초) |
| &nbsp;&nbsp;`player.dashCooldown` | 숫자 | `1.2` | 구르기 다시 쓰기까지(초) |
| `weapons` | 묶음 (6개 항목) |  | 무기 목록 |
| &nbsp;&nbsp;`weapons.<이름>` | 이름별 6개 | `sword, hammer, spear, dual, axe, staff` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.name` | 글 | `"칼"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.color` | 글 | `"#e4edf5"` | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.dmg` | 목록 (2개) | `[12, 19]` | 최소~최대 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.range` | 숫자 | `2.7` | 사거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.arc` | 숫자 | `70` | 공격 각도(도, 360은 한 바퀴) |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.cd` | 숫자 | `0.32` | 공격 간격(초) |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.knock` | 숫자 | `8` | 밀치기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.slam` | 참/거짓 | `true` | 땅을 내려쳐 둘레를 공격 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.ranged` | 참/거짓 | `true` | true면 마법탄) |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.speed` | 숫자 | `26` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`weapons.<이름>.splash` | 숫자 | `1.6` | 마법탄 폭발 반지름 |
| `weaponPerLevel` | 숫자 | `0.2` | 무기 레벨 하나당 피해 증가 비율 |
| `weaponMaxLevel` | 숫자 | `5` | 무기 최대 레벨 |
| `monsters` | 묶음 (4개 항목) |  | 몬스터 목록 |
| &nbsp;&nbsp;`monsters.<이름>` | 이름별 4개 | `zombie, runner, brute, king` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.n` | 글 | `"좀비"` | 개수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.c` | 묶음 (5개 항목) |  | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.c.head` | 글 | `"#6fc36a"` | 몸 부분 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.c.torso` | 글 | `"#3c7a8c"` | 몸 부분 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.c.arm` | 글 | `"#6fc36a"` | 몸 부분 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.c.leg` | 글 | `"#4b3a6b"` | 몸 부분 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.c.eye` | 글 | `"#ff2a2a"` | 몸 부분 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.hp` | 숫자 | `40` | 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.spd` | 숫자 | `2.7` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.dmg` | 숫자 | `8` | 최소~최대 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.sc` | 숫자 | `1` | 크기 배율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.aggro` | 숫자 | `14` | 쫓기 시작하는 거리(또는 공격성) |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.zombie` | 참/거짓 | `true` | 좀비 걸음 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.coins` | 숫자 | `2` | 금화 |
| &nbsp;&nbsp;&nbsp;&nbsp;`monsters.<이름>.boss` | 참/거짓 | `true` | 보스 |
| `waves` | 묶음 (5개 항목) |  | 몰려오는 무리(웨이브) 목록 |
| &nbsp;&nbsp;`waves.hpPerWave` | 숫자 | `0.06` | 웨이브마다 몬스터 체력 증가 비율 |
| &nbsp;&nbsp;`waves.list` | 묶음 목록 (10개) |  | 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.list[].zombie` | 숫자 | `4` | 이 웨이브에 나오는 그 몬스터 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.list[].runner` | 숫자 | `2` | 이 웨이브에 나오는 그 몬스터 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.list[].brute` | 숫자 | `1` | 이 웨이브에 나오는 그 몬스터 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.list[].king` | 숫자 | `1` | 이 웨이브에 나오는 그 몬스터 수 |
| &nbsp;&nbsp;`waves.endless` | 묶음 (8개 항목) |  | 정해진 웨이브 뒤 끝없이 모드 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.base` | 숫자 | `3` | 시작 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.perWave` | 숫자 | `2` | 웨이브마다 늘어나는 몬스터 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.runnerShare` | 숫자 | `0.33` | 달리미 비율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.bruteShare` | 숫자 | `0.12` | 덩치 처음 비율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.bruteSharePerWave` | 숫자 | `0.02` | 웨이브마다 덩치 비율 증가 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.bruteShareMax` | 숫자 | `0.4` | 덩치 비율 최대 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.bossEvery` | 숫자 | `5` | 보스 웨이브 간격 |
| &nbsp;&nbsp;&nbsp;&nbsp;`waves.endless.maxMonsters` | 숫자 | `40` | 한 웨이브 최대 몬스터 수 |
| &nbsp;&nbsp;`waves.clearCoins` | 목록 (2개) | `[10, 3]` | [기본, 웨이브당]은 웨이브를 깰 때 주는 금화 |
| &nbsp;&nbsp;`waves.hurryAfter` | 숫자 | `22` | 초가 지나면 남은 몬스터가 모두 쫓아온다 |
| `drops` | 묶음 (5개 항목) |  | 몬스터가 떨어뜨리는 아이템 확률 |
| &nbsp;&nbsp;`drops.potion` | 숫자 | `0.06` | 몬스터가 그 아이템을 떨어뜨릴 확률 |
| &nbsp;&nbsp;`drops.bomb` | 숫자 | `0.05` | 몬스터가 그 아이템을 떨어뜨릴 확률 |
| &nbsp;&nbsp;`drops.boots` | 숫자 | `0.03` | 몬스터가 그 아이템을 떨어뜨릴 확률 |
| &nbsp;&nbsp;`drops.shield` | 숫자 | `0.03` | 몬스터가 그 아이템을 떨어뜨릴 확률 |
| &nbsp;&nbsp;`drops.bossWeapon` | 숫자 | `1` | 몬스터가 그 아이템을 떨어뜨릴 확률 |
| `items` | 묶음 (10개 항목) |  | 아이템 목록 |
| &nbsp;&nbsp;`items.potionHeal` | 숫자 | `40` | 물약 회복량 |
| &nbsp;&nbsp;`items.bagMax` | 숫자 | `3` | 가방에 넣을 수 있는 수 |
| &nbsp;&nbsp;`items.bombDamage` | 숫자 | `70` | 폭탄 피해 |
| &nbsp;&nbsp;`items.bombRadius` | 숫자 | `4.6` | 폭탄 반지름 |
| &nbsp;&nbsp;`items.bombFuse` | 숫자 | `1.1` | 폭탄 터지기까지(초) |
| &nbsp;&nbsp;`items.bootsTime` | 숫자 | `12` | 신발 지속(초) |
| &nbsp;&nbsp;`items.bootsSpeed` | 숫자 | `1.45` | 신발 빠르기 배율 |
| &nbsp;&nbsp;`items.bootsJump` | 숫자 | `1.35` | 신발 점프 배율 |
| &nbsp;&nbsp;`items.shieldTime` | 숫자 | `12` | 방패 지속(초) |
| &nbsp;&nbsp;`items.shieldBlock` | 숫자 | `0.5` | 방패가 막는 피해 비율 |
| `chest` | 묶음 (2개 항목) |  | 상자 설정 |
| &nbsp;&nbsp;`chest.weaponChance` | 숫자 | `0.5` | 상자에서 무기가 나올 확률 |
| &nbsp;&nbsp;`chest.coins` | 숫자 | `15` | 금화 |
| `combo` | 묶음 (2개 항목) |  | 콤보 규칙 |
| &nbsp;&nbsp;`combo.window` | 숫자 | `2.5` | 콤보가 이어지는 시간(초) |
| &nbsp;&nbsp;`combo.coinBonusEvery` | 숫자 | `5` | 몇 콤보마다 금화 보너스 |
| `shop` | 묶음 (2개 항목) |  | 가게 물건 목록 |
| &nbsp;&nbsp;`shop.offers` | 숫자 | `3` | 가게에 놓이는 물건 수 |
| &nbsp;&nbsp;`shop.items` | 묶음 목록 (6개) |  | 아이템 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`shop.items[].id` | 글 | `"potion"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`shop.items[].name` | 글 | `"회복 물약"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`shop.items[].desc` | 글 | `"가방에 물약 1개"` | 설명 글 |
| &nbsp;&nbsp;&nbsp;&nbsp;`shop.items[].cost` | 숫자 | `12` | 값(금화) |
| `tileSize` | 숫자 | `6` | 지형 한 칸 크기 |
| `heightUnit` | 숫자 | `1.2` | 지형 높이 한 단계 |
| `morphSeconds` | 숫자 | `1.6` | 지형이 바뀌는 시간(초) |
| `themes` | 묶음 (6개 항목) |  | 색 묶음 목록 |
| &nbsp;&nbsp;`themes.<이름>` | 이름별 6개 | `meadow, desert, stone, water, forest, lava` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.sky` | 글 | `"#87c8f0"` | 하늘 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.ground` | 글 | `"#58b84a"` | 땅(색 또는 높이) |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.levels` | 목록 (4개) | `["#8fd16a", "#6fae4e", "#8a7a5a", "#7a6a…` | 단계 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.tree` | 목록 (2개) | `["#7a4e2a", "#2e8b3e"]` | 나무 [줄기, 잎] 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`themes.<이름>.groundSlow` | 숫자 | `0.65` | 가 있는 테마는 맨 아래(높이 0) 칸에서 그 배율로 느려진다(물) |
| `layouts` | 묶음 목록 (6개) |  | 웨이브마다 차례로 바뀌는 지형: rows는 18x18 칸의 높이(. 또는 0~4, 한 칸 높이 1.2) |
| &nbsp;&nbsp;`layouts[].name` | 글 | `"초원 언덕"` | 이름 |
| &nbsp;&nbsp;`layouts[].theme` | 글 | `"meadow"` | 색 묶음 |
| &nbsp;&nbsp;`layouts[].rows` | 목록 (18개) | `["..................", ".......1111.....…` | 18x18 칸의 높이(. 또는 0~4, 한 칸 높이 1.2) |
| &nbsp;&nbsp;`layouts[].chests` | 목록 (2개) | `[[14, 14], [3, 3]]` | 상자 [열,행] |
| &nbsp;&nbsp;`layouts[].trees` | 목록 (6개) | `[[6, 5], [11, 6], [5, 10], [12, 9], [8, …` | 나무 [열,행] |
| &nbsp;&nbsp;`layouts[].spawn` | 목록 (2개) | `[3, 9]` | 시작 칸 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `60` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `300` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (6개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `14` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.5` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `7` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `26` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.15` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.3` | 가장 높은 높이각 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.min` | 숫자 | `2.2` | 벽 때문에 카메라를 당길 때 가장 가까운 거리 |

항목 134개 · 뜻이 적힌 항목 134개
