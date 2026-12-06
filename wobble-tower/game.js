/* 흔들 탑 빼기 — 블록 탑에서 돌아가며 하나씩 빼서 맨 위에 올려요. 무너뜨리면 걸려요.
   무너질 확률은 data.json 의 risk (층에 남은 블록 모양에 따라). 차례·점수는 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const V3=A3D.view(D,{"fov":{"land":50,"port":66},"far":200,"camera":{"dist":13,"pitch":0.4,"distMin":10,"distMax":26,"zoomTop":64}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#dff0ff'});
scene.add(new THREE.HemisphereLight(0xffffff,0xb89a80,.8));const sun=new THREE.DirectionalLight(0xffffff,.6);sun.position.set(6,14,9);scene.add(sun);
const lam=A3D.lam,BL=D.block,L=BL.l,Wd=BL.w,Hh=BL.h,RK=D.risk;
const table=new THREE.Mesh(new THREE.CylinderGeometry(9,9,.4,32),lam('#c8946a'));table.position.y=-.2;scene.add(table);
const floorM=new THREE.Mesh(new THREE.CylinderGeometry(40,40,.2,24),lam('#f4e4c8'));floorM.position.y=-6;scene.add(floorM);
const tower=new THREE.Group();scene.add(tower);
const GEO=new THREE.BoxGeometry(1,1,1);
const mats={};const mat=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c)}));
const HI=new THREE.MeshLambertMaterial({color:new THREE.Color('#ffe066'),emissive:new THREE.Color('#665500')});
let levels=[],blocks=[],sel=null,anim=null,fallen=false,fall=[],wob=0,camA=.6,camY=0,T=0,busy=0,botPick=null;
const lvY=lv=>lv*Hh+Hh/2;
function placeMesh(b){const along=b.lv%2===0;b.m.scale.set(along?L:Wd,Hh*.98,along?Wd:L);const off=(b.pos-1)*Wd;b.m.position.set(along?0:off,lvY(b.lv),along?off:0);b.m.rotation.set(0,0,0)}
function build(){for(const b of blocks)tower.remove(b.m);blocks=[];levels=[];fall=[];fallen=false;sel=null;anim=null;wob=0;tower.rotation.set(0,0,0);tower.position.set(0,0,0);
  for(let lv=0;lv<D.levels;lv++){levels.push([null,null,null]);for(let p=0;p<3;p++)addBlock(lv,p)}}
function addBlock(lv,p,b){if(!b){b={c:D.colors[Math.floor(Math.random()*D.colors.length)]};b.m=new THREE.Mesh(GEO,mat(b.c));b.m.userData.b=b;tower.add(b.m);blocks.push(b)}b.lv=lv;b.pos=p;levels[lv]=levels[lv]||[null,null,null];levels[lv][p]=b;placeMesh(b);return b}
const cnt=lv=>levels[lv].filter(Boolean).length;
const top=()=>levels.length-1;
function allowed(b){if(fallen||!b||anim)return false;const t=top(),tc=cnt(t);if(b.lv===t)return false;if(tc<3&&b.lv===t-1)return false;return cnt(b.lv)>1}
function riskOf(b){const row=levels[b.lv].map(x=>x&&x!==b);const n=row.filter(Boolean).length;let r;
  if(n===1)r=row[1]?RK.middleOnly:RK.edgeOnly;else r=row[1]?RK.edgeAndMid:RK.twoEdges;return clamp(r+RK.perLevel*levels.length,0,.97)}
const face=r=>r<.05?['😊','안전해요']:r<.15?['😬','조금 흔들']:r<.5?['😨','많이 흔들']:['😱','무너질 거예요!'];
function choose(b){if(!allowed(b)){if(b&&PT.canAct()){snd('bad');PT.say(cnt(b.lv)<=1?'마지막 남은 블록은 못 빼요':'맨 위 층은 못 빼요')}return}
  if(sel===b&&PT.canAct()){pull(b);return}setSel(b);snd('click');const f=face(riskOf(b));$('pickTxt').textContent=f[0]+' '+f[1];$('pick').hidden=!PT.canAct()}
function setSel(b){if(sel)sel.m.material=mat(sel.c);sel=b;if(b)b.m.material=HI}
$('pullBtn').onclick=e=>{e.stopPropagation();if(sel&&PT.canAct())pull(sel)};
function pull(b){$('pick').hidden=true;setSel(null);PT.state='busy';const r=riskOf(b),falls=Math.random()<r;
  // 빼는 방향: 카메라 쪽으로
  const along=b.lv%2===0;const cx=Math.sin(camA),cz=Math.cos(camA);const dir=along?(cx>=0?1:-1):(cz>=0?1:-1);
  levels[b.lv][b.pos]=null;anim={b,t:0,dir,along,falls,r,phase:'out'};snd('slash');wob=.2+r*2}
function doFall(by){fallen=true;snd('boom');setTimeout(()=>snd('thud'),250);PT.big('와르르!','#e8703a');const a=rand(0,Math.PI*2),dx=Math.cos(a),dz=Math.sin(a);
  for(const b of blocks){const wp=new THREE.Vector3();b.m.getWorldPosition(wp);const h=wp.y;tower.remove(b.m);scene.add(b.m);b.m.position.copy(wp);b.m.rotation.set(tower.rotation.x,b.m.rotation.y,tower.rotation.z);
    fall.push({m:b.m,vx:dx*(1+h*.35)+rand(-1.2,1.2),vz:dz*(1+h*.35)+rand(-1.2,1.2),vy:rand(0,2),ax:rand(-4,4),az:rand(-4,4),ay:rand(-2,2)})}
  tower.rotation.set(0,0,0);PT.state='play';PT.finish(by,2300)}
function placeTop(b){let t=top();if(cnt(t)>=3){levels.push([null,null,null]);t=top()}const p=[0,1,2].find(i=>!levels[t][i]);addBlock(t,p,b)}

const PT=Party(D,{key:'wobbleTower',recKey:'wobbleRounds',myTurn:'내 차례! 블록을 골라 쏙 빼요',theirTurn:n=>n+' 차례! 블록을 골라요',
  onRound(){for(const f of fall)scene.remove(f.m);build();PT.left(levels.length+'층')},
  onBot(){botPick=null;busy=rand(D.botThink[0],D.botThink[1])},
  onHuman(){$('pick').hidden=true;setSel(null)},
  onTitle(){for(const f of fall)scene.remove(f.m);build();$('pick').hidden=true},
  endTitle:p=>{return PT.iga(p.name)+' 탑을 무너뜨렸어요!'}});
build();
function botChoose(){const ok=blocks.filter(b=>levels[b.lv]&&levels[b.lv][b.pos]===b&&allowed(b));if(!ok.length)return null;
  if(Math.random()<D.botSkill){ok.sort((a,b)=>riskOf(a)-riskOf(b));const lo=riskOf(ok[0]);const best=ok.filter(b=>riskOf(b)<=lo+.01);return best[Math.floor(Math.random()*best.length)]}return ok[Math.floor(Math.random()*ok.length)]}

// 누르기·돌려 보기
const cv=renderer.domElement,ray=new THREE.Raycaster(),v2=new THREE.Vector2();let down=null;
function blockAt(x,y){v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(v2,camera);const h=ray.intersectObjects(blocks.map(b=>b.m),false);return h.length?h[0].object.userData.b:null}
cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,moved:false,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!down||e.pointerId!==down.id)return;const dx=e.clientX-down.lx,dy=e.clientY-down.ly;down.lx=e.clientX;down.ly=e.clientY;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)down.moved=true;if(down.moved){camA-=dx*.01;camY=clamp(camY+dy*.03,-4,levels.length*Hh)}});
cv.addEventListener('pointerup',e=>{if(!down||e.pointerId!==down.id)return;const d=down;down=null;if(d.moved||!PT.canAct())return;const b=blockAt(e.clientX,e.clientY);if(b)choose(b);else{setSel(null);$('pick').hidden=true}});
cv.addEventListener('pointercancel',()=>{down=null});
addEventListener('keydown',e=>{if(e.code==='ArrowLeft')camA-=.3;if(e.code==='ArrowRight')camA+=.3;if(e.code==='ArrowUp')camY+=.6;if(e.code==='ArrowDown')camY-=.6});
let dist=V3.camera.dist;A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});

let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
  if(PT.state==='play'&&PT.cur()&&PT.cur().bot&&!anim){if(!botPick){botPick=botChoose();if(botPick)setSel(botPick)}busy-=dt;if(busy<=0&&botPick){const b=botPick;botPick=null;pull(b)}}
  if(anim){const a=anim,b=a.b;a.t+=dt;
    if(a.phase==='out'){const k=Math.min(1,a.t/.9);const off=(b.pos-1)*Wd,base=lvY(b.lv);const s=k*(L+.3)*a.dir;b.m.position.set(a.along?s:off,base,a.along?off:s);
      if(a.t>=.9){if(a.falls){anim=null;doFall(PT.turn);return requestAnimationFrame(frame)}a.phase='up';a.t=0;a.from=b.m.position.clone()}}
    else{const k=Math.min(1,a.t/.6);const t=top(),tc=cnt(t);const lv=tc>=3?t+1:t,p=tc>=3?0:[0,1,2].find(i=>!levels[t][i]);const along=lv%2===0,off=(p-1)*Wd;
      const to=new THREE.Vector3(along?0:off,lvY(lv),along?off:0);const pos=a.from.clone().lerp(to,k);pos.y+=Math.sin(k*Math.PI)*2;b.m.position.copy(pos);
      b.m.scale.set(along?L:Wd,Hh*.98,along?Wd:L);
      if(k>=1){placeTop(b);anim=null;snd('place');PT.left(levels.length+'층');PT.state='play';PT.next()}}}
  // 흔들흔들
  wob=Math.max(0,wob-dt*.4);if(!fallen){tower.rotation.z=Math.sin(T*7)*wob*.02;tower.rotation.x=Math.cos(T*6)*wob*.015}
  for(const f of fall){f.vy-=20*dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.rotation.x+=f.ax*dt;f.m.rotation.z+=f.az*dt;f.m.rotation.y+=f.ay*dt;
    const r=Math.hypot(f.m.position.x,f.m.position.z),gy=r<9?.3:-5.6;if(f.m.position.y<gy){f.m.position.y=gy;f.vy=Math.abs(f.vy)>2?-f.vy*.3:0;f.vx*=.6;f.vz*=.6;f.ax*=.5;f.az*=.5;f.ay*=.5}}
  if(PT.state==='title')camA+=dt*.25;
  const ty=Math.min(levels.length*Hh*.55,levels.length*Hh-2)+camY*.0;const look=clamp(levels.length*Hh*.5+camY,0,levels.length*Hh);
  camera.position.set(Math.sin(camA)*dist,look+Math.sin(V3.camera.pitch)*dist,Math.cos(camA)*dist);camera.lookAt(0,look,0);renderer.render(scene,camera);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__wt={PT,get blocks(){return blocks},get levels(){return levels},choose,pull,riskOf,allowed,get fallen(){return fallen}};
});
