# 파고파고 고릴라 — 데이터 설명

`dig-kong/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py dig-kong` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

파고파고 고릴라(동굴 편). 땅속 동굴을 한 층씩 내려가요. world: 동굴 크기(x, 높이, z). levels: 층 이름, 색(1 이끼 바닥, 2 흙, 3 돌, 4 단단한 바위, 5 금광석, 6 바깥 바위(못 부숨), 7 수정 — 부수면 보석), fog 동굴 어둠 색, light 등불 색, gold 황금 바나나 수, need 아래층 문을 여는 데 필요한 수, gems 벽 속 보석 수, moles 두더지, bats 박쥐, rock 단단한 바위 비율, ore 금광맥 수, crystal 수정 무리 수. bananza: 변신 게이지(블록을 부술 때 차요)와 변신 시간. player: 빠르기·점프·하트·주먹 사거리·강펀치 모으는 시간.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `world` | 목록 (3개) | `[28, 18, 28]` | 세계 크기·설정 |
| `player` | 묶음 (6개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `5.2` | 빠르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `8.6` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `26` | 중력 |
| &nbsp;&nbsp;`player.hp` | 숫자 | `5` | 체력 |
| &nbsp;&nbsp;`player.punch` | 숫자 | `1.7` | 주먹 거리 |
| &nbsp;&nbsp;`player.charge` | 숫자 | `0.55` | 강펀치 모으는 시간(초) |
| `blocks` | 묶음 (7개 항목) |  | 블록 종류 목록 |
| &nbsp;&nbsp;`blocks.<이름>` | 이름별 7개 | `1, 2, 3, 4, 5, 6…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.name` | 글 | `"이끼 바닥"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.hp` | 숫자 | `1` | 체력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.coin` | 숫자 | `0` | 부수면 나오는 금화 |
| `levels` | 묶음 목록 (4개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"바나나 뿌리 동굴"` | 이름 |
| &nbsp;&nbsp;`levels[].colors` | 묶음 (7개 항목) |  | 색 목록 |
| &nbsp;&nbsp;&nbsp;&nbsp;`levels[].colors.<이름>` | 이름별 7개 | `1, 2, 3, 4, 5, 6…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;`levels[].fog` | 글 | `"#1a1410"` | 동굴 어둠 색 |
| &nbsp;&nbsp;`levels[].light` | 글 | `"#ffd8a0"` | 등불 색 |
| &nbsp;&nbsp;`levels[].gold` | 숫자 | `8` | 황금 바나나 수 |
| &nbsp;&nbsp;`levels[].need` | 숫자 | `5` | 아래층 문을 여는 데 필요한 수 |
| &nbsp;&nbsp;`levels[].gems` | 숫자 | `30` | 벽 속 보석 수 |
| &nbsp;&nbsp;`levels[].moles` | 숫자 | `6` | 두더지 |
| &nbsp;&nbsp;`levels[].bats` | 숫자 | `3` | 박쥐 |
| &nbsp;&nbsp;`levels[].rock` | 숫자 | `0.06` | 단단한 바위 비율 |
| &nbsp;&nbsp;`levels[].ore` | 숫자 | `6` | 금광맥 수 |
| &nbsp;&nbsp;`levels[].crystal` | 숫자 | `4` | 수정 무리 수 |
| `letters` | 목록 (4개) | `["보", "물", "찾", "기"]` | 글자 목록 |
| `barrel` | 묶음 (2개 항목) |  | 통 설정 |
| &nbsp;&nbsp;`barrel.speed` | 숫자 | `5.5` | 빠르기 |
| &nbsp;&nbsp;`barrel.every` | 숫자 | `2.6` | 몇 번마다(또는 몇 초마다) |
| `mole` | 묶음 (3개 항목) |  | 두더지 설정 |
| &nbsp;&nbsp;`mole.speed` | 숫자 | `2.2` | 빠르기 |
| &nbsp;&nbsp;`mole.hp` | 숫자 | `2` | 체력 |
| &nbsp;&nbsp;`mole.chase` | 숫자 | `7` | 쫓는 거리 |
| `bananza` | 묶음 (2개 항목) |  | 변신 게이지(블록을 부술 때 차요)와 변신 시간 |
| &nbsp;&nbsp;`bananza.need` | 숫자 | `60` | 아래층 문을 여는 데 필요한 수 |
| &nbsp;&nbsp;`bananza.time` | 숫자 | `12` | 시간(초) |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `64` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `78` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `120` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (6개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `6.5` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.42` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `5` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `16` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.15` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.3` | 가장 높은 높이각 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (2개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.min` | 숫자 | `1.3` | 벽 때문에 카메라를 당길 때 가장 가까운 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.pad` | 숫자 | `0.4` | 벽에서 띄우는 거리 |

항목 53개 · 뜻이 적힌 항목 53개
