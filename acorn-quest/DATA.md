# 도토리 대모험 — 데이터 설명

`acorn-quest/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py acorn-quest` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

도토리 대모험 설정. levels: 스테이지 지도(한 칸 = 글자 하나). # 땅, B 벽돌, ? 코인 상자, M 아이템 상자(작으면 황금 도토리, 크면 불씨 열매), X 단단한 블록, = 구름 발판, p 굴뚝 관, c 코인, e 애벌레, s 달팽이(밟으면 껍데기, 차면 미끄러져요), b 벌, @ 출발, F 깃발, C 성. time 제한 시간. player: 걷기/달리기 빠르기, 점프 힘, 중력. lives 목숨.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `player` | 묶음 (6개 항목) |  | 내 캐릭터 설정 |
| &nbsp;&nbsp;`player.walk` | 숫자 | `6.5` | 걷는 빠르기 |
| &nbsp;&nbsp;`player.run` | 숫자 | `9` | 달리는 빠르기 |
| &nbsp;&nbsp;`player.jump` | 숫자 | `21` | 점프 힘 |
| &nbsp;&nbsp;`player.gravUp` | 숫자 | `46` | 올라갈 때 중력 |
| &nbsp;&nbsp;`player.grav` | 숫자 | `95` | 내려올 때 중력 |
| &nbsp;&nbsp;`player.fall` | 숫자 | `22` | 최대 낙하 속도 |
| `lives` | 숫자 | `3` | 목숨 수 |
| `levels` | 묶음 목록 (3개) |  | 단계 목록 |
| &nbsp;&nbsp;`levels[].name` | 글 | `"1. 도토리 들판"` | 이름 |
| &nbsp;&nbsp;`levels[].theme` | 글 | `"field"` | 색 묶음 |
| &nbsp;&nbsp;`levels[].time` | 숫자 | `300` | 제한 시간 |
| &nbsp;&nbsp;`levels[].map` | 목록 (15개) | `["......................................…` | 지도 |

항목 13개 · 뜻이 적힌 항목 13개
