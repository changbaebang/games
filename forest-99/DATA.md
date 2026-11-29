# 숲속 99밤 — 데이터 설명

`forest-99/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py forest-99` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

숲속 99밤 설정. world 숲 크기, day/night 낮·밤 길이(초), fire.levels 모닥불 단계별로 필요한 연료 점수와 빛·탐험 반지름, fuel 연료별 타는 시간과 단계 점수, bench 작업대 단계별 재료와 만들 수 있는 것, items 물건(무게 칸 수), creatures 동물과 밤 손님(나오는 밤, 빠르기, 체력), trader 털 상인 교환표, kids 길 잃은 아기 동물 4마리. ram 뿔 염소 대장: 12번째 밤부터, '음메에!' 하고 멈췄다가 한 방향으로 돌진해요. 옆으로 피하거나 손전등으로 비춰요. kids 동굴에 갇힌 동물 옷 입은 아이 4명. biomes 숲 지역(from 모닥불에서 거리). sling 자동 새총, trap 반짝 덫, torch 빙글 횃불: 연료 도둑 막기.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `world` | 묶음 (7개 항목) |  | 세계 크기·설정 |
| &nbsp;&nbsp;`world.size` | 숫자 | `7600` | 크기 |
| &nbsp;&nbsp;`world.trees` | 숫자 | `1900` | 나무 |
| &nbsp;&nbsp;`world.bushes` | 숫자 | `340` | 덤불 수 |
| &nbsp;&nbsp;`world.scrap` | 숫자 | `260` | 고철 수 |
| &nbsp;&nbsp;`world.rocks` | 숫자 | `170` | 바위 |
| &nbsp;&nbsp;`world.chests` | 숫자 | `110` | 상자 수 |
| &nbsp;&nbsp;`world.seed` | 숫자 | `99` | 무작위 시작값 |
| `day` | 숫자 | `75` | /night 낮·밤 길이(초) |
| `night` | 숫자 | `55` | 낮·밤 길이(초) |
| `player` | 묶음 (5개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `190` | 빠르기 |
| &nbsp;&nbsp;`player.hp` | 숫자 | `8` | 체력 |
| &nbsp;&nbsp;`player.hunger` | 숫자 | `100` | 배고픔 최대 |
| &nbsp;&nbsp;`player.hungerRate` | 숫자 | `0.55` | 배고픔 줄어드는 속도 |
| &nbsp;&nbsp;`player.bag` | 숫자 | `4` | 가방 칸 수 |
| `fire` | 묶음 (4개 항목) |  | 불 |
| &nbsp;&nbsp;`fire.levels` | 묶음 목록 (6개) |  | 모닥불 단계별로 필요한 연료 점수와 빛·탐험 반지름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`fire.levels[].need` | 숫자 | `0` | 필요한 연료 점수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`fire.levels[].light` | 숫자 | `190` | 빛 반지름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`fire.levels[].explore` | 숫자 | `900` | 탐험 반지름 |
| &nbsp;&nbsp;`fire.max` | 숫자 | `180` | 최대값 |
| &nbsp;&nbsp;`fire.burnDay` | 숫자 | `0.7` | 낮에 타는 속도 |
| &nbsp;&nbsp;`fire.burnNight` | 숫자 | `1.3` | 밤에 타는 속도 |
| `fuel` | 묶음 (3개 항목) |  | 연료별 타는 시간과 단계 점수 |
| &nbsp;&nbsp;`fuel.<이름>` | 이름별 3개 | `log, coal, can` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`fuel.<이름>.time` | 숫자 | `28` | 시간(초) |
| &nbsp;&nbsp;&nbsp;&nbsp;`fuel.<이름>.points` | 숫자 | `1` | 점수 |
| `items` | 묶음 (11개 항목) |  | 아이템 목록 |
| &nbsp;&nbsp;`items.<이름>` | 이름별 11개 | `log, coal, can, scrap, berry, carrot…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.<이름>.name` | 글 | `"통나무"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.<이름>.icon` | 글 | `"🪵"` | 아이콘(이모지) |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.<이름>.food` | 숫자 | `15` | 배고픔 회복 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.<이름>.heal` | 숫자 | `2` | 체력 회복 |
| `bench` | 묶음 (2개 항목) |  | 작업대 |
| &nbsp;&nbsp;`bench.levels` | 묶음 목록 (4개) |  | 모닥불 단계별로 필요한 연료 점수와 빛·탐험 반지름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.levels[].cost` | 묶음 (0개 항목) |  | 값(금화) |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.levels[].name` | 글 | `"작업대 1단계"` | 이름 |
| &nbsp;&nbsp;`bench.recipes` | 묶음 목록 (13개) |  | 만들 수 있는 것 |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].id` | 글 | `"sling"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].name` | 글 | `"자동 새총"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].lv` | 숫자 | `1` | 필요한 단계 |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].cost` | 묶음 (2개 항목) |  | 값(금화) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].cost.log` | 숫자 | `2` | 통나무 길이 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].cost.scrap` | 숫자 | `1` | 고철 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].desc` | 글 | `"가까이 온 도둑과 늑대를 저절로 콩콩 맞혀요"` | 설명 글 |
| &nbsp;&nbsp;&nbsp;&nbsp;`bench.recipes[].item` | 참/거짓 | `true` | 물건으로 들 수 있어요 |
| `trader` | 묶음 목록 (5개) |  | 털 상인 교환표 |
| &nbsp;&nbsp;`trader[].give` | 묶음 (1개 항목) |  | 내는 것 |
| &nbsp;&nbsp;&nbsp;&nbsp;`trader[].give.foot` | 숫자 | `1` | 내는 물건 개수 |
| &nbsp;&nbsp;`trader[].get` | 글 | `"goodaxe"` | 받는 것 |
| &nbsp;&nbsp;`trader[].name` | 글 | `"좋은 도끼"` | 이름 |
| &nbsp;&nbsp;`trader[].desc` | 글 | `"나무를 두 번에 베요"` | 설명 글 |
| `creatures` | 묶음 (7개 항목) |  | 동물과 밤 손님 |
| &nbsp;&nbsp;`creatures.bunny` | 묶음 (3개 항목) |  | 동물 하나의 설정 (나오는 밤·빠르기·체력) |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.bunny.name` | 글 | `"토끼"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.bunny.speed` | 숫자 | `100` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.bunny.hp` | 숫자 | `1` | 체력 |
| &nbsp;&nbsp;`creatures.wolf` | 묶음 (4개 항목) |  | 동물 하나의 설정 (나오는 밤·빠르기·체력) |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.wolf.name` | 글 | `"늑대 멍멍이"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.wolf.speed` | 숫자 | `150` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.wolf.hp` | 숫자 | `3` | 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.wolf.from` | 숫자 | `1` | 모닥불에서 거리) |
| &nbsp;&nbsp;`creatures.alpha` | 묶음 (3개 항목) |  | 동물 하나의 설정 (나오는 밤·빠르기·체력) |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.alpha.name` | 글 | `"대장 늑대"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.alpha.speed` | 숫자 | `160` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.alpha.hp` | 숫자 | `6` | 체력 |
| &nbsp;&nbsp;`creatures.deer` | 묶음 (3개 항목) |  | 동물 하나의 설정 (나오는 밤·빠르기·체력) |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.deer.name` | 글 | `"사슴 대장"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.deer.speed` | 숫자 | `120` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.deer.from` | 숫자 | `2` | 모닥불에서 거리) |
| &nbsp;&nbsp;`creatures.owl` | 묶음 (3개 항목) |  | 동물 하나의 설정 (나오는 밤·빠르기·체력) |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.owl.name` | 글 | `"부엉 대장"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.owl.speed` | 숫자 | `260` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.owl.from` | 숫자 | `5` | 모닥불에서 거리) |
| &nbsp;&nbsp;`creatures.raccoon` | 묶음 (4개 항목) |  | 동물 하나의 설정 (나오는 밤·빠르기·체력) |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.raccoon.name` | 글 | `"망토 너구리"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.raccoon.speed` | 숫자 | `140` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.raccoon.hp` | 숫자 | `2` | 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.raccoon.from` | 숫자 | `8` | 모닥불에서 거리) |
| &nbsp;&nbsp;`creatures.ram` | 묶음 (4개 항목) |  | 동물 하나의 설정 (나오는 밤·빠르기·체력) |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.ram.name` | 글 | `"뿔 염소 대장"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.ram.speed` | 숫자 | `120` | 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.ram.hp` | 숫자 | `5` | 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`creatures.ram.from` | 숫자 | `12` | 모닥불에서 거리) |
| `kids` | 묶음 목록 (4개) |  | 아이 이름 |
| &nbsp;&nbsp;`kids[].name` | 글 | `"공룡옷 아이"` | 이름 |
| &nbsp;&nbsp;`kids[].c` | 글 | `"#5ac86a"` | 색 |
| &nbsp;&nbsp;`kids[].suit` | 글 | `"dino"` | 옷 종류 |
| `milestones` | 목록 (14개) | `[1, 3, 5, 10, 15, 20, 30, 40, 50, 60, 70…` | 기록이 남는 밤 |
| `biomes` | 묶음 목록 (4개) |  | 지역 목록 |
| &nbsp;&nbsp;`biomes[].name` | 글 | `"초록 숲"` | 이름 |
| &nbsp;&nbsp;`biomes[].from` | 숫자 | `0` | 모닥불에서 거리) |
| &nbsp;&nbsp;`biomes[].ground` | 글 | `"#78c058"` | 땅(색 또는 높이) |
| &nbsp;&nbsp;`biomes[].dot` | 글 | `"#6cb44e"` | 점 색 |
| &nbsp;&nbsp;`biomes[].leaf` | 목록 (2개) | `["#3a9a4a", "#4ab05a"]` | 잎 색 |

항목 96개 · 뜻이 적힌 항목 96개
