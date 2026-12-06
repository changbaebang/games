# 딱딱 야구 — 데이터 설명

`home-run/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py home-run` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

딱딱 야구 설정. 경기(innings 회, 3아웃마다 공격·수비가 바뀌어요)와 홈런 더비(공 derby 개 중 홈런 많이)가 있어요. 칠 때는 공이 홈에 올 때 맞춰 치기! 던질 때는 공 종류와 자리를 골라요. 길이 단위는 미터.

3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `innings` | 숫자 | `3` | 경기 회 수 |
| `derby` | 숫자 | `10` | 홈런 더비 공 수 |
| `pitches` | 묶음 목록 (3개) |  | 공 종류 |
| &nbsp;&nbsp;`pitches[].id` | 글 | `"fast"` | 이름표 |
| &nbsp;&nbsp;`pitches[].name` | 글 | `"빠른 공"` | 이름 |
| &nbsp;&nbsp;`pitches[].e` | 글 | `"🔥"` | 아이콘 |
| &nbsp;&nbsp;`pitches[].time` | 숫자 | `0.95` | 홈까지 걸리는 초 (클수록 느려요) |
| &nbsp;&nbsp;`pitches[].bend` | 숫자 | `0` | 옆으로 휘는 정도 |
| &nbsp;&nbsp;`pitches[].drop` | 숫자 | `0` | 아래로 떨어지는 정도 |
| `window` | 묶음 (3개 항목) |  | 치기 타이밍 |
| &nbsp;&nbsp;`window.perfect` | 숫자 | `0.045` | 딱 맞는 범위 (초) |
| &nbsp;&nbsp;`window.good` | 숫자 | `0.09` | 잘 맞는 범위 (초) |
| &nbsp;&nbsp;`window.ok` | 숫자 | `0.15` | 맞기는 하는 범위 (초) |
| `fence` | 숫자 | `75` | 홈런 담장 거리 |
| `levels` | 묶음 목록 (3개) |  | 컴퓨터 친구 실력 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"🐣 쉬움"` | 이름 |
| &nbsp;&nbsp;`levels[].zone` | 숫자 | `0.85` | 컴퓨터 투수가 스트라이크를 던질 확률 |
| &nbsp;&nbsp;`levels[].swing` | 숫자 | `0.6` | 컴퓨터 타자가 스트라이크에 칠 확률 |
| &nbsp;&nbsp;`levels[].chase` | 숫자 | `0.35` | 컴퓨터 타자가 볼에 칠 확률 |
| &nbsp;&nbsp;`levels[].power` | 숫자 | `0.35` | 컴퓨터 타자 힘 (잘 맞힐 확률) |
| &nbsp;&nbsp;`levels[].guess` | 숫자 | `0.3` | 컴퓨터 타자가 공 종류를 맞힐 확률 |
| `modes` | 묶음 목록 (5개) |  | 놀이 방법 |
| &nbsp;&nbsp;`modes[].name` | 글 | `"⚾ 경기 · 컴퓨터 친구와 (쉬움)"` | 버튼 이름 |
| &nbsp;&nbsp;`modes[].kind` | 글 | `"game"` | game 경기, derby 홈런 더비 |
| &nbsp;&nbsp;`modes[].level` | 숫자 | `0` | 컴퓨터 친구 실력 번호 |
| &nbsp;&nbsp;`modes[].humans` | 숫자 | `1` | 홈런 더비 사람 수 (차례로) |
| `bot` | 묶음 (3개 항목) |  | 컴퓨터 친구 |
| &nbsp;&nbsp;`bot.name` | 글 | `"곰돌이"` | 이름 |
| &nbsp;&nbsp;`bot.e` | 글 | `"🐻"` | 이모지 |
| &nbsp;&nbsp;`bot.c` | 글 | `"#a8743a"` | 색 |
| `players` | 묶음 목록 (2개) |  | 사람 이름과 색 |
| &nbsp;&nbsp;`players[].name` | 글 | `"1번"` | 이름 |
| &nbsp;&nbsp;`players[].c` | 글 | `"#ff5a5a"` | 색 |
| `view3d` | 묶음 (3개 항목) |  | 3D 화면 설정 (docs/3D.md) |
| &nbsp;&nbsp;`view3d.fov` | 묶음 (2개 항목) |  | 시야각(도). land 가로 화면, port 세로 화면 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.land` | 숫자 | `50` | 가로 화면 시야각(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.fov.port` | 숫자 | `68` | 세로 화면 시야각(도) |
| &nbsp;&nbsp;`view3d.far` | 숫자 | `400` | 카메라가 그리는 가장 먼 거리 |
| &nbsp;&nbsp;`view3d.camera` | 묶음 (2개 항목) |  | 카메라 거리·높이각과 확대·축소 범위 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.dist` | 숫자 | `0` | 처음 카메라 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`view3d.camera.pitch` | 숫자 | `0` | 처음 카메라 높이각(라디안, 클수록 위에서 내려다봐요) |

항목 41개 · 뜻이 적힌 항목 41개
