# 게임 데이터(data.json) 설명

모든 게임은 바꾸기 쉬운 값(단계·난이도·문구·색·지도·3D 화면 설정)을 `게임폴더/data.json` 에 따로 두고, `game.js` 는 시작할 때 이 파일을 읽어요(`Arcade.boot(D => …)` 의 `D`). 값만 바꿀 때는 코드를 건드리지 않고 data.json 만 고치면 돼요.

## 설명 파일 `DATA.md`

게임마다 `DATA.md` 가 있어요. data.json 의 모든 항목을 표로 보여 줘요(항목 경로, 종류, 예시 값, 뜻).

```
python3 tools/datadoc.py            # 모든 게임의 DATA.md 를 다시 만들어요
python3 tools/datadoc.py sky-crew   # 한 게임만
```

DATA.md 는 손으로 고치지 않아요. 뜻은 아래 순서로 찾아요.

1. 그 게임 data.json 의 `_필드` — `{"경로": "뜻"}`. 경로에 `*` 를 쓰면 한 칸 아무 이름이에요(`"modes.*.playerHp"`). 목록 안 항목은 `stages[].name` 처럼 써요.
2. `tools/datadoc_terms.json` 의 전체 경로 (`"view3d.camera.dist"`)
3. data.json 의 `_설명`(또는 그 묶음 안 `_설명`)에서 그 이름 바로 뒤에 붙은 말 (`"… rules 규칙(초). vision 시야 거리 …"`)
4. `tools/datadoc_terms.json` 의 낱말 (`"speed": "빠르기"`)

### 값을 바꾸거나 더할 때

- 새 항목을 더하면 `_필드` 에 뜻을 적고 `python3 tools/datadoc.py 게임` 을 돌려요. 끝에 나오는 `뜻 없음` 이 0 인지 봐요.
- 여러 게임이 같이 쓰는 낱말이면 `tools/datadoc_terms.json` 에 더해요. 한 글자 이름(`a`, `q`, `v` 처럼 게임마다 뜻이 다른 것)은 공통 낱말에 넣지 말고 `_필드` 에 적어요.
- `_` 로 시작하는 항목(`_설명`, `_필드`)은 게임이 읽지 않아요. 3D 설정(`view3d`)도 `_설명` 을 건너뛰어요.
- `id` 처럼 저장 기록과 이어진 값은 바꾸면 그 기록이 사라질 수 있어요.
- `data.json` 은 `fetch` 로 읽어서 파일을 더블클릭해 열면 안 열려요. `python3 -m http.server 8000` 으로 띄워서 확인해요.

## 학습 게임 공통 항목

학습 게임은 `common/learn.js` 틀을 같이 써서 아래 항목이 같아요.

| 항목 | 뜻 |
|---|---|
| `questionsPerStage` | 한 단계에서 푸는 문제 수 |
| `starThresholds` | 별 1·2·3개 기준 (맞힌 수) |
| `praise` | 맞혔을 때 칭찬 말 (무작위) |
| `endTitles` | 결과 화면 제목 (별 수에 따라) |
| `stages[]` | 단계 목록. `name` 이름, `sub` 작은 설명, `grade` 학년 표시, `challenge: true` 면 '도전' 표시, `kinds[]` 그 단계에서 섞여 나오는 문제 종류 |
| `stories[]` | 문장제 틀. `{a}`, `{b}` 같은 자리에 수가 들어가요 |
| `colors` | 그림 색 |

## 3D 게임

3D 게임의 `view3d` 는 [3D 공통 설명](3D.md#datajson-의-view3d)에 있어요.

## 게임별 설명 파일

| 게임 | 종류 | 설명 파일 |
|---|---|---|
| 도토리 대모험 | 놀이 | [`acorn-quest/DATA.md`](../acorn-quest/DATA.md) |
| 셈셈 로켓 | 학습 | [`add-sub-rocket/DATA.md`](../add-sub-rocket/DATA.md) |
| 각도 탐정 | 학습 | [`angle-detective/DATA.md`](../angle-detective/DATA.md) |
| 넓이 농장 | 학습 | [`area-farm/DATA.md`](../area-farm/DATA.md) |
| 통 굴리기 탑 | 놀이 | [`barrel-tower/DATA.md`](../barrel-tower/DATA.md) |
| 박자 점프 | 놀이 | [`beat-jump/DATA.md`](../beat-jump/DATA.md) |
| 큰 수 은행 | 학습 | [`big-number-bank/DATA.md`](../big-number-bank/DATA.md) |
| 블록 쌓기 | 3D | [`block-craft/DATA.md`](../block-craft/DATA.md) |
| 블록 헌터 | 3D | [`block-hunter/DATA.md`](../block-hunter/DATA.md) |
| 폭탄 미로 | 놀이 | [`bomb-maze/DATA.md`](../bomb-maze/DATA.md) |
| 컴퍼스 공방 | 학습 | [`circle-studio/DATA.md`](../circle-studio/DATA.md) |
| 동전 가게 | 학습 | [`coin-shop/DATA.md`](../coin-shop/DATA.md) |
| 데이터 탐정단 | 학습 | [`data-detective/DATA.md`](../data-detective/DATA.md) |
| 파고파고 고릴라 | 3D | [`dig-kong/DATA.md`](../dig-kong/DATA.md) |
| 공룡 진화 | 3D | [`dino-grow/DATA.md`](../dino-grow/DATA.md) |
| 자연재해 살아남기 | 3D | [`disaster-survival/DATA.md`](../disaster-survival/DATA.md) |
| 나눗셈 사탕 | 학습 | [`division-candy/DATA.md`](../division-candy/DATA.md) |
| 100개의 문 | 놀이 | [`door-100/DATA.md`](../door-100/DATA.md) |
| 계란 훔치기 | 놀이 | [`egg-steal/DATA.md`](../egg-steal/DATA.md) |
| 약수 배수 정원 | 학습 | [`factor-garden/DATA.md`](../factor-garden/DATA.md) |
| 숲속 99밤 | 놀이 | [`forest-99/DATA.md`](../forest-99/DATA.md) |
| 분수 빵집 | 학습 | [`fraction-bakery/DATA.md`](../fraction-bakery/DATA.md) |
| 분수 주스 가게 | 학습 | [`fraction-juice/DATA.md`](../fraction-juice/DATA.md) |
| 분수 피자 | 학습 | [`fraction-pizza/DATA.md`](../fraction-pizza/DATA.md) |
| 과일 쓱싹 | 놀이 | [`fruit-slice/DATA.md`](../fruit-slice/DATA.md) |
| 보석 대작전 | 놀이 | [`gem-brawl/DATA.md`](../gem-brawl/DATA.md) |
| 유령 미로 | 놀이 | [`ghost-maze/DATA.md`](../ghost-maze/DATA.md) |
| 빛지렁이 | 놀이 | [`glow-worm/DATA.md`](../glow-worm/DATA.md) |
| 그래프 마을 | 학습 | [`graph-town/DATA.md`](../graph-town/DATA.md) |
| 구구단 풍선 | 학습 | [`gugudan-balloon/DATA.md`](../gugudan-balloon/DATA.md) |
| 꿀꺽 젤리 | 놀이 | [`gulp-jelly/DATA.md`](../gulp-jelly/DATA.md) |
| 한자 서당 | 학습 | [`hanja-seodang/DATA.md`](../hanja-seodang/DATA.md) |
| 폴짝 건너기 | 3D | [`hop-road/DATA.md`](../hop-road/DATA.md) |
| 잉크 땅따먹기 | 놀이 | [`ink-turf/DATA.md`](../ink-turf/DATA.md) |
| 아이템 카트 | 3D | [`item-kart/DATA.md`](../item-kart/DATA.md) |
| 키보드 달리기 탈출 | 3D | [`key-escape/DATA.md`](../key-escape/DATA.md) |
| 흑백 저택 탈출 | 놀이 | [`mono-escape/DATA.md`](../mono-escape/DATA.md) |
| 몬스터 친구들 | 놀이 | [`monster-pals/DATA.md`](../monster-pals/DATA.md) |
| 곱셈 공장 | 학습 | [`multiply-factory/DATA.md`](../multiply-factory/DATA.md) |
| 곱셈 텃밭 | 학습 | [`multiply-garden/DATA.md`](../multiply-garden/DATA.md) |
| 나이트 러시 | 3D | [`night-rush/DATA.md`](../night-rush/DATA.md) |
| 계산 순서 블록 | 학습 | [`order-blocks/DATA.md`](../order-blocks/DATA.md) |
| 파티 보드게임 | 놀이 | [`party-board/DATA.md`](../party-board/DATA.md) |
| 규칙 기차 | 학습 | [`pattern-train/DATA.md`](../pattern-train/DATA.md) |
| 파닉스 팝 | 학습 | [`phonics-pop/DATA.md`](../phonics-pop/DATA.md) |
| 선과 각 놀이터 | 학습 | [`plane-shapes/DATA.md`](../plane-shapes/DATA.md) |
| 장난꾸러기를 찾아라 | 3D | [`prank-mystery/DATA.md`](../prank-mystery/DATA.md) |
| 솜뭉치 날리기 | 놀이 | [`puff-sling/DATA.md`](../puff-sling/DATA.md) |
| 철길 질주 | 3D | [`rail-dash/DATA.md`](../rail-dash/DATA.md) |
| 어림 놀이공원 | 학습 | [`range-park/DATA.md`](../range-park/DATA.md) |
| 과학 탐험대 | 학습 | [`science-lab/DATA.md`](../science-lab/DATA.md) |
| 도형 분류소 | 학습 | [`shape-sorter/DATA.md`](../shape-sorter/DATA.md) |
| 비행선 장난꾸러기 | 3D | [`sky-crew/DATA.md`](../sky-crew/DATA.md) |
| 하늘 점프맵 | 3D | [`sky-obby/DATA.md`](../sky-obby/DATA.md) |
| 입체 공방 | 학습 | [`solid-lab/DATA.md`](../solid-lab/DATA.md) |
| 팽이 대전 회오리 | 놀이 | [`spin-arena/DATA.md`](../spin-arena/DATA.md) |
| 스포츠 한 판 | 놀이 | [`sports-day/DATA.md`](../sports-day/DATA.md) |
| 별빛 대난투 | 놀이 | [`star-brawl/DATA.md`](../star-brawl/DATA.md) |
| 대칭 데칼코마니 | 학습 | [`symmetry-studio/DATA.md`](../symmetry-studio/DATA.md) |
| 똑딱 시계 | 학습 | [`tick-clock/DATA.md`](../tick-clock/DATA.md) |
| 꼭대기 탑 | 3D | [`top-tower/DATA.md`](../top-tower/DATA.md) |
| 쓰나미 탈출 말랑이 | 3D | [`tsunami-run/DATA.md`](../tsunami-run/DATA.md) |
| 단위 탐험대 | 학습 | [`unit-quest/DATA.md`](../unit-quest/DATA.md) |
