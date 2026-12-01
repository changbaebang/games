/* 키보드 달리기 탈출 — 거대한 과자 키보드 위를 달려요. 한 걸음마다 스피드 +1!
   빨라질수록 멀리 뛰어 다음 구간 문이 열려요. 설정은 data.json, 3D 공통은 ../common/arcade3d.js (docs/3D.md). */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a);
const SAVE='keyEscape.save',PL=D.player;
const save=Object.assign({speed:0,wins:0,trail:'none',trails:{none:1},auras:{},reb:0,reached:0,escapes:0},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(_){return {}}})());
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(_){}};
const fmt=n=>Math.floor(n).toLocaleString('ko-KR');

// ---------- 3D 준비 (공통)
const V3=A3D.view(D,{fov:{land:64,port:80},far:600,camera:{dist:9,pitch:.42,distMin:5,distMax:16,pitchMin:.05,pitchMax:1.25,zoomButtons:false}});
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#ffd6ec',fog:[90,260],shadows:!A3D.MOBILE});
scene.add(new THREE.HemisphereLight(0xffffff,0xffc8e0,.95));const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(20,40,10);
if(!A3D.MOBILE){sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-30;sc.right=30;sc.top=30;sc.bottom=-30}scene.add(sun);scene.add(sun.target);
const lam=A3D.lam,cube=(m,w,h,d,x,y,z,par)=>A3D.cube(m,w,h,d,x,y,z,par||world,!A3D.MOBILE);

// ---------- 스피드 → 빠르기
const mult=()=>{const t=D.trails.find(t=>t.id===save.trail)||D.trails[0];let a=0;for(const x of D.auras)if(save.auras[x.id])a+=x.add;return t.mult*(1+a)*(1+save.reb*D.rebirth.mult)};
const vOf=s=>Math.min(PL.vmax,PL.speed+PL.speedK*Math.log2(1+Math.max(0,s)/PL.speedS));
const air=()=>2*PL.jump/PL.gravity;const jumpDist=s=>vOf(s)*air();
const rebNeed=()=>D.rebirth.need*Math.pow(D.rebirth.grow,save.reb);

// ---------- 키 모양 (윗면에 글자)
const texC={};
function keyTex(ch,col,top){const k=ch+col+top;if(texC[k])return texC[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  g.fillStyle=col;g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.28)';g.beginPath();if(g.roundRect)g.roundRect(10,8,108,108,18);else g.rect(10,8,108,108);g.fill();
  g.fillStyle=top;g.font='64px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,64,62);const t=new THREE.CanvasTexture(c);return texC[k]=t}
const darker=c=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v*.78).toString(16).padStart(2,'0');return '#'+f(n>>16)+f((n>>8)&255)+f(n&255)};
function keyMats(ch,col,top){const side=lam(darker(col)),tm=new THREE.MeshLambertMaterial({map:keyTex(ch,col,top)});return [side,side,tm,side,side,side]}

// ---------- 코스
let world=null,blocks=[],dusts=[],gates=[],stInfo=[],trailBits=[],lowest=0;
const BOX=new THREE.BoxGeometry(1,1,1);
function add(o){const b=Object.assign({active:true,t:0,press:0,dx:0,dz:0},o);
  const mats=o.mats||lam(o.c||'#ffffff');const m=new THREE.Mesh(BOX,mats);m.scale.set(b.w,b.h,b.d);m.position.set(b.x,b.y-b.h/2,b.z);if(!A3D.MOBILE){m.castShadow=true;m.receiveShadow=true}world.add(m);b.mesh=m;
  b.ox=b.x;b.oy=b.y;blocks.push(b);lowest=Math.min(lowest,b.y);return b}
function sign(text,x,y,z,color,size){const s=A3D.label(text,color||'#ffffff',size||6,{hi:true});s.position.set(x,y,z);world.add(s);return s}
function build(){if(world)scene.remove(world);world=new THREE.Group();scene.add(world);blocks=[];dusts=[];gates=[];stInfo=[];lowest=0;
  // 바닥 구름
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(400,1600),lam('#ffeaf4'));fl.rotation.x=-Math.PI/2;fl.position.set(0,-30,600);world.add(fl);
  // 로비
  let z=0,y=0;const lob=add({type:'safe',x:0,y:0,z:0,w:16,h:2,d:16,c:'#ffc8e0',stage:-1});
  add({type:'tread',x:-4.5,y:.25,z:-2,w:4,h:.25,d:8,c:'#5a3a2a',rate:D.stages[0].tread,stage:-1});sign('🍫 러닝머신',-4.5,3.2,-2,'#ffffff',4);
  sign('키보드 달리기 탈출',0,6,6,'#ff5aa0',9);
  stInfo.push({name:'로비',start:lob,z0:-8,z1:8,y:0,check:lob});z=8;
  D.stages.forEach((S,k)=>{
    // 문: 스피드가 모자라면 막혀 있어요
    const gate=add({type:'gate',x:0,y:y+5,z:z+.35,w:16,h:5,d:.6,c:'#ff7ad0',need:S.need,stage:k});gate.mesh.material=new THREE.MeshLambertMaterial({color:new THREE.Color('#ff7ad0'),transparent:true,opacity:.55});
    gate.lab=sign('⚡ '+fmt(S.need),0,y+6,z,'#ffffff',6);gates.push(gate);if(S.need<=0){gate.active=false;gate.mesh.visible=false;gate.lab.visible=false}
    const start=add({type:'check',x:0,y,z:z+4,w:10,h:1.4,mats:keyMats('ESC',S.key,S.top),d:8,stage:k});sign((k+1)+'. '+S.name,0,y+4.5,z+4,'#ffffff',7);z+=8;
    const J=jumpDist(S.need),gap=S.gap*J,KD=Math.max(2.4,(PL.jumpCap-S.gap)*J+.8),KW=S.feats.includes('narrow')?Math.max(1.6,KD*.55):Math.max(2.4,KD*.9);
    let px=0,pz=z-4,pd=8,py=y,prevSpace=false;const letters=D.letters;const bounceFly=2*PL.jump*1.75/PL.gravity*vOf(S.need);
    for(let i=0;i<S.keys;i++){
      let kd=KD,kw=KW,type='key',extra={};
      const dustHere=S.feats.includes('dust')&&i%7===4,spaceHere=S.feats.includes('space')&&i%9===6;
      if(dustHere){kd=Math.max(KD,6);kw=9}
      if(spaceHere){type='space';kw=Math.max(KW,6)}
      const up=prevSpace?0:S.feats.includes('up')&&i%3!==0?(Math.random()<.7?.5:.9):(Math.random()<.5?0:-.3);
      if(prevSpace)kd*=1.4;
      const centerDist=prevSpace?bounceFly*.8:pd/2+gap*(spaceHere?.7:1)+kd/2;const lx=dustHere?0:clamp(px+rand(-S.lat,S.lat),-5,5);const dx=lx-px;
      const dz=Math.sqrt(Math.max(1,centerDist*centerDist-dx*dx*.35));
      py=Math.max(y-1,py+up);const nx=lx,nz=pz+dz;
      const ch=letters[(k*7+i)%letters.length];
      const b=add(Object.assign({type,x:nx,y:py,z:nz,w:kw,h:1,d:kd,stage:k,mats:type==='space'?keyMats('SPACE','#ffd23f','#7a5a00'):keyMats(ch,S.key,S.top)},extra));
      if(S.feats.includes('vanish')&&i%3===2&&!dustHere&&!spaceHere){b.type='vanish'}
      if(S.feats.includes('move')&&i%4===1&&!dustHere){b.mx=Math.min(2.6,S.lat);b.per=rand(2.6,3.6);b.ph=rand(0,6)}
      if(dustHere){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.SphereGeometry(.75,14,10),lam('#9a8aa8'));body.position.y=.75;g.add(body);
        for(const ex of [-.25,.25]){const e=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),lam('#ffffff'));e.position.set(ex,.95,.62);g.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(.07,6,4),lam('#222222'));p.position.set(ex,.95,.74);g.add(p)}
        world.add(g);dusts.push({b,g,ph:rand(0,6),sp:D.dust.speed*(1+k*.06)})}
      px=nx;pz=nz;pd=kd;prevSpace=spaceHere}
    y=py;z=pz+pd/2+gap*.8;
    // 안전지대
    const safe=add({type:'safe',x:0,y,z:z+7,w:16,h:2,d:14,c:S.ground,stage:k});
    add({type:'tread',x:-4.5,y:y+.25,z:z+7,w:4,h:.25,d:8,c:'#5a3a2a',rate:S.tread,stage:k});sign('🏃 러닝머신 +'+S.tread,-4.5,y+3,z+7,'#ffffff',4);
    const win=add({type:'win',x:4.5,y:y+.2,z:z+7,w:3.4,h:.2,d:3.4,c:'#ffd23f',stage:k,wins:S.wins});sign('🏆 +'+S.wins,4.5,y+2.6,z+7,'#ffe066',4);
    stInfo.push({name:(k+1)+'. '+S.name,start,z0:start.z-4,z1:z+14,y:start.y,check:start,safe,S,k});z+=14}
  );
  // 마지막: 탈출 문
  const fin=add({type:'escape',x:0,y,z:z+6,w:12,h:2,d:10,c:'#ffffff',stage:D.stages.length});sign('🎉 탈출!',0,y+6,z+6,'#ff5aa0',10);
  const arch=new THREE.Mesh(new THREE.TorusGeometry(6,.5,10,30,Math.PI),lam('#ff7ad0'));arch.position.set(0,y,z+10);world.add(arch);
}

// ---------- 캐릭터
function limb(w,h,d,c,x,y,par){const p=new THREE.Group();p.position.set(x,y,0);A3D.cube(lam(c),w,h,d,0,-h/2,0,p);par.add(p);return p}
function makeChar(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.scale.setScalar(.62);
  const legL=limb(.48,1,.5,'#3a5aa0',-.26,1,b),legR=limb(.48,1,.5,'#3a5aa0',.26,1,b);A3D.cube(lam('#ff6ab0'),1.04,1.05,.55,0,1.52,0,b);
  const armL=limb(.44,1,.46,'#ffd8b0',-.75,2.02,b),armR=limb(.44,1,.46,'#ffd8b0',.75,2.02,b);A3D.cube(lam('#ffd8b0'),.82,.82,.82,0,2.47,0,b);A3D.cube(lam('#5a3a2a'),.88,.28,.88,0,2.9,0,b);
  for(const sx of [-.18,.18])A3D.cube(lam('#111111'),.13,.15,.04,sx,2.56,.42,b);A3D.cube(lam('#d84a6a'),.3,.07,.04,0,2.33,.42,b);
  const aura=new THREE.Mesh(new THREE.TorusGeometry(1.1,.08,8,30),new THREE.MeshBasicMaterial({color:0xffe066,transparent:true,opacity:.8}));aura.rotation.x=Math.PI/2;aura.position.y=.2;aura.visible=false;g.add(aura);
  scene.add(g);return {g,b,legL,legR,armL,armR,aura}}
const P=makeChar();
const CAM=A3D.cam(A3D.occlusion(V3,{objects:()=>world?[world]:[],ignore:()=>dusts.map(d=>d.g),player:P.g}));
const pl={x:0,y:0,z:0,vx:0,vy:0,vz:0,face:0,ground:null,coyote:0,buf:0,phase:0,R:.38,HT:1.15,stepAcc:0,cap:99,lastKey:null,airborne:false};
let state='title',paused=false,yaw=0,pitch=V3.camera.pitch,dist=V3.camera.dist,time=0,check=null,curSt=0,dragT=0,plusAcc=0,plusT=0,treadOn=0;

// ---------- 입력
const keys={},joy={x:0,y:0};
addEventListener('keydown',e=>{if(e.code==='KeyP'||e.code==='Escape'){if(!$('shopOv').hidden||!$('tpOv').hidden){closePanels();return}setPause(!paused);return}keys[e.code]=true;
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)pl.buf=.15}if(state!=='play'||e.repeat)return;if(e.code==='KeyR')respawn(true);if(e.code==='KeyB')openShop();if(e.code==='KeyT')openTp()});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joyEnd()});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jO={x:0,y:0},drag=null;
function joyMove(e){let x=e.clientX-jO.x,y=e.clientY-jO.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||paused)return;
  if(e.pointerType==='touch'&&jid===null&&e.clientX<innerWidth*.5&&e.clientY>innerHeight*.3){jid=e.pointerId;jO={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');cv.setPointerCapture(e.pointerId);joyMove(e);return}
  if(drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid){joyMove(e);return}if(!drag||drag.id!==e.pointerId)return;
  const k=e.pointerType==='touch'?.009:.006;yaw-=(e.clientX-drag.x)*k;pitch=clamp(pitch+(e.clientY-drag.y)*k*.7,V3.camera.pitchMin,V3.camera.pitchMax);drag.x=e.clientX;drag.y=e.clientY;dragT=2.5});
const pEnd=e=>{if(e.pointerId===jid){joyEnd();return}if(drag&&drag.id===e.pointerId)drag=null};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});
const tj=$('tJump');tj.addEventListener('pointerdown',e=>{e.preventDefault();pl.buf=.15;tj.classList.add('on')});for(const ev of ['pointerup','pointercancel'])tj.addEventListener(ev,()=>tj.classList.remove('on'));

// ---------- 물리
const overlapXZ=(b,x,z,r)=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r;
function blockAt(x,y,z,r){for(const b of blocks){if(!b.active)continue;if(overlapXZ(b,x,z,r)&&y<b.y-.02&&y+pl.HT>b.y-b.h)return b}return null}
function updateBlocks(dt){for(const b of blocks){const px=b.x;
    if(b.mx){b.x=b.ox+Math.sin(time*2*Math.PI/b.per+b.ph)*b.mx}b.dx=b.x-px;
    if(b.press>0)b.press=Math.max(0,b.press-dt*1.6);
    if(b.type==='vanish'&&b.t>0){b.t-=dt;if(b.t<=0){if(b.active){b.active=false;b.t=2.8;b.mesh.visible=false;snd('pop')}else{b.active=true;b.mesh.visible=true}}else if(b.active)b.mesh.visible=Math.sin(b.t*30)>-.3}
    if(b.dx||b.press||b.type==='vanish')b.mesh.position.set(b.x,b.y-b.h/2-Math.min(.16,b.press),b.z)}
  for(const g of gates){const open=save.speed>=g.need;if(open===g.active){g.active=!open;g.mesh.visible=!open;g.lab.visible=!open;if(open&&state==='play'&&Math.abs(pl.z-g.z)<60){toast('🚪 문이 열렸어요!');snd('level')}}}
  for(const d of dusts){const b=d.b,x=b.x+Math.sin(time*d.sp*.5+d.ph)*(b.w/2-1);d.x=x;d.z=b.z;d.g.position.set(x,b.y,b.z);d.g.rotation.y=Math.cos(time*d.sp*.5+d.ph)>0?Math.PI/2:-Math.PI/2;d.g.children[0].scale.y=1+Math.sin(time*10)*.06}}
function stageAt(z){let k=0;for(let i=0;i<stInfo.length;i++)if(z>=stInfo[i].z0-2)k=i;return k}
function gain(n){save.speed+=n;plusAcc+=n;plusT=.6}
function respawn(manual){const c=check||stInfo[0].check;pl.x=c.x;pl.y=c.y;pl.z=c.z-(c.d/2-1.2);pl.vx=pl.vy=pl.vz=0;pl.ground=null;yaw=0;
  const f=$('fade');f.style.opacity=.6;later(.2,()=>{f.style.opacity=0});snd(manual?'whoosh':'hurt');if(!manual)toast('앗! 체크포인트로')}
function updatePlayer(dt){
  const fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx;
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;
  if(window.__steer){const st=window.__steer(pl);f=st[0];s=st[1]}
  let mx=fx*f+rx*s,mz=fz*f+rz*s;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const V=vOf(save.speed),onT=pl.ground&&pl.ground.type==='tread';
  const acc=pl.ground?(V*4+20):22;let tvx=mx*V,tvz=mz*V;
  pl.vx+=clamp(tvx-pl.vx,-acc*dt,acc*dt);pl.vz+=clamp(tvz-pl.vz,-acc*dt,acc*dt);
  if(!pl.ground){const h=Math.hypot(pl.vx,pl.vz);if(h>pl.cap){pl.vx*=pl.cap/h;pl.vz*=pl.cap/h}}
  if(ml>.1)pl.face=Math.atan2(mx,mz);
  if(pl.ground&&pl.ground.dx)pl.x+=pl.ground.dx;
  pl.coyote=pl.ground?.14:pl.coyote-dt;pl.buf-=dt;
  if(pl.buf>0&&pl.coyote>0){pl.vy=PL.jump;pl.coyote=0;pl.buf=0;pl.ground=null;snd('jump');
    const st=stInfo[stageAt(pl.z)];const need=st&&st.S?Math.max(st.S.need,0):0;pl.cap=Math.max(PL.speed,vOf(need)*PL.jumpCap,Math.min(V,vOf(need)*PL.jumpCap))}
  pl.vy-=PL.gravity*dt;const r=pl.R;
  pl.x+=pl.vx*dt;let b=blockAt(pl.x,pl.y,pl.z,r);if(b){pl.x=pl.vx>0?b.x-b.w/2-r:b.x+b.w/2+r;pl.vx=0;if(b.type==='gate')gateBump(b)}
  pl.z+=pl.vz*dt;b=blockAt(pl.x,pl.y,pl.z,r);if(b){pl.z=pl.vz>0?b.z-b.d/2-r:b.z+b.d/2+r;pl.vz=0;if(b.type==='gate')gateBump(b)}
  const py=pl.y;pl.y+=pl.vy*dt;const was=pl.ground;pl.ground=null;
  for(const q of blocks){if(!q.active||q.type==='gate'||!overlapXZ(q,pl.x,pl.z,r-.05))continue;
    if(pl.vy<=0&&py>=q.y-.3&&pl.y<=q.y){pl.y=q.y;pl.vy=0;pl.ground=q}
    else if(pl.vy>0&&py+pl.HT<=q.y-q.h+.05&&pl.y+pl.HT>q.y-q.h){pl.y=q.y-q.h-pl.HT;pl.vy=0}}
  const g=pl.ground;
  if(g){pl.lastG=g;if(g!==was){g.press=.3;if(g.type==='key'||g.type==='vanish'||g.type==='check'||g.type==='space')snd('click');if(!was)pl.cap=99}
    if(g.type==='space'){pl.vy=PL.jump*1.75;pl.ground=null;const st2=stInfo[stageAt(pl.z)];pl.cap=Math.max(PL.speed,vOf(st2&&st2.S?st2.S.need:0));snd('bounce',2)}
    else if(g.type==='vanish'&&g.t<=0&&g.active)g.t=.9;
    else if(g.type==='check'&&check!==g){check=g;const k=g.stage+1;if(k>save.reached){save.reached=k;store()}toast('🚩 '+stInfo[k].name)}
    else if(g.type==='safe'&&check!==g&&g.stage>=0){check=g}
    else if(g.type==='win'&&!pl.winLock){pl.winLock=true;save.wins+=g.wins;store();snd('win');toast('🏆 +'+g.wins+' · 로비로!');later(.9,()=>{pl.winLock=false;goLobby()})}
    else if(g.type==='escape'&&state==='play')escaped();
    // 걸음마다 스피드
    const sp=Math.hypot(pl.vx,pl.vz);if(!onT&&sp>.6){pl.stepAcc+=sp*dt;while(pl.stepAcc>=PL.stepLen){pl.stepAcc-=PL.stepLen;gain(mult())}}}
  // 러닝머신
  if(onT){const rate=pl.ground.rate*mult();gain(rate*dt);treadOn=.2;pl.phase+=dt*14}
  // 먼지 뭉치에 닿으면 뒤로 통!
  for(const d of dusts){if(d.x==null)continue;const dx=pl.x-d.x,dz=pl.z-d.z,dy=pl.y-d.b.y;if(Math.hypot(dx,dz)<1.15&&dy>-.5&&dy<1.6){const l=Math.hypot(dx,dz)||1;pl.vx=dx/l*D.dust.push*.6;pl.vz=-D.dust.push*.75;pl.vy=6;pl.ground=null;pl.cap=99;snd('bounce');toast('통! 먼지 뭉치')}}
  const st=stInfo[stageAt(pl.z)];curSt=st?stInfo.indexOf(st):0;
  if(pl.y<(check?check.y:0)-14)respawn(false);
  // 모양
  P.g.position.set(pl.x,pl.y,pl.z);let d=pl.face-P.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));P.g.rotation.y+=d*Math.min(1,dt*15);
  const spd=Math.hypot(pl.vx,pl.vz);pl.phase+=dt*spd*1.6;const w=(pl.ground&&spd>.5)||onT?Math.sin(pl.phase):0;
  P.legL.rotation.x=w*.9;P.legR.rotation.x=-w*.9;P.armL.rotation.x=pl.ground?-w*.8:-2.6;P.armR.rotation.x=pl.ground?w*.8:-2.6;
  P.aura.visible=Object.keys(save.auras).length>0;if(P.aura.visible){P.aura.rotation.z+=dt*3;P.aura.scale.setScalar(1+Math.sin(time*5)*.08)}
  // 꼬리빛
  const tr=D.trails.find(t=>t.id===save.trail);if(tr&&tr.id!=='none'&&spd>2){if((pl.trT=(pl.trT||0)-dt)<=0){pl.trT=.045;const c=tr.c==='rainbow'?'hsl('+Math.round((time*216)%360)+',85%,60%)':tr.c;
    const m=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:new THREE.Color(c),transparent:true,opacity:.75}));m.scale.setScalar(.34);m.position.set(pl.x,pl.y+.5,pl.z);scene.add(m);trailBits.push({m,life:.55})}}
  for(const t of trailBits){t.life-=dt;t.m.scale.setScalar(Math.max(.01,t.life*.6));t.m.material.opacity=t.life*1.3;if(t.life<=0){scene.remove(t.m);t.m.material.dispose()}}trailBits=trailBits.filter(t=>t.life>0)}
let gateT=0;function gateBump(g){if(gateT>0)return;gateT=1.5;toast('⚡ 스피드 '+fmt(g.need)+' 필요해요!');snd('bad')}

// ---------- 흐름
const timers=[];function later(t,fn){timers.push({t,fn})}
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function placeAt(c){check=c;pl.x=c.x;pl.y=c.y;pl.z=c.z-(c.d/2-1.5);pl.vx=pl.vy=pl.vz=0;pl.ground=null;pl.cap=99;yaw=0}
function goLobby(){placeAt(stInfo[0].check);toast('🏠 로비')}
function startPlay(){for(const id of ['titleOv','pauseOv','endOv'])$(id).hidden=true;paused=false;state='play';const k=save.reached;placeAt(stInfo[k].check);snd('go');toast(k?'🚩 '+stInfo[k].name+'부터!':'⚡ 달리면 빨라져요!');CAM.reset()}
function escaped(){state='end';save.escapes++;save.wins+=50;store();Arcade.record&&Arcade.record('keyEscapes',save.escapes);snd('win');
  $('endTxt').textContent='키보드 끝까지 달려 탈출했어요! 🏆 +50 · 스피드 '+fmt(save.speed)+(save.reb?' · 다시 태어나기 '+save.reb+'번':'');later(.8,()=>{$('endOv').hidden=false})}
$('endGo').onclick=()=>{snd('click');$('endOv').hidden=true;state='play';goLobby()};
function toTitle(){state='title';paused=false;for(const id of ['pauseOv','shopOv','tpOv','endOv'])$(id).hidden=true;$('titleOv').hidden=false;
  setT($('tRec'),save.speed||save.wins?'⚡ '+fmt(save.speed)+' · 🏆 '+fmt(save.wins)+(save.reached?' · '+stInfo[save.reached].name+'까지 가 봤어요':''):'');$('startBtn').textContent=save.reached||save.speed?'이어서 달리기':'달리기 시작'}
function setPause(on){if(state!=='play')on=false;paused=on;$('pauseOv').hidden=!on;if(on){for(const k in keys)keys[k]=false;joyEnd()}}
function closePanels(){$('shopOv').hidden=true;$('tpOv').hidden=true;if(state==='play')paused=false}
$('pauseBtn').onclick=()=>{snd('click');setPause(!paused)};$('resumeBtn').onclick=()=>setPause(false);$('checkBtn').onclick=()=>{setPause(false);respawn(true)};$('lobbyBtn').onclick=()=>{setPause(false);goLobby()};
$('quitBtn').onclick=()=>{snd('click');store();toTitle()};$('startBtn').onclick=()=>{snd('click');startPlay()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){store();setPause(true)}});

// ---------- 가게·다시 태어나기·구간 이동
function row(label,sub,btnTxt,on,dis,fn){const r=document.createElement('div');r.className='row';const s=document.createElement('span');s.textContent=label;if(sub){const sm=document.createElement('small');sm.textContent=' '+sub;s.appendChild(sm)}
  const b=document.createElement('button');b.textContent=btnTxt;if(on)b.className='on';b.disabled=!!dis;b.onclick=()=>{snd('click');fn();};r.append(s,b);return r}
function openShop(){if(state==='play')paused=true;joyEnd();setT($('shopWins'),'🏆 '+fmt(save.wins)+' · 지금 배율 x'+(+mult().toFixed(2)));
  const tl=$('trailList');tl.innerHTML='';for(const t of D.trails){if(t.id==='none')continue;const own=save.trails[t.id],on=save.trail===t.id;
    tl.appendChild(row(t.name,'x'+t.mult,own?(on?'쓰는 중':'쓰기'):'🏆 '+fmt(t.price),on,!own&&save.wins<t.price,()=>{if(!own){save.wins-=t.price;save.trails[t.id]=1;snd('coin')}save.trail=on?'none':t.id;store();openShop()}))}
  const al=$('auraList');al.innerHTML='';for(const a of D.auras){const own=save.auras[a.id];al.appendChild(row(a.name,'+'+a.add+' 배율',own?'켜져 있어요':'🏆 '+fmt(a.price),own,own||save.wins<a.price,()=>{save.wins-=a.price;save.auras[a.id]=1;snd('power');store();openShop()}))}
  const need=rebNeed(),ok=save.speed>=need;setT($('rebTxt'),'스피드가 '+fmt(need)+' 이 되면 스피드를 0 으로 돌리고 배율이 영원히 +'+D.rebirth.mult+' 늘어요. (지금 '+save.reb+'번, 배율 x'+(1+save.reb*D.rebirth.mult)+')');
  $('rebBtn').disabled=!ok;$('shopOv').hidden=false}
function rebirth(){if(save.speed<rebNeed())return;save.speed=0;save.reb++;store();snd('level');$('shopOv').hidden=true;paused=false;if(state==='play')goLobby();toast('🔁 다시 태어났어요! 배율 x'+(+mult().toFixed(2)))}
$('rebBtn').onclick=rebirth;$('bReb').onclick=()=>{snd('click');openShop()};
$('shopClose').onclick=()=>{snd('click');closePanels()};$('titleShop').onclick=()=>{snd('click');openShop()};$('bShop').onclick=()=>{if(state==='play'){snd('click');openShop()}};
function openTp(){if(state!=='play')return;paused=true;joyEnd();const box=$('tpList');box.innerHTML='';
  stInfo.forEach((st,k)=>{const reached=k<=save.reached,next=k===save.reached+1,S=st.S;if(k>save.reached+1)return;
    box.appendChild(row(st.name,S?'⚡ '+fmt(S.need):'',reached?'가기':'🏆 '+fmt(S.skip),false,!reached&&save.wins<S.skip,()=>{if(!reached){save.wins-=S.skip;save.reached=k;store();snd('coin')}closePanels();placeAt(st.check);toast('🚩 '+st.name)}))});
  $('tpOv').hidden=false}
$('bTp').onclick=()=>{snd('click');openTp()};$('tpClose').onclick=()=>{snd('click');closePanels()};

// ---------- 매 프레임
let last=performance.now(),saveT=0;
function hud(dt){setT($('speed'),fmt(save.speed));setT($('wins'),fmt(save.wins));setT($('multTxt'),'x'+(+mult().toFixed(2))+' 배율 · 빠르기 '+vOf(save.speed).toFixed(1));setT($('stName'),stInfo[curSt]?stInfo[curSt].name:'');
  plusT-=dt;if(plusT<=0&&plusAcc){plusAcc=0}setT($('plus'),plusAcc>0?'+'+fmt(plusAcc):'');if(plusT<=0)plusAcc=0;
  treadOn-=dt;setT($('treadTxt'),treadOn>0&&pl.ground&&pl.ground.type==='tread'?'🏃 러닝머신 +'+fmt(pl.ground.rate*mult())+'/초':'');
  $('bReb').hidden=save.speed<rebNeed();gateT-=dt}
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;
  for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const fn=timers[i].fn;timers.splice(i,1);fn()}}
  if(!paused){time+=dt;updateBlocks(dt);if(state==='play'){updatePlayer(dt);hud(dt);saveT-=dt;if(saveT<=0){saveT=5;store()}}else if(state==='title')yaw+=dt*.12}
  const p=state==='title'?{x:0,y:0,z:6}:pl,cp=Math.cos(pitch),dd=state==='title'?22:dist;
  dragT-=dt;if(state==='play'&&!drag&&dragT<=0){let d=0-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*1.5)}
  camera.position.set(p.x-Math.sin(yaw)*cp*dd,p.y+1.4+Math.sin(pitch)*dd,p.z-Math.cos(yaw)*cp*dd);camera.lookAt(p.x,p.y+1.1,p.z);if(state==='play')CAM.fix(camera,p.x,p.y+1.1,p.z);else CAM.reset();
  sun.position.set(p.x+20,p.y+40,p.z+10);sun.target.position.set(p.x,p.y,p.z);
  renderer.render(scene,camera);requestAnimationFrame(frame)}
build();toTitle();requestAnimationFrame(frame);
window.__ke={pl,save,get state(){return state},startPlay,get stInfo(){return stInfo},get blocks(){return blocks},vOf,jumpDist,mult,openShop,rebirth,goLobby,placeAt,set yaw(v){yaw=v}};
});
