/* 하품 하마 — 하마 아랫니를 돌아가며 누르다가 아픈 이를 누르면 앙! 입을 닫아요.
   차례·컴퓨터 친구·점수는 common/party.js, 이 수·색·규칙은 data.json. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const TAU=Math.PI*2,rand=(a,b)=>a+Math.random()*(b-a);
const V3=A3D.view(D,{"fov":{"land":45,"port":62},"far":100,"camera":{"dist":9,"pitch":1.1,"distMin":6,"distMax":14,"zoomTop":64}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#cdeefa'});
scene.add(new THREE.HemisphereLight(0xffffff,0x88aa66,.85));const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(3,9,8);scene.add(sun);
const lam=A3D.lam,SPH=new THREE.SphereGeometry(.5,20,14),CYL=new THREE.CylinderGeometry(.5,.5,1,18);
function mesh(geo,m,par,sx,sy,sz,x,y,z){const k=new THREE.Mesh(geo,typeof m==='string'?lam(m):m);k.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);k.position.set(x||0,y||0,z||0);par.add(k);return k}
const HC=D.hippo;
// 풀밭과 물
mesh(CYL,'#9ad86a',scene,18,.3,18,0,-.95,0);mesh(CYL,'#6ac8f0',scene,7,.31,4,4.5,-.94,3.5);
for(let i=0;i<9;i++){const a=i/9*TAU;mesh(SPH,['#ff9ab8','#ffe066','#ffffff'][i%3],scene,.3,.3,.3,Math.sin(a)*6.5,-.75,Math.cos(a)*5-1)}
// 하마
const hippo=new THREE.Group();scene.add(hippo);
mesh(SPH,HC.c,hippo,4.4,3,4.6,0,.4,-2.6);// 몸
for(const s of [-1,1])mesh(CYL,HC.c,hippo,.9,1,.9,s*1.3,-.4,-.9);
const low=new THREE.Group();hippo.add(low);
mesh(SPH,HC.c,low,3.4,1,2.9,0,0,.2);mesh(SPH,HC.c3,low,3,.6,2.4,0,-.18,.35);mesh(SPH,HC.c2,low,2.8,.35,2.3,0,.36,.15);mesh(SPH,'#ff5a7a',low,1.3,.3,1.1,0,.46,-.1);
// 윗머리 (뒤쪽 경첩)
const hinge=new THREE.Group();hinge.position.set(0,.45,-1.05);hippo.add(hinge);const up=new THREE.Group();up.position.set(0,0,1.05);hinge.add(up);
mesh(SPH,HC.c,up,3.4,1.2,2.9,0,.3,.2);mesh(SPH,HC.c2,up,2.8,.35,2.3,0,.02,.15);
for(const s of [-1,1]){mesh(SPH,'#5a3a8a',up,.22,.14,.14,s*.45,.62,1.38);mesh(SPH,HC.c,up,1,.9,.9,s*.95,.9,-.6);mesh(SPH,HC.c,up,.45,.5,.25,s*1.25,1.35,-.95);mesh(SPH,'#ff9ab8',up,.25,.3,.12,s*1.25,1.35,-.84);mesh(CYL,'#ffffff',up,.24,.5,.24,s*1.05,-.12,1.05)}
const eyes={};eyes.open=new THREE.Group();eyes.shut=new THREE.Group();up.add(eyes.open,eyes.shut);
for(const s of [-1,1]){mesh(SPH,'#ffffff',eyes.open,.48,.5,.3,s*.95,1.12,-.25);mesh(SPH,'#2a2050',eyes.open,.26,.3,.2,s*.95,1.12,-.13);mesh(SPH,'#ffffff',eyes.open,.09,.09,.05,s*.95+.05,1.2,-.04);
  const l=A3D.cube(lam('#2a2050'),.42,.07,.05,s*.95,1.1,-.1,eyes.shut);l.rotation.z=s*.45;const l2=A3D.cube(lam('#2a2050'),.42,.07,.05,s*.95,1.1,-.1,eyes.shut);l2.rotation.z=-s*.45}
eyes.shut.visible=false;
for(const s of [-1,1])mesh(SPH,'#ff9ab8',up,.5,.25,.2,s*1.3,.45,.9);
// 이
const teeth=[];
for(let i=0;i<D.teeth;i++){const a=Math.PI*(.06+.88*i/(D.teeth-1));const x=Math.cos(a)*1.32,z=Math.sin(a)*1.08+.05;const g=new THREE.Group();g.position.set(x,.42,z);low.add(g);
  const m=A3D.cube(lam('#ffffff'),.24,.36,.24,0,.18,0,g);m.userData.t=i;teeth.push({g,m,pressed:false,y:0,ty:0})}
const SORE_FACE=A3D.label('😣','#fff',2);SORE_FACE.visible=false;scene.add(SORE_FACE);
const ring=new THREE.Mesh(new THREE.TorusGeometry(.26,.04,6,20),new THREE.MeshBasicMaterial({color:0xffe066}));ring.rotation.x=Math.PI/2;ring.visible=false;low.add(ring);
let sore=new Set(),open=D.openAngle,openT=D.openAngle,shake=0,laughT=0,aim=null,botAim=null,busy=0,T=0;

const PT=Party(D,{key:'hippoTeeth',recKey:'hippoRounds',myTurn:'내 차례! 이를 하나 꾹 눌러요',theirTurn:n=>n+' 차례! 이를 꾹',
  onRound(){sore=new Set();while(sore.size<D.sore)sore.add(Math.floor(Math.random()*D.teeth));for(const t of teeth){t.pressed=false;t.ty=0;t.m.material=lam('#ffffff')}openT=D.openAngle;eyes.open.visible=true;eyes.shut.visible=false;SORE_FACE.visible=false;PT.left('남은 이 '+D.teeth)},
  onBot(){botAim=null;busy=rand(D.botThink[0],D.botThink[1])},
  onTitle(){for(const t of teeth){t.pressed=false;t.ty=0;t.m.material=lam('#ffffff')}openT=D.openAngle;eyes.open.visible=true;eyes.shut.visible=false},
  endTitle:p=>{const c=p.name.charCodeAt(p.name.length-1);return p.name+(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?'이':'가')+' 아픈 이를 눌렀어요!'}});
function press(i){const t=teeth[i];if(!t||t.pressed||PT.state!=='play')return;t.pressed=true;t.ty=-.24;t.m.material=lam('#e8e0f0');snd('click');
  const left=teeth.filter(q=>!q.pressed).length;PT.left('남은 이 '+left);
  if(sore.has(i)){setTimeout(()=>{openT=0;shake=.5;snd('slam');PT.big('앙!','#ff5a8a');eyes.open.visible=false;eyes.shut.visible=true;t.m.material=lam('#ffb0c0');
    const wp=new THREE.Vector3();t.g.getWorldPosition(wp);SORE_FACE.position.set(wp.x,wp.y+1.9,wp.z+.4);SORE_FACE.visible=true;
    setTimeout(()=>{openT=D.openAngle*.8;snd('pop')},1300);PT.finish(PT.turn,2100)},180);PT.state='wait';setTimeout(()=>{if(PT.state==='wait')PT.state='play'},150);return}
  setTimeout(()=>PT.next(),350)}
// 누르기
const cv=renderer.domElement,ray=new THREE.Raycaster(),v2=new THREE.Vector2();
function toothAt(x,y){v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(v2,camera);const h=ray.intersectObjects(teeth.map(t=>t.m),false);if(h.length){const i=h[0].object.userData.t;return teeth[i].pressed?null:i}
  let best=null,bd=36*36;const v=new THREE.Vector3();teeth.forEach((t,i)=>{if(t.pressed)return;t.m.getWorldPosition(v);v.project(camera);const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight,d=(sx-x)**2+(sy-y)**2;if(d<bd){bd=d;best=i}});return best}
cv.addEventListener('pointermove',e=>{aim=PT.canAct()?toothAt(e.clientX,e.clientY):null});
cv.addEventListener('pointerdown',e=>{if(!PT.canAct())return;const i=toothAt(e.clientX,e.clientY);if(i!=null){aim=null;press(i)}});
let dist=V3.camera.dist;A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
  if(PT.state==='play'&&PT.cur()&&PT.cur().bot){if(botAim==null){const free=teeth.map((t,i)=>i).filter(i=>!teeth[i].pressed);botAim=free[Math.floor(Math.random()*free.length)]}busy-=dt;if(busy<=0){const i=botAim;botAim=null;press(i)}}
  for(const t of teeth){t.y+=(t.ty-t.y)*Math.min(1,dt*14);t.g.position.y=.42+t.y}
  const k=openT<open?30:4;open+=(openT-open)*Math.min(1,dt*k);hinge.rotation.x=-open;
  if(PT.state==='title'||PT.state==='play'||PT.state==='pass')openT=D.openAngle+Math.sin(T*1.6)*.05;
  shake=Math.max(0,shake-dt);hippo.position.x=Math.sin(T*50)*shake*.15;hippo.rotation.y=Math.sin(T*.7)*.05;
  const show=(PT.canAct()&&aim!=null)?aim:(PT.state==='play'&&PT.cur()&&PT.cur().bot&&botAim!=null&&busy<.5?botAim:null);ring.visible=show!=null;if(show!=null){const t=teeth[show];ring.position.set(t.g.position.x,t.g.position.y+.4,t.g.position.z);ring.scale.setScalar(1+Math.sin(T*9)*.12)}
  if(SORE_FACE.visible)SORE_FACE.position.y+=dt*.3;
  camera.position.set(0,Math.sin(V3.camera.pitch)*dist+.5,Math.cos(V3.camera.pitch)*dist+.6);camera.lookAt(0,.3,0);renderer.render(scene,camera);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__ht={PT,press,teeth,get sore(){return sore}};
});
