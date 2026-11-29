# 폭탄 미로 — 데이터 설명

`bomb-maze/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.

> 이 파일은 `python3 tools/datadoc.py bomb-maze` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)

## 한눈에 보기

폭탄 미로 설정. size 판 크기(가로·세로, 홀수), soft 부서지는 상자 비율, fuse 폭탄 터지는 시간(초), flame 불꽃 유지 시간, speed 처음 빠르기(칸/초), items 상자 안 아이템 확률(bomb 폭탄 수+1, fire 불꽃 길이+1, speed 빨라짐), rounds 이겨야 하는 판 수, cpu 컴퓨터 실력(0~1), players 이름과 색.

## 항목

| 항목 | 종류 | 예시 | 뜻 |
|---|---|---|---|
| `size` | 목록 (2개) | `[15, 13]` | 크기 |
| `soft` | 숫자 | `0.72` | 부서지는 상자 비율 |
| `fuse` | 숫자 | `2.4` | 폭탄 터지는 시간(초) |
| `flame` | 숫자 | `0.55` | 불꽃 유지 시간 |
| `speed` | 숫자 | `3.6` | 빠르기 |
| `items` | 묶음 (3개 항목) |  | 아이템 목록 |
| &nbsp;&nbsp;`items.bomb` | 숫자 | `0.14` | 폭탄 수+1 |
| &nbsp;&nbsp;`items.fire` | 숫자 | `0.14` | 불꽃 길이+1 |
| &nbsp;&nbsp;`items.speed` | 숫자 | `0.08` | 처음 빠르기(칸/초) |
| `rounds` | 숫자 | `3` | 판 목록 |
| `cpu` | 숫자 | `0.7` | 컴퓨터 상대 |
| `time` | 숫자 | `120` | 시간(초) |
| `players` | 묶음 목록 (4개) |  | 참가자 |
| &nbsp;&nbsp;`players[].name` | 글 | `"나"` | 이름 |
| &nbsp;&nbsp;`players[].color` | 글 | `"#ffffff"` | 색 |
| &nbsp;&nbsp;`players[].band` | 글 | `"#3a8ae0"` | 머리띠 색 |

항목 16개 · 뜻이 적힌 항목 16개
