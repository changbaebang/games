# 공룡 진화 — 데이터 설명

`dino-grow/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py dino-grow` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

공룡 진화 설정. world 세계(size 한 변 길이, food 먹이 수, bots 컴퓨터 공룡 수). forms 진화 단계(at 이 크기가 되면 진화, kind 모양, spd 빠르기 배율, c 몸 색, c2 무늬 색). foods 먹이(v 크기가 늘어나는 양, w 나오는 비중). biomes 지역(mul 먹이 값 배율, 바깥일수록 커요). rules 규칙(atk 박치기 힘, hpK 체력 크기, 체력이 0 이 되면 어질어질 둥지로 돌아가요, drop 밀려나면 떨어뜨리는 비율, dash 달리기 빠르기·시간·쿨타임). shop 성장 물약.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `world` | 묶음 (4개 항목) |  | 세계 크기·설정 |
| &nbsp;&nbsp;`world.size` | 숫자 | `260` | 세계 한 변 길이 |
| &nbsp;&nbsp;`world.food` | 숫자 | `220` | 먹이 최대 수 |
| &nbsp;&nbsp;`world.bots` | 숫자 | `18` | 컴퓨터 공룡 수 |
| &nbsp;&nbsp;`world.botMax` | 숫자 | `9000` | 컴퓨터 공룡 크기 최대 |
| `player` | 묶음 (3개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `9` | 기본 빠르기 |
| &nbsp;&nbsp;`player.slow` | 숫자 | `0.32` | 커질수록 느려지는 정도 |
| &nbsp;&nbsp;`player.start` | 숫자 | `10` | 처음 크기 |
| `forms` | 묶음 목록 (9개) |  | 진화 단계(at 이 크기가 되면 진화, kind 모양, spd 빠르기 배율, c 몸 색, c2 무늬 색) |
| &nbsp;&nbsp;`forms[].id` | 글 | `"baby"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`forms[].name` | 글 | `"아기 공룡"` | 이름 |
| &nbsp;&nbsp;`forms[].kind` | 글 | `"baby"` | 모양 (baby 아기, raptor 랩터, tri 트리케라톱스, stego 스테고사우루스, pachy 파키케팔로사우루스, brachio 브라키오사우루스, ptera 프테라노돈, rex 티라노사우루스, dragon 무지개 용) |
| &nbsp;&nbsp;`forms[].at` | 숫자 | `0` | 이 크기가 되면 진화해요 |
| &nbsp;&nbsp;`forms[].spd` | 숫자 | `1.0` | 빠르기 배율 |
| &nbsp;&nbsp;`forms[].c` | 글 | `"#8ad86a"` | 색 |
| &nbsp;&nbsp;`forms[].c2` | 글 | `"#e8ffb0"` | 무늬·배 색 |
| &nbsp;&nbsp;`forms[].startCost` | 숫자 | `0` | 이 모습으로 시작하는 금화 (null 이면 시작 모습으로 못 골라요) |
| &nbsp;&nbsp;`forms[].atk` | 숫자 | `1` | 박치기 힘 배율 |
| &nbsp;&nbsp;`forms[].hp` | 숫자 | `1` | 체력 배율 |
| `foods` | 묶음 목록 (4개) |  | 먹이(v 크기가 늘어나는 양, w 나오는 비중) |
| &nbsp;&nbsp;`foods[].id` | 글 | `"berry"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`foods[].name` | 글 | `"산딸기"` | 이름 |
| &nbsp;&nbsp;`foods[].e` | 글 | `"🍓"` | 이모지 |
| &nbsp;&nbsp;`foods[].v` | 숫자 | `3` | 먹으면 늘어나는 크기 |
| &nbsp;&nbsp;`foods[].w` | 숫자 | `60` | 나오는 비중 |
| &nbsp;&nbsp;`foods[].c` | 글 | `"#ff4a6a"` | 색 |
| &nbsp;&nbsp;`foods[].r` | 숫자 | `0.35` | 크기(반지름) |
| `biomes` | 묶음 목록 (3개) |  | 지역 목록 |
| &nbsp;&nbsp;`biomes[].id` | 글 | `"jungle"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`biomes[].name` | 글 | `"초록 정글"` | 이름 |
| &nbsp;&nbsp;`biomes[].from` | 숫자 | `0` | 세계 가운데에서 이 거리부터 |
| &nbsp;&nbsp;`biomes[].mul` | 숫자 | `1` | 그곳 먹이 값 배율 |
| &nbsp;&nbsp;`biomes[].ground` | 글 | `"#8fd46a"` | 땅 색 |
| &nbsp;&nbsp;`biomes[].tree` | 목록 (2개) | `["#8a5a3a", "#3aa84a"]` | 나무 [줄기, 잎] 색 |
| `rules` | 묶음 (18개 항목) |  | 규칙 |
| &nbsp;&nbsp;`rules.bump` | 숫자 | `1.0` | 상대가 이 배만큼 크거나 같으면 컴퓨터 공룡이 쫓아가요 |
| &nbsp;&nbsp;`rules.drop` | 숫자 | `0.6` | 어질어질해진 공룡이 떨어뜨리는 별사탕 비율 |
| &nbsp;&nbsp;`rules.gainFromBump` | 숫자 | `0.25` | 마지막 박치기를 한 공룡이 바로 얻는 크기 비율 |
| &nbsp;&nbsp;`rules.dashMul` | 숫자 | `1.7` | 달리기 빠르기 배율 |
| &nbsp;&nbsp;`rules.dashTime` | 숫자 | `1.3` | 달리기 시간(초) |
| &nbsp;&nbsp;`rules.dashCd` | 숫자 | `4` | 달리기 다시 쓰기까지(초) |
| &nbsp;&nbsp;`rules.warn` | 숫자 | `16` | 큰 공룡이 이 거리 안에 오면 빨간 경고 |
| &nbsp;&nbsp;`rules.continueCost` | 숫자 | `50` | 밀려난 뒤 절반 크기로 이어하는 금화 |
| &nbsp;&nbsp;`rules.coinPer` | 숫자 | `8` | 크기 몇마다 금화 1개 |
| &nbsp;&nbsp;`rules.atk` | 숫자 | `10` | 박치기 힘 (크기가 클수록 세져요) |
| &nbsp;&nbsp;`rules.hpK` | 숫자 | `30` | 체력 (크기가 클수록 많아요) |
| &nbsp;&nbsp;`rules.atkCd` | 숫자 | `0.6` | 박치기 다시 쓰기까지(초) |
| &nbsp;&nbsp;`rules.atkRange` | 숫자 | `1.25` | 박치기가 닿는 거리 배율 |
| &nbsp;&nbsp;`rules.atkCone` | 숫자 | `1.0` | 앞쪽 몇 도(라디안)까지 맞는지 |
| &nbsp;&nbsp;`rules.kb` | 숫자 | `9` | 맞으면 밀려나는 힘 |
| &nbsp;&nbsp;`rules.regen` | 숫자 | `0.07` | 초당 체력 회복 비율 |
| &nbsp;&nbsp;`rules.regenDelay` | 숫자 | `3` | 맞은 뒤 회복 시작까지(초) |
| &nbsp;&nbsp;`rules.flee` | 숫자 | `1.6` | 상대가 이 배만큼 크면 컴퓨터 공룡이 도망가요 |
| `shop` | 묶음 목록 (3개) |  | 가게 물건 목록 |
| &nbsp;&nbsp;`shop[].id` | 글 | `"p1"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`shop[].name` | 글 | `"🧪 작은 성장 물약"` | 이름 |
| &nbsp;&nbsp;`shop[].size` | 숫자 | `25` | 시작할 때 더해지는 크기 |
| &nbsp;&nbsp;`shop[].price` | 숫자 | `20` | 값(금화) |
| `botNames` | 목록 (20개) | `["쿵쿵이", "말랑이", "콩떡이", "뭉치", "초코", "호두", …` | 컴퓨터 친구 이름 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `60` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `76` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `700` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (7개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `13` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.82` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `7` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `30` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.3` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.35` | 가장 높은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `230` | ＋/－ 버튼 위치(화면 위에서 px) |

항목 73개 · 뜻이 적힌 항목 73개
