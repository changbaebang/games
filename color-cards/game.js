/* 무지개 카드놀이 — 맨 위 카드와 색이나 숫자가 같은 카드를 내고, 먼저 다 내면 이겨요.
   카드 구성·'하나!' 규칙은 data.json. 차례·기기 넘기기·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SYM={skip:'⏭',rev:'🔄',d2:'+2',w:'🌈',w4:'+4'};const ORDER=['0','1','2','3','4','5','6','7','8','9','skip','rev','d2','w','w4'];
let hands=[],draw=[],pile=[],curC=0,dir=1,waitOne=null,busy=false,picking=null,lastNew=null;
function makeDeck(){const d=[],K=D.deck;let id=0;const add=(c,v,n)=>{for(let i=0;i<n;i++)d.push({c,v,id:id++})};
  D.colors.forEach((_,c)=>{add(c,'0',K.zero);for(let v=1;v<=9;v++)add(c,String(v),K.num);add(c,'skip',K.skip);add(c,'rev',K.rev);add(c,'d2',K.draw2)});add(-1,'w',K.wild);add(-1,'w4',K.wild4);return shuffle(d)}
const top=()=>pile[pile.length-1];
const canPlay=c=>c.c<0||c.c===curC||c.v===top().v;
function takeOne(){if(!draw.length){const t=pile.pop();draw=shuffle(pile);pile=[t];if(!draw.length)return null}return draw.pop()}
function give(i,n){for(let k=0;k<n;k++){const c=takeOne();if(c)hands[i].push(c)}}
function deal(){draw=makeDeck();pile=[];hands=PT.ps.map(()=>[]);for(let k=0;k<D.hand;k++)PT.ps.forEach((_,i)=>give(i,1));
  let t;do{t=draw.pop();if(isNaN(+t.v)){draw.unshift(t);t=null}}while(!t);pile.push(t);curC=t.c;dir=1;lastNew=t}
// ---------- 그리기
function cardEl(c){const d=document.createElement('div');d.className='kc'+(c.c<0?' wild':'');if(c.c>=0)d.style.setProperty('--cc',D.colors[c.c].c);
  const s=document.createElement('span');s.className='s';s.textContent=SYM[c.v]||c.v;d.appendChild(s);if(c.c>=0||c.v==='w4'){const n=document.createElement('span');n.className='cn';n.textContent=SYM[c.v]||c.v;d.appendChild(n)}return d}
function viewer(){if(PT.humans()===1)return PT.ps.findIndex(p=>!p.bot);const p=PT.cur();return PT.state==='play'&&p&&!p.bot?PT.turn:-1}
function render(){if(!hands.length)return;const v=viewer();
  // 상대
  const ob=$('opps');ob.innerHTML='';PT.ps.forEach((p,i)=>{if(i===v)return;const d=document.createElement('div');d.className='opp'+(i===PT.turn&&PT.state==='play'?' turn':'');
    const nm=document.createElement('span');nm.className='nm';nm.textContent=(p.bot?p.e+' ':'')+p.name+' '+hands[i].length+'장';const bk=document.createElement('div');bk.className='backs';for(let k=0;k<Math.min(10,hands[i].length);k++)bk.appendChild(document.createElement('i'));
    d.append(nm,bk);if(hands[i].length===1){const o=document.createElement('span');o.className='one';o.textContent='하나!';d.appendChild(o)}ob.appendChild(d)});
  // 가운데
  const dc=$('discard');const t=top();if(dc._t!==t){dc.innerHTML='';const e=cardEl(t);if(t===lastNew)e.classList.add('new');dc.appendChild(e);dc._t=t}
  $('drawN').textContent=draw.length;const cc=$('curColor');cc.style.setProperty('--cc',D.colors[curC].c);cc.textContent=t.c<0?'🌈 '+D.colors[curC].name+'!':'';$('dir').className=dir<0?'ccw':'';
  // 내 카드
  const hb=$('hand');hb.innerHTML='';if(v<0)return;const my=v===PT.turn&&PT.canAct()&&!busy&&!waitOne;
  const hs=hands[v].slice().sort((a,b)=>(a.c<0?9:a.c)-(b.c<0?9:b.c)||ORDER.indexOf(a.v)-ORDER.indexOf(b.v));
  let any=false;for(const c of hs){const e=cardEl(c);if(my){if(canPlay(c)){e.classList.add('ok');any=true;e.addEventListener('pointerdown',ev=>{ev.preventDefault();humanPlay(c)})}else e.classList.add('no')}hb.appendChild(e)}
  $('drawPile').classList.toggle('can',my&&!any)}
// ---------- 놀이
function play(i,c,color){const h=hands[i];h.splice(h.indexOf(c),1);pile.push(c);lastNew=c;curC=c.c<0?color:c.c;snd(c.c<0?'level':'place');
  const n=PT.ps.length;let skip=0;
  if(c.v==='skip'){skip=1;PT.big('건너뛰기!','#ffe066')}
  if(c.v==='rev'){dir*=-1;if(n===2)skip=1;PT.big('방향 바꾸기!','#7ad0ff')}
  if(c.v==='d2'||c.v==='w4'){const k=c.v==='d2'?2:4;const j=nextOf(i,1);give(j,k);skip=1;PT.big('+'+k+'!','#ff8a8a');snd('bad')}
  if(c.c<0&&c.v==='w')PT.big('🌈 '+D.colors[color].name+'!',D.colors[color].c);
  if(!h.length){render();PT.win(i,1300);return}
  const go=()=>{waitOne=null;$('oneBtn').hidden=true;render();turnTo(nextOf(i,1+skip))};
  if(h.length===1&&D.callOne){if(PT.ps[i].bot){if(Math.random()<D.botMissOne){setTimeout(()=>{give(i,D.callPenalty);PT.say(PT.ps[i].name+' 하나! 깜빡 · +'+D.callPenalty+'장');render()},600)}else PT.big('하나!','#ffe066')}
    else{waitOne={i,go,t:setTimeout(()=>{if(!waitOne)return;give(i,D.callPenalty);snd('bad');PT.say('하나! 를 못 눌렀어요 · +'+D.callPenalty+'장');go()},D.callTime*1000)};$('oneBtn').hidden=false;render();return}}
  setTimeout(go,300)}
const nextOf=(i,k)=>{const n=PT.ps.length;return ((i+dir*k)%n+n*4)%n};
function turnTo(j){if(PT.state!=='play')return;PT.turn=j;busy=false;PT.turnStart();render()}
function humanPlay(c){if(!PT.canAct()||busy||waitOne||!canPlay(c))return;const i=PT.turn;if(c.c<0){picking={i,c};$('pickOv').hidden=false;return}busy=true;play(i,c)}
function humanDraw(){if(!PT.canAct()||busy||waitOne)return;const i=PT.turn;if(hands[i].some(canPlay)){PT.say('낼 수 있는 카드가 있어요!');snd('bad');return}
  busy=true;const c=takeOne();if(!c){turnTo(nextOf(i,1));return}hands[i].push(c);snd('swap');render();
  if(canPlay(c)){PT.say('뽑은 카드를 바로 내요!');setTimeout(()=>{if(PT.state!=='play')return;if(c.c<0){picking={i,c,auto:true};$('pickOv').hidden=false}else play(i,c)},700)}
  else{PT.say('낼 수 없어서 넘어가요');setTimeout(()=>turnTo(nextOf(i,1)),800)}}
D.colors.forEach((col,k)=>{const b=document.createElement('button');b.style.setProperty('--cc',col.c);b.textContent=col.name;b.onclick=()=>{if(!picking)return;const p=picking;picking=null;$('pickOv').hidden=true;busy=true;play(p.i,p.c,k)};$('pickC').appendChild(b)});
$('drawPile').addEventListener('pointerdown',e=>{e.preventDefault();humanDraw()});
$('oneBtn').addEventListener('pointerdown',e=>{e.preventDefault();if(!waitOne)return;clearTimeout(waitOne.t);snd('goal');PT.big('하나!','#ffe066');const g=waitOne.go;waitOne=null;setTimeout(g,400)});
// ---------- 컴퓨터 친구
function botTurn(){const i=PT.turn;setTimeout(()=>{if(PT.state!=='play'||PT.turn!==i)return;const h=hands[i];const ok=h.filter(canPlay);
  const cnt=D.colors.map((_,k)=>h.filter(c=>c.c===k).length);const best=cnt.indexOf(Math.max(...cnt));
  if(!ok.length){const c=takeOne();if(c)h.push(c);snd('swap');render();if(c&&canPlay(c)){setTimeout(()=>{if(PT.state==='play'&&PT.turn===i)play(i,c,best)},700)}else setTimeout(()=>turnTo(nextOf(i,1)),700);return}
  const nextLen=hands[nextOf(i,1)].length;
  const sc=c=>{let v=0;if(c.c<0)v-=40;else if(c.c===curC)v+=10;if(['skip','d2','rev'].includes(c.v))v+=nextLen<=2?40:5;if(c.v==='w4')v+=nextLen<=2?30:-20;if(c.c>=0)v+=cnt[c.c]*3;return v+Math.random()*4};
  ok.sort((a,b)=>sc(b)-sc(a));busy=true;play(i,ok[0],best)},rand(D.botThink[0],D.botThink[1])*1000)}
// ---------- 시작
const PT=Party(D,{key:'colorCards',recKey:'colorCardGames',myTurn:'내 차례! 같은 색이나 같은 숫자를 내요',theirTurn:n=>n+' 차례!',
  onRound(){busy=false;waitOne=null;picking=null;$('pickOv').hidden=true;$('oneBtn').hidden=true;deal();$('mid').hidden=false;render()},
  onHuman(){busy=false;render()},onBot(){busy=false;render();botTurn()},
  onTitle(){hands=[];$('opps').innerHTML='';$('hand').innerHTML='';$('discard').innerHTML='';$('discard')._t=null;$('curColor').textContent='';$('mid').hidden=true;$('oneBtn').hidden=true;$('pickOv').hidden=true}});
$('mid').hidden=true;
// 기기 넘기기 화면 동안은 내 카드를 감춰요
new MutationObserver(()=>render()).observe(document.getElementById('ptPass'),{attributes:true,attributeFilter:['hidden']});
window.__cc={PT,get hands(){return hands},canPlay,humanPlay,humanDraw,get busy(){return busy},get waitOne(){return waitOne},get picking(){return picking},pick:k=>$('pickC').children[k].onclick(),one:()=>$('oneBtn').dispatchEvent(new Event('pointerdown'))};
});
