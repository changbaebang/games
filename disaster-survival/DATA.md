# 자연재해 살아남기 — 데이터 설명

`disaster-survival/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py disaster-survival` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

자연재해 살아남기(3D) 설정. size 섬 크기(칸), maps 지도(build 구조물 목록 — house x,z,넓이,깊이,층수,재료 / tree x,z / hill x,z,넓이,깊이,높이 / trailer x,z / bunker x,z,넓이,깊이: 흙 언덕 속 돌 대피소 / cave x,z,넓이,깊이,높이: 앞뒤로 뚫린 돌 동굴 / tower x,z,높이: 나선 계단 돌 전망탑 / treehouse x,z,높이: 나선 계단 나무 위 집(불에 타요) / bridge x,z,길이,높이,방향(x/z): 높은 다리와 그 밑 / wall x,z,길이,방향(x/z),높이: 돌담·방파제), disasters 재난 11가지(warn 경고, tip 살아남는 법), round 경고·재난·결과·대기 시간(초), double 두 재난 확률, reward 점수, shop 상점. 돌(#)·흙 지붕 아래는 별똥별·회오리·지진 조각에 안전하고, 돌담 뒤는 쓰나미 파도를 막아요.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `tile` | 숫자 | `28` | 한 칸 크기(px) |
| `cols` | 숫자 | `64` | 칸(열) 수 |
| `rows` | 숫자 | `34` | 줄(행) 수 또는 지도 줄 |
| `ground` | 숫자 | `28` | 땅(색 또는 높이) |
| `player` | 묶음 (4개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.hp` | 숫자 | `100` | 체력 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `7` | 빠르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `8.6` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `24` | 중력 |
| `round` | 묶음 (4개 항목) |  | 한 판 설정 |
| &nbsp;&nbsp;`round.warn` | 숫자 | `6` | 경고 |
| &nbsp;&nbsp;`round.time` | 숫자 | `45` | 시간(초) |
| &nbsp;&nbsp;`round.result` | 숫자 | `5` | 결과 화면 시간(초) |
| &nbsp;&nbsp;`round.lobby` | 숫자 | `10` | 대기실 시간(초) |
| `double` | 묶음 (2개 항목) |  | 두 재난 확률 |
| &nbsp;&nbsp;`double.from` | 숫자 | `4` | 시작 위치(또는 시작 단계) |
| &nbsp;&nbsp;`double.p` | 숫자 | `0.25` | 확률(0~1) |
| `reward` | 묶음 (4개 항목) |  | 보상 |
| &nbsp;&nbsp;`reward.survive` | 숫자 | `30` | 살아남으면 받는 금화 |
| &nbsp;&nbsp;`reward.streak` | 숫자 | `10` | 연속 기록 규칙 |
| &nbsp;&nbsp;`reward.streakMax` | 숫자 | `50` | 연속 생존 보너스 최대 |
| &nbsp;&nbsp;`reward.double` | 숫자 | `20` | 두 재난 확률 |
| `npcs` | 묶음 목록 (6개) |  | 컴퓨터 친구 목록 |
| &nbsp;&nbsp;`npcs[].name` | 글 | `"토토"` | 이름 |
| &nbsp;&nbsp;`npcs[].c` | 글 | `"#f4ecec"` | 색 |
| &nbsp;&nbsp;`npcs[].ear` | 글 | `"long"` | 귀 모양 |
| `maps` | 묶음 목록 (8개) |  | 지도 목록 |
| &nbsp;&nbsp;`maps[].name` | 글 | `"행복한 마을"` | 이름 |
| &nbsp;&nbsp;`maps[].build` | 목록 (7개) | `[["house", -6, -6, 12, 10, 2, "B"], ["bu…` | 구조물 목록 (house 집, tree 나무, hill 언덕, trailer 캠핑카, bunker 돌 대피소, cave 동굴, tower 전망탑, treehouse 나무 위 집, bridge 높은 다리, wall 돌담·방파제) |
| `disasters` | 묶음 목록 (11개) |  | 재난 목록 |
| &nbsp;&nbsp;`disasters[].id` | 글 | `"flood"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`disasters[].name` | 글 | `"홍수"` | 이름 |
| &nbsp;&nbsp;`disasters[].icon` | 글 | `"🌊"` | 아이콘(이모지) |
| &nbsp;&nbsp;`disasters[].warn` | 글 | `"홍수가 와요!"` | 경고 |
| &nbsp;&nbsp;`disasters[].tip` | 글 | `"높은 곳(탑·나무 위 집·다리 위)으로 올라가요! 물속에서는 숨이 줄어요"` | 살아남는 법) |
| &nbsp;&nbsp;`disasters[].flood` | 숫자 | `8` | 홍수 물 높이 |
| `shop` | 묶음 목록 (5개) |  | 가게 물건 목록 |
| &nbsp;&nbsp;`shop[].id` | 글 | `"apple"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`shop[].name` | 글 | `"사과"` | 이름 |
| &nbsp;&nbsp;`shop[].icon` | 글 | `"🍎"` | 아이콘(이모지) |
| &nbsp;&nbsp;`shop[].price` | 숫자 | `40` | 값(금화) |
| &nbsp;&nbsp;`shop[].desc` | 글 | `"하트를 50 채워요 (한 판에 하나씩 써요)"` | 설명 글 |
| &nbsp;&nbsp;`shop[].stack` | 참/거짓 | `true` | 여러 개 쌓을 수 있어요 |
| &nbsp;&nbsp;`shop[].hat` | 글 | `"#ffd23f"` | 모자 |
| `size` | 숫자 | `44` | 크기 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `62` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `400` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (6개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `17` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.82` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `9` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `30` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.35` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.35` | 가장 높은 높이각 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.min` | 숫자 | `7` | 벽 때문에 카메라를 당길 때 가장 가까운 거리 |

항목 59개 · 뜻이 적힌 항목 59개
