/* 공룡 진화 — 열매를 먹고 커지고 진화해요. 작은 공룡은 콩 부딪혀 별사탕을 떨어뜨리게 하고, 큰 공룡은 피해요.
   잡아먹지 않아요: 밀려난 공룡은 깜짝 놀라 둥지로 돌아가요. 설정은 data.json, 3D 공통은 ../common/arcade3d.js (docs/3D.md). */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],TAU=Math.PI*2;
const SAVE='dinoGrow.save',RU=D.rules,HALF=D.world.size/2;
const save=Object.assign({coins:0,dex:{baby:1},startOwn:{baby:1},startForm:'baby',potions:{},best:0,runs:0},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(_){return {}}})());
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(_){}};
const fmt=n=>Math.floor(n).toLocaleString('ko-KR');

// ---------- 3D 준비 (공통)
const V3=A3D.view(D,{fov:{land:60,port:76},far:700,camera:{dist:13,pitch:.82,distMin:7,distMax:30,pitchMin:.3,pitchMax:1.35,zoomTop:230}});
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#9ad8ff',fog:[140,360]});
scene.add(new THREE.HemisphereLight(0xffffff,0x8ab070,1));const sun=new THREE.DirectionalLight(0xffffff,.45);sun.position.set(30,60,20);scene.add(sun);
const lam=A3D.lam,SPH=new THREE.SphereGeometry(.5,14,10),BOX=new THREE.BoxGeometry(1,1,1),CONE=new THREE.ConeGeometry(.5,1,10),CYL=new THREE.CylinderGeometry(.5,.5,1,12);
const mesh=(geo,c,sx,sy,sz,x,y,z,par)=>{const m=new THREE.Mesh(geo,typeof c==='string'?lam(c):c);m.scale.set(sx,sy,sz);m.position.set(x,y,z);if(par)par.add(m);return m};

// ---------- 섬
const biomeAt=(x,z)=>{const r=Math.hypot(x,z);let b=D.biomes[0];for(const B of D.biomes)if(r>=B.from)b=B;return b};
const trees=new THREE.Group();scene.add(trees);
{const sea=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),lam('#5ab8f0'));sea.rotation.x=-Math.PI/2;sea.position.y=-.4;scene.add(sea);
  const rings=[...D.biomes].reverse();rings.forEach((B,i)=>{const R=i===0?HALF*1.02:D.biomes[D.biomes.indexOf(B)+1].from;const d=new THREE.Mesh(new THREE.CylinderGeometry(R,R+(i===0?3:0),.4+i*.02,64),lam(B.ground));d.position.y=-.2+i*.01;scene.add(d)});
  for(let i=0;i<150;i++){const a=rand(0,TAU),r=Math.sqrt(Math.random())*HALF*.97,x=Math.cos(a)*r,z=Math.sin(a)*r;if(r<12)continue;const B=biomeAt(x,z);const g=new THREE.Group();g.position.set(x,0,z);const s=rand(.9,1.6);g.scale.setScalar(s);
    mesh(CYL,B.tree[0],.5,2.2,.5,0,1.1,0,g);if(B.id==='tundra'){mesh(CONE,B.tree[1],2.4,3,2.4,0,3.2,0,g);mesh(CONE,'#ffffff',1.4,1.2,1.4,0,4.4,0,g)}else mesh(SPH,B.tree[1],3,2.6,3,0,3,0,g);
    g.userData.r=.6*s;trees.add(g)}
  for(let i=0;i<14;i++){const a=rand(0,TAU),r=rand(110,HALF*.95);const p=new THREE.Mesh(new THREE.CylinderGeometry(rand(2,4),rand(2,4),.1,20),new THREE.MeshBasicMaterial({color:new THREE.Color('#ff8a2a')}));p.position.set(Math.cos(a)*r,.02,Math.sin(a)*r);scene.add(p)}
  for(let i=0;i<3;i++){const a=i*TAU/3+.5,r=HALF*.88;const v=new THREE.Group();v.position.set(Math.cos(a)*r,0,Math.sin(a)*r);mesh(CONE,'#a86a4a',16,12,16,0,6,0,v);mesh(CYL,'#ff6a2a',4,.4,4,0,12,0,v);scene.add(v)}}

// ---------- 공룡 모양
function makeDino(kind,c,c2){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const e=(x,y,z,s)=>{mesh(SPH,'#ffffff',s,s,s,x,y,z,b);mesh(SPH,'#222222',s*.5,s*.5,s*.5,x+(x>0?.02:-.02),y,z+s*.38,b)};
  const legs4=(h,w)=>{for(const [x,z] of [[-.45,.5],[.45,.5],[-.45,-.5],[.45,-.5]])mesh(CYL,c,w,h,w,x,h/2,z,b)},legs2=(h,w)=>{for(const x of [-.32,.32])mesh(CYL,c,w,h,w,x,h/2,-.1,b)};
  const tail=(len,y,w)=>{const t=mesh(CONE,c,w,len,w,0,y,-.7-len/2,b);t.rotation.x=-Math.PI/2+.25};
  if(kind==='baby'){mesh(SPH,c,1.2,1.05,1.25,0,.7,0,b);mesh(SPH,c2,.8,.6,.6,0,.55,.35,b);mesh(SPH,c,.85,.8,.85,0,1.45,.45,b);e(-.22,1.55,.8,.22);e(.22,1.55,.8,.22);legs2(.4,.3);tail(.7,.6,.4);
    for(let i=0;i<6;i++){const a=i/6*TAU;const s=mesh(CONE,'#fff8e8',.35,.4,.35,Math.cos(a)*.55,.18,Math.sin(a)*.55,b);s.rotation.z=Math.cos(a)*.4}}
  else if(kind==='raptor'){mesh(SPH,c,.9,.85,1.6,0,1.25,0,b);mesh(SPH,c2,.6,.5,1.1,0,1.05,.15,b);const n=mesh(CYL,c,.4,.7,.4,0,1.7,.7,b);n.rotation.x=.6;mesh(SPH,c,.7,.6,1.1,0,2.05,1.05,b);e(-.24,2.2,1.3,.18);e(.24,2.2,1.3,.18);
    legs2(.95,.28);tail(1.8,1.25,.55);for(const x of [-.35,.35]){const a=mesh(CYL,c,.14,.45,.14,x,1.15,.75,b);a.rotation.x=1}}
  else if(kind==='tri'){mesh(SPH,c,1.7,1.25,2.2,0,1.2,0,b);mesh(SPH,c,1,.9,1.1,0,1.3,1.25,b);const f=mesh(CYL,c2,1.8,.18,1.8,0,1.65,1.05,b);f.rotation.x=1.2;e(-.35,1.5,1.7,.2);e(.35,1.5,1.7,.2);
    for(const [x,y,z,s] of [[-.32,1.95,1.6,.9],[.32,1.95,1.6,.9],[0,1.2,1.85,.55]]){const h=mesh(CONE,'#fffaf0',.22,s,.22,x,y,z,b);h.rotation.x=1.1}legs4(.75,.42);tail(1.4,1.1,.7)}
  else if(kind==='stego'){mesh(SPH,c,1.6,1.4,2.3,0,1.3,0,b);mesh(SPH,c,.6,.55,.8,0,.95,1.35,b);e(-.2,1.05,1.65,.15);e(.2,1.05,1.65,.15);for(let i=0;i<6;i++){const z=.9-i*.4;const p=mesh(CONE,c2,.5,.9-Math.abs(i-2.5)*.12,.15,0,2.05+(.3-Math.abs(i-2.5)*.08),z,b)}
    legs4(.75,.42);tail(1.6,1,.6);for(const x of [-.2,.2]){const s=mesh(CONE,c2,.15,.6,.15,x,1.05,-2,b);s.rotation.z=x>0?-.9:.9}}
  else if(kind==='pachy'){mesh(SPH,c,1.1,1.1,1.5,0,1.35,0,b);mesh(SPH,c2,.8,.6,1,0,1.15,.2,b);mesh(SPH,c,.85,.75,.95,0,2.15,.75,b);mesh(SPH,c2,.95,.75,.95,0,2.45,.65,b);for(let i=0;i<5;i++)mesh(SPH,'#ffffff',.18,.18,.18,Math.cos(i*1.2)*.45,2.3,.65+Math.sin(i*1.2)*.4,b);
    e(-.26,2.15,1.15,.18);e(.26,2.15,1.15,.18);legs2(.95,.32);tail(1.5,1.3,.55)}
  else if(kind==='brachio'){mesh(SPH,c,1.7,1.5,2.4,0,1.9,0,b);mesh(SPH,c2,1.2,.9,1.8,0,1.6,0,b);const n=mesh(CYL,c,.5,2.8,.5,0,3.5,1.3,b);n.rotation.x=.5;mesh(SPH,c,.8,.6,1,0,4.8,1.95,b);e(-.25,4.9,2.3,.16);e(.25,4.9,2.3,.16);
    legs4(1.4,.5);tail(2.2,1.7,.7)}
  else if(kind==='ptera'){mesh(SPH,c,.9,.9,1.3,0,1.3,0,b);mesh(SPH,c2,.6,.6,.9,0,1.2,.1,b);mesh(SPH,c,.6,.6,.7,0,2,.5,b);const bk=mesh(CONE,'#ffd23f',.25,1,.25,0,1.95,1.05,b);bk.rotation.x=Math.PI/2;const cr=mesh(CONE,c,.18,.9,.18,0,2.25,.05,b);cr.rotation.x=-1.2;
    e(-.22,2.1,.75,.15);e(.22,2.1,.75,.15);for(const x of [-1,1]){const w=mesh(BOX,c2,2.6,.08,1.1,x*1.6,1.55,0,b);w.rotation.z=x*.25;w.name='wing'}legs2(.7,.2)}
  else if(kind==='rex'){mesh(SPH,c,1.5,1.5,2.1,0,1.9,0,b);mesh(SPH,c2,1,1,1.4,0,1.7,.3,b);mesh(BOX,c,1.1,.95,1.5,0,2.9,1.3,b);mesh(BOX,c2,.95,.3,1.3,0,2.35,1.35,b);for(let i=0;i<5;i++)mesh(CONE,'#ffffff',.1,.18,.1,-.3+i*.15,2.45,1.95,b).rotation.x=Math.PI;
    e(-.4,3.15,1.7,.22);e(.4,3.15,1.7,.22);legs2(1.4,.5);tail(2.3,1.8,.9);for(const x of [-.45,.45]){const a=mesh(CYL,c,.14,.5,.14,x,1.9,1.05,b);a.rotation.x=1.1}}
  else{mesh(SPH,c,1.3,1.2,1.9,0,1.6,0,b);mesh(SPH,c2,.9,.8,1.4,0,1.4,.2,b);const n=mesh(CYL,c,.5,1.2,.5,0,2.4,.9,b);n.rotation.x=.6;mesh(SPH,c,.9,.75,1.1,0,3,1.35,b);e(-.3,3.1,1.75,.2);e(.3,3.1,1.75,.2);
    for(const x of [-.3,.3]){const h=mesh(CONE,'#ffe066',.18,.7,.18,x,3.5,1.1,b);h.rotation.x=-.5}for(const x of [-1,1]){const w=mesh(BOX,'#ff8ad8',2.4,.08,1.3,x*1.5,2.3,-.1,b);w.rotation.z=x*.4;w.name='wing'}legs4(.8,.4);tail(1.8,1.4,.7);
    const rb=['#ff5a5a','#ffb84d','#ffe066','#5ad86a','#5ab0ff','#8a6aff'];for(let i=0;i<6;i++)mesh(SPH,rb[i],.28,.28,.28,0,2.05-i*.03,.7-i*.38,b)}
  return {g,b}}
const scaleOf=s=>.8*Math.cbrt(Math.max(1,s)/10);
const formIdx=s=>{let k=0;D.forms.forEach((f,i)=>{if(s>=f.at)k=i});return k};

// ---------- 공룡들
let dinos=[],me=null,foods=[],state='title',paused=false,time=0,yaw=0,pitch=V3.camera.pitch,dist=V3.camera.dist,runMax=0,newForms=[],contUsed=false;
const BOTC=['#8ad86a','#5ab0ff','#ffb84d','#ff8ab0','#c88ae8','#6ac8b0','#ffd23f','#ff7a5a','#9ab0c8','#b8e86a'];
function setForm(d,k){if(d.fk===k&&d.mesh)return;if(d.mesh)scene.remove(d.mesh.g);const F=D.forms[k];d.fk=k;
  d.mesh=makeDino(F.kind,d.me?F.c:d.col,d.me?F.c2:'#ffffff');scene.add(d.mesh.g);d.mesh.g.position.set(d.x||0,0,d.z||0);d.mesh.g.rotation.y=d.face||0}
function mkDino(o){const d=Object.assign({x:0,z:0,vx:0,vz:0,face:rand(0,TAU),size:10,fk:-1,mesh:null,think:0,mode:'food',tgt:null,shield:0,dash:0,dashCd:0,gone:0,col:pick(BOTC)},o);
  const lab=A3D.label(d.me?'나':d.name,d.me?'#ffe066':'#ffffff',2.6);scene.add(lab);d.lab=lab;setForm(d,formIdx(d.size));d.hp=maxHp(d);d.atkCd=0;d.lunge=0;d.hurt=0;d.lastHit=-9;
  const hb=new THREE.Group();mesh(BOX,new THREE.MeshBasicMaterial({color:new THREE.Color('#2a2a3a')}),2,.24,.05,0,0,0,hb);d.hpFill=mesh(BOX,new THREE.MeshBasicMaterial({color:new THREE.Color(d.me?'#5ad86a':'#ff6a6a')}),1.9,.16,.06,0,0,.01,hb);scene.add(hb);d.hb=hb;return d}
function spawnBot(d,first){const a=rand(0,TAU),r=first?Math.sqrt(Math.random())*HALF*.9:rand(20,HALF*.9);d.x=Math.cos(a)*r;d.z=Math.sin(a)*r;
  const B=biomeAt(d.x,d.z);const hi=B.id==='volcano'?3000:B.id==='tundra'?900:250;d.size=first?Math.exp(rand(Math.log(10),Math.log(hi))):rand(10,35);d.shield=2;d.gone=0;d.mesh.g.visible=true;d.lab.visible=true;setForm(d,formIdx(d.size));d.hp=maxHp(d);d.attacker=null}
function initWorld(){for(const d of dinos){scene.remove(d.mesh.g);scene.remove(d.lab);scene.remove(d.hb)}dinos=[];for(const f of foods)scene.remove(f.m);foods=[];
  const names=[...D.botNames].sort(()=>Math.random()-.5);for(let i=0;i<D.world.bots;i++){const d=mkDino({name:names[i%names.length]});dinos.push(d);spawnBot(d,true)}
  for(let i=0;i<D.world.food;i++)spawnFood()}
function spawnFood(at){const tot=D.foods.reduce((a,f)=>a+f.w,0);let r=Math.random()*tot,F=D.foods[0];for(const f of D.foods){r-=f.w;if(r<=0){F=f;break}}
  let x,z;if(at){x=at.x;z=at.z}else{const a=rand(0,TAU),rr=Math.sqrt(Math.random())*HALF*.96;x=Math.cos(a)*rr;z=Math.sin(a)*rr}
  const B=biomeAt(x,z);const m=new THREE.Group();mesh(SPH,F.c,F.r*2,F.r*2,F.r*2,0,F.r+.1,0,m);mesh(SPH,'#3aa84a',F.r*.8,F.r*.3,F.r*.5,F.r*.3,F.r*2,0,m);m.position.set(x,0,z);scene.add(m);
  foods.push({x,z,v:F.v*B.mul,r:F.r,m,F})}
function dropCandy(x,z,total,spread){const n=clamp(Math.round(Math.sqrt(total)),3,16),each=total/n;
  for(let i=0;i<n;i++){const a=rand(0,TAU),r=rand(1,spread);const m=new THREE.Group();const s=mesh(new THREE.OctahedronGeometry(.5),pick(['#ffd23f','#ff8ad8','#8ad8ff','#a8ff8a']),.9,.9,.9,0,.7,0,m);m.position.set(x+Math.cos(a)*r,0,z+Math.sin(a)*r);scene.add(m);
    foods.push({x:m.position.x,z:m.position.z,v:each,r:.45,m,candy:true,life:30})}}

// ---------- 입력
const keys={},joy={x:0,y:0};let dashQ=false,atkQ=false;
addEventListener('keydown',e=>{if(e.code==='KeyP'||e.code==='Escape'){setPause(!paused);return}keys[e.code]=true;if(e.code==='Space'){e.preventDefault();dashQ=true}if(!e.repeat&&(e.code==='KeyE'||e.code==='KeyF'||e.code==='KeyJ'||e.code==='Enter'))atkQ=true});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joyEnd()});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jO={x:0,y:0},drag=null;
function joyMove(e){let x=e.clientX-jO.x,y=e.clientY-jO.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||paused)return;if(e.pointerType==='touch'&&jid===null&&e.clientX<innerWidth*.5){jid=e.pointerId;jO={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');cv.setPointerCapture(e.pointerId);joyMove(e);return}
  if(drag)return;drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid){joyMove(e);return}if(!drag||drag.id!==e.pointerId)return;const k=e.pointerType==='touch'?.009:.006;yaw-=(e.clientX-drag.x)*k;pitch=clamp(pitch+(e.clientY-drag.y)*k*.7,V3.camera.pitchMin,V3.camera.pitchMax);drag.x=e.clientX;drag.y=e.clientY});
const pEnd=e=>{if(e.pointerId===jid){joyEnd();return}if(drag&&drag.id===e.pointerId){if(e.pointerType==='mouse'&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6)atkQ=true;drag=null}};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});
$('bDash').addEventListener('pointerdown',e=>{e.preventDefault();dashQ=true});$('bAtk').addEventListener('pointerdown',e=>{e.preventDefault();atkQ=true});

// ---------- 움직임
const spdOf=d=>D.player.speed*D.forms[d.fk].spd*(1-D.player.slow*Math.min(1,Math.log10(Math.max(10,d.size)/10)/3))*(d.dash>0?RU.dashMul:1)*(d.me?1:.9);
function moveD(d,dt,mx,mz){const sp=spdOf(d);d.vx+=clamp(mx*sp-d.vx,-30*dt,30*dt);d.vz+=clamp(mz*sp-d.vz,-30*dt,30*dt);d.x+=d.vx*dt;d.z+=d.vz*dt;
  const r=Math.hypot(d.x,d.z),lim=HALF*.99;if(r>lim){d.x*=lim/r;d.z*=lim/r}
  const rr=scaleOf(d.size)*.8;for(const t of trees.children){const dx=d.x-t.position.x,dz=d.z-t.position.z,l=Math.hypot(dx,dz),m=rr+t.userData.r;if(l<m&&l>0&&scaleOf(d.size)<2.4){d.x=t.position.x+dx/l*m;d.z=t.position.z+dz/l*m}}
  if(Math.hypot(d.vx,d.vz)>.4)d.face=Math.atan2(d.vx,d.vz);d.walk=(d.walk||0)+dt*Math.hypot(d.vx,d.vz)*1.4/scaleOf(d.size)}
function grow(d,v){const r=d.hp!=null?d.hp/maxHp(d):1;d.size+=v;const k=formIdx(d.size);if(k!==d.fk){const up=k>d.fk;setForm(d,k);if(d.me&&up){const F=D.forms[k];toast('✨ 진화! '+F.name);snd('level');sparkle(d);if(!save.dex[F.id]){save.dex[F.id]=1;newForms.push(F.name);store()}}}if(d.hp!=null)d.hp=Math.min(maxHp(d),r*maxHp(d)+maxHp(d)*.02);if(d.me)runMax=Math.max(runMax,d.size)}
const maxHp=d=>RU.hpK*Math.pow(scaleOf(d.size),2)*D.forms[d.fk].hp;
const aliveAll=()=>dinos.filter(d=>d.gone<=0).concat(me&&me.alive&&state==='play'?[me]:[]);
// 박치기: 앞에 있는 공룡의 체력을 깎아요. 체력이 0 이면 어질어질 둥지로 (잡아먹지 않아요)
function attack(a){if(a.atkCd>0)return;a.atkCd=RU.atkCd;a.lunge=.28;const sa=scaleOf(a.size);let hitAny=false;
  for(const o of aliveAll()){if(o===a)continue;const dx=o.x-a.x,dz=o.z-a.z,l=Math.hypot(dx,dz),so=scaleOf(o.size);if(l>(sa+so*.7)*RU.atkRange+.6)continue;
    let an=Math.atan2(dx,dz)-a.face;an=Math.abs(Math.atan2(Math.sin(an),Math.cos(an)));if(an>RU.atkCone&&l>sa*.9)continue;
    hit(o,RU.atk*sa*sa*D.forms[a.fk].atk*rand(.9,1.1),a);hitAny=true}
  if(a.me)snd(hitAny?'hit':'whoosh')}
function hit(o,dmg,a){if(o.shield>0||o.gone>0)return;o.hp-=dmg;o.hurt=.25;o.lastHit=time;o.attacker=a;const l=Math.hypot(o.x-a.x,o.z-a.z)||1,k=RU.kb*Math.min(2,scaleOf(a.size)/scaleOf(o.size));o.vx+=(o.x-a.x)/l*k;o.vz+=(o.z-a.z)/l*k;
  if(o.me){snd('hurt');shakeT=.25}else if(a.me&&Math.random()<.6)pop(o.x,o.z,'콩!');
  if(o.hp<=0)bump(a,o)}
let shakeT=0;
function bump(a,b){// a 가 b 를 어질어질하게 했어요 (잡아먹지 않아요)
  const lose=b.size*RU.drop;dropCandy(b.x,b.z,lose,2+scaleOf(b.size)*2);grow(a,b.size*RU.gainFromBump);a.shield=0;
  pop(b.x,b.z,'어질어질 💫');snd(a.me?'coin':'pop');
  if(b.me){end(a);return}if(a.me)toast('💫 '+b.name+'이(가) 별사탕을 떨어뜨렸어요');
  b.gone=2;b.mesh.g.visible=false;b.lab.visible=false}
const pops=[];function pop(x,z,t){const s=A3D.label(t,'#ffffff',3);s.position.set(x,3,z);scene.add(s);pops.push({s,life:1})}
function sparkle(d){for(let i=0;i<14;i++){const m=mesh(new THREE.OctahedronGeometry(.3),pick(['#ffe066','#ff8ad8','#8ad8ff']),1,1,1,d.x,1,d.z,scene);pops.push({s:m,life:1,v:[rand(-4,4),rand(4,9),rand(-4,4)]})}}

// ---------- 컴퓨터 공룡 생각
function bot(d,dt){if(d.gone>0){d.gone-=dt;if(d.gone<=0)spawnBot(d,false);return}
  d.think-=dt;d.dash-=dt;d.dashCd-=dt;
  if(d.think<=0){d.think=rand(.3,.6);const R=scaleOf(d.size);let danger=null,dd=14+R*3,prey=null,pd=18+R*3;
    for(const o of dinos.concat(me&&me.alive?[me]:[])){if(o===d||o.gone>0||(o.me&&!o.alive))continue;const l=Math.hypot(o.x-d.x,o.z-d.z);
      if(o.size>=d.size*RU.flee&&l<dd){dd=l;danger=o}else if(d.size>=o.size*RU.bump&&l<pd&&o.shield<=0){const want=o.me?(me.size<40?.3:.6):.7;if(Math.random()<want){pd=l;prey=o}}}
    const at=d.attacker;if(at&&time-d.lastHit<4&&(at.me?me.alive:at.gone<=0)){if(at.size<d.size*RU.flee){prey=at;danger=null}else{danger=at}}
    if(d.hp<maxHp(d)*.3&&prey&&prey.size>d.size*.7){danger=prey;prey=null}
    if(danger){d.mode='flee';d.tgt=danger;if(d.dashCd<=0&&dd<8+R*2){d.dash=RU.dashTime;d.dashCd=RU.dashCd*1.5}}
    else if(prey){d.mode='chase';d.tgt=prey}
    else{d.mode='food';let best=null,bs=-1;for(const f of foods){const l=Math.hypot(f.x-d.x,f.z-d.z);if(l>40)continue;const s=f.v/(l+4);if(s>bs){bs=s;best=f}}d.tgt=best;if(!best){d.tgt={x:rand(-HALF,HALF)*.6,z:rand(-HALF,HALF)*.6}}}}
  const t=d.tgt;let mx=0,mz=0;d.atkCd-=dt;if(d.mode==='chase'&&t&&t.size!=null){const l=Math.hypot(t.x-d.x,t.z-d.z);if(l<(scaleOf(d.size)+scaleOf(t.size)*.7)*RU.atkRange+.3)attack(d)}
  if(t){let dx=t.x-d.x,dz=t.z-d.z;if(d.mode==='flee'){dx=-dx;dz=-dz}const l=Math.hypot(dx,dz)||1;mx=dx/l;mz=dz/l;
    if(d.mode==='flee'&&Math.hypot(d.x,d.z)>HALF*.9){mx=-d.x/HALF+mx*.3;mz=-d.z/HALF+mz*.3}}
  moveD(d,dt,mx,mz)}

// ---------- 흐름
const timers=[];function later(t,fn){timers.push({t,fn})}
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function startRun(cont){for(const id of ['titleOv','endOv','pauseOv','dexOv'])$(id).hidden=true;
  if(!cont){initWorld();const F=D.forms.find(f=>f.id===save.startForm)||D.forms[0];let size=Math.max(D.player.start,F.at+1);for(const p of D.shop)if(save.potions[p.id]){size+=p.size*save.potions[p.id];}save.potions={};store();
    if(me){scene.remove(me.mesh.g);scene.remove(me.lab);scene.remove(me.hb)}me=mkDino({me:true,name:'나',size});me.alive=true;me.x=0;me.z=0;runMax=size;newForms=[];contUsed=false;save.runs++;store()}
  else{me.size=Math.max(D.player.start,Math.floor(runMax/2));setForm(me,formIdx(me.size));me.hp=maxHp(me);me.alive=true;me.mesh.g.visible=true;me.lab.visible=true;const a=rand(0,TAU);me.x=Math.cos(a)*20;me.z=Math.sin(a)*20}
  me.shield=4;state='play';paused=false;snd('go');toast(cont?'🧪 다시 힘내요!':'🥚 톡! '+D.forms[me.fk].name)}
function end(by){if(state!=='play')return;state='end';me.alive=false;me.mesh.g.visible=false;me.lab.visible=false;$('warn').style.opacity=0;joyEnd();snd('hurt');
  const coins=Math.floor(runMax/RU.coinPer);save.coins+=coins;save.best=Math.max(save.best,runMax);store();Arcade.record&&Arcade.record('dinoBest',Math.floor(save.best));
  setT($('endTitle'),'💫 어질어질! 둥지로 돌아왔어요');$('endTxt').textContent=(by?by.name+'('+D.forms[by.fk].name+')의 박치기에 어질어질했어요. ':'')+'가장 컸을 때 '+fmt(runMax)+' · 🪙 +'+fmt(coins);
  setT($('endNew'),newForms.length?'📖 새 공룡: '+newForms.join(', '):'');const cb=$('contBtn');cb.hidden=contUsed||save.coins<RU.continueCost;cb.textContent='🧪 절반 크기로 이어하기 (🪙 '+RU.continueCost+')';
  later(1.1,()=>{$('endOv').hidden=false})}
$('contBtn').onclick=()=>{if(save.coins<RU.continueCost)return;save.coins-=RU.continueCost;contUsed=true;store();snd('power');startRun(true)};
$('againBtn').onclick=()=>{snd('click');toTitle()};$('endQuit').onclick=()=>{snd('click');toTitle()};
function toTitle(){state='title';paused=false;for(const id of ['pauseOv','endOv','dexOv'])$(id).hidden=true;$('titleOv').hidden=false;lobbyUI();if(!dinos.length)initWorld()}
function row(label,sub,btn,on,dis,fn){const r=document.createElement('div');r.className='row';const s=document.createElement('span');s.textContent=label;if(sub){const sm=document.createElement('small');sm.textContent=' '+sub;s.appendChild(sm)}const b=document.createElement('button');b.textContent=btn;if(on)b.className='on';b.disabled=!!dis;b.onclick=()=>{snd('click');fn()};r.append(s,b);return r}
function lobbyUI(){setT($('coinTxt'),'🪙 '+fmt(save.coins)+(save.best?' · 최고 크기 '+fmt(save.best):''));const sl=$('startList');sl.innerHTML='';
  for(const F of D.forms){if(F.startCost==null)continue;const seen=save.dex[F.id],own=save.startOwn[F.id],on=save.startForm===F.id;if(!seen&&!own)continue;
    sl.appendChild(row(F.name,'크기 '+fmt(Math.max(D.player.start,F.at+1))+'부터',own?(on?'고름':'고르기'):'🪙 '+F.startCost,on,!own&&save.coins<F.startCost,()=>{if(!own){save.coins-=F.startCost;save.startOwn[F.id]=1}save.startForm=F.id;store();lobbyUI()}))}
  if(sl.children.length<2){const p=document.createElement('p');p.className='small';p.textContent='진화해서 도감에 오른 공룡은 다음부터 그 모습으로 시작할 수 있어요 (금화).';sl.appendChild(p)}
  const sh=$('shopList');sh.innerHTML='';for(const P of D.shop){const n=save.potions[P.id]||0;sh.appendChild(row(P.name,'+'+P.size+(n?' · '+n+'개 준비':''),'🪙 '+P.price,n>0,save.coins<P.price,()=>{save.coins-=P.price;save.potions[P.id]=n+1;store();snd('coin');lobbyUI()}))}}
function dexUI(){const box=$('dexList');box.innerHTML='';for(const F of D.forms){const d=document.createElement('div');const got=save.dex[F.id];if(!got)d.className='no';const b=document.createElement('b');b.textContent=got?['🥚','🦖','🦏','🦕','🪨','🦒','🦅','👑','🐉'][D.forms.indexOf(F)]||'🦖':'❔';d.append(b,document.createTextNode(got?F.name:'크기 '+fmt(F.at)));box.appendChild(d)}$('dexOv').hidden=false}
$('dexBtn').onclick=()=>{snd('click');dexUI()};$('dexClose').onclick=()=>{$('dexOv').hidden=true};$('startBtn').onclick=()=>{snd('click');startRun(false)};
function setPause(on){if(state!=='play')on=false;paused=on;$('pauseOv').hidden=!on;if(on){for(const k in keys)keys[k]=false;joyEnd()}}
$('pauseBtn').onclick=()=>{snd('click');setPause(!paused)};$('resumeBtn').onclick=()=>setPause(false);$('quitBtn').onclick=()=>{snd('click');if(state==='play'){state='end';const c=Math.floor(runMax/RU.coinPer);save.coins+=c;save.best=Math.max(save.best,runMax);store()}toTitle()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});

// ---------- 매 프레임
let last=performance.now(),lbT=0;
function update(dt){for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const fn=timers[i].fn;timers.splice(i,1);fn()}}
  for(const p of pops){p.life-=dt;if(p.v){p.v[1]-=20*dt;p.s.position.x+=p.v[0]*dt;p.s.position.y+=p.v[1]*dt;p.s.position.z+=p.v[2]*dt}else p.s.position.y+=dt*2;if(p.life<=0)scene.remove(p.s)}for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
  if(state==='play'&&me.alive){const fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx;let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;
    let mx=fx*f+rx*s,mz=fz*f+rz*s;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}if(window.__auto){const r=window.__auto(me,dt);mx=r[0];mz=r[1]}
    me.dash-=dt;me.dashCd-=dt;me.shield-=dt;me.atkCd-=dt;if(atkQ){attack(me);atkQ=false}if(dashQ&&me.dashCd<=0){me.dash=RU.dashTime;me.dashCd=RU.dashCd;snd('whoosh')}dashQ=false;moveD(me,dt,mx,mz);$('bDash').classList.toggle('cd',me.dashCd>0)}
  if(state==='play'||state==='end'||state==='title')for(const d of dinos){d.shield-=dt;bot(d,dt)}
  // 먹기
  const all=dinos.filter(d=>d.gone<=0).concat(me&&me.alive&&state==='play'?[me]:[]);
  for(let i=foods.length-1;i>=0;i--){const f=foods[i];if(f.candy){f.life-=dt;f.m.rotation.y+=dt*3;if(f.life<=0){scene.remove(f.m);foods.splice(i,1);continue}}
    for(const d of all){const r=scaleOf(d.size)*.9+f.r+.2;if(Math.abs(f.x-d.x)<r&&Math.abs(f.z-d.z)<r&&Math.hypot(f.x-d.x,f.z-d.z)<r){grow(d,f.v);if(d.me){snd(f.candy?'coin':'pop')}scene.remove(f.m);foods.splice(i,1);break}}}
  let nf=foods.filter(f=>!f.candy).length;while(nf<D.world.food){spawnFood();nf++}
  // 부딪힘
  for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j];if(a.gone>0||b.gone>0||(a.me&&!a.alive)||(b.me&&!b.alive))continue;const ra=scaleOf(a.size),rb=scaleOf(b.size),l=Math.hypot(a.x-b.x,a.z-b.z);if(l>ra+rb)continue;
    const p=(ra+rb-l)/2,ux=(a.x-b.x)/(l||1),uz=(a.z-b.z)/(l||1);a.x+=ux*p;a.z+=uz*p;b.x-=ux*p;b.z-=uz*p}
  for(const d of aliveAll()){const mh=maxHp(d);if(time-d.lastHit>RU.regenDelay)d.hp=Math.min(mh,d.hp+mh*RU.regen*dt);d.hurt-=dt;d.lunge-=dt}shakeT-=dt;
  for(const d of dinos)if(d.size>D.world.botMax)d.size=D.world.botMax;
  // 모양
  for(const d of dinos.concat(me?[me]:[])){if(!d.mesh)continue;const g=d.mesh.g,s=scaleOf(d.size);g.scale.setScalar(s);g.position.set(d.x,0,d.z);let a=d.face-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));g.rotation.y+=a*Math.min(1,dt*8);
    d.mesh.b.position.y=Math.abs(Math.sin(d.walk||0))*.15;d.mesh.b.position.z=d.lunge>0?Math.sin(d.lunge/.28*Math.PI)*.6:0;d.mesh.b.scale.setScalar(d.hurt>0?1+Math.sin(d.hurt*40)*.08:1);
    const mh=maxHp(d);d.hb.visible=d.lab.visible&&(d.me||d.hp<mh*.99);d.hb.position.set(d.x,s*(D.forms[d.fk].kind==='brachio'?5.6:3.6)+1.25,d.z);d.hb.rotation.y=yaw;d.hpFill.scale.x=1.9*Math.max(.01,d.hp/mh);d.hpFill.position.x=-.95*(1-Math.max(.01,d.hp/mh));d.mesh.b.rotation.z=Math.sin(d.walk||0)*.05;for(const c of d.mesh.b.children)if(c.name==='wing')c.rotation.x=Math.sin(time*6+(d.x||0))*.25;
    d.lab.position.set(d.x,s*(D.forms[d.fk].kind==='brachio'?5.6:3.6)+.6,d.z);d.lab.material.opacity=d.shield>0&&Math.sin(time*16)>0?.4:1;d.lab.visible=d.gone<=0&&(!d.me||d.alive)&&(!me||Math.hypot(d.x-me.x,d.z-me.z)<60+s*10)}
  if(state==='play'&&me.alive)hud(dt)}
function hud(dt){setT($('size'),fmt(me.size));const F=D.forms[me.fk],N=D.forms[me.fk+1];setT($('formName'),F.name);setT($('biome'),'· '+biomeAt(me.x,me.z).name);
  $('evoFill').style.width=(N?clamp((me.size-F.at)/(N.at-F.at),0,1)*100:100)+'%';setT($('evoTxt'),N?'다음 진화 '+N.name+' ('+fmt(N.at)+')':'마지막 진화!');
  setT($('hpTxt'),'❤️ '+Math.ceil(Math.max(0,me.hp))+' / '+Math.ceil(maxHp(me)));$('hpFill').style.width=clamp(me.hp/maxHp(me),0,1)*100+'%';$('bAtk').classList.toggle('cd',me.atkCd>0);
  let w=0;for(const d of dinos){if(d.gone>0||d.size<me.size)continue;const l=Math.hypot(d.x-me.x,d.z-me.z);if(l<RU.warn+scaleOf(d.size)*2&&d.tgt===me)w=Math.max(w,1-l/(RU.warn+scaleOf(d.size)*2))}$('warn').style.opacity=me.shield>0?0:w.toFixed(2);
  lbT-=dt;if(lbT<=0){lbT=.5;const list=dinos.filter(d=>d.gone<=0).concat([me]).sort((a,b)=>b.size-a.size);const ol=$('lb');ol.innerHTML='';const top=list.slice(0,5);if(!top.includes(me))top.push(me);
    for(const d of top){const li=document.createElement('li');li.textContent=(d.me?'나':d.name)+' '+fmt(d.size);if(d.me)li.className='me';ol.appendChild(li)}}}
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;if(!paused){time+=dt;update(dt)}
  let p,s;if(state==='title'||!me){p={x:Math.sin(time*.05)*30,z:Math.cos(time*.05)*30};s=1.5;yaw+=dt*.05}else{p=me;s=scaleOf(me.size)}
  const dd=state==='title'?40:dist+s*4,cp=Math.cos(pitch),ty=s*1.4;camera.position.set(p.x-Math.sin(yaw)*cp*dd,ty+Math.sin(pitch)*dd,p.z-Math.cos(yaw)*cp*dd);if(shakeT>0){camera.position.x+=rand(-.3,.3);camera.position.y+=rand(-.3,.3)}camera.lookAt(p.x,ty,p.z);
  if(state==='play')CAM.fix(camera,p.x,ty,p.z);else CAM.reset();
  sun.position.set(p.x+30,60,p.z+20);renderer.render(scene,camera);requestAnimationFrame(frame)}
const CAM=A3D.cam(A3D.occlusion(V3,{objects:()=>[trees],player:()=>me&&me.mesh&&me.mesh.g}));
toTitle();requestAnimationFrame(frame);
window.__dg={get me(){return me},get dinos(){return dinos},get foods(){return foods},get state(){return state},startRun,save,grow,formIdx,scaleOf};
});
