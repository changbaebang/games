/* 슛슛 농구 — 밑에서 위로 밀어 공을 던져요. 60초 동안 골을 많이! 3골 연속이면 불꽃 모드.
   골대·공·도와주기·골대 움직임·컴퓨터 친구는 data.json (미터 단위). */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const V3=A3D.view(D,{"fov":{"land":55,"port":72},"far":200,"camera":{"dist":0,"pitch":0}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#3a5aa0'});
scene.add(new THREE.HemisphereLight(0xffffff,0x8a6a4a,.85));const sun=new THREE.DirectionalLight(0xffffff,.5);sun.position.set(3,8,6);scene.add(sun);
const lam=A3D.lam,HP=D.hoop,BR=D.ball.r,G=D.ball.g;const HZ=-HP.dist,HY=HP.h,RR=HP.r,BZ=HZ-RR-.15;
// 체육관
A3D.cube(lam('#e8a860'),30,.2,30,0,-.1,-6,scene);for(let i=-7;i<=7;i++)A3D.cube(lam('#d89850'),.04,.21,30,i*1.2,-.1,-6,scene);
A3D.cube(lam('#4a6ac8'),30,10,.2,0,5,BZ-1.5,scene);A3D.cube(lam('#3a5ab0'),.2,10,30,-9,5,-6,scene);A3D.cube(lam('#3a5ab0'),.2,10,30,9,5,-6,scene);
for(let i=0;i<7;i++)A3D.cube(lam(['#ff6a5a','#ffc83a','#4ac87a','#6ac8ff','#b87aff','#ff8ac8','#ffffff'][i]),2.6,.7,.05,-7.8+i*2.6,5.2,BZ-1.38,scene);
for(let r=0;r<4;r++){A3D.cube(lam(['#6a7ad8','#5a6ac8'][r%2]),.9+r*.9,.5,30,-8.5+r*.45,.25+r*.5,-6,scene);A3D.cube(lam(['#6a7ad8','#5a6ac8'][r%2]),.9+r*.9,.5,30,8.5-r*.45,.25+r*.5,-6,scene)}
for(let i=0;i<14;i++){const s=i<7?-1:1,k=i%7;const f=A3D.label(['🐻','🐰','🐱','🐶','🦊','🐼','🐸'][(i*3)%7],'#fff',1.6);f.position.set(s*(7.6-(k%2)*.45),1.55+(k%2)*.5,-k*2.2+1);scene.add(f)}
const key=new THREE.Mesh(new THREE.PlaneGeometry(3.6,4.6),new THREE.MeshLambertMaterial({color:0xff8a5a,transparent:true,opacity:.35}));key.rotation.x=-Math.PI/2;key.position.set(0,.01,HZ+1.8);scene.add(key);
const line=new THREE.Mesh(new THREE.RingGeometry(1.75,1.85,32,1,0,Math.PI),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));line.rotation.x=-Math.PI/2;line.position.set(0,.012,HZ+3.6);scene.add(line);
// 골대 (움직이는 묶음)
const hoop=new THREE.Group();scene.add(hoop);
const board=A3D.cube(lam('#ffffff'),1.8,1.05,.05,0,HY+.45,BZ,hoop);A3D.cube(lam('#ff5a3a'),.59,.45,.06,0,HY+.27,BZ+.01,hoop);A3D.cube(lam('#ffffff'),.5,.36,.07,0,HY+.27,BZ+.012,hoop);
A3D.cube(lam('#5a5a6a'),.14,HY+.4,.14,0,(HY+.4)/2,BZ-.6,hoop);A3D.cube(lam('#5a5a6a'),.1,.1,.6,0,HY+.2,BZ-.3,hoop);
const rim=new THREE.Mesh(new THREE.TorusGeometry(RR,.02,8,28),lam('#ff4a2a'));rim.rotation.x=Math.PI/2;rim.position.set(0,HY,HZ);hoop.add(rim);
const net=new THREE.Mesh(new THREE.CylinderGeometry(RR,RR*.6,.42,14,3,true),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.8}));net.position.set(0,HY-.21,HZ);hoop.add(net);
const sb=A3D.label('0','#ffe066',2);sb.position.set(0,HY+1.3,BZ);hoop.add(sb);
camera.position.set(0,1.7,2.3);camera.lookAt(0,2.1,HZ);
// ---------- 공
const SPH=new THREE.SphereGeometry(BR,18,12);const bmats=D.ballColors.map(c=>new THREE.MeshLambertMaterial({color:new THREE.Color(c)}));
let balls=[],ready=null,state='title',timeLeft=0,score=0,streak=0,fireOn=false,hx=0,hdir=1,T=0,mode=null,ps=[],turn=0,botScore=0,botT=0,best=0;
try{best=+(localStorage.getItem('hoopShot.best')||0)}catch(_){}
function newReady(){const m=new THREE.Mesh(SPH,bmats[Math.floor(Math.random()*bmats.length)]);m.position.set(0,1.15,1.05);scene.add(m);for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.TorusGeometry(BR*1.001,.006,4,20),lam('#3a2010'));l.rotation.y=s*.9;m.add(l)}ready=m}
function shoot(power,side){if(!ready||state!=='play')return;const m=ready;ready=null;setTimeout(()=>{if(state==='play')newReady()},300);
  const sx=m.position.x,sy=m.position.y,sz=m.position.z,ty=HY+.05,tz=HZ;const Tt=.85+Math.hypot(tz-sz)*.07;const st=frame.st||D.stages[0];const tx=st.move?Math.sin((T+Tt)*st.speed)*st.move:hoop.position.x;
  // 딱 맞는 슛 → 밀기 세기·방향만큼 벗어나게 (assist 만큼 바르게 잡아 줘요)
  const A=D.assist;const pe=(power-1)*(1-A),ae=side*(1-A);const vxi=(tx-sx)/Tt,vzi=(tz-sz)/Tt,vyi=(ty-sy+.5*G*Tt*Tt)/Tt;const k=1+pe*.22;
  const ang=Math.atan2(vxi,-vzi)+ae*.28;const hs=Math.hypot(vxi,vzi)*k;const b={m,x:sx,y:sy,z:sz,vx:Math.sin(ang)*hs,vy:vyi*(1+pe*.1),vz:-Math.cos(ang)*hs,t:0,scored:false,hit:false};balls.push(b);snd('swap')}
function stepBall(b,dt){b.vy-=G*dt;const px=b.x,py=b.y,pz=b.z;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.t+=dt;
  const cx=hoop.position.x;// 림
  if(b.vy<0&&b.y>HY&&b.y<HY+.7&&Math.hypot(b.x-cx,b.z-HZ)<RR+.32){const a=D.assist*9*dt;b.vx+=(cx-b.x)*a*6;b.vz+=(HZ-b.z)*a*6}
  const dx=b.x-cx,dz=b.z-HZ,rad=Math.hypot(dx,dz)||1e-4;const qx=cx+dx/rad*RR,qz=HZ+dz/rad*RR;const ex=b.x-qx,ey=b.y-HY,ez=b.z-qz,ed=Math.hypot(ex,ey,ez);
  if(ed<BR+.02){const nx=ex/ed,ny=ey/ed,nz=ez/ed;const vn=b.vx*nx+b.vy*ny+b.vz*nz;if(vn<0){b.vx-=(1+D.ball.bounce)*vn*nx;b.vy-=(1+D.ball.bounce)*vn*ny;b.vz-=(1+D.ball.bounce)*vn*nz;b.hit=true;snd('tick')}b.x=qx+nx*(BR+.021);b.y=HY+ny*(BR+.021);b.z=qz+nz*(BR+.021)}
  // 판
  if(b.z-BR<BZ+.03&&pz-BR>=BZ+.03-1e-3&&Math.abs(b.x-cx)<.9&&b.y>HY-.08&&b.y<HY+.98&&b.vz<0){b.z=BZ+.03+BR;b.vz=-b.vz*D.ball.bounce;b.hit=true;snd('thud')}
  // 골인
  if(!b.scored&&py>=HY&&b.y<HY&&Math.hypot(b.x-cx,b.z-HZ)<RR-BR*.3){b.scored=true;goal(b)}
  if(b.y<BR){b.y=BR;b.vy=Math.abs(b.vy)*.5;b.vx*=.8;b.vz*=.8;if(Math.abs(b.vy)>1)snd('bounce',.6)}
  b.m.position.set(b.x,b.y,b.z);b.m.rotation.x-=dt*8}
function goal(b){streak++;const pts=fireOn?2:1;score+=pts;if(streak>=D.fire&&!fireOn){fireOn=true;toast('🔥 불꽃 모드! 2배');snd('level')}else toast(b.hit?'철썩! +'+pts:'슉! +'+pts+' 깔끔!');snd('goal');net.scale.y=1.4;sb.userData&&0;updSB();hud()}
function miss(){if(streak>0||fireOn){if(fireOn)toast('불꽃이 꺼졌어요');}streak=0;fireOn=false;hud()}
function updSB(){hoop.remove(sbH.m);sbH.m=A3D.label(String(score),fireOn?'#ff8a3a':'#ffe066',2);sbH.m.position.set(0,HY+1.3,BZ);hoop.add(sbH.m)}const sbH={m:sb};
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
// ---------- 흐름
function cur(){return ps[turn]}
function start(m){mode=m;ps=[];for(let i=0;i<m.humans;i++)ps.push({name:m.humans===1?'나':D.players[i].name,c:D.players[i].c,score:null});turn=0;$('titleOv').hidden=true;$('endOv').hidden=true;if(m.humans>1)askPass();else go()}
function askPass(){state='pass';$('passT').textContent=cur().name+' 차례!';$('passT').style.color=cur().c;$('passOv').hidden=false}
$('passBtn').onclick=()=>{$('passOv').hidden=true;go()};
function go(){for(const b of balls)scene.remove(b.m);balls=[];if(ready)scene.remove(ready);newReady();score=0;streak=0;fireOn=false;timeLeft=D.time;hx=0;hoop.position.x=0;botScore=0;botT=1;state='play';updSB();snd('go');toast('시작!');hud()}
function endTurn(){state='done';cur().score=score;if(mode.humans>1&&turn<mode.humans-1){setTimeout(()=>{turn++;askPass()},1200);return}setTimeout(final,1200)}
function final(){const lv=mode.bot!=null?D.levels[mode.bot]:null;const rows=ps.map(p=>({n:p.name,s:p.score,bot:false}));if(lv)rows.push({n:D.bots[0].e+' '+D.bots[0].name,s:botScore,bot:true});rows.sort((a,b)=>b.s-a.s);
  const w=rows[0];const tie=rows.length>1&&rows[1].s===w.s;const solo=mode.humans===1&&!lv;
  if(mode.humans===1){const me=ps[0].score;if(me>best){best=me;try{localStorage.setItem('hoopShot.best',best)}catch(_){}Arcade.record&&Arcade.record('hoopBest',best)}}
  $('endE').textContent=solo?'🏀':(w.bot&&!tie?'😆':'🏆');$('endT').textContent=solo?ps[0].score+'골!'+(ps[0].score>=best&&ps[0].score>0?' 최고 기록!':''):tie?'비겼어요!':w.bot?w.n+' 승리!':(mode.humans===1?'내가 이겼어요!':w.n+' 승리!');
  const box=$('rank');box.innerHTML='';rows.forEach((r,k)=>{const d=document.createElement('div');const a=document.createElement('span');a.textContent=(rows.length>1?(k+1)+'등 ':'')+r.n;const b=document.createElement('span');b.textContent=r.s+'점';d.append(a,b);box.appendChild(d)});
  $('endOv').hidden=false;snd(solo||!w.bot||tie?'win':'lose');bestUI()}
function bestUI(){$('best').textContent=best?'혼자 최고 기록 '+best+'점':''}bestUI();
function hud(){$('who').textContent=state==='title'?'':(mode&&mode.humans>1?cur().name:'');$('score').textContent=score;$('fire').textContent=fireOn?'🔥x2':streak?'연속 '+streak:'';const s=Math.max(0,Math.ceil(timeLeft));$('tm').textContent=state==='title'?'':'⏱ '+s;$('tm').className=s<=10?'hurry':'';
  $('botSc').textContent=mode&&mode.bot!=null&&state!=='title'?D.bots[0].e+' '+botScore:''}
D.modes.forEach(m=>{const b=document.createElement('button');b.className='ptBtn'+(m.humans>1?' soft':'');b.textContent=m.name;b.onclick=()=>{snd('go');start(m)};$('modes').appendChild(b)});
$('againBtn').onclick=()=>start(mode);$('homeBtn').onclick=$('homeBtn2').onclick=()=>{state='title';$('endOv').hidden=true;$('passOv').hidden=true;$('titleOv').hidden=false;hud()};
// ---------- 밀어 던지기
const cv=renderer.domElement;let sw=null;
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;sw={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointerup',e=>{if(!sw||sw.id!==e.pointerId)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;sw=null;if(dy>-25)return;const H=innerHeight,W=innerWidth;
  const power=clamp(-dy/(H*.32),.45,1.7);const side=clamp(dx/(Math.min(W,H)*.35),-1.2,1.2);shoot(power,side)});
addEventListener('keydown',e=>{if(e.code==='Space'&&state==='play'){e.preventDefault();shoot(1+rand(-.15,.15),rand(-.15,.15))}});
// ---------- 갱신
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
  if(state==='play'){timeLeft-=dt;let st=D.stages[0];for(const s of D.stages)if(timeLeft<=s.at)st=s;if(st!==frame.st){frame.st=st;if(st.say)toast(st.say)}
    hx=st.move?Math.sin(T*st.speed)*st.move:hx*.95;hoop.position.x=hx;
    if(mode.bot!=null){botT-=dt;if(botT<=0){const L=D.levels[mode.bot];botT=rand(L.rate[0],L.rate[1]);if(Math.random()<L.acc){botScore++;hud()}}}
    if(timeLeft<=0){timeLeft=0;endTurn()}hud()}
  for(let i=balls.length-1;i>=0;i--){const b=balls[i];for(let k=0;k<4;k++)stepBall(b,dt/4);if(b.t>3.2){if(!b.scored)miss();scene.remove(b.m);balls.splice(i,1)}}
  net.scale.y+=(1-net.scale.y)*Math.min(1,dt*6);
  if(ready){ready.position.y=1.15+Math.sin(T*3)*.03}
  renderer.render(scene,camera);requestAnimationFrame(frame)}
requestAnimationFrame(frame);hud();
window.__hs={shoot,get state(){return state},get score(){return score},start,get balls(){return balls},set assist(v){D.assist=v}};
});
