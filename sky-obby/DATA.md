# 하늘 점프맵 — 데이터 설명

`sky-obby/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py sky-obby` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

하늘 점프맵 데이터. stages는 단계 목록이고 각 단계의 sections가 차례로 이어져 코스가 된다. 구간 종류: steps(계단, n개), gap(틈 점프, n개, gap 틈 길이), narrow(좁은 다리, n개), move(옆으로 움직이는 발판), lift(위아래로 움직이는 발판), vanish(밟으면 사라지는 발판), lava(용암 바닥 위 징검다리), bars(바닥을 가로지르는 용암 막대 넘기), spinner(돌아가는 용암 막대), bounce(트램펄린으로 높이 뛰기), tower(지그재그로 올라가기), check(체크포인트), goal(도착). player: speed 속도, jump 점프 힘, gravity 중력. 점프로 넘을 수 있는 틈은 약 4.5칸, 높이는 약 2칸.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `player` | 묶음 (4개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `7` | 속도 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `11.5` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `30` | 중력 |
| &nbsp;&nbsp;`player.bounce` | 숫자 | `21` | 트램펄린으로 높이 뛰기 |
| `colors` | 목록 (8개) | `["#ff6b6b", "#ffb84d", "#ffd93d", "#6bdc…` | 색 목록 |
| `stages` | 묶음 목록 (10개) |  | 단계 목록 (위에서부터 1단계) |
| &nbsp;&nbsp;`stages[].name` | 글 | `"첫걸음 언덕"` | 이름 |
| &nbsp;&nbsp;`stages[].sky` | 글 | `"#9fd8ff"` | 하늘 색 |
| &nbsp;&nbsp;`stages[].sections` | 목록 (6개) | `[["start"], ["steps", 5], ["check"], ["g…` | 가 차례로 이어져 코스가 된다 |
| `view3d` | 묶음 (4개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `62` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `75` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `400` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (6개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `10` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0.45` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMin` | 숫자 | `6` | 가장 가까이 확대할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.distMax` | 숫자 | `18` | 가장 멀리 축소할 때 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMin` | 숫자 | `0.1` | 화면을 끌어 내릴 수 있는 가장 낮은 높이각 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitchMax` | 숫자 | `1.2` | 가장 높은 높이각 |
| &nbsp;&nbsp;`view3d.occlusion` | 묶음 (1개 항목) |  | 벽 가림 처리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.occlusion.min` | 숫자 | `2` | 벽 때문에 카메라를 당길 때 가장 가까운 거리 |

항목 24개 · 뜻이 적힌 항목 24개
