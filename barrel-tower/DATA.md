# 통 굴리기 탑 — 데이터 설명

`barrel-tower/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py barrel-tower` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

통 굴리기 탑 데이터. 화면은 가로 28칸, 세로 32칸(아래로 갈수록 숫자가 커짐). girders: 철골 [x1, y1, x2, y2] (아래부터 차례로, 마지막은 꼭대기 친구가 있는 곳). ladders: [x, 아래 철골 번호, 위 철골 번호, 부서짐(1이면 끝까지 못 올라감)]. hammers: 망치 [x, 철골 번호]. gorilla: 고릴라가 서 있는 철골 번호와 x. friend: 구해야 할 친구 x. levels: 단계별 통이 나오는 간격(초)·통 속도·사다리로 굴러 내려올 확률·불꽃 수. player: speed 걷기, climb 사다리 오르기, jump 점프 힘, gravity 중력, fall 이 높이보다 더 떨어지면 다쳐요.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `player` | 묶음 (7개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `5.5` | 걷기 |
| &nbsp;&nbsp;`player.climb` | 숫자 | `4` | 사다리 오르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `11` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `30` | 중력 |
| &nbsp;&nbsp;`player.fall` | 숫자 | `4.2` | 이 높이보다 더 떨어지면 다쳐요 |
| &nbsp;&nbsp;`player.lives` | 숫자 | `4` | 목숨 수 |
| &nbsp;&nbsp;`player.hammerTime` | 숫자 | `8` | 망치 지속 시간(초) |
| `girders` | 목록 (7개) | `[[0, 31, 28, 30], [0, 25.4, 26, 26.4], […` | 철골 [x1, y1, x2, y2] (아래부터 차례로, 마지막은 꼭대기 친구가 있는 곳) |
| `ladders` | 목록 (11개) | `[[22, 0, 1, 0], [10, 0, 1, 1], [4, 1, 2,…` | [x, 아래 철골 번호, 위 철골 번호, 부서짐(1이면 끝까지 못 올라감)] |
| `hammers` | 목록 (2개) | `[[6, 1], [22, 3]]` | 망치 [x, 철골 번호] |
| `gorilla` | 묶음 (2개 항목) |  | 고릴라가 서 있는 철골 번호와 x |
| &nbsp;&nbsp;`gorilla.girder` | 숫자 | `5` | 고릴라가 서 있는 층 |
| &nbsp;&nbsp;`gorilla.x` | 숫자 | `3` | 가로 위치 |
| `friend` | 숫자 | `14` | 구해야 할 친구 x |
| `levels` | 묶음 목록 (4개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].barrelEvery` | 숫자 | `3.2` | 통 굴리는 간격(초) |
| &nbsp;&nbsp;`levels[].barrelSpeed` | 숫자 | `3.6` | 통 빠르기 |
| &nbsp;&nbsp;`levels[].ladderChance` | 숫자 | `0.2` | 통이 사다리로 내려갈 확률 |
| &nbsp;&nbsp;`levels[].fires` | 숫자 | `0` | 불꽃 수 |

항목 20개 · 뜻이 적힌 항목 20개
