# 스포츠 한 판 — 데이터 설명

`sports-day/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py sports-day` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

스포츠 한 판 설정. bowling: frames 프레임 수, laneLen 레인 길이(m), minSpeed/maxSpeed 공 빠르기, hook 휘는 정도, pinMass/ballMass 무게. tennis: games 이기는 데 필요한 게임 수, ai.speed 상대 발 빠르기, ai.err 상대 실수 확률, ai.reach 상대 팔 길이, me.speed 내 발 빠르기, me.reach 내 팔 길이, faultAI 상대 서브 실수 확률.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `bowling` | 묶음 (7개 항목) |  | frames 프레임 수 |
| &nbsp;&nbsp;`bowling.frames` | 숫자 | `10` | 프레임 수 |
| &nbsp;&nbsp;`bowling.laneLen` | 숫자 | `18.3` | 레인 길이(m) |
| &nbsp;&nbsp;`bowling.minSpeed` | 숫자 | `5.5` | /maxSpeed 공 빠르기 |
| &nbsp;&nbsp;`bowling.maxSpeed` | 숫자 | `10` | 공 빠르기 |
| &nbsp;&nbsp;`bowling.hook` | 숫자 | `0.7` | 휘는 정도 |
| &nbsp;&nbsp;`bowling.pinMass` | 숫자 | `1.6` | /ballMass 무게 |
| &nbsp;&nbsp;`bowling.ballMass` | 숫자 | `7` | 무게 |
| `tennis` | 묶음 (4개 항목) |  | games 이기는 데 필요한 게임 수 |
| &nbsp;&nbsp;`tennis.games` | 숫자 | `3` | 이기는 데 필요한 게임 수 |
| &nbsp;&nbsp;`tennis.ai` | 묶음 (3개 항목) |  | 상대 발 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tennis.ai.speed` | 숫자 | `6` | 상대 발 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tennis.ai.err` | 숫자 | `0.1` | 상대 실수 확률 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tennis.ai.reach` | 숫자 | `1.25` | 상대 팔 길이 |
| &nbsp;&nbsp;`tennis.me` | 묶음 (2개 항목) |  | 내 발 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tennis.me.speed` | 숫자 | `6.5` | 상대 발 빠르기 |
| &nbsp;&nbsp;&nbsp;&nbsp;`tennis.me.reach` | 숫자 | `1.6` | 상대 팔 길이 |
| &nbsp;&nbsp;`tennis.faultAI` | 숫자 | `0.1` | 상대 서브 실수 확률 |
| `colors` | 묶음 (2개 항목) |  | 색 목록 |
| &nbsp;&nbsp;`colors.me` | 글 | `"#3a8ae0"` | 내 발 빠르기 |
| &nbsp;&nbsp;`colors.ai` | 글 | `"#e04a5a"` | 상대 발 빠르기 |

항목 21개 · 뜻이 적힌 항목 21개
