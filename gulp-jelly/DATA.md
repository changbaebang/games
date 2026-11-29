# 꿀꺽 젤리 — 데이터 설명

`gulp-jelly/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py gulp-jelly` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

꿀꺽 젤리 데이터. levels의 rows는 위에서부터 그린 맵. # 땅, = 땅 윗면, - 얇은 발판(아래에서 뚫고 올라감), * 별, P 시작, D 도착 문. 적: w 꼬마(능력 없음), f 불꽃이(불 능력), i 얼음이(얼음 능력), k 기사(칼 능력), b 새(날아다님), s 가시공(빨아들일 수 없음). player: speed 속도, jump 점프 힘, gravity 중력, flaps 공중에서 둥실 날 수 있는 횟수, hp 하트 수. abilities: 삼키면 얻는 능력.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `player` | 묶음 (7개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.speed` | 숫자 | `6` | 속도 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `12` | 점프 힘 |
| &nbsp;&nbsp;`player.gravity` | 숫자 | `32` | 중력 |
| &nbsp;&nbsp;`player.flaps` | 숫자 | `6` | 공중에서 둥실 날 수 있는 횟수 |
| &nbsp;&nbsp;`player.flap` | 숫자 | `6.5` | 날갯짓 힘 |
| &nbsp;&nbsp;`player.hp` | 숫자 | `6` | 하트 수 |
| &nbsp;&nbsp;`player.inhale` | 숫자 | `3.4` | 빨아들이는 거리 |
| `enemies` | 묶음 (6개 항목) |  | 적 목록 |
| &nbsp;&nbsp;`enemies.<이름>` | 이름별 6개 | `w, f, i, k, b, s` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`enemies.<이름>.name` | 글 | `"꼬마"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`enemies.<이름>.hp` | 숫자 | `1` | 하트 수 |
| &nbsp;&nbsp;&nbsp;&nbsp;`enemies.<이름>.speed` | 숫자 | `1.2` | 속도 |
| &nbsp;&nbsp;&nbsp;&nbsp;`enemies.<이름>.ability` | 없음 | `null` | 삼키면 얻는 능력 |
| &nbsp;&nbsp;&nbsp;&nbsp;`enemies.<이름>.color` | 글 | `"#ff9a6a"` | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`enemies.<이름>.fly` | 참/거짓 | `true` | 날기 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`enemies.<이름>.spiky` | 참/거짓 | `true` | 가시가 있어요(밟으면 다쳐요) |
| `abilities` | 묶음 (3개 항목) |  | 삼키면 얻는 능력 |
| &nbsp;&nbsp;`abilities.<이름>` | 이름별 3개 | `fire, ice, sword` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;`abilities.<이름>.name` | 글 | `"불꽃"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`abilities.<이름>.color` | 글 | `"#ff5a2a"` | 색 |
| &nbsp;&nbsp;&nbsp;&nbsp;`abilities.<이름>.dmg` | 숫자 | `1` | 피해 |
| &nbsp;&nbsp;&nbsp;&nbsp;`abilities.<이름>.range` | 숫자 | `2.6` | 닿는 거리 |
| `levels` | 묶음 목록 (3개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"구름 동산"` | 이름 |
| &nbsp;&nbsp;`levels[].sky` | 글 | `"#bfe6ff"` | 하늘 색 |
| &nbsp;&nbsp;`levels[].ground` | 글 | `"#8fd16a"` | 땅(색 또는 높이) |
| &nbsp;&nbsp;`levels[].rows` | 목록 (12개) | `["......................................…` | 위에서부터 그린 맵 |

항목 28개 · 뜻이 적힌 항목 28개
