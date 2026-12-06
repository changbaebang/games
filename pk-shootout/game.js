/* 뻥뻥 승부차기 — 번갈아 차고 막아요. 찰 때는 밀어서 골대 안 원하는 곳으로, 막을 때는 오는 쪽을 눌러 골키퍼를 날려요.
   골대·공·골키퍼·컴퓨터 친구 실력은 data.json (미터 단위). */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const V3=A3D.view(D,{"fov":{"land":52,"port":70},"far":300,"camera":{"dist":0,"pitch":0}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#1a2a4a'});
scene.add(new THREE.HemisphereLight(0xffffff,0x3a6a3a,.9));const sun=new THREE.DirectionalLight(0xffffff,.5);sun.position.set(-4,12,8);scene.add(sun);
const lam=A3D.lam,GW=D.goal.w,GH=D.goal.h,GZ=-D.goal.dist,BR=D.ball.r,K=D.keeper;
// 경기장
for(let i=-6;i<6;i++)A3D.cube(lam(i%2?'#4ab85a':'#58c868'),60,.1,3,0,-.05,GZ+i*3+2,scene);
const box=(w,d,z)=>{for(const [x0,z0,x1,z1] of [[-w/2,z,w/2,z],[-w/2,z,-w/2,GZ],[w/2,z,w/2,GZ]])A3D.cube(lam('#ffffff'),Math.max(.08,Math.abs(x1-x0)),.02,Math.max(.08,Math.abs(z1-z0)),(x0+x1)/2,.01,(z0+z1)/2,scene)};box(16.5*1.4,0,GZ+16.5);box(18.32,0,GZ+5.5);
A3D.cube(lam('#ffffff'),40,.02,.1,0,.01,GZ,scene);const spot=new THREE.Mesh(new THREE.CircleGeometry(.15,16),new THREE.MeshBasicMaterial({color:0xffffff}));spot.rotation.x=-Math.PI/2;spot.position.set(0,.015,0);scene.add(spot);
// 골대·그물
const post=lam('#ffffff');A3D.cube(post,.12,GH,.12,-GW/2,GH/2,GZ,scene);A3D.cube(post,.12,GH,.12,GW/2,GH/2,GZ,scene);A3D.cube(post,GW+.12,.12,.12,0,GH,GZ,scene);
const netM=new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.5});const net=new THREE.Mesh(new THREE.PlaneGeometry(GW,GH,16,6),netM);net.position.set(0,GH/2,GZ-1.6);scene.add(net);
for(const s of [-1,1]){const sn=new THREE.Mesh(new THREE.PlaneGeometry(1.6,GH,4,6),netM);sn.rotation.y=Math.PI/2;sn.position.set(s*GW/2,GH/2,GZ-.8);scene.add(sn)}const tn=new THREE.Mesh(new THREE.PlaneGeometry(GW,1.6,16,4),netM);tn.rotation.x=Math.PI/2;tn.position.set(0,GH,GZ-.8);scene.add(tn);
// 관중석
for(let r=0;r<5;r++)A3D.cube(lam(['#3a4a8a','#4a5a9a'][r%2]),60,.8,1.6,0,.4+r*.8,GZ-8-r*1.6,scene);
const fans=['🐶','🐱','🐰','🦊','🐻','🐼','🐸','🐯','🐧','🐷'];for(let i=0;i<40;i++){const f=A3D.label(fans[i%fans.length],'#fff',1.3);f.position.set(-24+i*1.2+rand(-.2,.2),1.4+(i%5)*.8,GZ-7.8-(i%5)*1.6);scene.add(f)}
for(const s of [-1,1]){A3D.cube(lam('#5a5a6a'),.3,14,.3,s*20,7,GZ-6,scene);const l=new THREE.Mesh(new THREE.SphereGeometry(.9,10,8),new THREE.MeshBasicMaterial({color:0xfff8d0}));l.position.set(s*20,14,GZ-6);scene.add(l)}
// 골키퍼
function makeKeeper(c){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const S=new THREE.SphereGeometry(.5,14,10);const m=(geo,col,sx,sy,sz,x,y,z)=>{const k=new THREE.Mesh(geo,lam(col));k.scale.set(sx,sy,sz);k.position.set(x,y,z);b.add(k);return k};
  m(S,c,.75,.95,.55,0,.9,0);m(S,'#ffe0c8',.62,.58,.55,0,1.62,0);for(const s of [-1,1]){m(S,'#2a2050',.09,.12,.06,s*.12,1.68,.27);m(S,'#ffb0c0',.12,.07,.05,s*.2,1.56,.26)}
  const aL=new THREE.Group(),aR=new THREE.Group();aL.position.set(-.38,1.2,0);aR.position.set(.38,1.2,0);b.add(aL,aR);for(const [a,s] of [[aL,-1],[aR,1]]){const k=new THREE.Mesh(S,lam(c));k.scale.set(.2,.55,.2);k.position.set(s*.05,.25,0);a.add(k);const gl=new THREE.Mesh(S,lam('#ffe066'));gl.scale.set(.26,.26,.2);gl.position.set(s*.05,.55,0);a.add(gl)}
  for(const s of [-1,1])m(S,'#2a2a3a',.22,.4,.22,s*.17,.25,0);scene.add(g);return {g,b,aL,aR}}
let KP=makeKeeper('#3a8aff');KP.g.position.set(0,0,GZ+.4);
// 키커
const kicker=new THREE.Group();{const S=new THREE.SphereGeometry(.5,12,8);const add=(col,sx,sy,sz,x,y,z)=>{const k=new THREE.Mesh(S,lam(col));k.scale.set(sx,sy,sz);k.position.set(x,y,z);kicker.add(k);return k};kicker.userData.body=add('#ff5a5a',.6,.8,.45,0,.8,0);add('#ffe0c8',.5,.48,.45,0,1.42,0);for(const s of [-1,1])add('#2a2a3a',.18,.35,.18,s*.14,.2,0)}kicker.scale.setScalar(.8);scene.add(kicker);
const ball=new THREE.Mesh(new THREE.SphereGeometry(BR*1.6,16,12),lam('#ffffff'));for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(BR*.6,5),new THREE.MeshBasicMaterial({color:0x222222,side:THREE.DoubleSide}));const a=i/6*Math.PI*2;p.position.set(Math.cos(a)*BR*1.55,Math.sin(a)*BR*1.55,0);p.lookAt(0,0,0);ball.add(p)}scene.add(ball);
const aimMark=new THREE.Mesh(new THREE.RingGeometry(.22,.32,24),new THREE.MeshBasicMaterial({color:0xffe066,side:THREE.DoubleSide}));aimMark.visible=false;scene.add(aimMark);
camera.position.set(0,2.3,4.4);camera.lookAt(0,1.1,GZ);
// ---------- 상태
let mode=null,ps=[],state='title',turn=0,kicks=[[],[]],shot=null,keeperT=null,T=0,slow=1,human=[true,false];
function reset(){ball.position.set(0,BR*1.6,0);ball.rotation.set(0,0,0);KP.g.position.set(0,0,GZ+.4);KP.b.rotation.set(0,0,0);KP.b.position.set(0,0,0);KP.aL.rotation.z=0;KP.aR.rotation.z=0;kicker.position.set(-.9,0,1.6);kicker.rotation.y=.5;net.position.z=GZ-1.6;aimMark.visible=false;keeperT=null;shot=null;slow=1}
function start(m){mode=m;ps=m.humans===2?[{name:D.players[0].name,c:D.players[0].c},{name:D.players[1].name,c:D.players[1].c}]:[{name:'나',c:D.players[0].c},{name:D.bot.name,c:D.bot.c,e:D.bot.e,bot:true}];human=[true,m.humans===2];
  kicks=[[],[]];turn=0;$('titleOv').hidden=true;$('endOv').hidden=true;next()}
function next(){reset();state='aim';const kp=ps[turn],gk=ps[1-turn];KP.g.children[0].children[0].material=lam(gk.c);kicker.userData.body.material=lam(kp.c);board();
  if(human[turn]){say((mode.humans===2?kp.name+' 차기! ':'내가 찰 차례! ')+'공에서 골대로 쓱 밀어요');$('help').textContent='공을 눌러 골대 안 원하는 곳까지 밀어요 · 구석일수록 어렵지만 막기 힘들어요'}
  else{say(kp.e+' '+kp.name+'가 차요! 공이 오는 쪽을 눌러 막아요');$('help').textContent='공이 날아오는 쪽 골대를 눌러요';setTimeout(botKick,rand(1100,1700))}}
function say(t){$('msg').textContent=t}
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function board(){for(const i of [0,1]){const el=$('t'+i);el.querySelector('b').textContent=(ps[i].e?ps[i].e+' ':'')+ps[i].name;const n=Math.max(D.kicks,kicks[i].length);let s='';for(let k=0;k<n;k++)s+=k<kicks[i].length?(kicks[i][k]?'⚽':'❌'):'⚪';el.querySelector('span').textContent=s+' '+kicks[i].filter(x=>x).length;el.classList.toggle('on',i===turn&&state!=='end')}}
// ---------- 차기
function kick(tx,ty,power){if(state!=='aim')return;state='fly';const L=D.levels[mode.level||0];
  // 구석·세게 찰수록 조금 빗나갈 수 있어요
  const cornerness=Math.max(Math.abs(tx)/(GW/2),ty/GH);const err=.12+cornerness*.28+Math.max(0,power-1)*.6;tx+=rand(-err,err);ty+=rand(-err*.7,err*.7)+Math.max(0,power-1)*.8;ty=Math.max(.15,ty);
  const sp=D.ball.speed*clamp(power,.55,1.25)*.82;const dist=Math.hypot(tx,GZ,ty);const Tt=dist/sp;
  shot={x0:0,y0:BR*1.6,tx,ty,Tt,t:0,res:null,save:false};
  // 골키퍼 정하기
  const kpHuman=human[1-turn];
  if(!kpHuman){const right=Math.random()<L.guess;const side=right?Math.sign(tx)||1:(Math.random()<.5?-1:1)*(Math.random()<.2?0:1);const dx=right?tx:side*rand(1.2,GW/2-.3);const dy=right?ty:rand(.4,1.6);keeperT={x:dx,y:dy,at:rand(L.react[0],L.react[1])}}
  else{slow=D.saveWin;say('막아요! 공이 오는 쪽을 눌러요')}
  // 차는 모습
  kicker.position.set(-.55,0,.35);kicker.rotation.y=.2;snd('kick');ball.userData.spin=rand(-1,1)}
function botKick(){if(state!=='aim'||!ps[turn].bot)return;const L=D.levels[mode.level||0];
  let tx,ty;if(Math.random()<L.miss){tx=(Math.random()<.5?-1:1)*rand(GW/2+.2,GW/2+1.2);ty=rand(.3,GH+.6)}else{const c=L.corner;tx=(Math.random()<.5?-1:1)*rand(c*1.6,c*(GW/2-.4)+.3);ty=rand(.2,c*1.8+.3)}
  aimMark.visible=false;kick(tx,ty,rand(.85,1.1))}
// 사람 골키퍼: 누른 쪽으로 몸 날리기
function dive(tx,ty){if(state!=='fly'||!shot||!human[1-turn]||keeperT&&keeperT.human)return;keeperT={x:clamp(tx,-GW/2,GW/2),y:clamp(ty,.3,GH),at:shot.t,human:true};snd('jump')}
function stepShot(dt){const s=shot;s.t+=dt;const k=Math.min(1,s.t/s.Tt);const G=9.8;const vy0=(s.ty-s.y0+.5*G*s.Tt*s.Tt)/s.Tt;
  if(!s.res){ball.position.set(s.x0+(s.tx-s.x0)*k+Math.sin(k*Math.PI)*.3*(ball.userData.spin||0),s.y0+vy0*s.t-.5*G*s.t*s.t,GZ*k);ball.rotation.x-=dt*14}
  // 골키퍼 움직임
  const kp=KP.g.position;if(keeperT&&s.t>=keeperT.at){const dx=keeperT.x-kp.x;const mv=K.dive*dt*(keeperT.human?1:1);kp.x+=clamp(dx,-mv,mv);const lean=clamp((keeperT.x)/2.2,-1.3,1.3);KP.b.rotation.z+=(-lean*1.1-KP.b.rotation.z)*Math.min(1,dt*10);KP.b.position.y+=((keeperT.y>1.4?.5:0)-KP.b.position.y)*Math.min(1,dt*8);KP.aL.rotation.z=KP.aR.rotation.z=Math.sign(keeperT.x||1)*2.6*(lean>0?-1:1)*-1}
  if(k>=1&&!s.res){const inGoal=Math.abs(s.tx)<GW/2-.05&&s.ty<GH-.05;
    // 손이 닿나?
    const hx=kp.x+Math.sin(-KP.b.rotation.z)*1.1,hy=1.1+KP.b.position.y+Math.cos(KP.b.rotation.z)*.4;const reach=Math.hypot(s.tx-hx,(s.ty-hy)*.8);const saved=inGoal&&keeperT&&(reach<K.reach||Math.abs(s.tx-kp.x)<.5&&s.ty<1.9);
    s.res=!inGoal?'miss':saved?'save':'goal';s.end=s.t;
    if(s.res==='goal'){snd('goal');toast('골~!');net.position.z=GZ-2.1}else if(s.res==='save'){snd('slam');toast('막았다!')}else{snd('bad');toast(s.ty>=GH?'아이고, 높아요!':'아깝다, 옆으로!')}
    kicks[turn].push(s.res==='goal');board();setTimeout(after,1600)}
  if(s.res){const e=s.t-s.end;if(s.res==='goal'){ball.position.z=GZ-Math.min(1.4,e*8);ball.position.y=Math.max(BR*1.6,ball.position.y-e*2)}else if(s.res==='save'){ball.position.z=GZ+e*5;ball.position.y=Math.max(BR*1.6,ball.position.y+(1.5-e*6)*dt)}else{ball.position.z=GZ-e*6;ball.position.y=Math.max(BR*1.6,ball.position.y-dt*3)}}}
function after(){if(state==='end')return;const a=kicks[0].filter(x=>x).length,b=kicks[1].filter(x=>x).length,na=kicks[0].length,nb=kicks[1].length,N=D.kicks;
  let done=false;if(na<=N&&nb<=N){const ra=N-na,rb=N-nb;if(a>b+rb||b>a+ra)done=true;if(na===N&&nb===N&&a!==b)done=true}else if(na===nb&&a!==b)done=true;
  if(done){finish();return}turn=1-turn;if(na>N&&nb===na-1){}next()}
function finish(){state='end';board();const a=kicks[0].filter(x=>x).length,b=kicks[1].filter(x=>x).length,w=a>b?0:1;const solo=mode.humans===1;
  $('endE').textContent=solo&&w===1?'😆':'🏆';$('endT').textContent=solo?(w===0?'내가 이겼어요!':ps[1].e+' '+ps[1].name+' 승리!'):ps[w].name+' 승리!';$('endS').textContent=a+' : '+b+(kicks[0].length>D.kicks?' (서든데스)':'');
  setTimeout(()=>{$('endOv').hidden=false;snd(solo&&w===1?'lose':'win')},600);
  if(solo&&w===0)try{const k='pkShootout.wins',t=(+localStorage.getItem(k)||0)+1;localStorage.setItem(k,t);Arcade.record&&Arcade.record('pkWins',t)}catch(_){}}
D.modes.forEach(m=>{const b=document.createElement('button');b.className='ptBtn'+(m.humans>1?' soft':'');b.textContent=m.name;b.onclick=()=>{snd('go');start(m)};$('modes').appendChild(b)});
$('againBtn').onclick=()=>start(mode);$('homeBtn').onclick=$('homeBtn2').onclick=()=>{state='title';$('endOv').hidden=true;$('titleOv').hidden=false;say('');$('help').textContent='';reset()};
// ---------- 입력: 화면 → 골대 면
const cv=renderer.domElement,ray=new THREE.Raycaster(),v2=new THREE.Vector2(),plane=new THREE.Plane(new THREE.Vector3(0,0,1),-GZ),hit=new THREE.Vector3();
function toGoal(x,y){v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(v2,camera);return ray.ray.intersectPlane(plane,hit)?{x:hit.x,y:hit.y}:null}
let sw=null;
cv.addEventListener('pointerdown',e=>{if(state==='fly'&&shot&&human[1-turn]){const g=toGoal(e.clientX,e.clientY);if(g)dive(g.x,g.y);return}if(state!=='aim'||!human[turn])return;sw={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!sw||sw.id!==e.pointerId)return;const g=toGoal(e.clientX,e.clientY);if(g&&e.clientY<sw.y-20){aimMark.visible=true;aimMark.position.set(g.x,g.y,GZ+.05)}});
cv.addEventListener('pointerup',e=>{if(!sw||sw.id!==e.pointerId)return;const s=sw;sw=null;aimMark.visible=false;if(e.clientY>s.y-30)return;const g=toGoal(e.clientX,e.clientY);if(!g)return;const dt=(performance.now()-s.t)/1000;const len=Math.hypot(e.clientX-s.x,e.clientY-s.y);const power=clamp(len/Math.max(.12,dt)/(innerHeight*2.2),.6,1.35);kick(g.x,Math.max(.1,g.y),power)});
// ---------- 갱신
let last=performance.now();
function frame(now){const dt0=Math.min((now-last)/1000||0,.05);last=now;T+=dt0;const dt=dt0*slow;
  if(state==='fly'&&shot){stepShot(dt);if(shot.res)slow=1}
  if(state==='aim'){KP.g.position.x=Math.sin(T*1.6)*.35;KP.b.rotation.z=Math.sin(T*3.2)*.05;kicker.position.x=-.9+Math.sin(T*2)*.02}
  renderer.render(scene,camera);requestAnimationFrame(frame)}
reset();requestAnimationFrame(frame);
window.__pk={kick,dive,get state(){return state},get kicks(){return kicks},get turn(){return turn},start,get shot(){return shot}};
});
