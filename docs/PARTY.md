# 돌아가며 하는 보드게임 공통 틀 (common/party.js)

통통 뽁이 다음부터 만든 보드게임(하품 하마, 흔들 탑 빼기, 펭귄 얼음 톡톡)은 사람 수 고르기, 컴퓨터 친구, 차례, 기기 넘기기, 점수, 결과 화면을 `common/party.js` 와 `common/party.css` 하나로 같이 써요. 고칠 때 이 두 파일만 고치면 모든 보드게임에 들어가요.

## 넣는 법

```html
<script src="../common/arcade.js"></script>
<script src="../common/party.js"></script>
<link rel="stylesheet" href="../common/party.css">
<link rel="stylesheet" href="style.css">  <!-- 여기서 --pt-ac 같은 색만 바꿔요 -->
```

```js
const PT = Party(D, {
  key: 'hippoTeeth',          // localStorage 이름 앞부분 (규칙·판 수 기억)
  recKey: 'hippoRounds',      // 게임 목록 카드에 보이는 기록 이름 (Arcade.record)
  myTurn: '내 차례! …',        // 혼자 할 때 안내
  theirTurn: n => n + ' 차례!',// 여럿이 할 때 안내
  onRound() {},  // 새 판 깔기
  onBot(p) {},   // 컴퓨터 친구 차례 시작: 게임이 생각 시간을 두고 직접 수를 둬요
  onHuman(p) {}, // 사람 차례 시작 (선택)
  onTitle() {},  // 처음 화면으로 돌아갈 때
  endTitle: (p, rule) => '…', // 결과 제목 (선택)
  noPass: true,  // 숨길 카드가 없으면 "기기를 넘겨 주세요" 화면 없이 바로 (선택)
});
```

| 쓰는 것 | 하는 일 |
|---|---|
| `PT.canAct()` | 지금 사람이 눌러도 되는지 (컴퓨터 차례·기기 넘기기 중이면 false) |
| `PT.next()` | 다음 사람 차례 |
| `PT.finish(i, ms)` | i번 사람이 "걸렸어요". 규칙이 lose 면 나머지가 ⭐1, win 이면 i 가 ⭐1. ms 뒤 결과 화면 |
| `PT.win(i, ms, 글)` | i번이 이겼어요 (윷놀이·카드처럼 먼저 끝내는 게임). 이긴 사람이 ⭐1, 다음 판은 그다음 사람부터 |
| `PT.say(t)` · `PT.left(t)` · `PT.big(t, 색)` | 위 안내 · 아래 글 · 가운데 큰 글 |
| `PT.cur()` · `PT.ps` · `PT.turn` · `PT.state` | 지금 사람 · 사람 목록 · 차례 번호 · 상태(title, play, pass, over) |

## data.json 에서 읽는 것

`title`, `intro`, `modes[{name, humans, bots}]`, `players[{name, c}]`, `bots[{name, c, e}]`, `rules{lose, win}` (rules 가 없으면 규칙 버튼이 숨어요).

여럿이 한 기기로 할 때는 사람 차례가 바뀔 때마다 "기기를 넘겨 주세요" 화면이 떠요.
