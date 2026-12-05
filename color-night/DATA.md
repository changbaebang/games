# 알록달록 밤친구들 — 데이터 설명

`color-night/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py color-night` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

알록달록 밤친구들 설정. 세 장(chapters)마다 지도(maps)와 밤(nights)이 있어요. 밤마다 물건(item)을 count 개 모으면 아침이 와요. friends 는 밤친구들(움직이는 방식 kind, 빠르기 speed, 보는 거리 sight). player 내 움직임(walk 걷기, run 달리기는 소리가 커요, sneak 살금, box 상자 속 빠르기, hearts 한 밤의 하트 수). noise 달릴 때·걸을 때·살금일 때 소리 거리. hint 이 초가 지나면 남은 물건에 화살표가 생겨요.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `cell` | 숫자 | `2` | 한 칸 크기 |
| `wallH` | 숫자 | `2.4` | 벽 높이 |
| `notice` | 숫자 | `0.6` | 친구가 나를 처음 봤을 때 "!" 하고 멈칫하는 초 (그동안 도망가거나 숨을 수 있어요) |
| `hint` | 숫자 | `50` | 이 초가 지나면 남은 물건 쪽에 화살표가 보여요 |
| `catchR` | 숫자 | `1.1` | 이 거리 안으로 오면 잡혀요 |
| `stompR` | 숫자 | `22` | 쿵쿵이 소리가 퍼지는 거리 |
| `flyCarry` | 숫자 | `6` | 펄럭이가 둥지에 내려놓고 기다리는 초 |
| `player` | 묶음 (5개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.walk` | 숫자 | `5.2` | 걷는 빠르기 |
| &nbsp;&nbsp;`player.run` | 숫자 | `7.2` | 달리는 빠르기 (소리가 커요) |
| &nbsp;&nbsp;`player.sneak` | 숫자 | `2.6` | 살금 빠르기 (소리가 작아요) |
| &nbsp;&nbsp;`player.box` | 숫자 | `2.2` | 상자 속 빠르기 |
| &nbsp;&nbsp;`player.hearts` | 숫자 | `3` | 한 밤에 들킬 수 있는 횟수 |
| `noise` | 묶음 (3개 항목) |  | 달릴 때·걸을 때·살금일 때 소리 거리 |
| &nbsp;&nbsp;`noise.run` | 숫자 | `11` | 달릴 때 소리가 들리는 거리 |
| &nbsp;&nbsp;`noise.walk` | 숫자 | `6` | 걸을 때 소리 거리 |
| &nbsp;&nbsp;`noise.sneak` | 숫자 | `1.6` | 살금일 때 소리 거리 |
| `maps` | 묶음 (3개 항목) |  | 지도 목록 (lab 연구소, park 놀이공원, school 학교) |
| &nbsp;&nbsp;`maps.<이름>` | 이름별 3개 | `lab, park, school` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.name` | 글 | `"장난감 연구소"` | 지도 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.grid` | 목록 (26개) | `["##################################", "…` | 지도 칸 (# 벽, . 바닥, f 상자 더미) |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.rooms` | 묶음 목록 (9개) |  | 방 이름과 칸 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.rooms[].id` | 글 | `"A1"` | 방 자리 이름표 (A1~C3) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.rooms[].name` | 글 | `"블록 창고"` | 방 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.rooms[].r0` | 숫자 | `1` | 방 맨 위 행 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.rooms[].c0` | 숫자 | `1` | 방 맨 왼쪽 열 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.rooms[].r1` | 숫자 | `6` | 방 맨 아래 행 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.rooms[].c1` | 숫자 | `8` | 방 맨 오른쪽 열 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.start` | 목록 (2개) | `[3, 16]` | 시작 칸 [행, 열] |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.vents` | 목록 (6개) | `[[2, 7], [13, 3], [11, 20], [20, 31], [2…` | 환풍구 칸 [행, 열] |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.exit` | 목록 (2개) | `[24, 30]` | 탈출 문 칸 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.track` | 목록 (8개) | `["A1", "B1", "C1", "C2", "C3", "B3", "A3…` | 쌩쌩이가 도는 방 순서 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.bg` | 글 | `"#2a2850"` | 하늘색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.floor` | 글 | `"#d8d0f0"` | 바닥색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.wall` | 글 | `"#8a80c0"` | 벽색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.castles` | 목록 (4개) | `[[12, 28], [13, 29], [11, 31], [14, 26]]` | 통통 성 칸 (펄럭이에게 잡혔을 때 그 위에서 점프하면 빠져나와요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`maps.<이름>.nest` | 목록 (2개) | `[20, 30]` | 펄럭이 둥지 칸 |
| `items` | 묶음 (11개 항목) |  | 모을 물건 목록 |
| &nbsp;&nbsp;`items.<이름>` | 이름별 11개 | `block, snack, fuse, battery, key, bulb…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.<이름>.name` | 글 | `"블록"` | 물건 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.<이름>.e` | 글 | `"🧱"` | 이모지 |
| &nbsp;&nbsp;&nbsp;&nbsp;`items.<이름>.c` | 글 | `"#ff8a5a"` | 색 |
| `friends` | 묶음 (7개 항목) |  | 밤친구 목록 (이름표 → 설정) |
| &nbsp;&nbsp;`friends.<이름>` | 이름별 7개 | `mungsil, deodeum, ssaeng, ssok, peolleok, banjjak…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.name` | 글 | `"뭉실이"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.kind` | 글 | `"chase"` | 움직이는 방식 (chase 보면 쫓아와요, ear 소리를 듣고 와요, track 정해진 길을 달려요, vent 환풍구에 숨어요, fly 잡아서 둥지로 날아가요, watch 움직이는 상자도 알아채요, stomp 쿵 울려 다른 친구를 불러요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.speed` | 숫자 | `3.4` | 걷는 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.chase` | 숫자 | `6.2` | 쫓을 때 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.sight` | 숫자 | `11` | 보는 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.c` | 글 | `"#7ae8c8"` | 몸 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.c2` | 글 | `"#ffffff"` | 무늬 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`friends.<이름>.say` | 글 | `"마시멜로 덩치. 보이면 쫓아와요. 상자에 숨으면 못 찾아요."` | 설명 |
| `chapters` | 묶음 목록 (3개) |  | 세 장 목록 (장마다 지도 하나, 밤 여러 개) |
| &nbsp;&nbsp;`chapters[].id` | 글 | `"c1"` | 장 이름표 |
| &nbsp;&nbsp;`chapters[].name` | 글 | `"1장 · 장난감 연구소"` | 장 이름 |
| &nbsp;&nbsp;`chapters[].map` | 글 | `"lab"` | 이 장의 지도 |
| &nbsp;&nbsp;`chapters[].nights` | 묶음 목록 (5개) |  | 이 장의 밤들 (차례대로 열려요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chapters[].nights[].name` | 글 | `"첫째 밤"` | 밤 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chapters[].nights[].item` | 글 | `"block"` | 모을 물건 (items 의 이름) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chapters[].nights[].count` | 숫자 | `20` | 모을 개수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chapters[].nights[].friends` | 목록 (1개) | `["mungsil"]` | 이 밤에 나오는 친구 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chapters[].nights[].say` | 글 | `"얘들아, 흩어진 블록 20개를 모아 줘! 뭉실이를 조심해."` | 라디오 박사가 하는 말 |
| &nbsp;&nbsp;&nbsp;&nbsp;`chapters[].nights[].deliver` | 글 | `"과자 부엌"` | 물건을 들고 가서 넣는 방 이름 (없으면 줍기만) |
| &nbsp;&nbsp;&nbsp;&nbsp;`chapters[].nights[].escape` | 참/거짓 | `true` | 마지막 밤: 열쇠를 모아 출구로 탈출 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `58` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `72` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `300` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (5개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `15` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `1.08` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `8` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `26` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomTop` | 숫자 | `64` | ＋/－ 버튼 위치(화면 위에서 px) |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.mode` | 글 | `"xray"` | xray 면 카메라를 당기지 않고 윤곽만 보여줘요 |

항목 77개 · 뜻이 적힌 항목 77개
