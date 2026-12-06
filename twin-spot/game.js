/* 쌍둥이 그림 찾기 — 어느 두 카드든 같은 그림이 딱 하나. 가운데 카드와 내 카드의 같은 그림을 먼저 누르면 가져가요.
   카드는 사영평면(order 가 소수) 으로 만들어요: 카드 n²+n+1 장, 카드마다 그림 n+1 개. 설정은 data.json. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SEATS={1:['b'],2:['b','t'],3:['b','l','r'],4:['b','l','t','r']};
function makeCards(n){const C=[];const first=[];for(let i=0;i<=n;i++)first.push(i);C.push(first);
  for(let j=0;j<n;j++){const c=[0];for(let k=0;k<n;k++)c.push(n+1+n*j+k);C.push(c)}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const c=[i+1];for(let k=0;k<n;k++)c.push(n+1+n*k+((i*k+j)%n));C.push(c)}return C}
let lvI=1,ps=[],pile=[],center=null,state='title',solo=true,mode=null,epoch=0,timers=[],symMap=[],total=0;
try{lvI=+(localStorage.getItem('twinSpot.lv')||1)}catch(_){}
const LV=()=>D.levels[lvI];
function later(ms,fn){const e=epoch;timers.push(setTimeout(()=>{if(e===epoch&&state==='play')fn()},ms))}
function clearLater(){epoch++;timers.forEach(clearTimeout);timers=[]}
// ---------- 카드 그리기 (그림 자리: 가운데 하나 + 둘레)
function layout(k){const out=[{x:.5,y:.5}];const m=k-1;const off=Math.random()*Math.PI*2;for(let i=0;i<m;i++){const a=off+i/m*Math.PI*2;out.push({x:.5+Math.cos(a)*.31,y:.5+Math.sin(a)*.31})}return out}
function discFill(el,card,clickable,owner){el.innerHTML='';const k=card.length,pos=layout(k);const base=k<=4?.27:k<=6?.21:.17;
  shuffle(card.slice()).forEach((s,i)=>{const b=document.createElement(clickable?'button':'span');b.className='sy';b.dataset.s=s;b.textContent=symMap[s];
    b.style.left=(pos[i].x*100)+'%';b.style.top=(pos[i].y*100)+'%';const sz=base*rand(.78,1.06)*(i===0?1.1:1);b.style.fontSize='calc(var(--d) * '+sz.toFixed(3)+')';b.style.rotate=Math.round(rand(-40,40))+'deg';
    if(clickable)b.addEventListener('pointerdown',e=>{e.preventDefault();tap(owner,s,b)});el.appendChild(b)})}
function setD(el){const w=el.offsetWidth||200;el.style.setProperty('--d',w+'px')}
// ---------- 놀이
function start(m){mode=m;solo=m.humans===1;ps=[];const n=m.humans+m.bots,seats=SEATS[n];
  for(let i=0;i<m.humans;i++){const q=D.players[i];ps.push({name:solo?'나':q.name,c:q.c,bot:false,e:''})}
  for(let i=0;i<m.bots;i++){const b=D.bots[i];ps.push({name:b.name,c:b.c,bot:true,e:b.e})}ps.forEach((p,i)=>p.seat=seats[i]);round()}
function round(){clearLater();const order=LV().order;symMap=shuffle(D.symbols.slice()).slice(0,order*order+order+1);
  const cards=shuffle(makeCards(order));ps.forEach(p=>{p.top=cards.pop();p.n=0;p.frozen=0});pile=cards;total=pile.length;
  state='play';$('titleOv').hidden=true;$('endOv').hidden=true;document.body.classList.toggle('solo',solo);document.body.classList.toggle('many',!solo&&ps.length>=3);document.body.classList.toggle('notop',!solo&&!ps.some(p=>p.seat==='t'));build();nextCenter()}
function build(){const box=$('seats');box.innerHTML='';let row=null;if(solo){row=document.createElement('div');row.id='botRow';box.appendChild(row)}
  ps.forEach((p,i)=>{const s=document.createElement('div');s.className='seat '+p.seat+(p.bot?' bot':'');
    if(!solo&&!p.bot)s.classList.add(p.seat==='t'?'rot180':p.seat==='l'?'rot90':p.seat==='r'?'rotm90':'x');
    const inn=document.createElement('div');inn.className='seatIn';const nm=document.createElement('div');nm.className='nm';nm.style.setProperty('--c',p.c);
    const d=document.createElement('div');d.className='disc';d.style.setProperty('--c',p.c);inn.append(nm,d);s.appendChild(inn);(solo&&p.bot?row:box).appendChild(s);p.el={s,nm,d}});
  ps.forEach(p=>{setD(p.el.d);draw(p)});fitSeats()}
function draw(p){p.el.nm.textContent=(p.bot?p.e+' ':'')+p.name+' · '+p.n+'장';const i=ps.indexOf(p);discFill(p.el.d,p.top,!p.bot,i)}
function fitSeats(){for(const p of ps){if(solo&&p.bot)continue;const s=p.el.s;s.style.translate='0px 0px';const r=s.firstChild.getBoundingClientRect();let dx=0,dy=0;if(r.left<4)dx=4-r.left;if(r.right>innerWidth-4)dx=innerWidth-4-r.right;if(r.top<4)dy=4-r.top;if(r.bottom>innerHeight-4)dy=innerHeight-4-r.bottom;s.style.translate=dx+'px '+dy+'px'}}
addEventListener('resize',()=>{if(state!=='title'){ps.forEach(p=>setD(p.el.d));setD($('cCard'));fitSeats()}});
const common=(a,b)=>a.find(s=>b.includes(s));
function nextCenter(){if(!pile.length){end();return}center=pile.pop();const c=$('cCard');c.classList.remove('new');void c.offsetWidth;c.classList.add('new');setD(c);discFill(c,center,false);
  $('left').textContent='남은 카드 '+(pile.length+1)+'장';
  // 컴퓨터 친구들 찾기 시작
  ps.forEach((p,i)=>{if(!p.bot)return;const r=LV().react,k=solo&&mode.bots===1?1.15:1;later(rand(r[0],r[1])*k*1000,()=>tap(i,common(p.top,center)))})}
function tap(i,s,btn){if(state!=='play')return;const p=ps[i];if(p.frozen>performance.now())return;
  if(!center.includes(s)){p.frozen=performance.now()+D.wrongWait*1000;snd('bad');const d=p.el.d;d.classList.remove('frozen');void d.offsetWidth;d.classList.add('frozen');setTimeout(()=>d.classList.remove('frozen'),D.wrongWait*1000);return}
  state='win';clearLater();snd('goal');
  const flash=el=>{const b=el.querySelector('.sy[data-s="'+s+'"]');if(b){b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')}};flash($('cCard'));flash(p.el.d);
  toast((p.bot?p.e+' ':'')+(p.name==='나'?'찾았다!':p.name+' 찾았다!'));
  setTimeout(()=>{p.n++;p.top=center;draw(p);state='play';nextCenter()},750)}
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function end(){state='end';clearLater();$('left').textContent='';$('cCard').innerHTML='';
  const r=ps.map(p=>({p,n:p.n})).sort((a,b)=>b.n-a.n);const w=r[0].p;const tie=r.length>1&&r[1].n===r[0].n;
  $('endE').textContent=solo&&w.bot?'😆':'🏆';$('endT').textContent=tie?'비겼어요!':solo&&!w.bot?'내가 이겼어요!':(w.bot?w.e+' ':'')+w.name+' 승리!';
  const box=$('rank');box.innerHTML='';r.forEach((x,k)=>{const d=document.createElement('div');const a=document.createElement('span');a.textContent=(k+1)+'등 '+(x.p.bot?x.p.e+' ':'')+x.p.name;const b=document.createElement('span');b.textContent=x.n+'장';d.append(a,b);box.appendChild(d)});
  snd(solo&&w.bot?'lose':'win');try{const k='twinSpot.games',t=(+localStorage.getItem(k)||0)+1;localStorage.setItem(k,t);Arcade.record&&Arcade.record('twinSpotGames',t)}catch(_){}
  setTimeout(()=>{$('endOv').hidden=false},700)}
function toTitle(){state='title';clearLater();$('seats').innerHTML='';$('cCard').innerHTML='';$('left').textContent='';$('endOv').hidden=true;$('titleOv').hidden=false;document.body.classList.remove('solo','many')}
// ---------- 처음 화면
function lvUI(){const box=$('levels');box.innerHTML='';D.levels.forEach((l,i)=>{const b=document.createElement('button');b.textContent=l.name;if(i===lvI)b.className='on';b.onclick=()=>{lvI=i;try{localStorage.setItem('twinSpot.lv',i)}catch(_){}snd('click');lvUI()};box.appendChild(b)})}lvUI();
D.modes.forEach(m=>{const b=document.createElement('button');b.className='ptBtn';b.textContent=m.name;b.onclick=()=>{snd('go');start(m)};$('modes').appendChild(b)});
$('againBtn').onclick=()=>{snd('click');round()};$('homeBtn').onclick=$('homeBtn2').onclick=()=>{snd('click');toTitle()};
window.__ts={get ps(){return ps},get center(){return center},get state(){return state},tap,makeCards,common};
});
