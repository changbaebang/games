# 보석 대작전 — 데이터 설명

`gem-brawl/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py gem-brawl` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

보석 대작전 데이터. 3대3 보석 잡기: 가운데 광산에서 나오는 보석을 우리 팀이 goal개 모은 채 holdTime초 버티면 이겨요. 쓰러지면 들고 있던 보석을 떨어뜨려요. brawlers: hp 체력, speed 속도(칸/초), attack 일반 공격(kind: spread 여러 발, shot 한 발, lob 벽 넘어 던지기, swing 근접), range 사거리(칸), dmg 한 발 피해, ammo 탄 수, reload 탄 하나 차는 시간(초), superHits 필살기 충전에 필요한 명중 수. unlock은 필요한 트로피. maps: # 벽, B 풀숲(숨기), ~ 물(못 지나가지만 총알은 지나감), G 보석 광산, 1 우리 팀 출발, 2 상대 팀 출발.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `match` | 묶음 (7개 항목) |  | 한 판 설정 |
| &nbsp;&nbsp;`match.goal` | 숫자 | `10` | 개 모은 채 holdTime초 버티면 이겨요 |
| &nbsp;&nbsp;`match.holdTime` | 숫자 | `15` | 초 버티면 이겨요 |
| &nbsp;&nbsp;`match.gemEvery` | 숫자 | `6` | 보석 나오는 간격(초) |
| &nbsp;&nbsp;`match.time` | 숫자 | `150` | 시간(초) |
| &nbsp;&nbsp;`match.respawn` | 숫자 | `3` | 다시 나타나기까지 시간(초) |
| &nbsp;&nbsp;`match.trophyWin` | 숫자 | `8` | 이기면 트로피 |
| &nbsp;&nbsp;`match.trophyLose` | 숫자 | `4` | 지면 줄어드는 트로피 |
| `brawlers` | 묶음 목록 (4개) |  | hp 체력 |
| &nbsp;&nbsp;`brawlers[].id` | 글 | `"fire"` | 구별하는 이름(바꾸면 저장 기록이 이어지지 않아요) |
| &nbsp;&nbsp;`brawlers[].name` | 글 | `"불꽃이"` | 이름 |
| &nbsp;&nbsp;`brawlers[].color` | 글 | `"#ff6a3a"` | 색 |
| &nbsp;&nbsp;`brawlers[].hp` | 숫자 | `3600` | 체력 |
| &nbsp;&nbsp;`brawlers[].speed` | 숫자 | `3.3` | 속도(칸/초) |
| &nbsp;&nbsp;`brawlers[].unlock` | 숫자 | `0` | 필요한 트로피 |
| &nbsp;&nbsp;`brawlers[].attack` | 묶음 (8개 항목) |  | 일반 공격(kind: spread 여러 발, shot 한 발, lob 벽 넘어 던지기, swing 근접) |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.kind` | 글 | `"spread"` | spread 여러 발 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.count` | 숫자 | `5` | 개수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.angle` | 숫자 | `32` | 각도(도) |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.range` | 숫자 | `4.2` | 사거리(칸) |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.dmg` | 숫자 | `300` | 한 발 피해 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.speed` | 숫자 | `14` | 속도(칸/초) |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.ammo` | 숫자 | `3` | 탄 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].attack.reload` | 숫자 | `1.5` | 탄 하나 차는 시간(초) |
| &nbsp;&nbsp;`brawlers[].super` | 묶음 (4개 항목) |  | 필살기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].super.kind` | 글 | `"dash"` | spread 여러 발 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].super.name` | 글 | `"불꽃 돌진"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].super.dist` | 숫자 | `4.5` | 거리 |
| &nbsp;&nbsp;&nbsp;&nbsp;`brawlers[].super.dmg` | 숫자 | `900` | 한 발 피해 |
| &nbsp;&nbsp;`brawlers[].superHits` | 숫자 | `6` | 필살기 충전에 필요한 명중 수 |
| `maps` | 묶음 목록 (3개) |  | 지도 목록 |
| &nbsp;&nbsp;`maps[].name` | 글 | `"풀숲 광장"` | 이름 |
| &nbsp;&nbsp;`maps[].rows` | 목록 (21개) | `["....2..2..2....", "..###.....###..", "…` | 줄(행) 수 또는 지도 줄 |
| `botNames` | 목록 (8개) | `["번개", "콩떡", "별이", "구름", "망고", "초코", "두부…` | 컴퓨터 친구 이름 |

항목 34개 · 뜻이 적힌 항목 34개
