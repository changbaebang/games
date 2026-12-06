# 꼬마 탐정 방탈출 — 데이터 설명

`escape-room/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py escape-room` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

방탈출 설정. rooms 방 목록. 방마다 벽 4개(walls)에 물건(items)이 있고, 눌러서 살펴보기(zoom)·말(say)·가방에 넣기(take)·가방 물건 쓰기(need)·자물쇠(lock: code 숫자, color 색, arrow 화살표, shape 모양)를 해요. flag 로 진행을 기억하고, if/unless 로 보이거나 바뀌어요. hints 는 아직 안 한 일 순서대로 보여 주는 힌트.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `rooms` | 묶음 목록 (4개) |  | 방 목록 (차례대로 열려요) |
| &nbsp;&nbsp;`rooms[].id` | 글 | `"bedroom"` | 방 이름표 |
| &nbsp;&nbsp;`rooms[].name` | 글 | `"내 방"` | 방 이름 |
| &nbsp;&nbsp;`rooms[].color` | 글 | `"#ffe4ec"` | 벽 색 |
| &nbsp;&nbsp;`rooms[].floor` | 글 | `"#e8b88a"` | 바닥 색 |
| &nbsp;&nbsp;`rooms[].intro` | 글 | `"앗, 방문이 잠겼어요! 문에 붙은 쪽지를 읽어 볼까요?"` | 방에 들어갈 때 말 |
| &nbsp;&nbsp;`rooms[].outro` | 글 | `"딸깍! 문이 열렸어요. 다음은 부엌이에요!"` | 탈출했을 때 말 |
| &nbsp;&nbsp;`rooms[].walls` | 묶음 목록 (4개) |  | 벽 4개 (◀ ▶ 로 돌아봐요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].name` | 글 | `"문 쪽"` | 벽 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items` | 묶음 목록 (4개) |  | 벽에 있는 물건 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].id` | 글 | `"door"` | 물건 이름표 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].e` | 글 | `"🚪"` | 그림(이모지) 또는 글 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].x` | 숫자 | `50` | 가로 자리 (%) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].y` | 숫자 | `52` | 세로 자리 (%) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].s` | 숫자 | `34` | 크기 (화면 짧은 쪽의 %) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].label` | 글 | `"방문"` | 물건 이름 (아래에 작게) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].act` | 묶음 (3개 항목) |  | 눌렀을 때 할 일 (say 말, zoom 가까이 보기, take 가방에 넣기, need 가방 물건 쓰기+then/fail, lock 자물쇠+then, flag 깃발, exit 나가기, if 깃발이 있으면/else 없으면) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].walls[].items[].unless` | 글 | `"open"` | 이 깃발이 생기면 사라져요 |
| &nbsp;&nbsp;`rooms[].views` | 묶음 (4개 항목) |  | 가까이 본 화면 (이름표 → name 이름, bg 바탕색, items 물건) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rooms[].views.<이름>` | 이름별 4개 | `drawer, poster, under, basket` | 이름마다 같은 모양의 값 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].views.<이름>.name` | 글 | `"책상 서랍"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].views.<이름>.items` | 묶음 목록 (2개) |  | )이 있고 |
| &nbsp;&nbsp;`rooms[].items` | 묶음 (1개 항목) |  | 가방에 넣는 물건 (이름표 → 이름·그림·설명) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rooms[].items.flashlight` | 묶음 (3개 항목) |  | 가방 물건 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].items.flashlight.name` | 글 | `"손전등"` | 이름 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].items.flashlight.e` | 글 | `"🔦"` | 그림 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`rooms[].items.flashlight.desc` | 글 | `"깜깜한 곳을 비춰요"` | 설명 |
| &nbsp;&nbsp;`rooms[].hints` | 묶음 목록 (3개) |  | 힌트 (unless 깃발이 아직 없을 때 보여요) |
| &nbsp;&nbsp;&nbsp;&nbsp;`rooms[].hints[].unless` | 글 | `"got_flashlight"` | 이 깃발이 생기면 다음 힌트로 |
| &nbsp;&nbsp;&nbsp;&nbsp;`rooms[].hints[].t` | 글 | `"책상을 눌러 서랍을 열어 봐요."` | 힌트 글 |
| `colors` | 묶음 (5개 항목) |  | 색깔 자물쇠 색 (이름표 → 색) |
| &nbsp;&nbsp;`colors.red` | 글 | `"#ff4a4a"` | 색 |
| &nbsp;&nbsp;`colors.yellow` | 글 | `"#ffd23f"` | 색 |
| &nbsp;&nbsp;`colors.green` | 글 | `"#3ac85a"` | 색 |
| &nbsp;&nbsp;`colors.blue` | 글 | `"#3a7aff"` | 색 |
| &nbsp;&nbsp;`colors.purple` | 글 | `"#a85ae8"` | 색 |
| `shapes` | 묶음 (5개 항목) |  | 모양 자물쇠 모양 (이름표 → 그림) |
| &nbsp;&nbsp;`shapes.circle` | 글 | `"⚪"` | 모양 그림 |
| &nbsp;&nbsp;`shapes.triangle` | 글 | `"🔺"` | 모양 그림 |
| &nbsp;&nbsp;`shapes.square` | 글 | `"🟥"` | 모양 그림 |
| &nbsp;&nbsp;`shapes.star` | 글 | `"⭐"` | 모양 그림 |
| &nbsp;&nbsp;`shapes.heart` | 글 | `"❤️"` | 모양 그림 |
| `arrows` | 묶음 (4개 항목) |  | 화살표 자물쇠 (이름표 → 그림) |
| &nbsp;&nbsp;`arrows.up` | 글 | `"⬆️"` | 화살표 그림 |
| &nbsp;&nbsp;`arrows.down` | 글 | `"⬇️"` | 화살표 그림 |
| &nbsp;&nbsp;`arrows.left` | 글 | `"⬅️"` | 화살표 그림 |
| &nbsp;&nbsp;`arrows.right` | 글 | `"➡️"` | 화살표 그림 |

항목 47개 · 뜻이 적힌 항목 47개
