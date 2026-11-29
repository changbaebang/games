# 꼭대기 탑 — 데이터 설명

`top-tower/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py top-tower` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

꼭대기 탑 설정. player 빠르기·점프·중력. sections 구간 종류(이름). count 탑 하나의 구간 수(처음, 늘어나는 수, 최대). time 탑 하나 제한 시간(초). mods 특별 규칙(확률 p). shop 장비. reward 금화. colors 구간 색. levels 쉬움·보통·어려움: wide 발판 넓이 배수, gap 발판 사이 배수, start·max 구간 수, spin 빙글 막대 빠르기, vanish 사라지기 전 시간 배수, blink 깜빡 주기(초), jump 점프 배수, coyote 발판 끝 여유(초), bot 친구 빠르기, safe(last=바로 전 발판으로, sec=구간 처음으로, none=그대로 떨어짐), mods 특별 규칙 허용. push 밀어내는 길 힘 배수.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `player` | 묶음 (4개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `7.2` | 빠르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `11.5` | 점프 배수 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `30` | 중력 |
| &nbsp;&nbsp;`player.bounce` | 숫자 | `20` | 튕기는 힘 |
| `sections` | 묶음 (12개 항목) |  | 구간 종류(이름) |
| &nbsp;&nbsp;`sections.<이름>` | 이름별 12개 | `steps, vanish, killfloor, movers, spinner, truss…` | 이름마다 같은 모양의 값 |
| `count` | 묶음 (3개 항목) |  | 개수 |
| &nbsp;&nbsp;`count.start` | 숫자 | `5` | ·max 구간 수 |
| &nbsp;&nbsp;`count.step` | 숫자 | `1` | 한 번에 늘어나는 값 |
| &nbsp;&nbsp;`count.max` | 숫자 | `9` | 구간 수 |
| `time` | 숫자 | `360` | 시간(초) |
| `mods` | 묶음 목록 (5개) |  | 특별 규칙(확률 p) |
| &nbsp;&nbsp;`mods[].id` | 글 | `"lowg"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`mods[].name` | 글 | `"🪶 둥실 중력"` | 이름 |
| &nbsp;&nbsp;`mods[].desc` | 글 | `"높이 뛰어요"` | 설명 글 |
| &nbsp;&nbsp;`mods[].p` | 숫자 | `0.12` | 확률(0~1) |
| `shop` | 묶음 목록 (4개) |  | 가게 물건 목록 |
| &nbsp;&nbsp;`shop[].id` | 글 | `"spring"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`shop[].name` | 글 | `"🌸 스프링 신발"` | 이름 |
| &nbsp;&nbsp;`shop[].desc` | 글 | `"점프가 20% 높아져요"` | 설명 글 |
| &nbsp;&nbsp;`shop[].price` | 숫자 | `120` | 값(금화) |
| `reward` | 묶음 (3개 항목) |  | 보상 |
| &nbsp;&nbsp;`reward.finish` | 숫자 | `40` | 꼭대기에 오르면 금화 |
| &nbsp;&nbsp;`reward.perSection` | 숫자 | `6` | 구간 하나 오를 때마다 금화 |
| &nbsp;&nbsp;`reward.fast` | 숫자 | `20` | 빨리 오르면 보너스 |
| `colors` | 목록 (9개) | `["#ff8ab0", "#ffb84d", "#ffd93d", "#6bdc…` | 색 목록 |
| `bots` | 묶음 목록 (5개) |  | 컴퓨터 친구 설정 |
| &nbsp;&nbsp;`bots[].name` | 글 | `"토토"` | 이름 |
| &nbsp;&nbsp;`bots[].c` | 글 | `"#f4ecec"` | 색 |
| &nbsp;&nbsp;`bots[].ear` | 글 | `"long"` | 귀 모양 |
| `levels` | 묶음 목록 (3개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].id` | 글 | `"easy"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`levels[].name` | 글 | `"🐣 쉬움"` | 이름 |
| &nbsp;&nbsp;`levels[].desc` | 글 | `"넓은 발판 · 떨어지거나 젤리에 닿으면 바로 전 발판으로"` | 설명 글 |
| &nbsp;&nbsp;`levels[].wide` | 숫자 | `1.35` | 발판 넓이 배수 |
| &nbsp;&nbsp;`levels[].gap` | 숫자 | `0.95` | 발판 사이 배수 |
| &nbsp;&nbsp;`levels[].start` | 숫자 | `3` | ·max 구간 수 |
| &nbsp;&nbsp;`levels[].max` | 숫자 | `6` | 구간 수 |
| &nbsp;&nbsp;`levels[].spin` | 숫자 | `0.55` | 빙글 막대 빠르기 |
| &nbsp;&nbsp;`levels[].vanish` | 숫자 | `2.2` | 사라지기 전 시간 배수 |
| &nbsp;&nbsp;`levels[].blink` | 숫자 | `3.2` | 깜빡 주기(초) |
| &nbsp;&nbsp;`levels[].jump` | 숫자 | `1.08` | 점프 배수 |
| &nbsp;&nbsp;`levels[].coyote` | 숫자 | `0.25` | 발판 끝 여유(초) |
| &nbsp;&nbsp;`levels[].bot` | 숫자 | `0.75` | 친구 빠르기 |
| &nbsp;&nbsp;`levels[].safe` | 글 | `"last"` | last=바로 전 발판으로, sec=구간 처음으로, none=그대로 떨어짐 |
| &nbsp;&nbsp;`levels[].mods` | 목록 (1개) | `["lowg"]` | 특별 규칙(확률 p) |
| &nbsp;&nbsp;`levels[].push` | 숫자 | `0.55` | 밀어내는 길 힘 배수 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `64` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `400` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (7개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `9` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.38` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `4` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `16` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `-0.1` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.25` | 가장 높은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `230` | ＋/－ 버튼 위치(화면 위에서 px) |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.mode` | 글 | `"xray"` | xray 면 카메라를 당기지 않고 윤곽만 보여줘요 |

항목 63개 · 뜻이 적힌 항목 63개
