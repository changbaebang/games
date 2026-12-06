/* 통통 배구 — 옆에서 보는 1:1 배구. 점프해서 공중에서 치면 스파이크!
   코트·공·선수·컴퓨터 친구 실력은 data.json (가로 480 × 세로 300 기준). */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const C=D.court,BW=C.w,BH=C.h,G=C.ground,NX=BW/2,NW=C.netW,NT=G-C.netH,BR=D.ball.r,PR=D.player.r;
const cv=$('cv'),x=cv.getContext('2d');let sc=1;
function fit(){const coarse=matchMedia('(pointer:coarse)').matches;const availH=innerHeight-(coarse?150:50);sc=Math.min((innerWidth-12)/BW,availH/BH);const dpr=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(BW*sc*dpr);cv.height=Math.round(BH*sc*dpr);cv.style.width=BW*sc+'px';cv.style.height=BH*sc+'px';cv.style.top=Math.max(6,(availH-BH*sc)/2)+'px';document.body.classList.toggle('port',innerHeight>innerWidth);x.setTransform(sc*dpr,0,0,sc*dpr,0,0)}
addEventListener('resize',fit);fit();
let lvI=1;try{lvI=+(localStorage.getItem('volleyJump.lv')||1)}catch(_){}
let state='title',solo=true,P=[],ball=null,score=[0,0],server=0,pause=0,T=0,shake=0,msg='',msgT=0,parts=[];
function newPlayer(i){return {i,x:i?BW*.78:BW*.22,y:G,vx:0,vy:0,on:true,spikeT:0,cool:0,hitCool:0,face:i?-1:1,in:{l:0,r:0,j:0,h:0,d:0},ai:{tx:0,t:0,err:0}}}
function serve(){const s=P[server];ball={x:s.x+(server?-6:6),y:70,vx:0,vy:0,last:-1};pause=.6;for(const p of P){p.x=p.i?BW*.78:BW*.22;p.y=G;p.vx=p.vy=0;p.ai.err=rand(-1,1)*D.levels[lvI].err}}
function start(isSolo){solo=isSolo;document.body.classList.toggle('solo',solo);document.body.classList.toggle('duo',!solo);P=[newPlayer(0),newPlayer(1)];score=[0,0];server=0;state='play';$('titleOv').hidden=true;$('endOv').hidden=true;serve();snd('go');
  $('help').textContent=solo?'←→ 움직이기 · ↑ 점프 · Z/Space 치기 (↓ 누르고 치면 세게)':'왼쪽 A·D 움직이기 W 점프 F 치기 · 오른쪽 ←→ ↑ Enter'}
// ---------- 입력
const keys={};
addEventListener('keydown',e=>{if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();keys[e.code]=true;if(e.repeat)return;
  if(state!=='play')return;const hitK=solo?['KeyZ','KeyX','Space','Enter','KeyF']:null;
  if(solo&&hitK.includes(e.code))P[0].in.hp=1;if(!solo&&e.code==='KeyF')P[0].in.hp=1;if(!solo&&(e.code==='Enter'||e.code==='Slash'||e.code==='Period'))P[1].in.hp=1});
addEventListener('keyup',e=>{keys[e.code]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const touch=[{},{}];
document.querySelectorAll('.pad button').forEach(b=>{const on=v=>e=>{e.preventDefault();const p=solo?0:+b.dataset.p;const k=b.dataset.k;touch[p][k]=v;b.classList.toggle('on',v);if(v&&k==='h'&&P[p])P[p].in.hp=1;if(v&&k==='j'&&P[p])P[p].in.jp=1};
  b.addEventListener('pointerdown',on(true));b.addEventListener('pointerup',on(false));b.addEventListener('pointercancel',on(false));b.addEventListener('pointerleave',on(false))});
function readInput(p){const t=touch[p.i];if(solo&&p.i===0){p.in.l=keys.ArrowLeft||keys.KeyA||t.l;p.in.r=keys.ArrowRight||keys.KeyD||t.r;p.in.j=keys.ArrowUp||keys.KeyW||t.j||p.in.jp;p.in.d=keys.ArrowDown||keys.KeyS}
  else if(!solo&&p.i===0){p.in.l=keys.KeyA||t.l;p.in.r=keys.KeyD||t.r;p.in.j=keys.KeyW||t.j||p.in.jp;p.in.d=keys.KeyS}
  else if(!solo&&p.i===1){p.in.l=keys.ArrowLeft||t.l;p.in.r=keys.ArrowRight||t.r;p.in.j=keys.ArrowUp||t.j||p.in.jp;p.in.d=keys.ArrowDown}p.in.jp=0}
// ---------- 컴퓨터 친구
function landX(){let bx=ball.x,by=ball.y,vx=ball.vx,vy=ball.vy;for(let k=0;k<240;k++){const dt=1/60;vy+=D.ball.g*dt;bx+=vx*dt;by+=vy*dt;if(bx<BR){bx=BR;vx=-vx}if(bx>BW-BR){bx=BW-BR;vx=-vx}if(by>G-PR*1.6&&vy>0)return bx}return bx}
function ai(p,dt){const L=D.levels[lvI],a=p.ai;a.t-=dt;const myL=NX+NW/2+PR,myR=BW-PR;
  if(a.t<=0){a.t=L.react;const lx=landX();a.tx=lx>NX?clamp(lx+8+a.err,myL,myR):BW*.75}
  const dx=a.tx-p.x;p.in.l=dx<-6;p.in.r=dx>6;p.in.d=0;p.in.j=0;
  const bdx=ball.x-p.x,bdy=(p.y-PR)-ball.y;if(ball.x>NX&&Math.abs(bdx)<40&&bdy>40&&bdy<170&&ball.vy>-50&&p.on&&Math.random()<.5)p.in.j=1;
  if(!p.on&&Math.hypot(bdx,bdy)<D.spike.reach+18&&ball.x>NX&&Math.random()<L.spike*.3){p.in.hp=1;p.in.d=Math.random()<.5}}
// ---------- 물리
function step(dt){if(state!=='play')return;T+=dt;if(msgT>0)msgT-=dt;shake=Math.max(0,shake-dt*3);
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=400*dt;if(q.t<=0)parts.splice(i,1)}
  for(const p of P){if(solo&&p.i===1)ai(p,dt);else readInput(p)}
  if(pause>0){pause-=dt;for(const p of P)p.in.hp=0;return}
  for(const p of P){const pl=D.player;p.vx=(p.in.r?1:0)-(p.in.l?1:0);p.x+=p.vx*pl.speed*dt;if(p.vx)p.face=p.vx>0?1:-1;
    if(p.in.j&&p.on){p.vy=-pl.jump;p.on=false;snd('jump')}p.vy+=pl.g*dt;p.y+=p.vy*dt;if(p.y>=G){p.y=G;p.vy=0;p.on=true}
    const lo=p.i?NX+NW/2+PR:PR,hi=p.i?BW-PR:NX-NW/2-PR;p.x=clamp(p.x,lo,hi);
    p.spikeT=Math.max(0,p.spikeT-dt);p.cool=Math.max(0,p.cool-dt);p.hitCool=Math.max(0,p.hitCool-dt);
    if(p.in.hp){p.in.hp=0;if(p.cool<=0){p.spikeT=.2;p.cool=D.spike.cool;p.swing=.2}}p.swing=Math.max(0,(p.swing||0)-dt)}
  const b=ball;b.vy+=D.ball.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)*.9}if(b.x>BW-BR){b.x=BW-BR;b.vx=-Math.abs(b.vx)*.9}if(b.y<BR){b.y=BR;b.vy=Math.abs(b.vy)*.7}
  // 네트
  if(b.y+BR>NT&&Math.abs(b.x-NX)<NW/2+BR){if(b.y<NT+6&&b.vy>0&&Math.abs(b.x-NX)<NW/2+BR*.6){b.y=NT-BR;b.vy=-Math.abs(b.vy)*.6;b.vx+=(b.x<NX?-60:60)}else{b.x=b.x<NX?NX-NW/2-BR:NX+NW/2+BR;b.vx=-b.vx*.7}snd('tick')}
  // 선수와 부딪히기
  for(const p of P){const cx=p.x,cy=p.y-PR;const dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy);const dir=p.i?-1:1;
    if(p.spikeT>0&&!p.on&&d<D.spike.reach+BR&&b.y<cy+10){// 스파이크
      const a=p.in.d?.95:.42;const s=D.spike.power*(p.in.d?1.08:1);b.vx=dir*s*Math.cos(a);b.vy=s*Math.sin(a);p.spikeT=0;p.hitCool=.2;shake=.6;snd('slam');burst(b.x,b.y,'#ffe066');say(p,'스파이크!');continue}
    if(d<PR+BR&&p.hitCool<=0){const nx=dx/(d||1),ny=dy/(d||1);const k=D.ball.bounce;b.vx=nx*k*.75+dir*70+p.vx*40;b.vy=Math.min(-260,ny*k-140);b.x=cx+nx*(PR+BR+1);b.y=cy+ny*(PR+BR+1);p.hitCool=.15;snd('bounce');burst(b.x,b.y,'#fff')}}
  const sp=Math.hypot(b.vx,b.vy);if(sp>D.ball.max){b.vx*=D.ball.max/sp;b.vy*=D.ball.max/sp}
  if(b.y+BR>=G){b.y=G-BR;const pt=b.x<NX?1:0;score[pt]++;server=pt;snd(solo?(pt===0?'coin':'bad'):'coin');burst(b.x,G,'#e8c070',14);shake=.4;
    const who=solo?(pt===0?'내 점수!':D.chars[1].name+' 점수'):D.chars[pt].name+' 점수!';msg=who;msgT=1.2;
    if(score[pt]>=D.win){state='end';setTimeout(end,900);return}pause=1.3;setTimeout(()=>{if(state==='play')serve()},1250)}}
function burst(px,py,c,n){for(let i=0;i<(n||8);i++)parts.push({x:px,y:py,vx:rand(-140,140),vy:rand(-200,-40),t:rand(.3,.6),c})}
function say(p,t){p.say=t;p.sayT=.8}
function end(){const w=score[0]>score[1]?0:1;const meWin=w===0;$('endE').textContent=solo&&!meWin?'😆':'🏆';$('endT').textContent=solo?(meWin?'내가 이겼어요!':D.chars[1].name+' 승리!'):D.chars[w].name+' 승리!';
  $('endS').textContent=score[0]+' : '+score[1];$('endOv').hidden=false;snd(solo&&!meWin?'lose':'win');
  if(solo&&meWin)try{const k='volleyJump.wins',t=(+localStorage.getItem(k)||0)+1;localStorage.setItem(k,t);Arcade.record&&Arcade.record('volleyWins',t)}catch(_){}}
// ---------- 그리기
function drawChar(p){const ch=D.chars[p.i];const cx=p.x,cy=p.y-PR,face=p.i?-1:1;x.save();x.translate(cx,cy);
  const sq=p.on?1:1.06;x.scale(1/sq,sq);
  // 귀
  x.fillStyle=ch.c;if(ch.ear==='long'){for(const s of [-1,1]){x.save();x.rotate(s*.25);x.beginPath();x.ellipse(s*10,-PR-10,7,18,0,0,7);x.fill();x.fillStyle='#ff9ab8';x.beginPath();x.ellipse(s*10,-PR-10,3.5,12,0,0,7);x.fill();x.fillStyle=ch.c;x.restore()}}
  else for(const s of [-1,1]){x.beginPath();x.arc(s*17,-PR+4,9,0,7);x.fill();x.fillStyle='#8a5a3a';x.beginPath();x.arc(s*17,-PR+4,4.5,0,7);x.fill();x.fillStyle=ch.c}
  x.beginPath();x.arc(0,0,PR,0,7);x.fill();x.fillStyle=ch.c2;x.beginPath();x.ellipse(face*4,9,16,14,0,0,7);x.fill();
  x.fillStyle='#2a2050';for(const s of [-1,1]){x.beginPath();x.ellipse(face*6+s*8,-6,3,4,0,0,7);x.fill()}x.fillStyle='#ff8aa8';for(const s of [-1,1]){x.beginPath();x.ellipse(face*6+s*14,2,4,2.4,0,0,7);x.fill()}
  x.strokeStyle='#2a2050';x.lineWidth=2;x.beginPath();x.arc(face*6,1,4,.2,Math.PI-.2);x.stroke();
  // 팔 (치기)
  x.fillStyle=ch.c;const sw=p.swing>0;x.save();x.translate(face*22,4);x.rotate(face*(sw?-2.4:.9));x.beginPath();x.ellipse(0,9,5.5,11,0,0,7);x.fill();x.restore();
  x.restore();
  if(p.sayT>0){p.sayT-=1/60;x.font='14px Jua, sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='#fff';x.strokeText(p.say,cx,cy-PR-26);x.fillStyle='#ff5a3a';x.fillText(p.say,cx,cy-PR-26)}}
function draw(){x.save();if(shake>0)x.translate(rand(-2,2)*shake*3,rand(-2,2)*shake*3);
  const g=x.createLinearGradient(0,0,0,G);g.addColorStop(0,'#7ac8ff');g.addColorStop(1,'#cdeeff');x.fillStyle=g;x.fillRect(-10,-10,BW+20,G+10);
  x.fillStyle='#fff';for(let i=0;i<4;i++){const cx=((i*140+T*12)%(BW+120))-60,cy=40+(i%2)*30;x.globalAlpha=.85;x.beginPath();x.arc(cx,cy,16,0,7);x.arc(cx+18,cy-6,20,0,7);x.arc(cx+38,cy,15,0,7);x.fill()}x.globalAlpha=1;
  x.fillStyle='#ffe28a';x.fillRect(-10,G,BW+20,BH-G+10);x.fillStyle='#f0c860';x.fillRect(-10,G,BW+20,4);
  // 네트
  x.fillStyle='#fff';x.fillRect(NX-NW/2,NT,NW,G-NT);x.fillStyle='#ff6a6a';x.fillRect(NX-NW/2-2,NT-4,NW+4,8);x.strokeStyle='rgba(0,0,0,.15)';x.lineWidth=1;for(let y=NT+8;y<G;y+=10){x.beginPath();x.moveTo(NX-NW/2,y);x.lineTo(NX+NW/2,y);x.stroke()}
  // 점수
  x.font='34px Jua, sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#fff';for(const [i,sx] of [[0,BW*.25],[1,BW*.75]]){x.strokeText(score[i],sx,42);x.fillStyle=i?'#8a5a3a':'#ff5a8a';x.fillText(score[i],sx,42)}
  if(ball){x.fillStyle='rgba(0,0,0,.12)';const sh=clamp(1-(G-ball.y)/250,.3,1);x.beginPath();x.ellipse(ball.x,G+3,BR*sh,5*sh,0,0,7);x.fill()}
  for(const p of P){x.fillStyle='rgba(0,0,0,.15)';x.beginPath();x.ellipse(p.x,G+3,PR*.9,5,0,0,7);x.fill();drawChar(p)}
  if(ball){const b=ball;x.save();x.translate(b.x,b.y);x.rotate(b.x/20);x.fillStyle='#fff';x.beginPath();x.arc(0,0,BR,0,7);x.fill();x.strokeStyle='#ffb83a';x.lineWidth=3;for(const a of [0,2.1,4.2]){x.beginPath();x.arc(0,0,BR-2,a,a+1.4);x.stroke()}x.strokeStyle='#3a8aff';x.beginPath();x.moveTo(-BR+2,0);x.quadraticCurveTo(0,6,BR-2,0);x.stroke();x.restore()}
  for(const q of parts){x.globalAlpha=Math.max(0,q.t*2);x.fillStyle=q.c;x.beginPath();x.arc(q.x,q.y,3,0,7);x.fill()}x.globalAlpha=1;
  if(msgT>0){x.font='30px Jua, sans-serif';x.lineWidth=6;x.strokeStyle='#fff';x.strokeText(msg,BW/2,BH/2-30);x.fillStyle='#ff8a3a';x.fillText(msg,BW/2,BH/2-30)}
  x.restore()}
let last=performance.now(),acc=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;acc+=dt;while(acc>=1/120){step(1/120);acc-=1/120}if(state!=='title'||1)draw();requestAnimationFrame(frame)}
// ---------- 처음 화면
$('winN').textContent=D.win;
function lvUI(){const box=$('levels');box.innerHTML='';D.levels.forEach((l,i)=>{const b=document.createElement('button');b.textContent=l.name;if(i===lvI)b.className='on';b.onclick=()=>{lvI=i;try{localStorage.setItem('volleyJump.lv',i)}catch(_){}snd('click');lvUI()};box.appendChild(b)})}lvUI();
$('soloBtn').onclick=()=>start(true);$('duoBtn').onclick=()=>start(false);$('againBtn').onclick=()=>start(solo);
$('homeBtn').onclick=$('homeBtn2').onclick=()=>{state='title';$('endOv').hidden=true;$('titleOv').hidden=false;ball=null};
P=[newPlayer(0),newPlayer(1)];requestAnimationFrame(frame);
window.__vj={get P(){return P},get ball(){return ball},get score(){return score},get state(){return state},start};
});
