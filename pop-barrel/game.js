/* 통통 뽁이 — 통 구멍에 장난감 칼을 돌아가며 꽂다가, 숨은 구멍에 걸리면 뽁이가 뿅! 튀어나와요.
   통 크기·구멍 수·튀는 힘·놀이 방법은 data.json. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),TAU=Math.PI*2,rand=(a,b)=>a+Math.random()*(b-a);
const setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const hasB=w=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0};const iga=w=>w==='나'?'내가':w+(hasB(w)?'이':'가');
const RULE_KEY='popBarrel.rule';let rule=(()=>{try{return localStorage.getItem(RULE_KEY)||'lose'}catch(_){return 'lose'}})();

// ---------- three.js
const V3=A3D.view(D,{"fov":{"land":45,"port":60},"far":100,"camera":{"dist":9,"pitch":0.42,"distMin":6,"distMax":14,"zoomTop":64}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#ffe8cc'});
scene.add(new THREE.HemisphereLight(0xffffff,0xc89a70,.85));const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(4,9,7);scene.add(sun);
const lam=A3D.lam,SPH=new THREE.SphereGeometry(.5,18,12),CYL=new THREE.CylinderGeometry(.5,.5,1,18),CONE=new THREE.ConeGeometry(.5,1,18);
function mesh(geo,m,par,sx,sy,sz,x,y,z){const k=new THREE.Mesh(geo,typeof m==='string'?lam(m):m);k.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);k.position.set(x||0,y||0,z||0);par.add(k);return k}
const B=D.barrel,R=B.r,HH=B.h;
// 탁자
mesh(CYL,'#e8b878',scene,12,.3,12,0,-HH/2-.15,0);mesh(CYL,'#d8a060',scene,12.3,.2,12.3,0,-HH/2-.35,0);
// 통
const barrel=new THREE.Group();scene.add(barrel);
{const body=new THREE.Mesh(new THREE.CylinderGeometry(R,R*.94,HH,24,1,true),new THREE.MeshLambertMaterial({color:new THREE.Color(B.c),side:THREE.DoubleSide}));barrel.add(body);barrel.userData.body=body;
 mesh(new THREE.CircleGeometry(R*.96,24),B.c2,barrel,1,1,1,0,-HH/2+.02,0).rotation.x=-Math.PI/2;
 for(const y of [HH/2-.12,.38,-.38,-HH/2+.14]){const t=new THREE.Mesh(new THREE.TorusGeometry(R*(1-(HH/2-y)/HH*.06)+.03,.06,6,32),lam(B.c2));t.rotation.x=Math.PI/2;t.position.y=y;barrel.add(t)}
 for(let i=0;i<12;i++){const a=i/12*TAU;const s=A3D.cube(lam('#b07030'),.03,HH-.1,.03,Math.sin(a)*(R-.01),0,Math.cos(a)*(R-.01),barrel);s.rotation.y=a}}
const slots=[];const N=D.rows*D.perRow;
for(let r=0;r<D.rows;r++)for(let i=0;i<D.perRow;i++){const a=i/D.perRow*TAU+(r%2?Math.PI/D.perRow:0),y=(r-(D.rows-1)/2)*.76;const rr=R*(1-(HH/2-y)/HH*.06);
  const m=A3D.cube(lam('#3a2010'),.42,.18,.08,Math.sin(a)*rr,y,Math.cos(a)*rr,barrel);m.rotation.y=a;m.userData.slot=slots.length;slots.push({a,y,rr,m,used:false,sw:null})}
// 뽁이 (잠꼬대 모자 강아지)
const pup=new THREE.Group();scene.add(pup);const REST=HH/2+.05;pup.position.y=REST;
const P={};{mesh(SPH,'#ffb070',pup,1.5,1.35,1.4,0,.3,0);mesh(SPH,'#fff4e8',pup,.75,.55,.5,0,.12,.55);mesh(SPH,'#4a2a1a',pup,.22,.16,.14,0,.32,.8);
  P.closed=new THREE.Group();pup.add(P.closed);for(const s of [-1,1])mesh(SPH,'#4a2a1a',P.closed,.24,.05,.06,s*.3,.48,.64);
  P.open=new THREE.Group();pup.add(P.open);P.open.visible=false;for(const s of [-1,1]){mesh(SPH,'#ffffff',P.open,.3,.36,.12,s*.3,.5,.63);mesh(SPH,'#2a1a10',P.open,.17,.22,.1,s*.3,.48,.69)}
  P.mouth=mesh(SPH,'#c8404a',pup,.24,.2,.1,0,-.04,.74);P.mouth.visible=false;
  for(const s of [-1,1])mesh(SPH,'#ff9aa0',pup,.22,.12,.06,s*.5,.22,.58);
  for(const s of [-1,1]){const e=mesh(SPH,'#a8603a',pup,.42,.8,.25,s*.72,.15,0);e.rotation.z=s*.3;}
  const cap=new THREE.Group();cap.position.set(0,.85,-.05);cap.rotation.z=-.35;pup.add(cap);mesh(CYL,'#ffffff',cap,1.25,.2,1.25,0,0,0);mesh(CONE,'#5a8aff',cap,1.15,.55,1.15,0,.36,0);mesh(CONE,'#ffffff',cap,.7,.35,.7,0,.7,0);mesh(CONE,'#5a8aff',cap,.4,.3,.4,0,.95,0);mesh(SPH,'#ffe066',cap,.3,.3,.3,0,1.12,0);
  P.body=new THREE.Group();pup.add(P.body);mesh(CYL,'#ffb070',P.body,.9,.8,.9,0,-.7,0);for(let i=0;i<4;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.32,.06,6,16),lam('#ffe066'));t.rotation.x=Math.PI/2;t.position.y=-1.2-i*.28;P.body.add(t)}P.body.visible=false;
  P.zzz=A3D.label('Z z z','#7a8aff',1.8);P.zzz.position.set(.9,1.6,0);pup.add(P.zzz)}
const glowRing=new THREE.Mesh(new THREE.TorusGeometry(.3,.05,6,20),new THREE.MeshBasicMaterial({color:0xffffff}));glowRing.visible=false;barrel.add(glowRing);

// ---------- 놀이 상태
let ps=[],turn=0,trigger=0,state='title',busy=0,popT=0,vy=0,mode=null,rounds=0,lastHuman=-1,anims=[],shake=0,spin=0,aim=null,starter=0;
const used=()=>slots.filter(s=>s.used).length;
function newGame(m){mode=m;ps=[];for(let i=0;i<m.humans;i++){const p=D.players[i];ps.push({name:m.humans===1?'나':p.name,c:p.c,bot:false,score:0,e:m.humans===1?'🙂':'🙂'})}
  for(let i=0;i<m.bots;i++){const b=D.bots[i];ps.push({name:b.name,c:b.c,e:b.e,bot:true,score:0})}starter=0;newRound()}
function newRound(){for(const s of slots){s.used=false;if(s.sw){barrel.remove(s.sw);s.sw=null}s.m.visible=true}trigger=Math.floor(Math.random()*N);
  pup.position.y=REST;pup.rotation.set(0,0,0);P.closed.visible=true;P.open.visible=false;P.mouth.visible=false;P.body.visible=false;P.zzz.visible=true;vy=0;popT=0;
  turn=starter;state='turn';lastHuman=-1;for(const id of ['titleOv','endOv','passOv'])$(id).hidden=true;startTurn()}
function startTurn(){const p=ps[turn];drawPlayers();setT($('left'),'남은 구멍 '+(N-used()));
  if(p.bot){setT($('msg'),p.e+' '+p.name+' 생각 중…');busy=rand(D.botThink[0],D.botThink[1]);return}
  const humans=ps.filter(q=>!q.bot).length;
  if(humans>1&&lastHuman!==-1&&lastHuman!==turn){setT($('msg'),'');$('passE').textContent='🗡️';setT($('passT'),p.name+' 차례!');$('passT').style.color=p.c;$('passOv').hidden=false;state='pass';return}
  lastHuman=turn;setT($('msg'),humans>1?p.name+' 차례! 구멍을 눌러요':'내 차례! 구멍을 눌러 칼을 꽂아요');snd('select')}
$('passBtn').onclick=()=>{snd('click');$('passOv').hidden=true;state='turn';lastHuman=turn;setT($('msg'),ps[turn].name+' 차례! 구멍을 눌러요')};
function drawPlayers(){const box=$('players');box.innerHTML='';ps.forEach((p,i)=>{const d=document.createElement('div');d.className='pl'+(i===turn&&state!=='end'?' on':'');d.style.setProperty('--c',p.c);d.textContent=(p.bot?p.e+' ':'')+p.name+' ⭐'+p.score;box.appendChild(d)})}
function insert(i){const s=slots[i];if(!s||s.used||state!=='turn')return;s.used=true;state='insert';
  const p=ps[turn];const g=new THREE.Group();g.position.set(Math.sin(s.a)*s.rr,s.y,Math.cos(s.a)*s.rr);g.rotation.y=s.a;barrel.add(g);s.sw=g;const k=new THREE.Group();g.add(k);
  A3D.cube(lam('#dfe6f0'),.24,.04,1.1,0,0,-.1,k);A3D.cube(lam('#ffd23f'),.6,.12,.1,0,0,.5,k);const h=mesh(CYL,p.c,k,.16,.42,.16,0,0,.76);h.rotation.x=Math.PI/2;mesh(SPH,'#ffd23f',k,.2,.2,.2,0,0,.99);
  k.position.z=1.6;anims.push({k,t:0,s,i});snd('slash');setT($('left'),'남은 구멍 '+(N-used()))}
function afterInsert(i){shake=.25+used()*D.shakeK*10;
  if(i===trigger){pop();return}snd('place');turn=(turn+1)%ps.length;state='turn';startTurn()}
function pop(){state='pop';popT=0;vy=D.pop.v;P.closed.visible=false;P.open.visible=true;P.mouth.visible=true;P.body.visible=true;P.zzz.visible=false;snd('pop');setTimeout(()=>snd('bounce'),120);
  const b=$('big');b.textContent='뿅!';b.classList.remove('on');void b.offsetWidth;b.classList.add('on');setT($('msg'),'');
  const p=ps[turn];if(rule==='lose'){ps.forEach((q,j)=>{if(j!==turn)q.score++})}else p.score++;rounds++;try{const k='popBarrel.total',t=(+localStorage.getItem(k)||0)+1;localStorage.setItem(k,t);Arcade.record&&Arcade.record('popBarrelRounds',t)}catch(_){}
  starter=turn;setTimeout(()=>{state='end';drawPlayers();
    const me=ps[turn];setT($('endT'),iga(me.name)+' 뽁이를 깨웠어요!');
    const humans=ps.filter(q=>!q.bot).length;let s;
    if(rule==='lose')s=humans===1&&!me.bot?'아깝다! 다음엔 꼭 피해 봐요. 다른 친구들이 ⭐1개씩 받아요.':humans===1?'야호! 내가 살아남았어요. ⭐1개!':'나머지 친구들이 ⭐1개씩 받아요.';
    else s=me.bot?me.name+'에게 ⭐1개! 다음엔 내가 깨워 봐요.':me.name+'에게 ⭐1개! 축하해요.';
    setT($('endS'),s);$('endOv').hidden=false;snd(rule==='lose'?(me.bot?'win':(humans===1?'lose':'win')):(me.bot?'lose':'win'))},2200)}
$('againBtn').onclick=()=>{snd('click');newRound()};$('homeBtn').onclick=()=>{snd('click');toTitle()};
function toTitle(){state='title';ps=[];$('players').innerHTML='';setT($('msg'),'');setT($('left'),'');for(const id of ['endOv','passOv'])$(id).hidden=true;$('titleOv').hidden=false;
  for(const s of slots){s.used=false;if(s.sw){barrel.remove(s.sw);s.sw=null}}pup.position.y=REST;pup.rotation.set(0,0,0);P.closed.visible=true;P.open.visible=false;P.mouth.visible=false;P.body.visible=false;P.zzz.visible=true}
{const box=$('modes');D.modes.forEach(m=>{const b=document.createElement('button');b.className='btn';b.textContent=m.name;b.onclick=()=>{snd('go');newGame(m)};box.appendChild(b)})}
const ruleTxt=()=>setT($('ruleBtn'),(rule==='lose'?'😵 ':'🏆 ')+D.rules[rule]);ruleTxt();
$('ruleBtn').onclick=()=>{rule=rule==='lose'?'win':'lose';try{localStorage.setItem(RULE_KEY,rule)}catch(_){}snd('click');ruleTxt()};

// ---------- 누르기·돌리기
const cv=renderer.domElement,ray=new THREE.Raycaster(),v2=new THREE.Vector2();let down=null;
function slotAt(x,y){v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(v2,camera);const hits=ray.intersectObjects([barrel.userData.body,...slots.map(s=>s.m)],false);
  if(hits.length){const u=hits[0].object.userData.slot;if(u!=null)return slots[u].used?null:u}
  // 손가락이 살짝 빗나가도 가장 가까운 구멍으로
  let best=-1,bd=34*34;const v=new THREE.Vector3();for(let i=0;i<slots.length;i++){const s=slots[i];if(s.used)continue;s.m.getWorldPosition(v);const n=v.clone().sub(barrel.position);n.y=0;if(n.x*camera.position.x+n.z*camera.position.z<.2)continue;v.project(camera);const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight,d=(sx-x)**2+(sy-y)**2;if(d<bd){bd=d;best=i}}return best<0?null:best}
cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,lx:e.clientX,moved:false,id:e.pointerId};spin=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!down||e.pointerId!==down.id){if(state==='turn'&&!ps[turn].bot&&e.pointerType==='mouse'){aim=slotAt(e.clientX,e.clientY)}return}const dx=e.clientX-down.lx;down.lx=e.clientX;if(Math.abs(e.clientX-down.x)>8)down.moved=true;if(down.moved){barrel.rotation.y+=dx*.012;spin=dx*.012}});
cv.addEventListener('pointerup',e=>{if(!down||e.pointerId!==down.id)return;const d=down;down=null;if(d.moved)return;if(state==='turn'&&!ps[turn].bot){const i=slotAt(e.clientX,e.clientY);if(i!=null)insert(i)}});
cv.addEventListener('pointercancel',()=>{down=null});
addEventListener('keydown',e=>{if(e.code==='ArrowLeft')barrel.rotation.y-=.3;if(e.code==='ArrowRight')barrel.rotation.y+=.3});
A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});let dist=V3.camera.dist;

// ---------- 갱신
let last=performance.now(),T=0,botAim=null;
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
  if(state==='turn'&&ps[turn]&&ps[turn].bot){if(botAim==null){const free=slots.map((s,i)=>i).filter(i=>!slots[i].used);botAim=free[Math.floor(Math.random()*free.length)]}
    const want=-slots[botAim].a;let d=want-barrel.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));barrel.rotation.y+=d*Math.min(1,dt*4);busy-=dt;if(busy<=0&&Math.abs(d)<.15){const i=botAim;botAim=null;insert(i)}}
  else if(!down){barrel.rotation.y+=spin;spin*=Math.pow(.05,dt);if(state==='title')barrel.rotation.y+=dt*.3}
  for(let i=anims.length-1;i>=0;i--){const a=anims[i];a.t+=dt;a.k.position.z=Math.max(0,1.6-a.t*5);if(a.t>.42){a.k.position.z=0;anims.splice(i,1);afterInsert(a.i)}}
  shake=Math.max(0,shake-dt*1.5);barrel.position.x=Math.sin(T*47)*shake*.06;barrel.rotation.z=Math.sin(T*31)*shake*.03;
  // 뽁이
  if(state==='pop'||state==='end'){popT+=dt;vy-=D.pop.g*dt;pup.position.y+=vy*dt;if(pup.position.y<REST+.9&&vy<0){pup.position.y=REST+.9;vy=Math.abs(vy)>2?-vy*.45:0}pup.rotation.y+=dt*(vy>0?10:2);pup.scale.setScalar(1+Math.max(0,Math.sin(popT*12))*.06*(popT<1))}
  else{pup.position.y=REST+Math.sin(T*2)*.04;pup.rotation.y=0;pup.scale.setScalar(1+Math.sin(T*2)*.02);P.zzz.position.y=1.6+Math.sin(T*1.5)*.15}
  // 마우스로 가리키는 구멍 표시
  const hl=state==='turn'&&ps[turn]&&!ps[turn].bot&&aim!=null&&!slots[aim].used?slots[aim]:null;glowRing.visible=!!hl;if(hl){glowRing.position.set(Math.sin(hl.a)*(hl.rr+.08),hl.y,Math.cos(hl.a)*(hl.rr+.08));glowRing.rotation.y=hl.a;glowRing.scale.setScalar(1+Math.sin(T*8)*.1)}
  camera.position.set(0,Math.sin(V3.camera.pitch)*dist+.3,Math.cos(V3.camera.pitch)*dist);camera.lookAt(0,state==='pop'||state==='end'?.8:0,0);
  renderer.render(scene,camera);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__pb={newGame,insert,get state(){return state},get trigger(){return trigger},get ps(){return ps},slots,get turn(){return turn}};
});
