/* 알콩달콩 윷놀이 — 윷을 던져 말을 옮기고, 업고, 잡고, 모서리 지름길로 먼저 다 나가면 이겨요.
   윷 확률·말 수는 data.json. 차례·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const NS='http://www.w3.org/2000/svg';
// ---------- 말판 자리
const XY={};for(let i=0;i<20;i++){let x,y;if(i<=5){x=90;y=90-16*i}else if(i<=10){x=90-16*(i-5);y=10}else if(i<=15){x=10;y=10+16*(i-10)}else{x=10+16*(i-15);y=90}XY['o'+i]=[x,y]}
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],C=[50,50];
XY.a1=lerp(XY.o5,C,1/3);XY.a2=lerp(XY.o5,C,2/3);XY.c=C;XY.a3=lerp(C,XY.o15,1/3);XY.a4=lerp(C,XY.o15,2/3);
XY.b1=lerp(XY.o10,C,1/3);XY.b2=lerp(XY.o10,C,2/3);XY.b3=lerp(C,XY.o0,1/3);XY.b4=lerp(C,XY.o0,2/3);XY.GOAL=XY.o0;
const BIG=new Set(['o0','o5','o10','o15','c']);
function nxt(cur,first,came){if(cur==='home')return 'o1';
  if(first){if(cur==='o5')return 'a1';if(cur==='o10')return 'b1';if(cur==='c')return 'b3'}
  if(cur==='c')return came==='a2'?'a3':'b3';
  const m=cur.match(/^o(\d+)$/);if(m){const i=+m[1];return i===0||i===19?'GOAL':'o'+(i+1)}
  return {a1:'a2',a2:'c',a3:'a4',a4:'o15',b1:'b2',b2:'c',b3:'b4',b4:'GOAL'}[cur]}
// steps 칸 갔을 때 지나는 자리들 (마지막이 도착). 빽도는 왔던 길 한 칸 뒤로.
function route(st,steps){if(steps<0){if(st.node==='home')return null;let back=st.trail.length>1?st.trail[st.trail.length-2]:null;if(back==='home')back='o0';return back?[back]:null}
  const out=[];let cur=st.node,came=st.trail.length>1?st.trail[st.trail.length-2]:null;
  for(let s=0;s<steps;s++){const n=nxt(cur,s===0,came);out.push(n);if(n==='GOAL')break;came=cur;cur=n}return out}
// ---------- 상태
let teams=[],stacks=[],queue=[],selQ=0,phase='idle',busy=0,lastRes=null,anim=null;
const team=()=>teams[PT.turn];
function newGame(){teams=PT.ps.map((p,i)=>({i,c:p.c,tok:p.bot?p.e:D.tokens[i%D.tokens.length],home:D.pieces,done:0}));stacks=[];queue=[];selQ=0;phase='throw';drawBoard();render()}
// ---------- 그리기
const svg=$('board');
function el(tag,at,par){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);(par||svg).appendChild(e);return e}
let gTok=null,gMark=null;
function drawBoard(){svg.innerHTML='';el('rect',{x:-4,y:-4,width:108,height:108,rx:6,fill:'#fff8e8',stroke:'#c8a878','stroke-width':1.2});
  const L=(a,b)=>el('line',{x1:XY[a][0],y1:XY[a][1],x2:XY[b][0],y2:XY[b][1],stroke:'#a8845a','stroke-width':.8});
  L('o0','o5');L('o5','o10');L('o10','o15');L('o15','o0');L('o5','o15');L('o10','o0');
  for(const k in XY){if(k==='GOAL')continue;const[x,y]=XY[k];const big=BIG.has(k);el('circle',{cx:x,cy:y,r:big?5.4:3.6,fill:big?'#ffe6b0':'#fff',stroke:'#8a5a2a','stroke-width':big?1:.7})}
  const t=el('text',{x:90,y:101.5,'font-size':4,'text-anchor':'middle',fill:'#d8503a'});t.textContent='출발·도착';
  for(const [k,s] of [['o5','지름길'],['o10','지름길'],['c','방']]){const tt=el('text',{x:XY[k][0],y:XY[k][1]+(k==='c'?9:-6.6),'font-size':3.2,'text-anchor':'middle',fill:'#a8845a'});tt.textContent=s}
  gMark=el('g',{});gTok=el('g',{})}
function render(){if(!gTok)return;gTok.innerHTML='';gMark.innerHTML='';const opts=phase==='move'&&PT.canAct()?options(queue[selQ]):[];
  for(const s of stacks){const [x,y]=XY[s.node];const T=teams[s.team];const g=el('g',{class:'tok'},gTok);
    const can=opts.find(o=>o.st===s);if(can)g.classList.add('can');
    el('circle',{cx:x,cy:y,r:4.6,fill:T.c,stroke:can?'#ffe066':'#fff','stroke-width':can?1.6:1,class:'ring'},g);
    const tx=el('text',{x,y:y+1.9,'font-size':5,'text-anchor':'middle'},g);tx.textContent=T.tok;
    if(s.n>1){el('circle',{cx:x+3.8,cy:y-3.6,r:2.4,fill:'#fff',stroke:T.c,'stroke-width':.8},g);const n=el('text',{x:x+3.8,y:y-2.6,'font-size':3,'text-anchor':'middle',fill:'#3a2a1a'},g);n.textContent='×'+s.n}
    if(can)g.addEventListener('pointerdown',e=>{e.preventDefault();doMove(can)})}
  // 도착할 자리 미리 보기
  for(const o of opts){const [x,y]=XY[o.to];const g=el('g',{class:'tok can'},gMark);el('circle',{cx:x,cy:y,r:4.2,fill:'none',stroke:teams[PT.turn].c,'stroke-width':1.2,'stroke-dasharray':'1.6 1.2',class:'ring'},g);
    if(o.to==='GOAL'){const t=el('text',{x,y:y-6,'font-size':4.5,'text-anchor':'middle'},g);t.textContent='🏁'}
    const from=o.st?XY[o.st.node]:XY.o0;el('line',{x1:from[0],y1:from[1],x2:x,y2:y,stroke:teams[PT.turn].c,'stroke-width':.5,'stroke-dasharray':'1 1',opacity:.6},g);
    g.addEventListener('pointerdown',e=>{e.preventDefault();doMove(o)})}
  // 대기 말
  const hb=$('homes');hb.innerHTML='';teams.forEach((T,i)=>{const p=PT.ps[i];const d=document.createElement('div');d.className='home';d.style.setProperty('--c',T.c);
    const b=document.createElement('b');b.textContent=(p.bot?p.e+' ':'')+p.name;const tk=document.createElement('span');tk.className='tk';tk.textContent=T.tok.repeat(T.home)||'·';const dn=document.createElement('span');dn.className='dn';dn.textContent='🏁 '+T.done+'/'+D.pieces;d.append(b,tk,dn);
    const o=i===PT.turn&&opts.find(x=>!x.st);if(o){d.classList.add('can');d.addEventListener('pointerdown',e=>{e.preventDefault();doMove(o)})}hb.appendChild(d)});
  // 결과 목록
  const qb=$('queue');qb.innerHTML='';queue.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t.name;if(i===selQ&&phase==='move')b.className='on';b.onclick=()=>{if(!PT.canAct())return;selQ=i;snd('click');render()};qb.appendChild(b)});
  $('throwBtn').disabled=!(PT.canAct()&&phase==='throw')}
// ---------- 규칙
function options(t){if(!t)return [];const T=teams[PT.turn],out=[];
  for(const s of stacks)if(s.team===T.i){const r=route(s,t.n);if(r)out.push({st:s,to:r[r.length-1],path:r,t})}
  if(T.home>0&&t.n>0){const r=route({node:'home',trail:['home']},t.n);out.push({st:null,to:r[r.length-1],path:r,t})}
  return out}
function throwYut(){if(phase!=='throw'||PT.state!=='play')return;phase='rolling';let r=Math.random(),t=D.throws[D.throws.length-1];for(const x of D.throws){if(r<x.p){t=x;break}r-=x.p}
  const st=$('sticks');st.classList.remove('spin');void st.offsetWidth;st.classList.add('spin');snd('swap');
  const flats=[0,1,2,3].map(i=>i<t.flat);if(t.flat===0)flats.fill(false);const sh=t.name==='빽도'?[true,false,false,false]:t.name==='도'?[false,true,false,false]:flats.sort(()=>Math.random()-.5);
  [...st.children].forEach((e,i)=>{e.classList.toggle('flat',!!sh[i]);e.classList.toggle('mark',i===0)});
  setTimeout(()=>{if(PT.state!=='play')return;const re=$('result');re.textContent=t.name+'!';snd(t.again?'level':'pop');if(t.again)PT.big(t.name+'!','#d8503a');
    queue.push(t);if(t.again){phase='throw';PT.say(t.name+'! 한 번 더 던져요')}else{phase='move';selQ=0;afterChange()}render();if(PT.cur().bot)botStep()},560)}
function afterChange(){// 쓸 수 없는 결과는 버리고, 다 쓰면 다음 사람
  while(queue.length&&!queue.some(t=>options(t).length)){const t=queue.shift();PT.say(t.name+'는 움직일 말이 없어요')}
  if(phase==='move'&&!queue.length){phase='idle';setTimeout(()=>{if(PT.state==='play'){$('result').textContent='';PT.next()}},700);return}
  if(selQ>=queue.length)selQ=0;if(phase==='move'&&!options(queue[selQ]).length)selQ=queue.findIndex(t=>options(t).length);
  if(phase==='move'&&PT.canAct())PT.say(queue.length>1?'결과를 고르고 말을 눌러요':'움직일 말을 눌러요')}
function doMove(o){if(phase!=='move'||anim)return;const T=teams[PT.turn];queue.splice(queue.indexOf(o.t),1);
  let s=o.st;if(!s){T.home--;s={team:T.i,n:1,node:'home',trail:['home']};stacks.push(s)}
  if(o.t.n<0){s.trail.pop();if(s.trail[s.trail.length-1]!==o.to)s.trail.push(o.to);s.node=o.to}else{for(const n of o.path)s.trail.push(n);s.node=o.to}
  snd('place');let extra=false;
  if(s.node==='GOAL'){T.done+=s.n;stacks.splice(stacks.indexOf(s),1);snd('goal');PT.big('🏁 '+s.n+'개 나감!','#2ab87a');if(T.done>=D.pieces){render();PT.win(PT.turn,1400);return}}
  else{for(const o2 of stacks.slice()){if(o2===s||o2.node!==s.node)continue;
    if(o2.team===s.team){s.n+=o2.n;stacks.splice(stacks.indexOf(o2),1);snd('coin');PT.big('업었다!','#3a8aff')}
    else{teams[o2.team].home+=o2.n;stacks.splice(stacks.indexOf(o2),1);extra=true;snd('slam');PT.big('잡았다!','#d8503a')}}}
  if(extra){phase='throw';PT.say('잡았다! 한 번 더 던져요');render();if(PT.cur().bot)botStep();return}
  selQ=0;afterChange();render();if(phase==='move'&&PT.cur().bot)botStep()}
// ---------- 컴퓨터 친구
function danger(node,teamI){let d=0;for(const s of stacks){if(s.team===teamI)continue;for(const t of D.throws){if(t.n<1)continue;const r=route(s,t.n);if(r&&r[r.length-1]===node)d+=t.p}}return d}
function score(o){const T=teams[PT.turn];let v=0;if(o.to==='GOAL')return 1000+(o.st?o.st.n:1)*50;
  const here=stacks.filter(s=>s.node===o.to&&s!==o.st);for(const h of here){if(h.team!==T.i)v+=300+h.n*80;else v+=40}
  if(o.to==='o5'||o.to==='o10'||o.to==='c')v+=60;v+=(o.path?o.path.length:0)*6;
  const n=o.st?o.st.n:1;v-=danger(o.to,T.i)*220*n;if(o.st)v+=danger(o.st.node,T.i)*150*n;if(!o.st)v+=8;return v+Math.random()*5}
function botStep(){const me=PT.turn;setTimeout(()=>{if(PT.state!=='play'||PT.turn!==me)return;
  if(phase==='throw'){throwYut();return}
  if(phase==='move'){let best=null,bv=-1e9;for(const t of queue)for(const o of options(t)){const v=score(o);if(v>bv){bv=v;best=o}}if(best)doMove(best)}},rand(D.botThink[0],D.botThink[1])*1000)}
// ---------- 시작
const PT=Party(D,{key:'yutPlay',recKey:'yutGames',noPass:true,myTurn:'내 차례! 윷을 던져요',theirTurn:n=>n+' 차례! 윷을 던져요',
  onRound(){newGame();$('result').textContent=''},
  onBot(){phase='throw';queue=[];render();botStep()},
  onHuman(){phase='throw';queue=[];render()},
  onTitle(){teams=[];stacks=[];queue=[];if(gTok){gTok.innerHTML='';gMark.innerHTML=''}$('homes').innerHTML='';$('queue').innerHTML='';$('result').textContent='';$('throwBtn').disabled=true}});
$('throwBtn').onclick=()=>{if(PT.canAct())throwYut()};
addEventListener('keydown',e=>{if(e.code==='Space'&&PT.canAct()){e.preventDefault();throwYut()}});
drawBoard();$('throwBtn').disabled=true;
window.__yut={PT,get phase(){return phase},get teams(){return teams},get stacks(){return stacks},get queue(){return queue},options,doMove,throwYut,route};
});
