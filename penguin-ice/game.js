/* 펭귄 얼음 톡톡 — 얼음을 돌아가며 하나씩 깨다가 가운데 펭귄 얼음이 떨어지면 걸려요.
   틀에 이어지지 않은 얼음은 같이 떨어지고, 옆이 거의 빈 얼음은 crack 확률로 같이 깨져요. 차례·점수는 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const V3=A3D.view(D,{"fov":{"land":48,"port":64},"far":200,"camera":{"dist":12,"pitch":0.95,"distMin":8,"distMax":20,"zoomTop":64}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#bfe8ff'});
scene.add(new THREE.HemisphereLight(0xffffff,0x6aa8d8,.85));const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(5,12,8);scene.add(sun);
const lam=A3D.lam,SPH=new THREE.SphereGeometry(.5,18,12),CONE=new THREE.ConeGeometry(.5,1,14),CYL=new THREE.CylinderGeometry(.5,.5,1,16);
function mesh(geo,m,par,sx,sy,sz,x,y,z){const k=new THREE.Mesh(geo,typeof m==='string'?lam(m):m);k.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);k.position.set(x||0,y||0,z||0);par.add(k);return k}
const N=D.size,S=1,MID=(N-1)/2,HALF=N*S/2;
// 물과 틀
const water=new THREE.Mesh(new THREE.CylinderGeometry(30,30,.2,32),new THREE.MeshLambertMaterial({color:new THREE.Color('#4ab0f0')}));water.position.y=-3;scene.add(water);
for(let i=0;i<10;i++){const a=i/10*Math.PI*2;mesh(SPH,'#ffffff',scene,rand(.8,1.6),.5,rand(.8,1.6),Math.sin(a)*rand(8,13),-2.8,Math.cos(a)*rand(8,13))}
const tray=new THREE.Group();scene.add(tray);
for(const s of [-1,1]){A3D.cube(lam(D.frame),N*S+1,.5,.5,0,0,s*(HALF+.25),tray);A3D.cube(lam(D.frame),.5,.5,N*S,s*(HALF+.25),0,0,tray)}
for(const sx of [-1,1])for(const sz of [-1,1])A3D.cube(lam('#e86a3a'),.5,3,.5,sx*(HALF+.25),-1.5,sz*(HALF+.25),tray);
// 얼음
const GEO=new THREE.BoxGeometry(S*.96,.5,S*.96);const iceM=D.ice.map(c=>new THREE.MeshLambertMaterial({color:new THREE.Color(c),transparent:true,opacity:.95}));
const HI=new THREE.MeshLambertMaterial({color:new THREE.Color('#ffe066')});
let cells=[],falling=[],T=0,busy=0,botPick=null,aim=null,penFall=null,hammer=null;
const key=(r,c)=>r*N+c;
function build(){for(const c of cells)if(c&&c.m)scene.remove(c.m);for(const f of falling)scene.remove(f.m);falling=[];cells=[];
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const m=new THREE.Mesh(GEO,iceM[(r*3+c*5)%iceM.length]);m.position.set((c-MID)*S,0,(r-MID)*S);m.userData.k=key(r,c);scene.add(m);cells.push({r,c,m,on:true})}
  pen.position.set(0,.25,0);pen.rotation.set(0,0,0);penFall=null}
// 펭귄 뒤뚱이
const pen=new THREE.Group();scene.add(pen);
{mesh(SPH,'#2a3a6a',pen,1,1.15,.95,0,.6,0);mesh(SPH,'#ffffff',pen,.72,.85,.5,0,.52,.24);mesh(SPH,'#2a3a6a',pen,.8,.75,.78,0,1.25,0);mesh(SPH,'#ffffff',pen,.58,.48,.4,0,1.2,.22);
 for(const s of [-1,1]){mesh(SPH,'#1a2040',pen,.13,.16,.08,s*.15,1.3,.4);mesh(SPH,'#ff9ab0',pen,.14,.08,.05,s*.24,1.13,.38);mesh(SPH,'#ffaa3a',pen,.3,.1,.42,s*.2,.08,.15);const w=mesh(SPH,'#2a3a6a',pen,.2,.6,.4,s*.5,.62,0);w.rotation.z=s*.3}
 const b=mesh(CONE,'#ffaa3a',pen,.18,.25,.18,0,1.18,.5);b.rotation.x=Math.PI/2;
 mesh(CYL,'#ff5a7a',pen,.85,.16,.85,0,.96,0);mesh(CYL,'#ffe066',pen,.72,.35,.72,0,1.58,0);mesh(SPH,'#ff5a7a',pen,.26,.26,.26,0,1.82,0)}
// 망치
const ham=new THREE.Group();scene.add(ham);ham.visible=false;{A3D.cube(lam('#c8945a'),.12,.12,1.2,0,0,.6,ham);const h=mesh(CYL,'#ff5a5a',ham,.4,.6,.4,0,0,0);h.rotation.z=Math.PI/2}
build();
const at=(r,c)=>r<0||c<0||r>=N||c>=N?null:cells[key(r,c)];
const isEdge=x=>x.r===0||x.c===0||x.r===N-1||x.c===N-1;
function supportFind(on){// 틀에 이어진 얼음 찾기
  const seen=new Set(),q=[];for(const x of cells)if(on(x)&&isEdge(x)){seen.add(key(x.r,x.c));q.push(x)}
  while(q.length){const x=q.pop();for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=at(x.r+dr,x.c+dc);if(y&&on(y)&&!seen.has(key(y.r,y.c))){seen.add(key(y.r,y.c));q.push(y)}}}return seen}
function holds(x,on){let n=0;for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=at(x.r+dr,x.c+dc);if(!y)n++;else if(on(y))n++}return n}
function simulate(k){const on=x=>x.on&&key(x.r,x.c)!==k;const s=supportFind(on);const drop=cells.filter(x=>on(x)&&!s.has(key(x.r,x.c)));const centerFalls=drop.some(x=>x.r===MID&&x.c===MID);
  const removed=at(Math.floor(k/N),k%N);let shaky=0;for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=at(removed.r+dr,removed.c+dc);if(y&&on(y)&&s.has(key(y.r,y.c))&&holds(y,on)<=1)shaky+=y.r===MID&&y.c===MID?10:1}
  return {centerFalls,drop:drop.length,shaky}}
function knock(k){const x=cells[k];if(!x||!x.on||PT.state!=='play')return;if(x.r===MID&&x.c===MID){if(PT.canAct()){snd('bad');PT.say('뒤뚱이 얼음은 못 쳐요!')}return}
  PT.state='busy';hammer={x,t:0};ham.visible=true;}
function hit(x){x.on=false;drop(x,0);snd('crack');
  let on=y=>y.on;// 옆 얼음 흔들
  for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=at(x.r+dr,x.c+dc);if(y&&y.on&&holds(y,on)<=1&&Math.random()<D.crack){y.on=false;drop(y,.15)}}
  const s=supportFind(on);let n=0;for(const y of cells)if(y.on&&!s.has(key(y.r,y.c))){y.on=false;drop(y,.1+n*.04);n++}
  if(n)setTimeout(()=>snd('splat'),250);
  PT.left('남은 얼음 '+(cells.filter(y=>y.on).length));
  const center=at(MID,MID);if(!center.on){penFall={t:0,vy:2};setTimeout(()=>{snd('splat');PT.big('풍덩!','#3a8aff')},500);PT.state='play';PT.finish(PT.turn,2400);return}
  setTimeout(()=>{PT.state='play';PT.next()},450)}
function drop(x,delay){falling.push({m:x.m,t:-delay,vy:0,ax:rand(-3,3),az:rand(-3,3)})}

const PT=Party(D,{key:'penguinIce',recKey:'penguinRounds',myTurn:'내 차례! 얼음을 하나 톡!',theirTurn:n=>n+' 차례! 얼음을 톡',
  onRound(){build();PT.left('남은 얼음 '+(N*N))},onBot(){botPick=null;busy=rand(D.botThink[0],D.botThink[1])},onTitle(){build()},
  endTitle:p=>PT.iga(p.name)+' 뒤뚱이를 빠뜨렸어요!'});
function botChoose(){const ok=cells.filter(x=>x.on&&!(x.r===MID&&x.c===MID));if(!ok.length)return null;
  if(Math.random()<D.botSkill){const sc=ok.map(x=>{const s=simulate(key(x.r,x.c));return {x,v:(s.centerFalls?1000:0)+s.shaky*20+s.drop*2+Math.random()}});sc.sort((a,b)=>a.v-b.v);return sc[0].x}
  const safe=ok.filter(x=>!simulate(key(x.r,x.c)).centerFalls);const pool=safe.length?safe:ok;return pool[Math.floor(Math.random()*pool.length)]}

// 누르기·돌리기
const cv=renderer.domElement,ray=new THREE.Raycaster(),v2=new THREE.Vector2();let down=null,camA=0;
function iceAt(x,y){v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(v2,camera);const h=ray.intersectObjects(cells.filter(c=>c.on).map(c=>c.m),false);return h.length?h[0].object.userData.k:null}
cv.addEventListener('pointerdown',e=>{down={x:e.clientX,lx:e.clientX,moved:false,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!down||e.pointerId!==down.id){aim=PT.canAct()?iceAt(e.clientX,e.clientY):null;return}const dx=e.clientX-down.lx;down.lx=e.clientX;if(Math.abs(e.clientX-down.x)>8)down.moved=true;if(down.moved)camA-=dx*.01});
cv.addEventListener('pointerup',e=>{if(!down||e.pointerId!==down.id)return;const d=down;down=null;if(d.moved||!PT.canAct())return;const k=iceAt(e.clientX,e.clientY);if(k!=null){aim=null;knock(k)}});
cv.addEventListener('pointercancel',()=>{down=null});
addEventListener('keydown',e=>{if(e.code==='ArrowLeft')camA-=.3;if(e.code==='ArrowRight')camA+=.3});
let dist=V3.camera.dist;A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});

let last=performance.now(),lastAim=null;
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
  if(PT.state==='play'&&PT.cur()&&PT.cur().bot&&!hammer){if(!botPick)botPick=botChoose();busy-=dt;if(busy<=0&&botPick){const x=botPick;botPick=null;knock(key(x.r,x.c))}}
  // 고른 얼음 반짝
  const show=hammer?null:(PT.canAct()?aim:(PT.state==='play'&&botPick&&busy<.6?key(botPick.r,botPick.c):null));
  if(lastAim!==show){if(lastAim!=null&&cells[lastAim].on)cells[lastAim].m.material=iceM[(cells[lastAim].r*3+cells[lastAim].c*5)%iceM.length];if(show!=null)cells[show].m.material=HI;lastAim=show}
  if(hammer){const h=hammer,x=h.x;h.t+=dt;const p=x.m.position;ham.position.set(p.x+.2,.9,p.z+.9);const k=h.t<.25?h.t/.25:1-(h.t-.25)/.15;ham.rotation.x=-1.2*clamp(1-k,0,1)+.1;
    if(h.t>=.32&&!h.done){h.done=true;x.m.material=iceM[0];if(lastAim===key(x.r,x.c))lastAim=null;hit(x)}if(h.t>.6){ham.visible=false;hammer=null}}
  for(let i=falling.length-1;i>=0;i--){const f=falling[i];f.t+=dt;if(f.t<0)continue;f.vy-=14*dt;f.m.position.y+=f.vy*dt;f.m.rotation.x+=f.ax*dt;f.m.rotation.z+=f.az*dt;if(f.m.position.y<-4){scene.remove(f.m);falling.splice(i,1)}}
  if(penFall){penFall.t+=dt;penFall.vy-=14*dt;pen.position.y=Math.max(-3.4,pen.position.y+penFall.vy*dt);pen.rotation.z+=dt*4;if(pen.position.y<=-3.4){pen.rotation.z=Math.PI*.15;pen.position.y=-3.3+Math.sin(T*3)*.1}}
  else{pen.rotation.z=Math.sin(T*3)*.08;pen.rotation.y=Math.sin(T*.8)*.6;
    const c=at(MID,MID);let wob=0;if(c.on){const n=holds(c,y=>y.on);wob=n<=1?.5:n<=2?.2:0}pen.position.x=Math.sin(T*20)*wob*.04}
  if(PT.state==='title')camA+=dt*.25;
  const dd=dist*(innerWidth<innerHeight?1.5:1);camera.position.set(Math.sin(camA)*Math.cos(V3.camera.pitch)*dd,Math.sin(V3.camera.pitch)*dd,Math.cos(camA)*Math.cos(V3.camera.pitch)*dd);camera.lookAt(0,penFall?-1:0,0);
  renderer.render(scene,camera);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__pi={PT,get cells(){return cells},knock,simulate,get pen(){return pen}};
});
