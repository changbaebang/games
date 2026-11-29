/* 쓰나미 탈출 말랑이 (3D) — 긴 바닷가 길에서 말랑이를 데려와 기지에서 금화를 벌어요.
   쓰나미가 오면 파도 색보다 높은 언덕 위로 올라가 피해요. 데이터는 data.json */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),TAU=Math.PI*2,W=()=>innerWidth,H=()=>innerHeight;
const setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t;
const MOBILE=matchMedia('(pointer:coarse)').matches;
const SAVE='tsunami3d.save',L=D.length,HW=D.width/2,PS=D.player;
const fmt=n=>{n=Math.floor(n);if(n<1e4)return String(n);for(const [s,v] of [['조',1e12],['억',1e8],['만',1e4]])if(n>=v){const q=n/v;return(q<10?q.toFixed(1).replace(/\.0$/,''):Math.floor(q))+s}return String(n)};
const RAR={},CR={},MUT={};D.rar.forEach((r,i)=>{r.i=i;RAR[r.id]=r});D.crit.forEach(c=>{CR[c.id]=c;const r=RAR[c.rar];const k=+c.id.replace(/\D/g,'');c.inc=Math.round(lerp(r.inc[0],r.inc[1],k/4))});for(const m of D.mut)MUT[m.id]=m;

// ---------- 저장
const S=Object.assign({coins:0,spd:0,carry:0,slots:0,rb:0,pads:[],dex:{},best:0,t:Date.now(),tut:0,total:0,firstR:{},hits:0},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||JSON.parse(localStorage.getItem(SAVE+'.bak'))||{}}catch(_){return {}}})());
function store(){S.t=Date.now();try{const s=JSON.stringify(S);localStorage.setItem(SAVE,s);localStorage.setItem(SAVE+'.bak',s)}catch(_){}}
const mult=()=>1+S.rb*D.rebirth.bonus;
const incOf=p=>CR[p.cid].inc*(p.mut?MUT[p.mut].x:1)*mult();
const totalInc=()=>S.pads.reduce((a,p)=>a+(p?incOf(p):0),0);
const speed=()=>(D.speed.base+S.spd*D.speed.step)*(1+S.rb*.05);
const carryMax=()=>D.carry.vals[S.carry];
const slotMax=()=>D.slots.vals[S.slots];
const zoneOf=dist=>{let z=0;for(const r of D.rar)if(dist>=r.from)z=r.i;return z};

// ---------- three.js
const renderer=new THREE.WebGLRenderer({antialias:!MOBILE||devicePixelRatio<2});renderer.setPixelRatio(Math.min(devicePixelRatio,MOBILE?1.5:2));renderer.setSize(W(),H());renderer.shadowMap.enabled=!MOBILE;
$('game').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#8ad4ff');scene.fog=new THREE.Fog(0x8ad4ff,70,190);
const camera=new THREE.PerspectiveCamera(62,W()/H(),.1,500);
scene.add(new THREE.HemisphereLight(0xffffff,0x88aacc,.9));const sun=new THREE.DirectionalLight(0xffffff,.65);sun.castShadow=!MOBILE;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:120});scene.add(sun);scene.add(sun.target);
function fit(){camera.aspect=W()/H();camera.fov=camera.aspect<1?78:62;camera.updateProjectionMatrix();renderer.setSize(W(),H())}addEventListener('resize',fit);fit();
const BOX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(.5,14,10),mc={};
const lam=c=>mc[c]||(mc[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c)}));
function cube(m,w,h,d,x,y,z,par){const k=new THREE.Mesh(BOX,m);k.scale.set(w,h,d);k.position.set(x,y,z);k.castShadow=!MOBILE;k.receiveShadow=!MOBILE;(par||scene).add(k);return k}
function label(text,color,size){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='64px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='rgba(20,40,70,.85)';g.strokeText(text,256,64);g.fillStyle=color||'#fff';g.fillText(text,256,64);
  const t=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.scale.set((size||4),(size||4)/4,1);return s}

// ---------- 세상: 길, 기지, 언덕
const blocks=[];// 부딪히는 상자 {x,y(윗면),z,w,h,d}
function solid(x,top,z,w,h,d,c,extra){const b=Object.assign({x,y:top,z,w,h,d},extra||{});b.mesh=cube(lam(c),w,h,d,x,top-h/2,z);blocks.push(b);return b}
const sea=new THREE.Mesh(new THREE.PlaneGeometry(800,900),new THREE.MeshLambertMaterial({color:0x3a9ae0}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.6,-L/2);scene.add(sea);
const zoneCol=['#f4e2b4','#c8f0c0','#c0dcff','#e8d0ff','#ffd0dc','#fff0a8'];
for(let z=0;z<D.rar.length;z++){const a=D.rar[z].from,b=z+1<D.rar.length?D.rar[z+1].from:L+10;const len=b-a;cube(lam(zoneCol[z]),D.width,1,len,0,-.5,-(a+len/2));
  if(z>0){const g=new THREE.Group();g.position.set(0,0,-a);cube(lam(D.rar[z].c),.8,7,.8,-HW,3.5,0,g);cube(lam(D.rar[z].c),.8,7,.8,HW,3.5,0,g);cube(lam(D.rar[z].c),D.width+.8,.8,.8,0,7,0,g);const s=label('✨ '+D.rar[z].name+' 구역 · '+a+'m',D.rar[z].c,10);s.position.set(0,8.4,0);g.add(s);scene.add(g)}}
for(let m=50;m<L;m+=50){const s=label(m+'m','#fff',3);s.position.set(-HW+1.5,.6,-m);scene.add(s)}
for(const sx of [-1,1])solid(sx*(HW+.4),1.2,-L/2+5,.8,1.8,L+30,'#d8b888');
solid(0,6,-L-8,D.width+2,8,2,'#a8a8b8');
const BASE_Z=36;cube(lam('#c89a6a'),D.width,1,BASE_Z,0,-.48,BASE_Z/2);solid(0,1.2,BASE_Z+.5,D.width+1,1.8,1,'#d8b888');
const baseSign=label('🏠 내 기지 · 파도가 못 들어와요','#ffd23f',9);baseSign.position.set(0,6,1);scene.add(baseSign);
const PADS=[];for(let i=0;i<16;i++){const side=i%2?1:-1,row=Math.floor(i/2);PADS.push({x:side*6.2,z:4+row*4,i})}
const padMesh=PADS.map(p=>cube(lam('#f4e4c8'),3.2,.25,3.2,p.x,.12,p.z));const padLock=PADS.map(p=>{const s=label('🔒','#fff',2);s.position.set(p.x,1,p.z);scene.add(s);return s});
let seed=7;const sr=()=>(seed=seed*16807%2147483647)/2147483647;
const safes=[];
function platform(x,z,kind){const h=kind.h,w=kind.h>6?4.2:5,d=kind.h>6?4.2:5;solid(x,h,z,w,h,d,kind.c,{safe:kind});const steps=Math.ceil(h/.5)-1;
  for(const sd of [1,-1])for(let i=1;i<=steps;i++){const sy=h-i*.5;solid(x,sy,z+sd*(d/2+i*.7-.35),2.6,sy,.7,i%2?'#f4f0e8':'#e8e0d0')}
  const s=label(kind.name+' '+h+'m',kind.c,3.4);s.position.set(x,h+1.2,z);scene.add(s);const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,30,12,1,true),new THREE.MeshBasicMaterial({color:new THREE.Color(kind.c),transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide}));beam.position.set(x,h+15,z);beam.visible=false;scene.add(beam);safes.push({x,z,top:h,kind,w,d,beam})}
{let z=-16;while(z>-L+14){const r=sr();const tw=D.safe.reduce((a,s)=>a+s.w,0);let t=r*tw,k=D.safe[0];for(const s of D.safe){t-=s.w;if(t<=0){k=s;break}}
  const x=(sr()-.5)*(D.width-7);platform(x,z,k);z-=17+sr()*14}}
for(let i=0;i<30;i++){const g=new THREE.Group();for(let j=0;j<3;j++){const c=new THREE.Mesh(SPH,lam('#ffffff'));c.scale.set(8+Math.random()*6,3,5);c.position.set(j*5-5,Math.random()*1.5,0);g.add(c)}g.position.set((Math.random()<.5?-1:1)*(40+Math.random()*60),20+Math.random()*20,-Math.random()*L);scene.add(g)}
for(let i=0;i<40;i++){const side=Math.random()<.5?-1:1,z=-rand(0,L),x=side*(HW+3+Math.random()*6);const g=new THREE.Group();g.position.set(x,-.5,z);cube(lam('#a8744a'),.4,5,.4,0,2.5,0,g);const top=new THREE.Mesh(new THREE.ConeGeometry(2.4,1.2,8),lam(['#ff7a7a','#7ac8ff','#ffd23f','#9aff8a'][i%4]));top.position.y=5.2;g.add(top);scene.add(g)}

// ---------- 말랑이 모양
function critMesh(c,mut,s){const g=new THREE.Group();const r=RAR[c.rar];const bodyC=mut==='gold'?'#ffd23f':c.c;const body=new THREE.Mesh(SPH,mut==='rainbow'?new THREE.MeshLambertMaterial({color:new THREE.Color(c.c)}):lam(bodyC));body.scale.set(1.1,.95,1);body.position.y=.5;g.add(body);g.userData.body=body;
  const eye=lam(c.c==='#2a2a4a'||c.c==='#3a4a7a'?'#ffffff':'#2a2420');for(const ex of [-.18,.18]){const e=new THREE.Mesh(SPH,eye);e.scale.setScalar(.12);e.position.set(ex,.58,.47);g.add(e)}
  const blush=lam('#ff9ab8');for(const ex of [-.32,.32]){const e=new THREE.Mesh(SPH,blush);e.scale.set(.14,.08,.05);e.position.set(ex,.45,.44);g.add(e)}
  const em=lam(bodyC);
  if(c.ear==='round')for(const ex of [-.32,.32]){const e=new THREE.Mesh(SPH,em);e.scale.setScalar(.3);e.position.set(ex,.98,0);g.add(e)}
  if(c.ear==='long')for(const ex of [-.18,.18]){const e=new THREE.Mesh(SPH,em);e.scale.set(.16,.6,.16);e.position.set(ex,1.2,0);g.add(e)}
  if(c.ear==='horn')for(const ex of [-.22,.22]){const e=new THREE.Mesh(new THREE.ConeGeometry(.1,.4,6),lam('#fff6d0'));e.position.set(ex,1.05,0);g.add(e)}
  if(c.ear==='wing')for(const ex of [-1,1]){const e=new THREE.Mesh(SPH,lam('#ffffff'));e.scale.set(.5,.2,.3);e.position.set(ex*.62,.6,-.05);g.add(e);(g.userData.wings=g.userData.wings||[]).push(e)}
  if(r.i>=4){const cr=new THREE.Mesh(new THREE.CylinderGeometry(.25,.28,.22,6),lam('#ffd23f'));cr.position.y=1.08;g.add(cr)}
  if(r.i>=3){const ring=new THREE.Mesh(new THREE.RingGeometry(.7,.95,24),new THREE.MeshBasicMaterial({color:new THREE.Color(r.c),transparent:true,opacity:.6,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.03;g.add(ring);g.userData.ring=ring}
  if(mut==='spark'){const sp=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0x7af0ff}));sp.scale.setScalar(.16);sp.position.set(.55,1,.2);g.add(sp);g.userData.spark=sp}
  g.userData.mut=mut;g.scale.setScalar(s||1);return g}
function animCrit(g,t){const u=g.userData;if(u.mut==='rainbow')u.body.material.color.setHSL((t*.3)%1,.85,.65);if(u.wings)u.wings.forEach((w,i)=>w.rotation.z=Math.sin(t*14)*.5*(i?1:-1));if(u.ring)u.ring.rotation.z=t;if(u.spark)u.spark.visible=Math.sin(t*20)>0}

// ---------- 나
function limb(w,h,d,c,x,y,par){const p=new THREE.Group();p.position.set(x,y,0);cube(lam(c),w,h,d,0,-h/2,0,p);par.add(p);return p}
const P=(()=>{const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.scale.setScalar(.62);const legL=limb(.48,1,.5,'#3a5aa0',-.26,1,b),legR=limb(.48,1,.5,'#3a5aa0',.26,1,b);cube(lam('#ff6a5a'),1.04,1.05,.55,0,1.52,0,b);
  const armL=limb(.42,.95,.44,'#ffd8b0',-.74,2.02,b),armR=limb(.42,.95,.44,'#ffd8b0',.74,2.02,b);cube(lam('#ffd8b0'),.82,.82,.82,0,2.47,0,b);cube(lam('#ffd23f'),.95,.25,.95,0,2.95,0,b);cube(lam('#ffd23f'),.5,.12,.5,0,2.88,.6,b);
  for(const sx of [-.18,.18])cube(lam('#111'),.13,.15,.04,sx,2.56,.42,b);const stack=new THREE.Group();stack.position.y=3.3;b.add(stack);scene.add(g);return {g,legL,legR,armL,armR,stack}})();
// 카메라: 벽·발판이 가리면 반투명하게, 그래도 가리면 윤곽
const CAM=Arcade.cam3d({objects:()=>scene.children,ignore:()=>[sea,...waves.map(w=>w.m)],player:P.g,min:2});
const pl={x:0,y:0,z:BASE_Z-6,vx:0,vy:0,vz:0,face:Math.PI,ground:true,coyote:0,buf:0,phase:0,R:.4,HT:1.8,inv:0,carried:[]};
let yaw=Math.PI,pitch=.42,dist=11;

// ---------- 입력
const keys={},joy={x:0,y:0};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='Space'){e.preventDefault();if(!e.repeat)pl.buf=.15}if(e.code==='Escape')openMenu()});addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jo={x:0,y:0},drag=null;
function joyMove(e){let x=e.clientX-jo.x,y=e.clientY-jo.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||paused)return;
  if(e.pointerType==='touch'&&jid===null&&e.clientX<innerWidth*.5){jid=e.pointerId;jo={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');cv.setPointerCapture(e.pointerId);joyMove(e);return}
  if(drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid){joyMove(e);return}if(!drag||drag.id!==e.pointerId)return;const k=e.pointerType==='touch'?.009:.006;yaw-=(e.clientX-drag.x)*k;pitch=clamp(pitch+(e.clientY-drag.y)*k*.7,.1,1.2);drag.x=e.clientX;drag.y=e.clientY});
const pEnd=e=>{if(e.pointerId===jid){joyEnd();return}if(drag&&drag.id===e.pointerId)drag=null};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
cv.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist+e.deltaY*.01,6,20)},{passive:false});
const tj=$('tJump');tj.addEventListener('pointerdown',e=>{e.preventDefault();pl.buf=.15;tj.classList.add('on')});for(const ev of ['pointerup','pointercancel'])tj.addEventListener(ev,()=>tj.classList.remove('on'));

// ---------- 물리 (계단은 저절로 올라가요)
const overlapXZ=(b,x,z,r)=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r;
function blockAt(x,y,z,r){for(const b of blocks)if(overlapXZ(b,x,z,r)&&y<b.y-.02&&y+pl.HT>b.y-b.h)return b;return null}
function stepUp(b,nx,nz){if(b.y-pl.y<=.62&&!blockAt(nx,b.y+.01,nz,pl.R)){pl.y=b.y;pl.vy=Math.max(pl.vy,0);return true}return false}
function updatePlayer(dt){const fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx;
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;if(keys.ArrowLeft)yaw+=1.8*dt;if(keys.ArrowRight)yaw-=1.8*dt;
  let mx=fx*f+rx*s,mz=fz*f+rz*s;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const sp=speed(),acc=pl.ground?60:30;pl.vx+=clamp(mx*sp-pl.vx,-acc*dt,acc*dt);pl.vz+=clamp(mz*sp-pl.vz,-acc*dt,acc*dt);if(ml>.1)pl.face=Math.atan2(mx,mz);
  pl.coyote=pl.ground?.12:pl.coyote-dt;pl.buf-=dt;if(pl.buf>0&&pl.coyote>0){pl.vy=PS.jump;pl.coyote=0;pl.buf=0;pl.ground=false;snd('jump')}
  pl.vy-=PS.gravity*dt;const r=pl.R;
  let nx=pl.x+pl.vx*dt;let b=blockAt(nx,pl.y,pl.z,r);if(b&&!stepUp(b,nx,pl.z)){nx=pl.vx>0?b.x-b.w/2-r:b.x+b.w/2+r;pl.vx=0}pl.x=nx;
  let nz=pl.z+pl.vz*dt;b=blockAt(pl.x,pl.y,nz,r);if(b&&!stepUp(b,pl.x,nz)){nz=pl.vz>0?b.z-b.d/2-r:b.z+b.d/2+r;pl.vz=0}pl.z=nz;
  const py=pl.y;pl.y+=pl.vy*dt;pl.ground=false;
  if(pl.vy<=0&&pl.y<=0){pl.y=0;pl.vy=0;pl.ground=true}
  for(const q of blocks){if(!overlapXZ(q,pl.x,pl.z,r-.05))continue;if(pl.vy<=0&&py>=q.y-.3&&pl.y<=q.y){pl.y=q.y;pl.vy=0;pl.ground=true}else if(pl.vy>0&&py+pl.HT<=q.y-q.h+.05&&pl.y+pl.HT>q.y-q.h){pl.y=q.y-q.h-pl.HT;pl.vy=0}}
  pl.x=clamp(pl.x,-HW+.2,HW-.2);pl.z=clamp(pl.z,-L+1,BASE_Z-1);
  P.g.position.set(pl.x,pl.y,pl.z);let d=pl.face-P.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));P.g.rotation.y+=d*Math.min(1,dt*15);
  const v=Math.hypot(pl.vx,pl.vz);pl.phase+=dt*v*1.6;const w=pl.ground&&v>.5?Math.sin(pl.phase):0;P.legL.rotation.x=w*.8;P.legR.rotation.x=-w*.8;P.armL.rotation.x=pl.ground?-w*.7:-2.4;P.armR.rotation.x=pl.ground?w*.7:-2.4;
  P.g.visible=!(pl.inv>0&&Math.floor(time*12)%2)}

// ---------- 말랑이
let crits=[];
function spawnCrit(zone,onTop){const r=D.rar[zone],lo=Math.max(r.from,14),hi=zone+1<D.rar.length?D.rar[zone+1].from:L-6;let rz=zone;if(Math.random()<.05&&zone+1<D.rar.length)rz++;
  const pool=D.crit.filter(c=>c.rar===D.rar[rz].id),c=pool[Math.floor(Math.random()*pool.length)];let mut=null;const k=sparkleT>0?3:1;for(const m of [...D.mut].reverse())if(Math.random()<m.p*k){mut=m.id;break}
  let x=rand(-HW+1.5,HW-1.5),z=-rand(lo+2,hi-2),y=0;const sf=safes.filter(s=>-s.z>lo&&-s.z<hi);if((onTop||Math.random()<.25)&&sf.length){const s=sf[Math.floor(Math.random()*sf.length)];x=s.x;z=s.z;y=s.top}
  else{for(const s of safes)if(Math.abs(s.x-x)<s.w&&Math.abs(s.z-z)<s.d+8){x=s.x>0?s.x-s.w-1:s.x+s.w+1;x=clamp(x,-HW+1.5,HW-1.5)}}
  const m=critMesh(CR[c.id],mut,1);m.position.set(x,y,z);scene.add(m);crits.push({cid:c.id,mut,x,y,z,zone,m,bob:Math.random()*6})}
function fillCrits(){for(const c of crits)scene.remove(c.m);crits=[];for(let z=0;z<D.rar.length;z++)for(let i=0;i<D.perZone;i++)spawnCrit(z)}
function updStack(){while(P.stack.children.length)P.stack.remove(P.stack.children[0]);pl.carried.forEach((c,i)=>{const m=critMesh(CR[c.cid],c.mut,.75);m.position.y=i*.95;P.stack.add(m)})}
const padCrit=[];function refreshPads(){PADS.forEach((p,i)=>{if(padCrit[i]){scene.remove(padCrit[i]);padCrit[i]=null}const c=S.pads[i];if(i<slotMax()&&c){const m=critMesh(CR[c.cid],c.mut,1.25);m.position.set(p.x,.25,p.z);m.rotation.y=p.x>0?-Math.PI/2:Math.PI/2;scene.add(m);padCrit[i]=m}padMesh[i].material=lam(i<slotMax()?'#f4e4c8':'#9a8a7a');padLock[i].visible=i>=slotMax()})}

// ---------- 파도
const arrow=new THREE.Group();{const c=new THREE.Mesh(new THREE.ConeGeometry(.45,1.2,8),new THREE.MeshBasicMaterial({color:0xffcc20}));c.rotation.x=Math.PI/2;c.position.z=.9;arrow.add(c)}arrow.visible=false;scene.add(arrow);
let waves=[],nextWave=D.firstWave,pending=null,sparkleT=0,nextSparkle=150;
function waveMesh(t){const g=new THREE.Group();const body=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x2a8ae8,transparent:true,opacity:.82}));body.scale.set(D.width+6,t.h,14);body.position.set(0,t.h/2,-7);g.add(body);
  const foam=new THREE.Mesh(BOX,lam('#eaf8ff'));foam.scale.set(D.width+6.5,.7,2.2);foam.position.set(0,t.h,-.6);g.add(foam);
  for(const ex of [-3,3]){const e=new THREE.Mesh(SPH,lam('#ffffff'));e.scale.set(1.6,1.9,.6);e.position.set(ex,t.h*.62,.1);g.add(e);const p=new THREE.Mesh(SPH,lam('#1a2a4a'));p.scale.set(.7,.8,.3);p.position.set(ex,t.h*.58,.38);g.add(p)}
  const stripe=new THREE.Mesh(BOX,lam(t.c));stripe.scale.set(D.width+6.6,.35,.4);stripe.position.set(0,t.h-.55,.05);g.add(stripe);
  const s=label(t.name+' · '+t.need+' 언덕 위로!',t.c,9);s.position.set(0,t.h+2.2,0);g.add(s);scene.add(g);return g}
function pickWave(){const pool=D.waves.filter(w=>S.best>=w.from);let t=pool.reduce((a,w)=>a+w.w,0)*Math.random();for(const w of pool){t-=w.w;if(t<=0)return w}return pool[0]}
function hit(){if(pl.inv>0)return;const lost=pl.carried.length;pl.carried=[];updStack();pl.inv=1.5;S.hits++;snd('hurt');const f=$('fade');f.style.opacity=.75;later(.25,()=>f.style.opacity=0);
  pl.x=0;pl.y=0;pl.z=BASE_Z-6;pl.vx=pl.vy=pl.vz=0;yaw=Math.PI;banner('💦 파도에 휩쓸렸어요!',lost?'말랑이 '+lost+'마리를 놓쳤어요. 파도 색보다 높은 언덕에 올라가요!':'파도 색보다 높은 언덕 위에 있으면 안전해요',3.2)}

// ---------- 알림
const timers=[];function later(t,fn){timers.push({t,fn})}
function toast(t){const el=$('toast');const d=document.createElement('div');d.textContent=t;el.appendChild(d);for(let g=0;g<5&&el.children.length>3;g++)el.children[0].remove();later(2.6,()=>d.remove())}
let bq=[],bt=0;function banner(t,s,dur){bq.push([t,s,dur||2.6])}
function updBanner(dt){const el=$('banner');if(bt>0){bt-=dt;if(bt<=0)el.classList.remove('on');return}if(bq.length){const [t,s,d]=bq.shift();el.innerHTML='<b></b><small></small>';el.querySelector('b').textContent=t;el.querySelector('small').textContent=s;el.classList.add('on');bt=d}}
const pops=[];function pop(x,y,z,text,c){const s=label(text,c||'#fff',4);s.position.set(x,y,z);scene.add(s);pops.push({s,life:1.3})}

// ---------- 패널
let paused=false,state='title',time=0,fullMsg=0,autoT=5,incAcc=0;
function panel(title,build,btns){$('pTitle').textContent=title;const b=$('pBody');b.innerHTML='';build(b);const bb=$('pBtns');bb.innerHTML='';for(const [l,fn,soft] of btns){const e=document.createElement('button');e.className='btn'+(soft?' soft':'');e.textContent=l;e.onclick=()=>{snd('click');fn()};bb.appendChild(e)}$('panel').hidden=false;paused=true;joyEnd();for(const k in keys)keys[k]=false}
const closePanel=()=>{$('panel').hidden=true;paused=false;store()};
function row(b,ic,name,desc,btn,ok,fn){const r=document.createElement('div');r.className='row';r.innerHTML='<div class="ic"></div><div class="nm"><b></b><small></small></div>';r.querySelector('.ic').textContent=ic;r.querySelector('b').textContent=name;r.querySelector('small').textContent=desc;if(btn){const e=document.createElement('button');e.textContent=btn;e.disabled=!ok;e.onclick=()=>{fn();snd('coin')};r.appendChild(e)}b.appendChild(r)}
function openShop(){$('shopBtn').classList.remove('glow');panel('🛒 상점',b=>{const p=document.createElement('p');p.textContent='가진 금화 🪙 '+fmt(S.coins);b.appendChild(p);
  const sc=Math.round(D.speed.cost*Math.pow(D.speed.grow,S.spd));if(S.spd<D.speed.max)row(b,'👟','빠르기 '+(S.spd+1)+'단계','더 빨리 달려요','🪙'+fmt(sc),S.coins>=sc,()=>{S.coins-=sc;S.spd++;if(S.tut===2)S.tut=3;openShop()});else row(b,'👟','빠르기 최고!','','',false);
  const cn=D.carry.cost[S.carry+1];if(cn!=null)row(b,'🎒','가방 '+D.carry.vals[S.carry+1]+'칸','말랑이를 한 번에 더 많이 들어요','🪙'+fmt(cn),S.coins>=cn,()=>{S.coins-=cn;S.carry++;openShop()});else row(b,'🎒','가방 최고!','','',false);
  const sl=D.slots.cost[S.slots+1];if(sl!=null)row(b,'🏠','기지 '+D.slots.vals[S.slots+1]+'자리','말랑이를 더 많이 놓아요','🪙'+fmt(sl),S.coins>=sl,()=>{S.coins-=sl;S.slots++;refreshPads();openShop()});else row(b,'🏠','기지 최고!','','',false);
  const rc=D.rebirth.cost*Math.pow(D.rebirth.grow,S.rb);row(b,'🌈','다시 태어나기 ('+S.rb+'번)','금화·빠르기·가방이 처음으로! 대신 금화 +'+Math.round(D.rebirth.bonus*100)+'%, 빠르기 +5% 영원히. 기지 말랑이는 그대로','🪙'+fmt(rc),S.coins>=rc,()=>{S.coins=0;S.spd=0;S.carry=0;S.rb++;pl.carried=[];updStack();banner('🌈 다시 태어났어요!','이제 금화를 '+Math.round(mult()*100)+'% 벌어요',3);snd('win');openShop()})},[['🏠 기지 보기',openBase,1],['닫기',closePanel]])}
function openBase(){panel('🏠 기지 말랑이 ('+S.pads.filter(p=>p).length+'/'+slotMax()+')',b=>{S.pads.forEach((p,i)=>{if(!p||i>=slotMax())return;const c=CR[p.cid],r=RAR[c.rar];const val=Math.round(incOf(p)*30);row(b,'🍡',(p.mut?MUT[p.mut].name+' ':'')+c.name+' · '+r.name,'매초 🪙'+fmt(incOf(p)),'팔기 🪙'+fmt(val),true,()=>{S.coins+=val;S.pads[i]=null;refreshPads();openBase()})});if(!S.pads.some(p=>p)){const e=document.createElement('p');e.textContent='아직 없어요. 길에서 말랑이를 데려와요!';b.appendChild(e)}},[['닫기',closePanel]])}
function openDex(){panel('📖 말랑이 도감',b=>{const n=Object.keys(S.dex).length;const p=document.createElement('p');p.textContent=n+' / '+D.crit.length+' 만났어요';b.appendChild(p);for(const r of D.rar){const h=document.createElement('div');h.className='rar';h.textContent=r.name+' · '+r.from+'m부터';h.style.color=r.c;b.appendChild(h);const g=document.createElement('div');g.className='dex';for(const c of D.crit.filter(c=>c.rar===r.id)){const d=document.createElement('div');const got=S.dex[c.id];if(!got)d.className='no';const sw=document.createElement('div');sw.style.cssText=`width:34px;height:30px;margin:4px auto;border-radius:50%;background:${got?c.c:'#bbb'};border:3px solid ${r.c}`;d.appendChild(sw);const t=document.createElement('span');t.textContent=got?c.name:'???';d.appendChild(t);g.appendChild(d)}b.appendChild(g)}},[['닫기',closePanel]])}
function openMenu(){if(state!=='play')return;panel('잠깐 쉬기',b=>{const p=document.createElement('p');p.textContent='가장 멀리 '+Math.round(S.best)+'m · 다시 태어남 '+S.rb+'번 · 지금까지 번 금화 🪙'+fmt(S.total);b.appendChild(p);const q=document.createElement('p');q.className='small';q.textContent='💡 작은 파도는 초록 언덕, 중간·번개 파도는 노랑 언덕, 큰 파도는 빨강 언덕 위면 안전해요. 기지는 언제나 안전!';b.appendChild(q)},[['계속하기',closePanel],['처음 화면',()=>{closePanel();toTitle()},1]])}
$('shopBtn').onclick=()=>{if(state==='play'&&!paused){snd('click');openShop()}};$('dexBtn').onclick=()=>{if(state==='play'&&!paused){snd('click');openDex()}};$('menuBtn').onclick=()=>{snd('click');openMenu()};

// ---------- 갱신
function update(dt){for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].fn;timers.splice(i,1);f()}}updBanner(dt);
  for(const p of pops){p.life-=dt;p.s.position.y+=dt*1.2;p.s.material.opacity=Math.min(1,p.life*2);if(p.life<=0)scene.remove(p.s)}for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
  if(paused||state!=='play')return;
  pl.inv=Math.max(0,pl.inv-dt);updatePlayer(dt);
  const distM=-pl.z;if(distM>S.best){const oz=zoneOf(S.best);S.best=distM;const nz=zoneOf(distM);if(nz>oz){banner('✨ '+D.rar[nz].name+' 구역!','더 귀한 말랑이가 있어요',2.2);snd('level')}}
  for(let i=crits.length-1;i>=0;i--){const c=crits[i];c.m.position.y=c.y+Math.abs(Math.sin(time*3+c.bob))*.25;c.m.rotation.y+=dt;animCrit(c.m,time+c.bob);
    if(Math.hypot(c.x-pl.x,c.z-pl.z)<1.3&&Math.abs(c.y-pl.y)<1.6){if(pl.carried.length<carryMax()){scene.remove(c.m);crits.splice(i,1);pl.carried.push({cid:c.cid,mut:c.mut});updStack();const cr=CR[c.cid],r=RAR[cr.rar];pop(pl.x,pl.y+4,pl.z,(c.mut?MUT[c.mut].name+' ':'')+cr.name+'!',c.mut?MUT[c.mut].c:r.c);snd(r.i>=3?'win':'pop');
        if(!S.dex[c.cid]){S.dex[c.cid]={n:0};if(!S.firstR[cr.rar]&&r.i>=1){S.firstR[cr.rar]=1;banner('📖 처음 만난 '+r.name+' 말랑이!',cr.name)}}S.dex[c.cid].n++;if(S.tut===0)S.tut=1;const z=c.zone;later(rand(3,8),()=>spawnCrit(z))}
      else if(time-fullMsg>3){fullMsg=time;toast('🎒 가방이 꽉 찼어요! 기지로 가요')}}}
  if(pl.z>0&&pl.carried.length){const left=[];for(const c of pl.carried){let i=-1;for(let k=0;k<slotMax();k++)if(!S.pads[k]){i=k;break}if(i<0){left.push(c);continue}S.pads[i]={cid:c.cid,mut:c.mut};pop(PADS[i].x,3,PADS[i].z,'⬇ '+CR[c.cid].name,'#fff');snd('place');if(S.tut===1)S.tut=2}
    if(left.length&&time-fullMsg>4){fullMsg=time;toast('🏠 기지가 꽉 찼어요! 상점 → 기지 보기에서 팔거나 자리를 늘려요')}pl.carried=left;updStack();refreshPads();store()}
  const inc=totalInc();incAcc+=inc*dt;if(incAcc>=1){const n=Math.floor(incAcc);incAcc-=n;S.coins+=n;S.total+=n}
  if(S.tut===2&&S.coins>=Math.round(D.speed.cost*Math.pow(D.speed.grow,S.spd)))$('shopBtn').classList.add('glow');
  nextSparkle-=dt;if(nextSparkle<=0){nextSparkle=150;sparkleT=30;banner('🌟 반짝 시간!','특별 무늬 말랑이가 3배 잘 나와요');snd('power')}sparkleT=Math.max(0,sparkleT-dt);
  nextWave-=dt;if(nextWave<=D.warnTime&&!pending){pending=S.hits===0&&S.best<60?D.waves[0]:pickWave();snd('alert')}
  if(nextWave<=0&&pending){const w={z:-L-14,t:pending,m:waveMesh(pending)};w.m.position.z=w.z;waves.push(w);pending=null;nextWave=rand(...D.waveEvery);snd('whoosh')}
  for(const w of waves){w.z+=w.t.speed*dt;w.m.position.z=w.z;if(pl.z<0&&pl.z<w.z+.5&&pl.z>w.z-14&&pl.y<w.t.h-.4)hit();if(w.z>-2)w.done=true}
  for(const w of waves)if(w.done)scene.remove(w.m);waves=waves.filter(w=>!w.done);
  const near=waves.filter(w=>w.z<pl.z).sort((a,b)=>b.z-a.z)[0];let txt,fill,danger=false,need=null;
  if(near){const d=pl.z-near.z;txt='🌊 '+near.t.name+' · '+Math.round(d)+'m';fill=clamp(1-d/300,0,1);need=near.t;danger=pl.z<0&&pl.y<near.t.h&&d<140}
  else if(pending){txt='🌊 '+pending.name+'가 와요! '+pending.need+' 언덕 위로';fill=1;need=pending;danger=pl.z<0&&pl.y<pending.h}
  else{txt='다음 파도 '+Math.ceil(nextWave)+'초';fill=1-nextWave/D.waveEvery[1]}
  setT($('waveTxt'),txt);$('waveFill').style.width=Math.round(fill*100)+'%';$('waveFill').style.background=need?need.c:'#7ad8ff';$('waveBar').classList.toggle('danger',danger);
  setT($('warn'),danger&&near?'⬆️ '+near.t.need+' 이상 언덕 위로!':'');
  const tw=near?near.t:pending;let bestS=null,bd=1e9;for(const sf of safes){const on=!!tw&&pl.z<0&&sf.top>tw.h&&Math.abs(sf.z-pl.z)<140;sf.beam.visible=on;if(on){sf.beam.material.opacity=.18+.14*Math.sin(time*5);const dd=Math.hypot(sf.x-pl.x,sf.z-pl.z);if(dd<bd){bd=dd;bestS=sf}}}
  arrow.visible=!!bestS&&pl.y<tw.h&&bd>3;if(arrow.visible){arrow.position.set(pl.x,pl.y+3.6,pl.z);arrow.rotation.y=Math.atan2(bestS.x-pl.x,bestS.z-pl.z);const am=arrow.children[0].material;if(am.color&&am.color.set)am.color.set(tw.c)}
  autoT-=dt;if(autoT<=0){autoT=5;store();Arcade.record&&Arcade.record('tsunamiInc',Math.round(totalInc()))}
  setT($('coinTxt'),fmt(S.coins));setT($('incTxt'),fmt(inc));setT($('carryTxt'),pl.carried.length+'/'+carryMax());setT($('quest'),quest())}
function quest(){if(S.tut===0)return '⬆️ 앞으로 달려가 말랑이에 닿아 주워요';if(S.tut===1)return pl.carried.length?'⬇️ 뒤로 돌아 기지에 데려가요':'⬆️ 말랑이를 주워요';if(S.tut===2)return '🛒 금화가 모이면 상점에서 빠르기를 올려요';
  const nz=zoneOf(S.best)+1;if(nz<D.rar.length)return '🏁 다음: '+D.rar[nz].name+' 구역 ('+D.rar[nz].from+'m) · 최고 '+Math.round(S.best)+'m';return ''}

// ---------- 시작
function begin(){state='play';$('titleOv').hidden=true;fillCrits();refreshPads();for(const w of waves)scene.remove(w.m);waves=[];pending=null;nextWave=S.best>60?rand(12,18):D.firstWave;Object.assign(pl,{x:0,y:0,z:BASE_Z-6,vx:0,vy:0,vz:0,carried:[]});updStack();yaw=Math.PI;
  const away=Math.min(D.offlineMax,(Date.now()-(S.t||Date.now()))/1000);if(away>30&&totalInc()>0){const n=Math.floor(totalInc()*away);S.coins+=n;S.total+=n;banner('💤 자리 비운 사이에','기지 말랑이들이 🪙'+fmt(n)+' 벌었어요!',3.5)}
  else if(!S.total)banner('🌊 쓰나미 탈출 말랑이','앞으로 달려가 말랑이를 데려와요!',3);snd('go');store()}
function toTitle(){state='title';paused=false;$('titleOv').hidden=false;setT($('startBtn'),S.total?'이어 하기':'시작하기');setT($('tRec'),S.total?'기지 말랑이 '+S.pads.filter(p=>p).length+'마리 · 매초 🪙'+fmt(totalInc())+' · 최고 '+Math.round(S.best)+'m':'')}
$('startBtn').onclick=()=>{snd('click');begin()};
addEventListener('pagehide',store);document.addEventListener('visibilitychange',()=>{if(document.hidden){store();if(state==='play'&&!paused)openMenu()}});
refreshPads();
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;time+=dt;update(dt);
  const p=state==='title'?{x:0,y:0,z:-20}:pl;if(state==='title')yaw+=dt*.12;
  if(state==="play"&&!drag&&jid!==null&&joy.y<-.5&&Math.abs(joy.x)<.6){let d=pl.face-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*dt*1.2}
  const cp=Math.cos(pitch),dd=state==='title'?24:dist;camera.position.set(p.x-Math.sin(yaw)*cp*dd,p.y+1.6+Math.sin(pitch)*dd,p.z-Math.cos(yaw)*cp*dd);camera.lookAt(p.x,p.y+1.4,p.z);if(state!=='title')CAM.fix(camera,p.x,p.y+1.4,p.z);else CAM.reset();
  sun.position.set(p.x+20,p.y+40,p.z+10);sun.target.position.set(p.x,p.y,p.z);sea.position.y=-.6+Math.sin(time)*.1;
  renderer.render(scene,camera);requestAnimationFrame(frame)}
toTitle();requestAnimationFrame(frame);
window.__ts={begin,pl,S,get crits(){return crits},get waves(){return waves},safes,keys,closePanel,get paused(){return paused},get state(){return state},speed,carryMax,slotMax,totalInc,get pending(){return pending},get nextWave(){return nextWave},setYaw:v=>{yaw=v},joy,BASE_Z,openShop};
});
