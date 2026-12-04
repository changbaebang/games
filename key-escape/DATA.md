# 키보드 달리기 탈출 — 데이터 설명

`key-escape/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py key-escape` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

키보드 달리기 탈출 설정. 진짜 키보드 배열(layout)로 만든 거대한 키보드 섬을 밟으며 달려요. 키캡 하나 누를 때마다 스피드 +1. player 움직임(speed 처음 빠르기, vmax 최고 빠르기, speedK·speedS 스피드가 빠르기로 바뀌는 정도, jump 점프 힘, gravity 중력, slam 쾅 찍기 반지름). stages 구간 목록(need 필요한 스피드, boards 키보드 섬 수, gap 섬 사이 빈틈 비율, tread 러닝머신 초당 스피드, wins 승리 발판 트로피, feats 장애물 종류). layout 키보드 줄(글자와 너비). trails 꼬리빛, auras 오라, rebirth 다시 태어나기.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `player` | 묶음 (11개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `7` | 처음 빠르기 |
| &nbsp;&nbsp;`player.vmax` | 숫자 | `24` | 최고 빠르기 |
| &nbsp;&nbsp;`player.speedK` | 숫자 | `2.6` | 스피드가 빠르기로 바뀌는 세기 |
| &nbsp;&nbsp;`player.speedS` | 숫자 | `150` | 스피드 눈금(작을수록 빨리 빨라져요) |
| &nbsp;&nbsp;`player.jump` | 숫자 | `11.5` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `30` | 중력 |
| &nbsp;&nbsp;`player.stepLen` | 숫자 | `1.5` | 이만큼 달릴 때마다 스피드 +1 |
| &nbsp;&nbsp;`player.jumpCap` | 숫자 | `1.15` | 점프할 때 옆 빠르기 한도 (그 구간 필요 스피드 빠르기의 몇 배) |
| &nbsp;&nbsp;`player.slam` | 숫자 | `3.4` | 공중에서 점프를 한 번 더 누르면 쾅! 찍어서 둘레 키를 한꺼번에 눌러요 (반지름) |
| &nbsp;&nbsp;`player.slamBonus` | 숫자 | `1` | 쾅 찍을 때 눌린 키 하나당 더 받는 스피드 배율 |
| &nbsp;&nbsp;`player.unit` | 숫자 | `2.2` | 키 한 칸 크기 |
| `stages` | 묶음 목록 (10개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"초콜릿 자판"` | 이름 |
| &nbsp;&nbsp;`stages[].need` | 숫자 | `0` | 이 구간 문이 열리는 스피드 |
| &nbsp;&nbsp;`stages[].gap` | 숫자 | `0.45` | 섬 사이 빈틈 (그 구간 필요 스피드로 뛸 수 있는 거리에 곱해요) |
| &nbsp;&nbsp;`stages[].tread` | 숫자 | `3` | 안전지대 러닝머신이 1초에 주는 스피드 |
| &nbsp;&nbsp;`stages[].wins` | 숫자 | `1` | 승리 발판에서 받는 트로피 |
| &nbsp;&nbsp;`stages[].skip` | 숫자 | `0` | 트로피로 이 구간까지 건너뛰는 값 |
| &nbsp;&nbsp;`stages[].feats` | 목록 (0개) | `[]` | 장애물 (move 옆으로 움직이는 섬, vanish 밟으면 사라지는 숫자패드, small 작은 숫자패드 섬, bounce 엔터 키가 통통, dust 먼지 뭉치) |
| &nbsp;&nbsp;`stages[].key` | 글 | `"#7a4a2a"` | 키 색 |
| &nbsp;&nbsp;`stages[].top` | 글 | `"#ffe9c8"` | 글자 색 |
| &nbsp;&nbsp;`stages[].ground` | 글 | `"#c8946a"` | 안전지대 색 |
| &nbsp;&nbsp;`stages[].boards` | 숫자 | `3` | 이 구간의 키보드 섬 수 |
| `trails` | 묶음 목록 (7개) |  | 꼬리빛 |
| &nbsp;&nbsp;`trails[].id` | 글 | `"none"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`trails[].name` | 글 | `"꼬리빛 없음"` | 이름 |
| &nbsp;&nbsp;`trails[].mult` | 숫자 | `1` | 스피드 배율 (하나만 쓸 수 있어요) |
| &nbsp;&nbsp;`trails[].price` | 숫자 | `0` | 값(금화) |
| &nbsp;&nbsp;`trails[].c` | 글 | `"#ffffff"` | 색 |
| `auras` | 묶음 목록 (3개) |  | 오라 |
| &nbsp;&nbsp;`auras[].id` | 글 | `"spark"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`auras[].name` | 글 | `"✨ 반짝 오라"` | 이름 |
| &nbsp;&nbsp;`auras[].add` | 숫자 | `0.5` | 배율에 더해져요 (여러 개 모두 켜져요) |
| &nbsp;&nbsp;`auras[].price` | 숫자 | `25` | 값(금화) |
| `rebirth` | 묶음 (3개 항목) |  | 다시 태어나기 |
| &nbsp;&nbsp;`rebirth.need` | 숫자 | `3000` | 처음 다시 태어나기에 필요한 스피드 |
| &nbsp;&nbsp;`rebirth.grow` | 숫자 | `2.5` | 횟수마다 필요한 스피드가 몇 배씩 늘어요 |
| &nbsp;&nbsp;`rebirth.mult` | 숫자 | `1` | 한 번 할 때마다 늘어나는 배율 |
| `dust` | 묶음 (2개 항목) |  | 먼지 뭉치 (구간에 따라 키 위를 좌우로 굴러요) |
| &nbsp;&nbsp;`dust.speed` | 숫자 | `3` | 처음 빠르기 |
| &nbsp;&nbsp;`dust.push` | 숫자 | `14` | 먼지 뭉치에 닿으면 뒤로 밀리는 힘 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `64` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `80` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `600` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (7개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `9` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.42` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `5` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `16` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.05` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.25` | 가장 높은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.zoomButtons` | 참/거짓 | `false` | ＋/－ 버튼 보이기 |
| `layout` | 목록 (5개) | `[[["'", 1], ["1", 1], ["2", 1], ["3", 1]…` | 큰 키보드 줄 (위 줄부터). 각 키는 [글자, 너비(칸)] |
| `numpad` | 목록 (5개) | `[[["⇭", 1], ["/", 1], ["*", 1], ["-", 1]…` | 작은 숫자패드 줄 |
| `lobby` | 묶음 (1개 항목) |  | 로비 놀이터 (마구 밟기) |
| &nbsp;&nbsp;`lobby.boards` | 숫자 | `2` | 로비에 놓을 큰 키보드 수 |

항목 59개 · 뜻이 적힌 항목 59개
