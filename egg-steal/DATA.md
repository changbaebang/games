# 계란 훔치기 — 데이터 설명

`egg-steal/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py egg-steal` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

계란 훔치기 데이터. 세계는 왼쪽 기지(base)에서 오른쪽으로 지역(biomes)이 이어진다. 지역 좌표는 그 지역 왼쪽 끝 기준(너비 width, 높이는 world.height). cost 금화로 문을 연다. nests는 둥지 위치, eggs는 그 지역 둥지에서 나오는 알 등급 비율. guards는 경비 수·속도·추격 속도·시야 거리(vision)·시야각(angle, 도). rarities는 알 등급: 부화 시간(hatch 초), 무게(weight, 들고 가면 느려지는 정도), 펫 목록(이름·색·초당 금화). mutations는 부화할 때 붙는 특별 무늬와 수입 배율. upgrades는 가게 물건: 값은 base x growth^레벨. 경비는 알을 들고 있을 때만 쫓아와요(chase는 내 속도보다 느리게 맞춰져요). sparkle: every초마다 둥지 하나에 한 등급 높은 반짝 알이 나와요(부화하면 특별 무늬 확정). streak: 안 잡히고 연속으로 가져오면 금화 보너스(bonus x 연속 수, 최대 max). achievements: 업적과 보상 금화.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `world` | 묶음 (2개 항목) |  | 세계 크기·설정 |
| &nbsp;&nbsp;`world.height` | 숫자 | `640` | 높이 |
| &nbsp;&nbsp;`world.baseWidth` | 숫자 | `440` | 기지 너비 |
| `player` | 묶음 (2개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `150` | 빠르기 |
| &nbsp;&nbsp;`player.radius` | 숫자 | `14` | 반지름 |
| `rarities` | 묶음 (5개 항목) |  | 알 등급: 부화 시간(hatch 초) |
| &nbsp;&nbsp;`rarities.<이름>` | 이름별 5개 | `common, rare, epic, legend, mythic` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.name` | 글 | `"일반"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.color` | 글 | `"#f4efe2"` | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.spot` | 글 | `"#c9bfa6"` | 알 무늬 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.hatch` | 숫자 | `8` | 초) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.weight` | 숫자 | `0.05` | 뽑힐 비중(클수록 자주) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.pets` | 묶음 목록 (3개) |  | 부화하면 나오는 펫 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.pets[].name` | 글 | `"병아리"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.pets[].c` | 글 | `"#ffe066"` | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rarities.<이름>.pets[].coins` | 숫자 | `1` | 금화 |
| `mutations` | 묶음 목록 (3개) |  | 부화할 때 붙는 특별 무늬와 수입 배율 |
| &nbsp;&nbsp;`mutations[].id` | 글 | `"rainbow"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`mutations[].name` | 글 | `"무지개"` | 이름 |
| &nbsp;&nbsp;`mutations[].chance` | 숫자 | `0.06` | 확률(0~1) |
| &nbsp;&nbsp;`mutations[].mult` | 숫자 | `3` | 배율 |
| &nbsp;&nbsp;`mutations[].c` | 글 | `"rainbow"` | 색 |
| &nbsp;&nbsp;`mutations[].scale` | 숫자 | `1.4` | 크기 배율 |
| `biomes` | 묶음 목록 (8개) |  | 지역 목록 |
| &nbsp;&nbsp;`biomes[].id` | 글 | `"meadow"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`biomes[].name` | 글 | `"초원 둥지"` | 이름 |
| &nbsp;&nbsp;`biomes[].cost` | 숫자 | `0` | 금화로 문을 연다 |
| &nbsp;&nbsp;`biomes[].width` | 숫자 | `1500` | 너비 |
| &nbsp;&nbsp;`biomes[].ground` | 글 | `"#7cc657"` | 땅(색 또는 높이) |
| &nbsp;&nbsp;`biomes[].ground2` | 글 | `"#72bb4f"` | 두 번째 땅 색 |
| &nbsp;&nbsp;`biomes[].deco` | 글 | `"#4f9a3a"` | 꾸밈 색 |
| &nbsp;&nbsp;`biomes[].decoKind` | 글 | `"tree"` | 꾸밈 물건 종류 |
| &nbsp;&nbsp;`biomes[].nests` | 목록 (7개) | `[[121, 180], [309, 465], [506, 274], [77…` | 둥지 위치 |
| &nbsp;&nbsp;`biomes[].eggs` | 묶음 (3개 항목) |  | 그 지역 둥지에서 나오는 알 등급 비율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].eggs.common` | 숫자 | `65` | 그 등급 알이 나올 비율(%) |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].eggs.rare` | 숫자 | `30` | 그 등급 알이 나올 비율(%) |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].eggs.epic` | 숫자 | `5` | 그 등급 알이 나올 비율(%) |
| &nbsp;&nbsp;`biomes[].respawn` | 숫자 | `5` | 다시 나타나기까지 시간(초) |
| &nbsp;&nbsp;`biomes[].guards` | 묶음 (5개 항목) |  | 경비 수·속도·추격 속도·시야 거리(vision)·시야각(angle, 도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].guards.count` | 숫자 | `2` | 개수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].guards.speed` | 숫자 | `40` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].guards.chase` | 숫자 | `95` | 내 속도보다 느리게 맞춰져요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].guards.vision` | 숫자 | `140` | )·시야각(angle |
| &nbsp;&nbsp;&nbsp;&nbsp;`biomes[].guards.angle` | 숫자 | `65` | 각도(도) |
| `upgrades` | 묶음 (5개 항목) |  | 강화 목록 |
| &nbsp;&nbsp;`upgrades.<이름>` | 이름별 5개 | `speed, incubator, pen, stealth, hatch` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`upgrades.<이름>.name` | 글 | `"빠른 신발"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`upgrades.<이름>.desc` | 글 | `"이동 속도 +12%"` | 설명 글 |
| &nbsp;&nbsp;&nbsp;&nbsp;`upgrades.<이름>.base` | 숫자 | `120` | )에서 오른쪽으로 지역(biomes)이 이어진다 |
| &nbsp;&nbsp;&nbsp;&nbsp;`upgrades.<이름>.growth` | 숫자 | `1.9` | ^레벨 |
| &nbsp;&nbsp;&nbsp;&nbsp;`upgrades.<이름>.max` | 숫자 | `8` | 최대값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`upgrades.<이름>.per` | 숫자 | `0.12` | 한 단계에 늘어나는 값 |
| `start` | 묶음 (3개 항목) |  | 처음 값 |
| &nbsp;&nbsp;`start.coins` | 숫자 | `0` | 금화 |
| &nbsp;&nbsp;`start.incubators` | 숫자 | `1` | 처음 부화기 수 |
| &nbsp;&nbsp;`start.pens` | 숫자 | `4` | 처음 우리 수 |
| `offline` | 묶음 (2개 항목) |  | 꺼져 있을 때 벌기 |
| &nbsp;&nbsp;`offline.maxHours` | 숫자 | `2` | 최대 시간 |
| &nbsp;&nbsp;`offline.rate` | 숫자 | `0.5` | 비율 |
| `caughtStun` | 숫자 | `1.0` | 잡혔을 때 멈추는 시간(초) |
| `sparkle` | 묶음 (2개 항목) |  | 반짝 무늬 |
| &nbsp;&nbsp;`sparkle.every` | 숫자 | `22` | 초마다 둥지 하나에 한 등급 높은 반짝 알이 나와요(부화하면 특별 무늬 확정) |
| &nbsp;&nbsp;`sparkle.label` | 글 | `"반짝 알"` | 표시 글 |
| `streak` | 묶음 (2개 항목) |  | 연속 기록 규칙 |
| &nbsp;&nbsp;`streak.bonus` | 숫자 | `0.25` | x 연속 수 |
| &nbsp;&nbsp;`streak.max` | 숫자 | `8` | 최대값 |
| `achievements` | 묶음 목록 (19개) |  | 업적 목록 |
| &nbsp;&nbsp;`achievements[].id` | 글 | `"s1"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`achievements[].name` | 글 | `"첫 알 훔치기"` | 이름 |
| &nbsp;&nbsp;`achievements[].stolen` | 숫자 | `1` | 훔친 알 수 조건 |
| &nbsp;&nbsp;`achievements[].reward` | 숫자 | `30` | 보상 |
| &nbsp;&nbsp;`achievements[].rarity` | 글 | `"rare"` | 등급 조건 |
| &nbsp;&nbsp;`achievements[].mutation` | 글 | `"gold"` | 무늬 조건 |
| &nbsp;&nbsp;`achievements[].streak` | 숫자 | `3` | 안 잡히고 연속으로 가져오면 금화 보너스(bonus x 연속 수, 최대 max) |
| &nbsp;&nbsp;`achievements[].open` | 숫자 | `3` | 연 지역 수 조건 |
| &nbsp;&nbsp;`achievements[].sparkle` | 숫자 | `1` | every초마다 둥지 하나에 한 등급 높은 반짝 알이 나와요(부화하면 특별 무늬 확정) |

항목 77개 · 뜻이 적힌 항목 77개
