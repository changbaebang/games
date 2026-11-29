# 블록 쌓기 — 데이터 설명

`block-craft/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py block-craft` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

블록 쌓기 설정. size 세계 크기 [가로, 높이, 세로], sea 물 높이, blocks 블록 종류(name 이름, c 기본 색, c2 무늬 색, top 윗면 색(풀 블록처럼), pat 무늬 noise/brick/plank/log/glass/wool/leaf, solid 부딪히는지, alpha 투명도), palette 아래 막대에 나오는 블록 번호 순서, player: 걷기 빠르기, 점프 힘, 날기 빠르기.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `size` | 목록 (3개) | `[40, 24, 40]` | 크기 |
| `sea` | 숫자 | `6` | 바다 높이 |
| `blocks` | 묶음 (16개 항목) |  | 블록 종류 목록 |
| &nbsp;&nbsp;`blocks.<이름>` | 이름별 16개 | `1, 2, 3, 4, 5, 6…` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.name` | 글 | `"잔디"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.c` | 글 | `"#7a5a3a"` | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.c2` | 글 | `"#6a4a2a"` | 무늬 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.top` | 글 | `"#5ac84a"` | 윗면 색(풀 블록처럼) |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.pat` | 글 | `"noise"` | 무늬 noise/brick/plank/log/glass/wool/leaf |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.alpha` | 숫자 | `0.35` | 투명도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.solid` | 참/거짓 | `false` | 부딪히는지 |
| &nbsp;&nbsp;&nbsp;&nbsp;`blocks.<이름>.glow` | 참/거짓 | `true` | 빛나는 블록 |
| `palette` | 목록 (16개) | `[1, 2, 3, 4, 5, 7, 8, 9, 6, 10, 11, 12, …` | 고를 수 있는 블록 |
| `player` | 묶음 (3개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.walk` | 숫자 | `4.6` | 걷는 빠르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `8.2` | 점프 힘 |
| &nbsp;&nbsp;`player.fly` | 숫자 | `7` | 날기 빠르기 |
| `view3d` | 묶음 (5개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `72` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `72` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.near` | 숫자 | `0.05` | 카메라가 그리는 가장 가까운 거리 |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `200` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.antialias` | 참/거짓 | `false` | 계단 현상 줄이기 (auto: 고해상도 휴대폰에서는 꺼요) |
| &nbsp;&nbsp;`view3d.pixelRatio` | 묶음 (2개 항목) |  | 화면 선명도 최대 배율 (mobile 휴대폰, desktop 컴퓨터) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.pixelRatio.mobile` | 숫자 | `2` | 휴대폰 선명도 최대 배율 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.pixelRatio.desktop` | 숫자 | `2` | 컴퓨터 선명도 최대 배율 |

항목 27개 · 뜻이 적힌 항목 27개
