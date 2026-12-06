/* 조각 퍼즐 경주 — 조각을 끌고 돌리고 뒤집어 모양 판을 빈틈없이 채워요. 먼저 채우면 보석을 많이 받아요.
   모양 판은 조각을 서로 붙여 가며 만들어서 언제나 풀 수 있어요. 조각·난이도·보석은 data.json. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=cells=>{const mr=Math.min(...cells.map(c=>c[0])),mc=Math.min(...cells.map(c=>c[1]));return cells.map(([r,c])=>[r-mr,c-mc]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const rot=cells=>norm(cells.map(([r,c])=>[c,-r])),flipC=cells=>norm(cells.map(([r,c])=>[r,-c]));
const dims=cells=>[Math.max(...cells.map(c=>c[0]))+1,Math.max(...cells.map(c=>c[1]))+1];
let lvI=1;try{lvI=+(localStorage.getItem('pieceRace.lv')||1)}catch(_){}
const LV=()=>D.levels[lvI];
let mode=null,ps=[],round=0,shape=null,sol=[],pcs=[],sel=null,state='title',t0=0,timeLeft=0,results=[],turnH=0,timer=null;
// ---------- 모양 판 만들기 (조각을 서로 붙여서)
function genShape(){for(let tries=0;tries<200;tries++){const kinds=[];const pool=LV().kinds;for(let i=0;i<LV().count;i++)kinds.push(pool[Math.floor(Math.random()*pool.length)]);
    const occ=new Map(),place=[];let ok=true;
    for(const k of kinds){let cells=D.pieces[k].map(x=>x.slice());const ro=Math.floor(Math.random()*4);for(let i=0;i<ro;i++)cells=rot(cells);if(Math.random()<.5)cells=flipC(cells);
      let best=null,bs=-1e9;for(let t=0;t<120;t++){const or=place.length?Math.floor(rand(-4,6)):0,oc=place.length?Math.floor(rand(-4,6)):0;const abs=cells.map(([r,c])=>[r+or,c+oc]);
        if(abs.some(([r,c])=>occ.has(r+','+c)))continue;let adj=0;for(const [r,c] of abs)for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]])if(occ.has((r+dr)+','+(c+dc)))adj++;if(place.length&&!adj)continue;
        const all=[...occ.keys()].map(s=>s.split(',').map(Number)).concat(abs);const [h,w]=dims(norm(all));if(h>5||w>6)continue;const sc=adj*2-(h*w)*.6+Math.random();if(sc>bs){bs=sc;best=abs}}
      if(!best){ok=false;break}for(const [r,c] of best)occ.set(r+','+c,1);place.push({k,cells:best})}
    if(!ok)continue;const all=[...occ.keys()].map(s=>s.split(',').map(Number));const mr=Math.min(...all.map(c=>c[0])),mc=Math.min(...all.map(c=>c[1]));
    return {cells:new Set(all.map(([r,c])=>(r-mr)+','+(c-mc))),h:Math.max(...all.map(c=>c[0]))-mr+1,w:Math.max(...all.map(c=>c[1]))-mc+1,sol:place.map(p=>({k:p.k,cells:p.cells.map(([r,c])=>[r-mr,c-mc])}))}}}
// ---------- 화면 배치
const play=$('play');let cs=40,ox=0,oy=0,bx=0,by=0;
function layoutFor(Wu){let x=0,y=0,rowH=0;const slots=[];for(const p of pcs){const [h,w]=dims(p.cells);if(x>0&&x+w>Wu){x=0;y+=rowH+1;rowH=0}slots.push([x,y]);x+=w+1;rowH=Math.max(rowH,h)}return {slots,trayH:y+rowH}}
function layout(){const W=innerWidth,H=innerHeight-170;let best=null;
  for(let Wu=Math.max(shape.w+1,5);Wu<=13;Wu++){const L=layoutFor(Wu);const Hu=shape.h+1.5+L.trayH;const c=Math.floor(Math.min(W/(Wu+.5),H/Hu,72));if(!best||c>best.c)best={c,Wu,L,Hu}}
  cs=best.c;const Wu=best.Wu;ox=(W-Wu*cs)/2;oy=100+(H-best.Hu*cs)/2;bx=Math.floor((Wu-shape.w)/2);by=0;return {slots:best.L.slots,ty:shape.h+1.5}}
function draw(){play.innerHTML='';for(const k of shape.cells){const [r,c]=k.split(',').map(Number);const d=document.createElement('div');d.className='bcell';d.style.cssText=`left:${ox+(bx+c)*cs+2}px;top:${oy+(by+r)*cs+2}px;width:${cs-4}px;height:${cs-4}px`;play.appendChild(d)}
  for(const p of pcs){const d=document.createElement('div');d.className='pc';d.style.setProperty('--c',p.c);p.el=d;play.appendChild(d);bind(p);paint(p)}}
function paint(p){const d=p.el;d.innerHTML='';const [h,w]=dims(p.cells);d.style.width=w*cs+'px';d.style.height=h*cs+'px';d.style.left=ox+p.x*cs+'px';d.style.top=oy+p.y*cs+'px';
  for(const [r,c] of p.cells){const i=document.createElement('i');i.style.cssText=`left:${c*cs+1.5}px;top:${r*cs+1.5}px;width:${cs-3}px;height:${cs-3}px`;d.appendChild(i)}d.classList.toggle('sel',p===sel);d.classList.toggle('on',!!p.on)}
function setup(){const g=genShape();shape=g;sol=g.sol;const cols=shuffle(D.colors.slice());
  pcs=shuffle(g.sol.map((s,i)=>{let cells=norm(s.cells);const ro=Math.floor(Math.random()*4);for(let k=0;k<ro;k++)cells=rot(cells);if(Math.random()<.5)cells=flipC(cells);return {cells,c:cols[i%cols.length],x:0,y:0,on:false,sol:s}}));
  const L=layout();pcs.forEach((p,i)=>{p.x=L.slots[i][0];p.y=L.ty+L.slots[i][1];p.home=[p.x,p.y]});sel=null;draw()}
function relayout(){if(!shape)return;const L=layout();pcs.forEach((p,i)=>{if(!p.on){p.x=L.slots[i][0];p.y=L.ty+L.slots[i][1]}});draw()}
addEventListener('resize',relayout);
// ---------- 끌기·돌리기
function occupied(except){const s=new Set();for(const p of pcs)if(p.on&&p!==except)for(const [r,c] of p.cells)s.add((p.y-by+r)+','+(p.x-bx+c));return s}
function snap(p){const gx=Math.round(p.x-bx),gy=Math.round(p.y-by);const occ=occupied(p);const fits=p.cells.every(([r,c])=>{const k=(gy+r)+','+(gx+c);return shape.cells.has(k)&&!occ.has(k)});
  if(fits){p.x=bx+gx;p.y=by+gy;p.on=true;snd('place')}else p.on=false;paint(p);check()}
function bind(p){p.el.addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();sel=p;pcs.forEach(paint);const sx=e.clientX,sy=e.clientY,px=p.x,py=p.y;let moved=false;p.el.classList.add('drag');try{p.el.setPointerCapture(e.pointerId)}catch(_){}
  const mv=ev=>{if(ev.pointerId!==e.pointerId)return;const dx=(ev.clientX-sx)/cs,dy=(ev.clientY-sy)/cs;if(Math.abs(dx)+Math.abs(dy)>.15)moved=true;p.x=px+dx;p.y=py+dy;p.el.style.left=ox+p.x*cs+'px';p.el.style.top=oy+p.y*cs+'px'};
  const up=ev=>{if(ev.pointerId!==e.pointerId)return;p.el.removeEventListener('pointermove',mv);p.el.removeEventListener('pointerup',up);p.el.removeEventListener('pointercancel',up);p.el.classList.remove('drag');
    if(!moved){paint(p);return}snap(p)};
  p.el.addEventListener('pointermove',mv);p.el.addEventListener('pointerup',up);p.el.addEventListener('pointercancel',up);snd('click')})}
function turnSel(f){if(!sel||state!=='play')return;const p=sel;const [h0,w0]=dims(p.cells);p.cells=f(p.cells);const [h1,w1]=dims(p.cells);p.x+=Math.round((w0-w1)/2);p.y+=Math.round((h0-h1)/2);snd('swap');if(p.on)snap(p);else paint(p)}
$('rotB').onclick=()=>turnSel(rot);$('flipB').onclick=()=>turnSel(flipC);
addEventListener('keydown',e=>{if(e.code==='KeyR')turnSel(rot);if(e.code==='KeyF')turnSel(flipC)});
function check(){if(state!=='play')return;if(pcs.every(p=>p.on)){const t=(performance.now()-t0)/1000;finishHuman(t)}}
// ---------- 경주
function racersUI(){const b=$('racers');b.innerHTML='';ps.forEach(p=>{const s=document.createElement('span');s.style.setProperty('--c',p.c);s.textContent=(p.bot?p.e+' ':'')+p.name+' 💎'+p.gems+(p.t!=null&&p.t<1e9?' ✔':'');if(p.t!=null&&p.t<1e9)s.className='done';b.appendChild(s)})}
function start(m){mode=m;ps=[];for(let i=0;i<m.humans;i++){const q=D.players[i];ps.push({name:m.humans===1?'나':q.name,c:q.c,bot:false,gems:0})}for(let i=0;i<m.bots;i++){const b=D.bots[i];ps.push({name:b.name,c:b.c,bot:true,e:b.e,gems:0})}
  round=0;$('titleOv').hidden=true;nextRound()}
function nextRound(){round++;$('roundOv').hidden=true;ps.forEach(p=>{p.t=null});setup();turnH=0;if(mode.humans>1)askPass();else go()}
function askPass(){const p=ps[turnH];$('passT').textContent=p.name+' 차례! ('+round+'/'+D.rounds+'판)';$('passT').style.color=p.c;$('passOv').hidden=false;state='pass';
  // 같은 문제를 처음 모양으로
  const L=layout();pcs.forEach((q,i)=>{q.on=false;q.x=q.home[0];q.y=q.home[1]});sel=null;draw()}
$('passBtn').onclick=()=>{$('passOv').hidden=true;go()};
function go(){state='play';t0=performance.now();timeLeft=D.timeLimit;const who=mode.humans>1?ps[turnH].name+' 도전!':'판 '+round+' / '+D.rounds;$('who').textContent=who;
  ps.forEach(p=>{if(p.bot)p.bt=rand(LV().bot[0],LV().bot[1])});racersUI();snd('go');clearInterval(timer);timer=setInterval(tick,100)}
function tick(){if(state!=='play')return;const t=(performance.now()-t0)/1000;timeLeft=D.timeLimit-t;$('timeFill').style.width=Math.max(0,timeLeft/D.timeLimit*100)+'%';
  for(const p of ps)if(p.bot&&p.t==null&&t>=p.bt){p.t=p.bt;snd('pop');toast(p.e+' '+p.name+' 다 했다!');racersUI()}
  if(timeLeft<=0)finishHuman(1e9)}
function finishHuman(t){const h=mode.humans>1?ps[turnH]:ps.find(p=>!p.bot);h.t=t;state='done';clearInterval(timer);
  if(t<1e9){snd('goal');toast('다 했다! '+t.toFixed(1)+'초')}else{snd('bad');toast('시간 끝! 정답은 이거예요');showSolution()}racersUI();
  setTimeout(()=>{if(mode.humans>1&&turnH<mode.humans-1){turnH++;askPass();return}endRound()},t<1e9?1300:2600)}
function showSolution(){for(const p of pcs){const s=p.sol.cells;p.cells=norm(s);p.x=bx+Math.min(...s.map(c=>c[1]));p.y=by+Math.min(...s.map(c=>c[0]));p.on=true;paint(p)}}
function endRound(){for(const p of ps)if(p.t==null)p.t=p.bot?p.bt:1e9;const order=ps.slice().sort((a,b)=>a.t-b.t);order.forEach((p,k)=>{if(p.t<1e9)p.gems+=D.gems[Math.min(k,D.gems.length-1)]||0});
  if(ps.length===1&&ps[0].t<1e9&&ps[0].gems===0)ps[0].gems+=1;
  const last=round>=D.rounds;const b=$('rank');b.innerHTML='';const list=last?ps.slice().sort((a,b)=>b.gems-a.gems):order;
  list.forEach((p,k)=>{const d=document.createElement('div');const a=document.createElement('span');a.textContent=(k+1)+'등 '+(p.bot?p.e+' ':'')+p.name;const c=document.createElement('span');c.textContent=last?'💎'+p.gems:(p.t<1e9?p.t.toFixed(1)+'초':'못 했어요')+' · 💎'+p.gems;d.append(a,c);b.appendChild(d)});
  if(last){const w=list[0];const solo=mode.humans===1;$('rE').textContent=solo&&w.bot?'😆':'🏆';$('rT').textContent=ps.length===1?'💎 '+w.gems+'개 모았어요!':solo&&!w.bot?'내가 이겼어요!':(w.bot?w.e+' ':'')+w.name+' 승리!';$('nextBtn').textContent='한 게임 더!';snd(solo&&w.bot?'lose':'win');
    try{const k='pieceRace.games',t=(+localStorage.getItem(k)||0)+1;localStorage.setItem(k,t);Arcade.record&&Arcade.record('pieceRaceGames',t)}catch(_){}}
  else{$('rE').textContent='💎';$('rT').textContent=round+'판 결과';$('nextBtn').textContent='다음 판'}
  $('roundOv').hidden=false;racersUI()}
$('nextBtn').onclick=()=>{snd('click');if(round>=D.rounds){ps.forEach(p=>p.gems=0);round=0}nextRound()};
function toTitle(){state='title';clearInterval(timer);play.innerHTML='';$('roundOv').hidden=true;$('passOv').hidden=true;$('titleOv').hidden=false;$('racers').innerHTML='';$('who').textContent='';$('timeFill').style.width='100%'}
$('homeBtn').onclick=$('homeBtn2').onclick=()=>{snd('click');toTitle()};
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function lvUI(){const box=$('levels');box.innerHTML='';D.levels.forEach((l,i)=>{const b=document.createElement('button');b.textContent=l.name;if(i===lvI)b.className='on';b.onclick=()=>{lvI=i;try{localStorage.setItem('pieceRace.lv',i)}catch(_){}snd('click');lvUI()};box.appendChild(b)})}lvUI();
D.modes.forEach(m=>{const b=document.createElement('button');b.className='ptBtn';b.textContent=m.name;b.onclick=()=>{snd('go');start(m)};$('modes').appendChild(b)});
window.__pr={get pcs(){return pcs},get shape(){return shape},get sol(){return sol},get state(){return state},solve:()=>{showSolution();check()},snap,get ps(){return ps},genShape};
});
