/* Party — 돌아가며 하는 보드게임 공통 틀 (사람 수 고르기·컴퓨터 친구·차례·기기 넘기기·점수·결과 화면).
 * 쓰는 법 (docs/PARTY.md):
 *   const PT = Party(D, { key:'hippo', recKey:'hippoRounds',
 *     onRound(){ 판 새로 깔기 }, onBot(p){ 컴퓨터 친구 차례: 생각한 뒤 직접 수를 두고 PT.next() 또는 PT.finish(i) },
 *     onTitle(){ 처음 화면으로 돌아갈 때 }, endTitle(p,rule){ 결과 제목 }, myTurn:'내 차례! …', theirTurn:n=>n+' 차례!' });
 *   noPass:true  여럿이 해도 "기기를 넘겨 주세요" 화면을 안 띄워요 (숨길 카드가 없는 게임)
 *   PT.win(i)  i번이 이겼어요 (먼저 끝내면 이기는 게임)
 *   PT.canAct()  사람이 지금 눌러도 되는지 / PT.next() 다음 사람 / PT.finish(i) i번이 걸렸어요(규칙에 따라 점수)
 *   PT.say(t) 안내 글 / PT.left(t) 아래 글 / PT.big(t) 가운데 큰 글 / PT.cur() 지금 사람
 * data.json 에서 쓰는 것: title, intro, modes[{name,humans,bots}], players[{name,c}], bots[{name,c,e}], rules{lose,win}(없으면 규칙 버튼 없음) */
(function () {
  window.Party = function (D, o) {
    var snd = function () { if (window.Arcade) Arcade.play.apply(null, arguments); };
    var hasB = function (w) { var c = w.charCodeAt(w.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
    var iga = function (w) { return w === '나' ? '내가' : w + (hasB(w) ? '이' : '가'); };
    var RK = o.key + '.rule', rule = 'lose';
    try { rule = localStorage.getItem(RK) || 'lose'; } catch (_) {}
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div id="ptPlayers"></div><div id="ptMsg"></div><div id="ptLeft"></div><div id="ptBig"></div>' +
      '<div class="ptOv" id="ptTitle"><div class="ptCard"><h1 id="ptH1"></h1><p id="ptIntro"></p><div class="ptBtns" id="ptModes"></div>' +
      '<div class="ptRule" id="ptRuleRow"><span>규칙</span><button class="ptBtn soft" id="ptRule"></button></div>' +
      '<p class="ptSmall"><a href="../">← 게임 목록으로</a></p></div></div>' +
      '<div class="ptOv" id="ptPass" hidden><div class="ptCard"><p class="ptHuge" id="ptPassE">👉</p><h2 id="ptPassT"></h2><p>기기를 넘겨 주세요!</p><div class="ptBtns"><button class="ptBtn" id="ptPassBtn">내 차례 시작</button></div></div></div>' +
      '<div class="ptOv" id="ptEnd" hidden><div class="ptCard"><p class="ptHuge" id="ptEndE">🎉</p><h2 id="ptEndT"></h2><p id="ptEndS"></p><div class="ptBtns"><button class="ptBtn" id="ptAgain">한 판 더!</button><button class="ptBtn soft" id="ptHome">처음 화면</button></div></div></div>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
    var $ = function (id) { return document.getElementById(id); };
    var setT = function (el, v) { v = String(v); if (el.textContent !== v) el.textContent = v; };
    var P = { ps: [], turn: 0, state: 'title', starter: 0, lastHuman: -1, rounds: 0 };
    P.rule = function () { return rule; };
    P.iga = iga;
    P.cur = function () { return P.ps[P.turn]; };
    P.humans = function () { return P.ps.filter(function (q) { return !q.bot; }).length; };
    P.canAct = function () { return P.state === 'play' && P.cur() && !P.cur().bot; };
    P.say = function (t) { setT($('ptMsg'), t || ''); };
    P.left = function (t) { setT($('ptLeft'), t || ''); };
    P.big = function (t, color) { var b = $('ptBig'); b.textContent = t; b.style.color = color || ''; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); };
    P.chips = function () {
      var box = $('ptPlayers'); box.innerHTML = '';
      P.ps.forEach(function (p, i) {
        var d = document.createElement('div'); d.className = 'ptPl' + (i === P.turn && P.state === 'play' ? ' on' : '');
        d.style.setProperty('--c', p.c); d.textContent = (p.bot ? p.e + ' ' : '') + p.name + ' ⭐' + p.score; box.appendChild(d);
      });
    };
    P.start = function (m) {
      P.mode = m; P.ps = [];
      for (var i = 0; i < m.humans; i++) { var q = D.players[i]; P.ps.push({ name: m.humans === 1 ? '나' : q.name, c: q.c, bot: false, score: 0, e: '🙂' }); }
      for (var j = 0; j < m.bots; j++) { var b = D.bots[j]; P.ps.push({ name: b.name, c: b.c, e: b.e, bot: true, score: 0 }); }
      P.starter = 0; P.round();
    };
    P.round = function () {
      ['ptTitle', 'ptEnd', 'ptPass'].forEach(function (id) { $(id).hidden = true; });
      P.state = 'play'; P.turn = P.starter; P.lastHuman = -1; o.onRound && o.onRound(); P.turnStart();
    };
    P.turnStart = function () {
      var p = P.cur(); P.chips();
      if (p.bot) { P.say(p.e + ' ' + p.name + ' 생각 중…'); o.onBot && o.onBot(p); return; }
      if (!o.noPass && P.humans() > 1 && P.lastHuman !== -1 && P.lastHuman !== P.turn) {
        P.say(''); setT($('ptPassT'), p.name + ' 차례!'); $('ptPassT').style.color = p.c; $('ptPass').hidden = false; P.state = 'pass'; return;
      }
      P.lastHuman = P.turn; P.say(P.humans() > 1 ? (o.theirTurn ? o.theirTurn(p.name) : p.name + ' 차례!') : (o.myTurn || '내 차례!')); snd('select');
      o.onHuman && o.onHuman(p);
    };
    $('ptPassBtn').onclick = function () { snd('click'); $('ptPass').hidden = true; P.state = 'play'; P.lastHuman = P.turn; P.say(o.theirTurn ? o.theirTurn(P.cur().name) : P.cur().name + ' 차례!'); o.onHuman && o.onHuman(P.cur()); };
    P.next = function () { if (P.state !== 'play') return; P.turn = (P.turn + 1) % P.ps.length; P.turnStart(); };
    // i 번이 "걸렸어요". 규칙이 lose 면 나머지가 1점, win 이면 i 가 1점.
    P.finish = function (i, delay) {
      if (P.state !== 'play') return;
      P.state = 'over'; P.say('');
      var p = P.ps[i];
      if (rule === 'lose') P.ps.forEach(function (q, j) { if (j !== i) q.score++; }); else p.score++;
      P.starter = i; P.rounds++;
      try { var k = o.key + '.total', t = (+localStorage.getItem(k) || 0) + 1; localStorage.setItem(k, t); if (o.recKey && Arcade.record) Arcade.record(o.recKey, t); } catch (_) {}
      setTimeout(function () {
        P.chips();
        setT($('ptEndT'), o.endTitle ? o.endTitle(p, rule) : iga(p.name) + ' 걸렸어요!');
        var solo = P.humans() === 1, s;
        if (rule === 'lose') s = solo && !p.bot ? '아깝다! 다음엔 꼭 피해 봐요. 다른 친구들이 ⭐1개씩 받아요.' : solo ? '야호! 내가 살아남았어요. ⭐1개!' : '나머지 친구들이 ⭐1개씩 받아요.';
        else s = p.bot ? p.name + '에게 ⭐1개! 다음엔 내가 해 봐요.' : p.name + '에게 ⭐1개! 축하해요.';
        setT($('ptEndS'), s);
        var happy = rule === 'lose' ? (solo ? p.bot : true) : (solo ? !p.bot : true);
        $('ptEndE').textContent = happy ? '🎉' : '😆';
        $('ptEnd').hidden = false; snd(happy ? 'win' : 'lose');
      }, delay == null ? 2000 : delay);
    };
    // i 번이 이겼어요 (윷놀이·카드처럼 먼저 끝내면 이기는 게임). 이긴 사람이 ⭐1.
    P.win = function (i, delay, sub) {
      if (P.state === 'over' || P.state === 'title') return;
      P.state = 'over'; P.say(''); var p = P.ps[i]; p.score++; P.starter = (i + 1) % P.ps.length; P.rounds++;
      try { var k = o.key + '.total', t = (+localStorage.getItem(k) || 0) + 1; localStorage.setItem(k, t); if (o.recKey && Arcade.record) Arcade.record(o.recKey, t); } catch (_) {}
      setTimeout(function () {
        P.chips(); var solo = P.humans() === 1, happy = !(solo && p.bot);
        setT($('ptEndT'), P.ps.length === 1 ? (o.soloTitle || '다 했어요!') : solo && !p.bot ? '내가 이겼어요!' : (p.bot ? p.e + ' ' : '') + p.name + ' 승리!');
        setT($('ptEndS'), sub || (happy ? '⭐1개! 축하해요.' : '아깝다! 한 판 더 해 봐요.'));
        $('ptEndE').textContent = happy ? '🏆' : '😆'; $('ptEnd').hidden = false; snd(happy ? 'win' : 'lose');
      }, delay == null ? 1200 : delay);
    };
    P.title = function () {
      P.state = 'title'; P.ps = []; $('ptPlayers').innerHTML = ''; P.say(''); P.left('');
      ['ptEnd', 'ptPass'].forEach(function (id) { $(id).hidden = true; }); $('ptTitle').hidden = false; o.onTitle && o.onTitle();
    };
    $('ptAgain').onclick = function () { snd('click'); P.round(); };
    $('ptHome').onclick = function () { snd('click'); P.title(); };
    setT($('ptH1'), D.title); setT($('ptIntro'), D.intro);
    D.modes.forEach(function (m) { var b = document.createElement('button'); b.className = 'ptBtn'; b.textContent = m.name; b.onclick = function () { snd('go'); P.start(m); }; $('ptModes').appendChild(b); });
    var ruleTxt = function () { setT($('ptRule'), (rule === 'lose' ? '😵 ' : '🏆 ') + D.rules[rule]); };
    if (D.rules) { ruleTxt(); $('ptRule').onclick = function () { rule = rule === 'lose' ? 'win' : 'lose'; try { localStorage.setItem(RK, rule); } catch (_) {} snd('click'); ruleTxt(); }; }
    else $('ptRuleRow').hidden = true;
    if (window.Arcade && Arcade.muteButtons) Arcade.muteButtons();
    return P;
  };
})();
