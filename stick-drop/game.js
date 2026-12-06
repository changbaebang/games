/* 구슬 쏙 막대 빼기 — 투명 통 막대를 하나씩 빼요. 받쳐 줄 막대가 없어진 구슬은 떨어져 뺀 사람에게 가요.
   막대·구슬 수, 걸리는 거리(hold)는 data.json. 차례·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
const V3=A3D.view(D,{"fov":{"land":48,"port":64},"far":200,"camera":{"dist":15,"pitch":0.42,"distMin":9,"distMax":24,"zoomTop":64}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#e8e0ff'});
scene.add(new THREE.HemisphereLight(0xffffff,0xa898c8,.85));const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(6,14,9);scene.add(sun);
const lam=A3D.lam,TR=D.tube.r,TH=D.tube.h,MR=.3;
// 탁자·통
const table=new THREE.Mesh(new THREE.CylinderGeometry(9,9,.4,32),lam('#c8946a'));table.position.y=-.2;scene.add(table);
const tray=new THREE.Mesh(new THREE.CylinderGeometry(TR+.5,TR+.6,.5,32),lam('#ffb84a'));tray.position.y=.25;scene.add(tray);
const tube=new THREE.Mesh(new THREE.CylinderGeometry(TR,TR,TH,32,1,true),new THREE.MeshLambertMaterial({color:0xddeeff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));tube.position.y=.5+TH/2;scene.add(tube);
for(const y of [.55,.5+TH]){const r=new THREE.Mesh(new THREE.TorusGeometry(TR,.08,8,40),lam('#8a6ae8'));r.rotation.x=Math.PI/2;r.position.y=y;scene.add(r)}
const SGEO=new THREE.CylinderGeometry(.07,.07,1,10),HGEO=new THREE.CylinderGeometry(.2,.2,1,6),MGEO=new THREE.SphereGeometry(MR,16,12);
const HIT=new THREE.MeshBasicMaterial({visible:false}),HI=new THREE.MeshLambertMaterial({color:new THREE.Color('#ffe066'),emissive:new THREE.Color('#665500')});
let sticks=[],marbles=[],sel=null,anim=null,falling=[],taken=[],T=0,camA=.4,busy=0,botPick=null;
// 막대: 통을 가로지르는 줄 (높이 y, 방향 a, 가운데에서 떨어진 거리 d)
function lineDist(s,x,z){const dx=Math.cos(s.a),dz=Math.sin(s.a);const px=x-s.ox,pz=z-s.oz;return Math.abs(px*dz-pz*dx)}
function support(m,list){let best=null;for(const s of list){if(s.out||s.y>m.top)continue;if(lineDist(s,m.x,m.z)<D.hold&&(!best||s.y>best.y))best=s}return best}
function build(){for(const s of sticks){scene.remove(s.g)}for(const m of marbles)scene.remove(m.mesh);for(const f of falling)scene.remove(f.m);sticks=[];marbles=[];falling=[];sel=null;anim=null;taken=PT.ps.map(()=>0);
  for(let i=0;i<D.sticks;i++){const y=D.stickZone[0]+(D.stickZone[1]-D.stickZone[0])*(i/(D.sticks-1))+rand(-.05,.05),a=rand(0,Math.PI),d=rand(-TR*.62,TR*.62);
    const s={y,a,ox:-Math.sin(a)*d,oz:Math.cos(a)*d,out:false};const half=Math.sqrt(TR*TR-d*d)+.45;s.half=half;
    const g=new THREE.Group();g.position.set(s.ox,y,s.oz);g.rotation.y=-a;const m=new THREE.Mesh(SGEO,lam(D.stickColors[i%D.stickColors.length]));m.rotation.z=Math.PI/2;m.scale.y=half*2;g.add(m);
    const h=new THREE.Mesh(HGEO,HIT);h.rotation.z=Math.PI/2;h.scale.y=half*2;h.userData.s=s;g.add(h);s.g=g;s.m=m;s.h=h;scene.add(g);sticks.push(s)}
  // 구슬: 막대 위에 놓일 수 있는 자리에만
  let tries=0;while(marbles.length<D.marbles&&tries<4000){tries++;const r=Math.sqrt(Math.random())*(TR-MR-.05),t=rand(0,TAU);const m={x:Math.cos(t)*r,z:Math.sin(t)*r,top:99};
    if(marbles.some(o=>Math.hypot(o.x-m.x,o.z-m.z)<MR*1.7))continue;const s=support(m,sticks);if(!s)continue;m.on=s;marbles.push(m)}
  marbles.forEach((m,i)=>{m.mesh=new THREE.Mesh(MGEO,lam(D.marbleColors[i%D.marbleColors.length]));m.y=m.on.y+MR+.07;m.top=m.on.y+.01;m.mesh.position.set(m.x,m.y,m.z);scene.add(m.mesh)});
  // 위에 겹쳐 쌓인 느낌: 같은 막대 위 가까운 구슬은 살짝 높게
  PT.left&&PT.left(score())}
function score(){return PT.ps.map((p,i)=>(p.bot?p.e:p.name)+' 🔮'+taken[i]).join('   ')}
// 빼면 떨어질 구슬
function wouldDrop(s){const rest=sticks.filter(x=>!x.out&&x!==s);return marbles.filter(m=>!m.gone&&m.on===s&&!support({x:m.x,z:m.z,top:m.top},rest)).length}
function pull(s){if(!s||s.out||anim||PT.state!=='play')return;$('pick').hidden=true;setSel(null);PT.state='busy';
  const cx=Math.sin(camA),cz=Math.cos(camA);const dir=(Math.cos(s.a)*cx+Math.sin(s.a)*cz)>=0?1:-1;anim={s,t:0,dir};snd('slash')}
function afterPull(s){s.out=true;scene.remove(s.g);const rest=sticks.filter(x=>!x.out);let n=0;
  for(const m of marbles){if(m.gone)continue;if(m.on===s||m.on.out){const ns=support({x:m.x,z:m.z,top:m.top},rest);if(ns){m.on=ns;m.top=ns.y+.01;falling.push({m:m.mesh,vy:0,to:ns.y+MR+.07})}else{m.gone=true;n++;falling.push({m:m.mesh,vy:0,to:.5+MR+rand(0,.3),x:m.x*.8,z:m.z*.8})}}}
  const i=PT.turn;taken[i]+=n;if(n){setTimeout(()=>snd(n>3?'slam':'bounce'),250);PT.big(n>3?'와르르! '+n+'개':'또르르 '+n+'개',n>3?'#ff5a5a':'#8a5ae8')}else snd('place');
  PT.left(score());
  const left=marbles.filter(m=>!m.gone).length,ls=sticks.filter(x=>!x.out).length;
  if(!left||!ls){setTimeout(()=>{if(PT.state!=='busy')return;PT.state='play';const best=Math.min(...taken);const w=taken.indexOf(best);PT.win(w,600,'구슬을 '+best+'개만 떨어뜨렸어요!')},1200);return}
  setTimeout(()=>{if(PT.state==='busy'){PT.state='play';PT.next()}},n?1000:500)}
function setSel(s){if(sel)sel.m.material=sel.base||sel.m.material;sel=s;if(s){s.base=s.base||s.m.material;s.m.material=HI}}
function choose(s){if(!PT.canAct()||anim)return;if(sel===s){pull(s);return}setSel(s);snd('click');$('pickTxt').textContent='이 막대를 뺄까요?';$('pick').hidden=false}
$('pullBtn').onclick=e=>{e.stopPropagation();if(sel&&PT.canAct())pull(sel)};
const PT=Party(D,{key:'stickDrop',recKey:'stickDropGames',myTurn:'내 차례! 막대를 골라 쏙 빼요',theirTurn:n=>n+' 차례! 막대를 골라요',noPass:true,
  onRound(){build();PT.left(score())},onBot(){botPick=null;busy=rand(D.botThink[0],D.botThink[1])},onHuman(){$('pick').hidden=true;setSel(null)},onTitle(){taken=[];build();$('pick').hidden=true}});
taken=[];build();
function botChoose(){const ok=sticks.filter(s=>!s.out);if(!ok.length)return null;if(Math.random()<D.botSkill){const sc=ok.map(s=>({s,v:wouldDrop(s)+Math.random()*.5}));sc.sort((a,b)=>a.v-b.v);return sc[0].s}return ok[Math.floor(Math.random()*ok.length)]}
// 누르기·돌려 보기
const cv=renderer.domElement,ray=new THREE.Raycaster(),v2=new THREE.Vector2();let down=null;
function stickAt(x,y){v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(v2,camera);const h=ray.intersectObjects(sticks.filter(s=>!s.out).map(s=>s.h),false);return h.length?h[0].object.userData.s:null}
cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,moved:false,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
let camY=0;cv.addEventListener('pointermove',e=>{if(!down||e.pointerId!==down.id)return;const dx=e.clientX-down.lx,dy=e.clientY-down.ly;down.lx=e.clientX;down.ly=e.clientY;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)down.moved=true;if(down.moved){camA-=dx*.01;camY=Math.max(-.3,Math.min(1.3,camY+dy*.006))}});
cv.addEventListener('pointerup',e=>{if(!down||e.pointerId!==down.id)return;const d=down;down=null;if(d.moved||!PT.canAct())return;const s=stickAt(e.clientX,e.clientY);if(s)choose(s);else{setSel(null);$('pick').hidden=true}});
cv.addEventListener('pointercancel',()=>{down=null});
addEventListener('keydown',e=>{if(e.code==='ArrowLeft')camA-=.3;if(e.code==='ArrowRight')camA+=.3});
let dist=V3.camera.dist;A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
  if(PT.state==='play'&&PT.cur()&&PT.cur().bot&&!anim){if(!botPick){botPick=botChoose();if(botPick)setSel(botPick)}busy-=dt;if(busy<=0&&botPick){const s=botPick;botPick=null;pull(s)}}
  if(anim){const a=anim,s=a.s;a.t+=dt;const k=Math.min(1,a.t/.7);const off=k*(s.half*2+.4)*a.dir;s.g.position.set(s.ox+Math.cos(s.a)*off,s.y,s.oz+Math.sin(s.a)*off);if(a.t>=.75){anim=null;afterPull(s)}}
  for(let i=falling.length-1;i>=0;i--){const f=falling[i];f.vy-=18*dt;f.m.position.y+=f.vy*dt;if(f.x!=null){f.m.position.x+=(f.x-f.m.position.x)*dt*2;f.m.position.z+=(f.z-f.m.position.z)*dt*2}if(f.m.position.y<=f.to){f.m.position.y=f.to;falling.splice(i,1)}}
  if(PT.state==='title')camA+=dt*.25;
  const look=1+TH*.45;const p=V3.camera.pitch+camY;camera.position.set(Math.sin(camA)*Math.cos(p)*dist,look+Math.sin(p)*dist,Math.cos(camA)*Math.cos(p)*dist);camera.lookAt(0,look,0);
  renderer.render(scene,camera);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__sd={PT,get sticks(){return sticks},get marbles(){return marbles},pull,wouldDrop,get anim(){return anim},get taken(){return taken}};
});
