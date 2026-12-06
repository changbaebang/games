/* 딩동 과일 종 — 차례대로 카드를 뒤집다 같은 과일이 딱 5개면 먼저 종을 쳐요.
   맞으면 보이는 카드를 다 가져가고, 틀리면 한 장씩 나눠 줘요. 카드·시간·컴퓨터 친구 실력은 data.json. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const iga=w=>{if(w==='나')return '내가';const c=w.charCodeAt(w.length-1);return w+(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?'이':'가')};
const POS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8]};
const SEATS={2:['b','t'],3:['b','l','r'],4:['b','l','t','r']};
let ps=[],mode=null,turn=0,state='title',lock=false,epoch=0,timeLeft=0,flipT=0,solo=true,timers=[];
let rings=[];function ringLater(ms,fn){const e=epoch;rings.push(setTimeout(()=>{if(e===epoch&&state==='play')fn()},ms))}
function later(ms,fn){const e=epoch;const id=setTimeout(()=>{if(e===epoch&&state==='play')fn()},ms);timers.push(id)}
function clearLater(){epoch++;timers.forEach(clearTimeout);timers=[];rings.forEach(clearTimeout);rings=[]}
function makeDeck(){const d=[];D.fruits.forEach((f,fi)=>{for(const k in D.counts)for(let i=0;i<D.counts[k];i++)d.push({f:fi,n:+k})});return shuffle(d)}
function start(m){mode=m;solo=m.humans===1;ps=[];const n=m.humans+m.bots;const seats=SEATS[n];
  for(let i=0;i<m.humans;i++){const q=D.players[i];ps.push({name:solo?'나':q.name,c:q.c,bot:false,e:'🙂'})}
  for(let i=0;i<m.bots;i++){const b=D.bots[i];ps.push({name:b.name,c:b.c,bot:true,e:b.e})}
  ps.forEach((p,i)=>p.seat=seats[i]);round()}
function round(){clearLater();const d=makeDeck();ps.forEach(p=>{p.deck=[];p.pile=[]});d.forEach((c,i)=>ps[i%ps.length].deck.push(c));
  turn=0;timeLeft=D.timeLimit;state='play';lock=false;$('titleOv').hidden=true;$('endOv').hidden=true;$('bigBell').hidden=!solo;$('hint').hidden=false;build();startTurn()}
// ---------- 화면
function build(){const box=$('seats');box.innerHTML='';
  ps.forEach((p,i)=>{const s=document.createElement('div');s.className='seat '+p.seat;
    if(!solo&&!p.bot)s.classList.add(p.seat==='t'?'rot180':p.seat==='l'?'rot90':p.seat==='r'?'rotm90':'x');
    const inn=document.createElement('div');inn.className='seatIn';const nm=document.createElement('div');nm.className='nm';nm.style.setProperty('--c',p.c);nm.textContent=(p.bot?p.e+' ':'')+p.name;
    const row=document.createElement('div');row.className='row';const deck=document.createElement('div');deck.className='deck';const pile=document.createElement('div');pile.className='pile';row.append(deck,pile);
    const cnt=document.createElement('div');cnt.className='cnt';inn.append(nm,row,cnt);
    if(!solo&&!p.bot){const b=document.createElement('button');b.className='bell';b.textContent='🔔';b.addEventListener('pointerdown',e=>{e.preventDefault();ring(i)});inn.appendChild(b)}
    deck.addEventListener('pointerdown',e=>{e.preventDefault();if(!p.bot&&i===turn)flip(i)});
    s.appendChild(inn);box.appendChild(s);p.el={s,deck,pile,cnt}});
  document.body.classList.toggle('many',ps.length>=4&&!solo);$('hint').hidden=!solo;draw();fitSeats()}
// 돌린 자리가 화면 밖으로 나가지 않게
function fitSeats(){for(const p of ps){if(!p.el)continue;const s=p.el.s;s.style.translate='0px 0px';const r=s.firstChild.getBoundingClientRect();let dx=0,dy=0;if(r.left<4)dx=4-r.left;if(r.right>innerWidth-4)dx=innerWidth-4-r.right;if(r.top<4)dy=4-r.top;if(r.bottom>innerHeight-4)dy=innerHeight-4-r.bottom;s.style.translate=dx+'px '+dy+'px'}}
addEventListener('resize',()=>{if(state==='play'||state==='end')fitSeats()});
function cardEl(c,isNew){const f=D.fruits[c.f];const d=document.createElement('div');d.className='card'+(isNew?' new':'');d.style.setProperty('--fc',f.c);
  for(let k=0;k<9;k++){const i=document.createElement('i');if(POS[c.n].includes(k))i.textContent=f.e;d.appendChild(i)}return d}
function draw(newFor){ps.forEach((p,i)=>{const el=p.el;el.s.classList.toggle('turn',i===turn&&state==='play'&&!lock);el.s.classList.toggle('out',!p.deck.length);
  el.deck.className='deck'+(p.deck.length?'':' empty')+(!p.bot&&i===turn&&state==='play'&&!lock?' mine':'');el.deck.textContent=p.deck.length;
  const top=p.pile[p.pile.length-1];if(!top)el.pile.innerHTML='';else if(newFor===i||!el.pile.firstChild||el.pile._c!==top){el.pile.innerHTML='';el.pile.appendChild(cardEl(top,newFor===i));el.pile._c=top}
  el.cnt.textContent=p.pile.length?'펼친 카드 '+p.pile.length+'장':''})}
function toast(t,c){const el=$('toast');el.textContent=t;el.style.color=c||'#fff';el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
// ---------- 놀이
function five(){const sum=D.fruits.map(()=>0);for(const p of ps){const t=p.pile[p.pile.length-1];if(t)sum[t.f]+=t.n}return sum.some(s=>s===D.target)}
function active(){return ps.filter(p=>p.deck.length>0)}
function startTurn(){if(state!=='play')return;if(active().length<=1){end();return}
  let g=0;while(!ps[turn].deck.length&&g<ps.length){turn=(turn+1)%ps.length;g++}
  const p=ps[turn];draw();flipT=0;
  if(p.bot)later(rand(D.botFlip[0],D.botFlip[1])*mode.level*1000,()=>flip(turn))}
function flip(i){if(state!=='play'||lock||i!==turn)return;const p=ps[i];if(!p.deck.length)return;flipT=-99;rings.forEach(clearTimeout);rings=[];const c=p.deck.shift();p.pile.push(c);snd('swap');draw(i);
  // 컴퓨터 친구들 종 생각
  const ok=five();for(let j=0;j<ps.length;j++){const b=ps[j];if(!b.bot||!b.deck.length&&!b.pile.length)continue;
    if(ok&&Math.random()>D.bot.miss)ringLater(rand(D.bot.react[0],D.bot.react[1])*mode.level*1000,()=>ring(j));
    else if(!ok&&Math.random()<D.bot.wrong)ringLater(rand(D.bot.react[0],D.bot.react[1])*mode.level*1000,()=>ring(j))}
  turn=(turn+1)%ps.length;later(350,startTurn)}
function ring(i){if(state!=='play'||lock)return;const p=ps[i];lock=true;clearLater();
  const bb=$('bigBell');bb.classList.remove('shake');void bb.offsetWidth;bb.classList.add('shake');p.el.s.classList.remove('ringing');void p.el.s.offsetWidth;p.el.s.classList.add('ringing');
  if(five()){let n=0;for(const q of ps){n+=q.pile.length;p.deck.push(...shuffle(q.pile));q.pile=[]}snd('goal');toast('딩동! '+(p.bot?p.e+' ':'')+p.name+' +'+n+'장','#ffe066');
    setTimeout(()=>{if(state!=='play')return;lock=false;turn=i;draw();startTurn()},1300)}
  else{let n=0;for(const q of ps){if(q===p||!p.deck.length)continue;if(!q.deck.length&&!q.pile.length)continue;q.deck.push(p.deck.pop());n++}snd('bad');toast('땡! '+iga(p.name)+' 한 장씩 줘요','#ffb0b0');
    setTimeout(()=>{if(state!=='play')return;lock=false;draw();startTurn()},1100)}
  draw()}
function end(){if(state!=='play')return;state='end';clearLater();lock=false;draw();
  const r=ps.map(p=>({p,n:p.deck.length+p.pile.length})).sort((a,b)=>b.n-a.n);const w=r[0].p;
  $('endE').textContent=solo&&w.bot?'😆':'🏆';$('endT').textContent=solo&&!w.bot?'내가 이겼어요!':(w.bot?w.e+' ':'')+w.name+' 승리!';
  const box=$('rank');box.innerHTML='';r.forEach((x,k)=>{const d=document.createElement('div');const a=document.createElement('span');a.textContent=(k+1)+'등 '+(x.p.bot?x.p.e+' ':'')+x.p.name;const b=document.createElement('span');b.textContent=x.n+'장';d.append(a,b);box.appendChild(d)});
  snd(solo&&w.bot?'lose':'win');
  try{const k='fruitBell.games',t=(+localStorage.getItem(k)||0)+1;localStorage.setItem(k,t);Arcade.record&&Arcade.record('fruitBellGames',t)}catch(_){}
  setTimeout(()=>{$('endOv').hidden=false},900)}
function toTitle(){state='title';clearLater();lock=false;$('seats').innerHTML='';$('endOv').hidden=true;$('titleOv').hidden=false;$('timer').textContent='';$('bigBell').hidden=false;$('hint').hidden=false}
// ---------- 입력
$('bigBell').addEventListener('pointerdown',e=>{e.preventDefault();if(state==='play'&&solo)ring(0)});
addEventListener('keydown',e=>{if(state!=='play'||!solo)return;if(e.code==='Space'){e.preventDefault();ring(0)}if(e.code==='Enter'||e.code==='KeyF'){if(turn===0)flip(0)}});
D.modes.forEach(m=>{const b=document.createElement('button');b.className='ptBtn';b.textContent=m.name;b.onclick=()=>{snd('go');start(m)};$('modes').appendChild(b)});
$('againBtn').onclick=()=>{snd('click');round()};$('homeBtn').onclick=$('homeBtn2').onclick=()=>{snd('click');toTitle()};
// ---------- 시계
let lastT=performance.now();
setInterval(()=>{const now=performance.now(),dt=Math.min(.5,(now-lastT)/1000);lastT=now;if(state!=='play'||document.hidden)return;
  timeLeft-=dt;const s=Math.max(0,Math.ceil(timeLeft));$('timer').textContent='⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(timeLeft<=0){end();return}
  if(!lock&&ps[turn]&&!ps[turn].bot){flipT+=dt;if(flipT>D.autoFlip)flip(turn)}},100);
window.__fb={get ps(){return ps},get state(){return state},get turn(){return turn},ring,flip,five,start,get lock(){return lock},setTime:t=>{timeLeft=t}};
});
