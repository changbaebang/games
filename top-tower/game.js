/* 꼭대기 탑 — 매번 바뀌는 탑을 제한 시간 안에 꼭대기까지 올라가요. 데이터는 data.json
   시점: 카메라는 탑 바깥에서 나를 따라오고, 블록에 가리면 저절로 앞으로 당겨져요. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const W=()=>innerWidth,H=()=>innerHeight,$=id=>document.getElementById(id),TAU=Math.PI*2;
const MOBILE=matchMedia('(pointer:coarse)').matches,SAVE='topTower.save';
const setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const save=Object.assign({coins:0,own:{},eq:{},wins:0,best:0,towers:0,lvl:'easy'},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(_){return {}}})());
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(_){}};

// ---------- three.js
const renderer=new THREE.WebGLRenderer({antialias:!MOBILE||devicePixelRatio<2});renderer.setPixelRatio(Math.min(devicePixelRatio,MOBILE?1.5:2));renderer.setSize(W(),H());renderer.shadowMap.enabled=!MOBILE;$('game').appendChild(renderer.domElement);
const SKY='#a8dcff';const scene=new THREE.Scene();scene.background=new THREE.Color(SKY);scene.fog=new THREE.Fog(0xa8dcff,60,200);
const camera=new THREE.PerspectiveCamera(64,W()/H(),.1,400);scene.add(new THREE.HemisphereLight(0xffffff,0x8fb0d0,.9));
const sun=new THREE.DirectionalLight(0xffffff,.6);sun.castShadow=!MOBILE;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,far:80});scene.add(sun);scene.add(sun.target);
function fit(){camera.aspect=W()/H();camera.fov=camera.aspect<1?78:64;camera.updateProjectionMatrix();renderer.setSize(W(),H())}addEventListener('resize',fit);fit();
const BOX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(.5,12,8),mc={};
const lam=c=>mc[c]||(mc[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c)}));
let world=new THREE.Group();scene.add(world);
function cube(m,w,h,d,x,y,z,par){const k=new THREE.Mesh(BOX,m);k.scale.set(w,h,d);k.position.set(x,y,z);k.castShadow=!MOBILE;k.receiveShadow=!MOBILE;(par||world).add(k);return k}
function label(text,color,size){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='64px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='rgba(20,40,70,.85)';g.strokeText(text,256,64);g.fillStyle=color||'#fff';g.fillText(text,256,64);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(size||4,(size||4)/4,1);return s}
// 땅과 구름 (늘 그대로)
{const g=new THREE.Mesh(new THREE.CylinderGeometry(30,26,4,24),lam('#7ad86a'));g.position.y=-2;scene.add(g);for(let i=0;i<30;i++){const c=new THREE.Group();for(let j=0;j<3;j++){const m=new THREE.Mesh(SPH,lam('#ffffff'));m.scale.set(9+Math.random()*6,3,6);m.position.set(j*5,Math.random()*2,0);c.add(m)}const a=Math.random()*TAU,r=40+Math.random()*60;c.position.set(Math.cos(a)*r,Math.random()*120,Math.sin(a)*r);scene.add(c)}}

// ---------- 탑 만들기
const A=5,WALL=7.2;// 길은 반지름 5인 네모를 따라 돌고, 유리벽은 7.2
function pos(s){s=((s%40)+40)%40;if(s<10)return [-A+s,-A,0];if(s<20)return [A,-A+(s-10),1];if(s<30)return [A-(s-20),A,2];return [-A,A-(s-30),3]}
const TAN=[[1,0],[0,1],[-1,0],[0,-1]];let LV=D.levels[0];const setLv=id=>{LV=D.levels.find(l=>l.id===id)||D.levels[0]};
let blocks=[],secs=[],path=[],goalB=null,cur={s:0,y:0},secIdx=0,colI=0,ghosts=[];
function add(type,x,top,z,w,h,d,extra){const b=Object.assign({type,x,y:top,z,w,h,d,active:true,t:0,ox:x,oy:top,oz:z,sec:secIdx},extra||{});
  const c=type==='kill'?'#ff3a5a':type==='goal'?'#ffcc33':type==='bounce'?'#ff6bc1':type==='glass'?'#bfe8ff':type==='truss'?'#9a7a5a':type==='conv'?'#5a6a8a':b.col||D.colors[colI%D.colors.length];
  let m;if(type==='kill')m=new THREE.MeshLambertMaterial({color:new THREE.Color(c),emissive:new THREE.Color('#6a0010')});else if(type==='glass')m=new THREE.MeshLambertMaterial({color:new THREE.Color(c),transparent:true,opacity:.13,depthWrite:false});else if(type==='vanish'||b.blink!=null)m=new THREE.MeshLambertMaterial({color:new THREE.Color(c),transparent:true,opacity:1});else m=lam(c);
  b.mesh=cube(m,w,h,d,x,top-h/2,z);if(type==='glass'){b.mesh.castShadow=false}blocks.push(b);return b}
function place(ds,dy,opt){opt=opt||{};cur.s+=ds*LV.gap;cur.y+=dy;const [x,z,side]=pos(cur.s);const t=TAN[side];const sc=v=>v<3?Math.min(v*LV.wide,3.3):v;const L=sc(opt.len||opt.w||2.2),Wd=sc(opt.w||2.2);
  const w=Math.abs(t[0])*L+Math.abs(t[1])*Wd,d=Math.abs(t[1])*L+Math.abs(t[0])*Wd;const b=add(opt.type||'solid',x,cur.y,z,w,opt.h||.8,d,opt);path.push([x,cur.y,z,secIdx]);return b}
function landing(){const b=place(2.8,.6,{w:3,len:3,col:'#ffffff'});b.landing=true;return b}
const SEC={
  steps(){for(let i=0;i<9;i++)place(2.7,.9)},
  vanish(){for(let i=0;i<9;i++)place(2.6,.85,{type:'vanish'})},
  killfloor(){for(let i=0;i<9;i++){const py=cur.y;const b=place(2.5,i%2?.9:.3,{w:1.4,len:1.4});const [x,z,side]=pos(cur.s-1.25);const t=TAN[side];add('kill',x,Math.min(py,b.y)-1.1,z,Math.abs(t[0])*.9+Math.abs(t[1])*2.2,.3,Math.abs(t[1])*.9+Math.abs(t[0])*2.2)}},
  movers(){for(let i=0;i<6;i++){const b=place(3.2,1,{w:2.4});const o=[b.x,b.z];const l=Math.hypot(...o);b.mv={ax:-o[0]/l,az:-o[1]/l,amp:1.4,per:3,ph:i*1.1}}},
  spinner(){const b=place(3.4,.6,{w:4.8,len:4.8});b.spin={len:1.55,speed:1.1*LV.spin,y:b.y+.5};b.bar=cube(new THREE.MeshLambertMaterial({color:new THREE.Color('#ff3a5a'),emissive:new THREE.Color('#6a0010')}),3.1,.45,.45,b.x,b.y+.5,b.z);cube(lam('#555566'),.7,1,.7,b.x,b.y+.5,b.z);cur.s+=.6;for(let i=0;i<5;i++)place(2.8,.9)},
  truss(){const b=place(2.6,.4);const [x,z,side]=pos(cur.s+1.8);const o=Math.hypot(x,z);add('truss',x,b.y+6.2,z,1.3,6.2,1.3);path.push([x,b.y+6.2,z,secIdx]);cur.s+=1.8;cur.y=b.y+6.2;place(1.85,0,{w:2.4,len:2.4});for(let i=0;i<3;i++)place(2.7,.6)},
  bounce(){for(let i=0;i<3;i++){place(2.8,.4,{type:'bounce',w:1.8});place(3,3.8,{w:2.6})}},
  beam(){for(let i=0;i<7;i++)place(3.2,.7,{w:1,len:3})},
  conveyor(){for(let i=0;i<3;i++){const b=place(4.4,.9,{type:'conv',len:5.5,w:2.4});const l=Math.hypot(b.x,b.z);b.push=[-b.x/l*2.6,-b.z/l*2.6];const sw=cube(lam('#ffd23f'),.2,.06,.2,b.x,b.y+.02,b.z);b.mark=sw}},
  blink(){for(let i=0;i<9;i++)place(2.6,.8,{blink:i%2})},
  pillars(){for(let i=0;i<9;i++){const b=place(2.6,[.9,1.2,-.3,1,.6][i%5],{w:1.5,len:1.5,h:3});}},
  bars(){for(let i=0;i<7;i++){const b=place(2.9,.8,{w:2.4,len:2.4});if(i%2===0){const [,,side]=pos(cur.s);const t=TAN[side];add('kill',b.x,b.y+.3,b.z,Math.abs(t[1])*2.4+Math.abs(t[0])*.3,.3,Math.abs(t[0])*2.4+Math.abs(t[1])*.3)}}}
};
let mod=null;
function buildTower(n){scene.remove(world);world=new THREE.Group();scene.add(world);blocks=[];secs=[];path=[];cur={s:0,y:0};secIdx=0;colI=Math.floor(Math.random()*9);
  const keys=Object.keys(SEC);const order=[];let pool=[];for(let i=0;i<n;i++){if(!pool.length)pool=keys.slice().sort(()=>Math.random()-.5);order.push(window.__order&&window.__order[i]||pool.pop())}
  for(let k=0;k<n;k++){secIdx=k;colI++;const y0=cur.y,s0=cur.s;
    if(k>0){const f=add('floor',0,y0,0,7.6,.5,7.6,{col:'#f4f0ff'});const l=label((k+1)+'구간 · '+D.sections[order[k]],'#ffffff',6);l.position.set(0,y0+.6,0);l.material.opacity=.9;world.add(l)}
    const st=k===0?add('solid',pos(0)[0],0,pos(0)[1],3,.8,3,{col:'#ffffff',landing:true}):landing();secs.push({k,type:order[k],y0,start:st,name:D.sections[order[k]],pathStart:path.length-1});
    SEC[order[k]]();}
  secIdx=n;goalB=landing();goalB.type='goal';goalB.mesh.material=lam('#ffcc33');const top=cur.y;
  cube(lam('#ffffff'),.15,3.5,.15,goalB.x,top+1.75,goalB.z);cube(lam('#ff4a6a'),.08,1,1.4,goalB.x,top+3,goalB.z+.7);const gl=label('🏁 꼭대기!','#ffcc33',6);gl.position.set(goalB.x,top+4.6,goalB.z);world.add(gl);
  // 유리벽과 기둥
  const hgt=top+8;for(const [x,z,w,d] of [[WALL,0,.4,WALL*2],[-WALL,0,.4,WALL*2],[0,WALL,WALL*2,.4],[0,-WALL,WALL*2,.4]])add('glass',x,hgt-.5,z,w,hgt+.5,d);
  for(const sx of [-1,1])for(const sz of [-1,1])cube(lam('#ffffff'),.7,hgt,.7,sx*WALL,hgt/2-.5,sz*WALL);
  for(let y=4;y<hgt;y+=8)for(const [x,z,w,d] of [[WALL,0,.3,WALL*2],[-WALL,0,.3,WALL*2],[0,WALL,WALL*2,.3],[0,-WALL,WALL*2,.3]])cube(lam('#ffffff'),w,.25,d,x,y,z);
  return top}

// ---------- 캐릭터
function limb(w,h,d,c,x,y,par){const p=new THREE.Group();p.position.set(x,y,0);cube(lam(c),w,h,d,0,-h/2,0,p);par.add(p);return p}
const P=(()=>{const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.scale.setScalar(.62);const legL=limb(.48,1,.5,'#3a9a48',-.26,1,b),legR=limb(.48,1,.5,'#3a9a48',.26,1,b);cube(lam('#ff6b6b'),1.04,1.05,.55,0,1.52,0,b);
  const armL=limb(.46,1,.48,'#ffd23f',-.76,2.02,b),armR=limb(.46,1,.48,'#ffd23f',.76,2.02,b);cube(lam('#ffd23f'),.82,.82,.82,0,2.47,0,b);for(const sx of [-.18,.18])cube(lam('#111111'),.13,.15,.04,sx,2.56,.42,b);cube(lam('#111111'),.34,.07,.04,0,2.33,.42,b);
  const bal=new THREE.Group();const bm=new THREE.Mesh(SPH,lam('#ff8ab0'));bm.scale.set(.9,1.1,.9);bm.position.y=1.2;bal.add(bm);cube(lam('#555555'),.03,1.2,.03,0,.5,0,bal);bal.position.set(.6,3.4,0);b.add(bal);scene.add(g);return {g,legL,legR,armL,armR,bal}})();
const pl={x:0,y:0,z:0,vx:0,vy:0,vz:0,face:0,ground:null,coyote:0,buf:0,phase:0,R:.38,HT:1.8,climb:false};
function makeBot(n){const g=new THREE.Group();const b=new THREE.Mesh(SPH,lam(n.c));b.scale.set(.9,.85,.9);b.position.y=.45;g.add(b);const dk=n.c==='#3a4a6a';for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(dk?'#ffffff':'#222222'));e.scale.setScalar(.1);e.position.set(ex,.55,.4);g.add(e)}
  if(n.ear==='long')for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(n.c));e.scale.set(.14,.5,.14);e.position.set(ex,1.05,0);g.add(e)}if(n.ear==='round')for(const ex of [-.3,.3]){const e=new THREE.Mesh(SPH,lam(n.c));e.scale.setScalar(.25);e.position.set(ex,.85,0);g.add(e)}
  if(n.ear==='cat')for(const ex of [-.25,.25]){const e=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,4),lam(n.c));e.position.set(ex,.92,0);g.add(e)}if(n.c==='#ffd23f'||n.c==='#3a4a6a'){const e=new THREE.Mesh(new THREE.ConeGeometry(.08,.25,4),lam('#ff9a3a'));e.rotation.x=Math.PI/2;e.position.set(0,.45,.5);g.add(e)}
  const nm=label(n.name,'#ffffff',2.2);nm.position.y=1.6;g.add(nm);scene.add(g);return g}
const bots=D.bots.map(n=>({n,g:makeBot(n),idx:0,sp:0,done:false,wait:0}));

// ---------- 입력
const keys={},joy={x:0,y:0};let yaw=0,pitch=.38,dist=9,lastDrag=-9;
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){setPause(!paused);return}keys[e.code]=true;if(e.code==='Space'){e.preventDefault();if(!e.repeat)pl.buf=.15}});addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jo={x:0,y:0},drag=null,jumpHeld=false;
function joyMove(e){let x=e.clientX-jo.x,y=e.clientY-jo.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||paused)return;if(e.pointerType==='touch'&&jid===null&&e.clientX<innerWidth*.5){jid=e.pointerId;jo={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');cv.setPointerCapture(e.pointerId);joyMove(e);return}if(drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid){joyMove(e);return}if(!drag||drag.id!==e.pointerId)return;const k=e.pointerType==='touch'?.009:.006;yaw-=(e.clientX-drag.x)*k;pitch=clamp(pitch+(e.clientY-drag.y)*k*.7,-.1,1.25);drag.x=e.clientX;drag.y=e.clientY;lastDrag=time});
const pEnd=e=>{if(e.pointerId===jid){joyEnd();return}if(drag&&drag.id===e.pointerId)drag=null};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
cv.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist+e.deltaY*.01,4,16)},{passive:false});
const tj=$('tJump');tj.addEventListener('pointerdown',e=>{e.preventDefault();pl.buf=.15;jumpHeld=true;tj.classList.add('on')});for(const ev of ['pointerup','pointercancel','pointerleave'])tj.addEventListener(ev,()=>{jumpHeld=false;tj.classList.remove('on')});

// ---------- 물리
const solidNow=b=>b.active&&b.type!=='kill';
const overlapXZ=(b,x,z,r)=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r;
function blockAt(x,y,z,r){for(const b of blocks){if(!solidNow(b))continue;if(overlapXZ(b,x,z,r)&&y<b.y-.02&&y+pl.HT>b.y-b.h)return b}return null}
const has=id=>save.own[id]&&save.eq[id];
const PS=()=>{let sp=D.player.speed,j=D.player.jump*LV.jump,g=D.player.gravity;if(has('bolt'))sp*=1.2;if(has('spring'))j*=1.1;if(mod&&mod.id==='lowg'){g*=.6;j*=.85}if(mod&&mod.id==='fast')sp*=1.3;return {sp,j,g}};
function updateBlocks(dt){const ph=Math.floor(time/LV.blink)%2;
  for(const b of blocks){const px=b.x,py=b.y,pz=b.z;
    if(b.mv){const k=Math.sin(time*TAU/b.mv.per+b.mv.ph)*b.mv.amp;b.x=b.ox+b.mv.ax*k;b.z=b.oz+b.mv.az*k}
    b.dx=b.x-px;b.dy=b.y-py;b.dz=b.z-pz;if(b.dx||b.dz)b.mesh.position.set(b.x,b.y-b.h/2,b.z);
    if(b.type==='vanish'){if(b.t>0){b.t-=dt;if(b.t<=0){if(b.active){b.active=false;b.t=2.4;b.mesh.visible=false;snd('pop')}else{b.active=true;b.mesh.visible=true;b.mesh.material.opacity=1}}else if(b.active)b.mesh.material.opacity=.35+.65*Math.abs(Math.sin(b.t*14))}}
    if(b.blink!=null){const on=b.blink===ph;b.active=on;b.mesh.material.opacity=on?1:.18}
    if(b.spin)b.bar.rotation.y=time*b.spin.speed;
    if(b.mark){b.mark.position.x=b.x+b.push[0]*((time*.4)%1-.5);b.mark.position.z=b.z+b.push[1]*((time*.4)%1-.5)}
    if(mod&&mod.id==='ghost'&&(b.type==='solid'||b.type==='vanish'||b.blink!=null)&&!b.landing)b.mesh.visible=b.active!==false&&Math.hypot(b.x-pl.x,b.y-pl.y,b.z-pl.z)<5.5}}
function toSafe(msg){if(LV.safe!=='last'||!pl.safe){toSecStart(msg);return}const b=pl.safe;pl.x=b.x;pl.y=b.y;pl.z=b.z;pl.vx=pl.vy=pl.vz=0;pl.ground=null;const f=$('fade');f.style.opacity=.45;later(.15,()=>{f.style.opacity=0});if(msg){snd('hurt');toast(msg)}}
function toSecStart(msg){const s=secs[curSec]||secs[0];const b=s.start;pl.x=b.x;pl.y=b.y;pl.z=b.z;pl.vx=pl.vy=pl.vz=0;pl.ground=null;const f=$('fade');f.style.opacity=.7;later(.2,()=>{f.style.opacity=0});if(msg){snd('hurt');toast(msg)}}
let curSec=0,maxSec=0,secGot={};
function updatePlayer(dt){const ps=PS();const fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx;
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;if(keys.ArrowLeft){yaw+=1.8*dt;lastDrag=time}if(keys.ArrowRight){yaw-=1.8*dt;lastDrag=time}
  let mx=fx*f+rx*s,mz=fz*f+rz*s;if(window.__steer){mx=window.__steer[0];mz=window.__steer[1]}const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const ice=mod&&mod.id==='ice';const acc=pl.ground?(ice?9:45):22;pl.vx+=clamp(mx*ps.sp-pl.vx,-acc*dt,acc*dt);pl.vz+=clamp(mz*ps.sp-pl.vz,-acc*dt,acc*dt);if(ml>.1)pl.face=Math.atan2(mx,mz);
  if(pl.ground&&(pl.ground.dx||pl.ground.dy||pl.ground.dz)){pl.x+=pl.ground.dx;pl.y+=pl.ground.dy;pl.z+=pl.ground.dz}
  if(pl.ground&&pl.ground.push){pl.x+=pl.ground.push[0]*LV.push*dt;pl.z+=pl.ground.push[1]*LV.push*dt}
  pl.coyote=pl.ground?LV.coyote:pl.coyote-dt;pl.buf-=dt;if(pl.buf>0&&pl.coyote>0){pl.vy=ps.j;pl.coyote=0;pl.buf=0;pl.ground=null;snd('jump')}
  const hold=(keys.Space||jumpHeld)&&has('float')&&pl.vy<0;pl.vy-=ps.g*dt*(hold?.35:1);if(hold)pl.vy=Math.max(pl.vy,-3.5);
  const r=pl.R;pl.climb=false;
  pl.x+=pl.vx*dt;let b=blockAt(pl.x,pl.y,pl.z,r);if(b){if(b.type==='truss'&&ml>.3)pl.climb=true;pl.x=pl.vx>0?b.x-b.w/2-r:b.x+b.w/2+r;pl.vx=0}
  pl.z+=pl.vz*dt;b=blockAt(pl.x,pl.y,pl.z,r);if(b){if(b.type==='truss'&&ml>.3)pl.climb=true;pl.z=pl.vz>0?b.z-b.d/2-r:b.z+b.d/2+r;pl.vz=0}
  if(pl.climb){pl.vy=5.5}
  const py=pl.y;pl.y+=pl.vy*dt;pl.ground=null;
  if(pl.y<=0&&pl.vy<=0&&Math.abs(pl.x)<WALL&&Math.abs(pl.z)<WALL){pl.y=0;pl.vy=0;pl.ground={y:0,type:'ground'}}
  for(const q of blocks){if(!solidNow(q)||!overlapXZ(q,pl.x,pl.z,r-.05))continue;if(pl.vy<=0&&py>=q.y-.3&&pl.y<=q.y){pl.y=q.y;pl.vy=0;pl.ground=q}else if(pl.vy>0&&py+pl.HT<=q.y-q.h+.05&&pl.y+pl.HT>q.y-q.h){pl.y=q.y-q.h-pl.HT;pl.vy=0}}
  pl.x=clamp(pl.x,-WALL+.6,WALL-.6);pl.z=clamp(pl.z,-WALL+.6,WALL-.6);
  const g=pl.ground;if(g&&g.active!==false&&!g.mv&&(g.type==='solid'||g.type==='floor'||g.type==='conv')&&g.blink==null&&!g.spin){pl.safeT=(pl.safeT||0)+dt;const sx=clamp(pl.x,g.x-g.w/2+.4,g.x+g.w/2-.4),sz=clamp(pl.z,g.z-g.d/2+.4,g.z+g.d/2-.4);if(pl.safeT>.1&&!blocks.some(q=>q.type==='kill'&&Math.abs(q.x-sx)<q.w/2+1&&Math.abs(q.z-sz)<q.d/2+1&&Math.abs(q.y-g.y)<1.5))pl.safe={x:sx,y:g.y,z:sz}}else pl.safeT=0;
  if(g&&LV.safe==='last'&&pl.safe&&g.y<pl.safe.y-1.4){toSafe('🎈 휴~ 바로 전 발판으로');return}if(g&&LV.safe==='sec'&&secs[curSec]&&g.y<secs[curSec].y0-.5){toSecStart('🎈 이 구간 처음으로');return}
  if(!g&&pl.vy<0){if(LV.safe==='last'&&pl.safe&&pl.y<pl.safe.y-3.2){toSafe('🎈 휴~ 바로 전 발판으로');return}if(LV.safe==='sec'&&secs[curSec]&&pl.y<secs[curSec].y0-2.5){toSecStart('🎈 이 구간 처음으로');return}}
  if(g){if(g.type==='bounce'){pl.vy=D.player.bounce*(mod&&mod.id==='lowg'?.85:1);pl.ground=null;snd('bounce')}else if(g.type==='vanish'&&g.t<=0&&g.active)g.t=.6*LV.vanish;else if(g.type==='goal'&&state==='play')finish();
    if(g.sec!=null&&g.type!=='goal'){const k=Math.min(g.sec,secs.length-1);if(k!==curSec){curSec=k;if(k>maxSec){maxSec=k;const n=secs[k];toast((k+1)+'구간 · '+n.name);snd('level');if(!secGot[k]){secGot[k]=1;save.coins+=D.reward.perSection;coinsUp()}}}}}
  for(const q of blocks){if(q.type!=='kill')continue;if(overlapXZ(q,pl.x,pl.z,r-.08)&&pl.y<q.y+.05&&pl.y+pl.HT>q.y-q.h){toSafe(LV.safe==='last'?'앗! 빨간 젤리 · 바로 전 발판으로':'앗! 빨간 젤리 😵');return}}
  for(const q of blocks){if(!q.spin)continue;if(Math.abs(pl.y-(q.spin.y-.3))>.9||pl.y<q.y-.2)continue;const a=time*q.spin.speed,ux=Math.cos(a),uz=-Math.sin(a),dx=pl.x-q.x,dz=pl.z-q.z,t=clamp(dx*ux+dz*uz,-q.spin.len,q.spin.len);if(Math.hypot(dx-ux*t,dz-uz*t)<.25+r){toSafe(LV.safe==='last'?'앗! 빙글 막대 · 바로 전 발판으로':'앗! 빙글 막대 😵');return}}
  P.g.position.set(pl.x,pl.y,pl.z);let d=pl.face-P.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));P.g.rotation.y+=d*Math.min(1,dt*15);
  const sp=Math.hypot(pl.vx,pl.vz);pl.phase+=dt*sp*2.4;const w=pl.ground&&sp>.5?Math.sin(pl.phase):0;P.legL.rotation.x=w*.8;P.legR.rotation.x=-w*.8;P.armL.rotation.x=pl.climb?-2.8+Math.sin(time*12)*.4:pl.ground?-w*.7:-2.6;P.armR.rotation.x=pl.climb?-2.8-Math.sin(time*12)*.4:pl.ground?w*.7:-2.6;P.bal.visible=has('float');
  if(has('trail')&&sp>1){trailT-=dt;if(trailT<=0){trailT=.07;const m=cube(new THREE.MeshBasicMaterial({color:new THREE.Color().setHSL((time*.5)%1,.9,.6),transparent:true,opacity:.8}),.3,.3,.3,pl.x,pl.y+.3,pl.z,scene);trail.push({m,life:.9})}}}
let trailT=0;const trail=[];
// 발밑 그림자: 어디에 떨어질지 보여줘요
const shadow=new THREE.Mesh(new THREE.CircleGeometry(.5,20),new THREE.MeshBasicMaterial({color:0x1a2040,transparent:true,opacity:.45,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);
function updShadow(){let top=-1e9;for(const b of blocks){if(!solidNow(b)||b.type==='glass'||b.mesh.visible===false)continue;if(b.y<=pl.y+.05&&b.y>top&&Math.abs(pl.x-b.x)<b.w/2&&Math.abs(pl.z-b.z)<b.d/2)top=b.y}if(top<-1e8)top=0;const h=pl.y-top;shadow.visible=state==='play';shadow.position.set(pl.x,top+.03,pl.z);const k=clamp(1.1-h*.06,.45,1.1);shadow.scale.set(k,k,k);shadow.material.opacity=clamp(.55-h*.03,.18,.55)}

// ---------- 카메라: 바깥에서 따라오고, 가리면 당겨요
const RAY=new THREE.Vector3();
function rayBox(o,dv,b,maxT){const e=.15;let t0=0,t1=maxT;const mn=[b.x-b.w/2-e,b.y-b.h-e,b.z-b.d/2-e],mx=[b.x+b.w/2+e,b.y+e,b.z+b.d/2+e],oo=[o.x,o.y,o.z],dd=[dv.x,dv.y,dv.z];
  for(let i=0;i<3;i++){if(Math.abs(dd[i])<1e-6){if(oo[i]<mn[i]||oo[i]>mx[i])return null;continue}let a=(mn[i]-oo[i])/dd[i],c=(mx[i]-oo[i])/dd[i];if(a>c){const t=a;a=c;c=t}t0=Math.max(t0,a);t1=Math.min(t1,c);if(t0>t1)return null}return t0}
function camHit(from,to){const dx=to.x-from.x,dy=to.y-from.y,dz=to.z-from.z,L=Math.hypot(dx,dy,dz);const dv={x:dx/L,y:dy/L,z:dz/L};let best=L;
  for(const b of blocks){if(b.type==='glass'||!b.mesh.visible)continue;if(Math.abs(b.y-from.y)>L+b.h+2||Math.abs(b.x-from.x)>L+b.w||Math.abs(b.z-from.z)>L+b.d)continue;const t=rayBox(from,dv,b,best);if(t!=null&&t<best)best=t}return best}
let camD=9;const CAM=Arcade.cam3d({mode:'xray',objects:()=>[world],player:P.g});
function updateCamera(dt){const p=state==='play'?pl:{x:0,y:camTitleY,z:0};
  if(state==='play'){const o=Math.hypot(pl.x,pl.z);if(time-lastDrag>1.6&&o>1.5){const ty=Math.atan2(-pl.x,-pl.z);let d=ty-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*2.2)}}
  else yaw+=dt*.15;
  const cp=Math.cos(pitch),want=state==='play'?dist:22;const tgt={x:p.x,y:p.y+1.4,z:p.z};const cam={x:p.x-Math.sin(yaw)*cp*want,y:tgt.y+Math.sin(pitch)*want,z:p.z-Math.cos(yaw)*cp*want};
  let d=want;if(state==='play'){const h=camHit(tgt,cam);d=Math.max(1.3,Math.min(want,h-.35))}camD+=(d-camD)*Math.min(1,dt*(d<camD?18:4));
  camera.position.set(tgt.x-Math.sin(yaw)*cp*camD,tgt.y+Math.sin(pitch)*camD,tgt.z-Math.cos(yaw)*cp*camD);camera.lookAt(tgt.x,tgt.y,tgt.z);if(state==='play')CAM.fix(camera,tgt.x,tgt.y,tgt.z);else CAM.xray(false);
  P.g.visible=camD>1.6||state!=='play';sun.position.set(p.x+15,p.y+30,p.z+8);sun.target.position.set(p.x,p.y,p.z)}
let camTitleY=10;

// ---------- 친구들 (같이 오르는 동물)
function updBots(dt){for(const b of bots){if(!path.length)return;if(b.done){const g=path[path.length-1];b.g.position.set(g[0]+Math.sin(time+b.sp*9)*.8,g[1],g[2]+Math.cos(time+b.sp*9)*.8);continue}
  b.wait-=dt;if(b.wait>0)continue;const i=Math.floor(b.idx),fr=b.idx-i;const a=path[i],c=path[Math.min(path.length-1,i+1)];
  b.g.position.set(a[0]+(c[0]-a[0])*fr,a[1]+(c[1]-a[1])*fr+Math.sin(fr*Math.PI)*.9,a[2]+(c[2]-a[2])*fr);b.g.rotation.y=Math.atan2(c[0]-a[0],c[2]-a[2]);
  b.idx+=dt*b.sp;if(Math.floor(b.idx)>i){if(Math.random()<.035){const sc=secs[path[i][3]];b.idx=Math.max(0,sc?sc.pathStart:0);b.wait=1}if(b.idx>=path.length-1){b.done=true;toast('🏁 '+b.n.name+' 꼭대기 도착!')}}}}
function botSec(b){if(!path.length)return 0;return path[Math.min(path.length-1,Math.floor(b.idx))][3]}

// ---------- 흐름
let state='title',paused=false,time=0,left=D.time,topY=0;
const timers=[];function later(t,fn){timers.push({t,fn})}
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function coinsUp(){setT($('coins'),save.coins);store()}
function newTower(){setLv(save.lvl);const n=Math.min(LV.max,LV.start+Math.floor((save.won&&save.won[LV.id]||0)*D.count.step/2));topY=buildTower(n);
  mod=null;for(const m of D.mods)if(LV.mods.includes(m.id)&&Math.random()<m.p){mod=m;break}scene.fog.near=mod&&mod.id==='fog'?6:60;scene.fog.far=mod&&mod.id==='fog'?24:200;setT($('mod'),mod?mod.name+' · '+mod.desc:'');
  curSec=0;maxSec=0;secGot={};left=D.time;pl.safe=null;pl.safeT=0;const s=secs[0].start;Object.assign(pl,{x:s.x,y:s.y,z:s.z,vx:0,vy:0,vz:0,ground:null});yaw=Math.atan2(-s.x,-s.z);
  bots.forEach((b,i)=>{b.idx=0;b.done=false;b.sp=rand(.55,1.05)*LV.bot*(1+Math.min(save.towers,15)*.02);b.wait=i*.4});
  const bar=$('bar');bar.innerHTML='';for(const sc of secs){const l=document.createElement('b');l.style.bottom=(sc.y0/topY*100)+'%';bar.appendChild(l)}const me=document.createElement('i');me.id='meMark';bar.appendChild(me);
  toast(n+'구간 탑! 시작!');snd('go')}
function start(){for(const id of ['titleOv','pauseOv','clearOv','shopOv'])$(id).hidden=true;paused=false;state='play';newTower();coinsUp()}
function finish(){state='clear';const used=D.time-left;let gain=D.reward.finish+(left>D.time/2?D.reward.fast:0);save.coins+=gain;save.wins++;save.towers++;save.won=save.won||{};save.won[LV.id]=(save.won[LV.id]||0)+1;if(!save.best||used<save.best)save.best=used;store();Arcade.record&&Arcade.record('topTowerWins',save.wins);snd('win');
  const rank=1+bots.filter(b=>b.done).length;setT($('clrTitle'),rank===1?'🥇 1등으로 꼭대기!':'🏁 꼭대기 도착!');$('clrTxt').textContent=Math.floor(used/60)+'분 '+Math.floor(used%60)+'초 · '+rank+'등 · 🪙 +'+gain+(left>D.time/2?' (빠른 도착 보너스!)':'');later(1,()=>{$('clearOv').hidden=false})}
function timeUp(){toast('⏰ 시간 끝! 새 탑이 나와요');snd('bad');later(1.2,()=>{if(state==='play')newTower()})}
function setPause(on){if(state!=='play')on=false;paused=on;$('pauseOv').hidden=!on;if(on){joyEnd();for(const k in keys)keys[k]=false}}
function openShop(){const box=$('shopList');box.innerHTML='';setT($('shopCoins'),'가진 금화 🪙 '+save.coins);
  for(const it of D.shop){const r=document.createElement('div');r.className='shopRow';r.innerHTML='<div class="nm"><b></b><small></small></div><button></button>';r.querySelector('b').textContent=it.name;r.querySelector('small').textContent=it.desc;const bt=r.querySelector('button');
    if(!save.own[it.id]){bt.textContent='🪙'+it.price;bt.disabled=save.coins<it.price;bt.onclick=()=>{save.coins-=it.price;save.own[it.id]=1;save.eq[it.id]=1;snd('coin');coinsUp();openShop()}}
    else{bt.textContent=save.eq[it.id]?'쓰는 중':'쓰기';bt.className=save.eq[it.id]?'on':'';bt.onclick=()=>{save.eq[it.id]=!save.eq[it.id];snd('click');store();openShop()}}box.appendChild(r)}$('shopOv').hidden=false}
$('startBtn').onclick=()=>{snd('click');start()};$('shopBtn').onclick=$('pShopBtn').onclick=$('clrShop').onclick=()=>{snd('click');openShop()};$('shopClose').onclick=()=>{snd('click');$('shopOv').hidden=true};
$('pauseBtn').onclick=()=>{snd('click');setPause(!paused)};$('resumeBtn').onclick=()=>{snd('click');setPause(false)};$('quitBtn').onclick=()=>{snd('click');toTitle()};
$('nextBtn').onclick=()=>{snd('click');$('clearOv').hidden=true;state='play';newTower()};$('clrQuit').onclick=()=>{snd('click');toTitle()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
function lvlUI(){const box=$('lvl');box.innerHTML='';for(const l of D.levels){const b=document.createElement('button');b.textContent=l.name;b.className=save.lvl===l.id?'on':'';b.onclick=()=>{snd('click');save.lvl=l.id;store();lvlUI()};box.appendChild(b)}const L=D.levels.find(l=>l.id===save.lvl)||D.levels[0];setT($('lvlDesc'),L.desc)}
function toTitle(){lvlUI();state='title';paused=false;for(const id of ['pauseOv','clearOv','shopOv'])$(id).hidden=true;$('titleOv').hidden=false;setT($('tRec'),save.wins?'꼭대기 '+save.wins+'번 · 최고 '+Math.floor(save.best/60)+'분 '+Math.floor(save.best%60)+'초 · 🪙'+save.coins:'');setT($('mod'),'')}
function hud(){const m=Math.max(0,Math.ceil(left));setT($('time'),Math.floor(m/60)+':'+String(m%60).padStart(2,'0'));setT($('secName'),(curSec+1)+'구간 · '+(secs[curSec]?secs[curSec].name:''));
  const me=$('meMark');if(me)me.style.bottom=clamp(pl.y/topY*100,0,100)+'%';
  const rows=[{name:'나',sec:maxSec,me:1,y:pl.y},...bots.map(b=>({name:b.n.name,sec:b.done?99:botSec(b),y:b.g.position.y}))].sort((a,b)=>b.y-a.y);
  const lb=$('lb');const html=rows.map((r,i)=>'<div'+(r.me?' class="me"':'')+'><span>'+(i+1)+'. '+r.name+'</span><span>'+(r.sec===99?'🏁':(r.sec+1)+'구간')+'</span></div>').join('');if(lb.innerHTML!==html)lb.innerHTML=html}

// ---------- 매 프레임
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;
  if(!paused){time+=dt;for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].fn;timers.splice(i,1);f()}}
    updateBlocks(dt);if(state==='play'){left-=dt;updatePlayer(dt);updShadow();updBots(dt);hud();if(left<=0){left=0;state='wait';timeUp();later(1.3,()=>{state='play'})}}else if(state==='clear')updBots(dt);
    for(const t of trail){t.life-=dt;t.m.material.opacity=t.life;if(t.life<=0)scene.remove(t.m)}for(let i=trail.length-1;i>=0;i--)if(trail[i].life<=0)trail.splice(i,1)}
  camTitleY=topY*.5;updateCamera(dt);renderer.render(scene,camera);requestAnimationFrame(frame)}
topY=buildTower(6);toTitle();coinsUp();requestAnimationFrame(frame);
window.__tt={pl,get blocks(){return blocks},get secs(){return secs},get path(){return path},start,keys,get state(){return state},get curSec(){return curSec},get maxSec(){return maxSec},save,get topY(){return topY},camHit,setPause};
});
