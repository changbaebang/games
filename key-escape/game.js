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

// ---------- 키캡 모양 (윗면에 글자, 옆면은 눌리면 무지개빛)
const texC={},U=PL.unit;
function keyTex(ch,col,top){const k=ch+col+top;if(texC[k])return texC[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  g.fillStyle=col;g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.3)';g.beginPath();if(g.roundRect)g.roundRect(8,6,112,112,20);else g.rect(8,6,112,112);g.fill();
  g.fillStyle=top;g.font=(ch.length>2?34:ch.length>1?48:62)+'px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,64,60);return texC[k]=new THREE.CanvasTexture(c)}
const darker=c=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v*.72).toString(16).padStart(2,'0');return '#'+f(n>>16)+f((n>>8)&255)+f(n&255)};
const topC={},RGB=['#ff4a6a','#ffb84d','#ffe066','#5ad86a','#4ab0ff','#9a6aff','#ff7ad8'].map(c=>new THREE.MeshLambertMaterial({color:new THREE.Color(c),emissive:new THREE.Color(c),emissiveIntensity:.7}));
function topMat(ch,col,top){const k=ch+col+top;return topC[k]||(topC[k]=new THREE.MeshLambertMaterial({map:keyTex(ch,col,top)}))}

// ---------- 코스: 진짜 키보드 배열로 만든 키보드 섬
let world=null,blocks=[],boards=[],dusts=[],gates=[],stInfo=[],trailBits=[],lowest=0;
const BOX=new THREE.BoxGeometry(1,1,1),TOPG=new THREE.PlaneGeometry(1,1);
function add(o){const b=Object.assign({active:true,t:0,press:0,dx:0,dz:0},o);
  if(!o.noMesh){const mats=o.mats||lam(o.c||'#ffffff');const m=new THREE.Mesh(BOX,mats);m.scale.set(b.w,b.h,b.d);m.position.set(b.x,b.y-b.h/2,b.z);if(!A3D.MOBILE){m.castShadow=true;m.receiveShadow=true}world.add(m);b.mesh=m}
  b.ox=b.x;b.oy=b.y;blocks.push(b);lowest=Math.min(lowest,b.y);return b}
function sign(text,x,y,z,color,size){const s=A3D.label(text,color||'#ffffff',size||6,{hi:true});s.position.set(x,y,z);world.add(s);return s}
// 키보드 섬 하나: 덩어리(밟는 땅) + 키캡 하나하나(눌리는 모양)
function makeBoard(rows,x,y,z,S,k,opt){opt=opt||{};const W=Math.max(...rows.map(r=>r.reduce((a,c)=>a+c[1],0)))*U,Dp=rows.length*U;
  const g=new THREE.Group();g.position.set(x,0,z);world.add(g);
  const b=add({type:'board',x,y,z,w:W+.5,h:1.4,d:Dp+.5,noMesh:true,stage:k,keys:[],g});
  const cs=new THREE.Mesh(BOX,lam(darker(S.key)));cs.scale.set(W+.6,1.2,Dp+.6);cs.position.set(0,y-.85,0);g.add(cs);
  const side=lam(darker(S.key));let ri=0;
  for(const row of rows){let cx=-W/2;const rz=Dp/2-(ri+.5)*U;
    for(const [ch,w] of row){const kw=w*U;const big=w>=2||ch==='SPACE';const bounce=opt.bounce&&ch==='⏎';const col=bounce?'#ffd23f':S.key;const sm=bounce?lam(darker('#ffd23f')):side;
      // 키캡 = 몸통 상자(1번 그리기) + 윗면 글자판(1번 그리기). 면마다 재질을 따로 쓰면 6번씩 그려서 무거워요
      const m=new THREE.Mesh(BOX,sm);m.scale.set(kw-.16,.6,U-.16);const lx=-(cx+kw/2);m.position.set(lx,y-.3,rz);g.add(m);
      const tp=new THREE.Mesh(TOPG,topMat(ch,col,bounce?'#7a5a00':S.top));tp.rotation.x=-Math.PI/2;tp.rotation.z=Math.PI;tp.position.y=.501;m.add(tp);
      b.keys.push({m,ch,lx,lz:rz,w:kw,d:U,big,bounce,press:0,lit:0,side:sm,hue:0});cx+=kw}
    ri++}
  boards.push(b);return b}
function build(){if(world)scene.remove(world);world=new THREE.Group();scene.add(world);blocks=[];boards=[];dusts=[];gates=[];stInfo=[];lowest=0;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(500,2400),lam('#ffeaf4'));fl.rotation.x=-Math.PI/2;fl.position.set(0,-30,900);world.add(fl);
  // 로비: 마구 밟기 놀이터
  const S0=D.stages[0],LD=D.layout.length*U+.5,LW=15*U+.5;let z=0,y=0;
  const NB=D.lobby.boards,LDD=NB*(LD+1.5)+12;const lob=add({type:'safe',x:0,y:0,z:0,w:LW+14,h:2,d:LDD,c:'#ffc8e0',stage:-1});
  for(let i=0;i<NB;i++)makeBoard(D.layout,0,0.01,-LDD/2+8+LD/2+i*(LD+1.5),[S0,D.stages[2],D.stages[1],D.stages[4]][i%4],-1);
  add({type:'tread',x:-(lob.w/2-3),y:.25,z:-LDD/2+4,w:4,h:.25,d:6,c:'#5a3a2a',rate:S0.tread,stage:-1});sign('🍫 러닝머신',-(lob.w/2-3),3,-LDD/2+4,'#ffffff',4);
  sign('⌨️ 마구 밟기 놀이터',0,9,-LDD/2+20,'#ff5aa0',6);
  stInfo.push({name:'로비 · 마구 밟기',start:lob,z0:-30,z1:lob.d/2,y:0,check:lob});z=lob.d/2;
  D.stages.forEach((S,k)=>{
    const gate=add({type:'gate',x:0,y:y+5,z:z+.35,w:40,h:5,d:.6,c:'#ff7ad0',need:S.need,stage:k});gate.mesh.material=new THREE.MeshLambertMaterial({color:new THREE.Color('#ff7ad0'),transparent:true,opacity:.55});
    gate.lab=sign('⚡ '+fmt(S.need),0,y+6,z,'#ffffff',6);gates.push(gate);if(S.need<=0){gate.active=false;gate.mesh.visible=false;gate.lab.visible=false}
    const start=add({type:'check',x:0,y,z:z+4,w:16,h:1.4,d:8,mats:[lam(darker(S.key)),lam(darker(S.key)),topMat('ESC',S.key,S.top),lam(darker(S.key)),lam(darker(S.key)),lam(darker(S.key))],stage:k});
    sign((k+1)+'. '+S.name,0,y+4.5,z+4,'#ffffff',7);z+=8;
    const J=jumpDist(S.need),gap=Math.max(1.2,S.gap*J);let px=0;
    for(let i=0;i<S.boards;i++){const small=S.feats.includes('small')&&i%2===1||S.feats.includes('vanish')&&i%3===2;const rows=small?D.numpad:D.layout;
      const Wb=Math.max(...rows.map(r=>r.reduce((a,c)=>a+c[1],0)))*U,Db=rows.length*U;
      y+=S.feats.length&&i%2?rand(-.3,.6):rand(0,.4);const bx=clamp(px+rand(-6,6),-10,10)*(small?.6:1);const bz=z+gap+Db/2+.25;
      const b=makeBoard(rows,bx,y,bz,S,k,{bounce:S.feats.includes('bounce')});
      if(small&&S.feats.includes('vanish')){b.vanish=true}
      if(S.feats.includes('move')&&i%2===0&&!small){b.mx=Math.min(6,4+k*.2);b.per=rand(3.2,4.4);b.ph=rand(0,6)}
      if(S.feats.includes('dust')&&!small){for(let q=0;q<2;q++){const gg=new THREE.Group();const body=new THREE.Mesh(new THREE.SphereGeometry(.75,14,10),lam('#9a8aa8'));body.position.y=.75;gg.add(body);
        for(const ex of [-.25,.25]){const e=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),lam('#ffffff'));e.position.set(ex,.95,.62);gg.add(e);const pp=new THREE.Mesh(new THREE.SphereGeometry(.07,6,4),lam('#222222'));pp.position.set(ex,.95,.74);gg.add(pp)}
        world.add(gg);dusts.push({b,g:gg,ph:rand(0,6),sp:D.dust.speed*(1+k*.06),row:(q?-1:1)*Db*.22})}}
      px=bx;z=bz+Db/2+.25}
    z+=gap*.8;
    const safe=add({type:'safe',x:0,y,z:z+7,w:20,h:2,d:14,c:S.ground,stage:k});
    add({type:'tread',x:-6,y:y+.25,z:z+7,w:4,h:.25,d:8,c:'#5a3a2a',rate:S.tread,stage:k});sign('🏃 러닝머신 +'+S.tread,-6,y+3,z+7,'#ffffff',4);
    add({type:'win',x:6,y:y+.2,z:z+7,w:3.4,h:.2,d:3.4,c:'#ffd23f',stage:k,wins:S.wins});sign('🏆 +'+S.wins,6,y+2.6,z+7,'#ffe066',4);
    stInfo.push({name:(k+1)+'. '+S.name,start,z0:start.z-4,z1:z+14,y:start.y,check:start,safe,S,k});z+=14});
  add({type:'escape',x:0,y,z:z+6,w:14,h:2,d:10,c:'#ffffff',stage:D.stages.length});sign('🎉 탈출!',0,y+6,z+6,'#ff5aa0',10);
  const arch=new THREE.Mesh(new THREE.TorusGeometry(7,.5,10,30,Math.PI),lam('#ff7ad0'));arch.position.set(0,y,z+10);world.add(arch)}

// ---------- 키 누르기
const letterMat={};function letterSprite(ch,col){const k=ch+col;if(!letterMat[k]){const s=A3D.label(ch,col,1.6);letterMat[k]=s.material}const sp=new THREE.Sprite(letterMat[k]);sp.scale.set(1.6,.4,1);return sp}
const pops=[];let combo=0,comboT=0,hueI=0,keySndT=0;
function keyAt(b,x,z){const lx=x-b.x,lz=z-b.z;for(const k of b.keys)if(Math.abs(lx-k.lx)<=k.w/2&&Math.abs(lz-k.lz)<=k.d/2)return k;return null}
function boardUnder(x,y,z){for(const b of boards){if(!b.active)continue;if(Math.abs(x-b.x)<b.w/2&&Math.abs(z-b.z)<b.d/2&&Math.abs(y-b.y)<.08)return b}return null}
function pressKey(b,k,quiet){k.press=.32;k.lit=1;k.m.material=RGB[hueI++%RGB.length];
  if(!quiet&&keySndT<=0){snd(k.big?'keyBig':'key',Math.random());keySndT=.035}
  combo++;comboT=1.2;if(state==='play')gain(mult());
  if(Math.random()<.5&&pops.length<24){const sp=letterSprite(k.ch,'#ffffff');sp.position.set(b.x+k.lx,b.y+.8,b.z+k.lz);world.add(sp);pops.push({s:sp,life:.7,v:rand(2.5,4)})}}
function slamAt(x,y,z){let n=0;for(const b of boards){if(!b.active||Math.abs(b.y-y)>1)continue;for(const k of b.keys){const d=Math.hypot(b.x+k.lx-x,b.z+k.lz-z);if(d<PL.slam){pressKey(b,k,true);n++}}}
  snd('slam');shake=.35;if(n)gain(mult()*n*PL.slamBonus);toast('쾅! 키 '+n+'개');return n}
let shake=0;
function updateKeys(dt){keySndT-=dt;comboT-=dt;if(comboT<=0)combo=0;
  const camZ=state==='title'?0:pl.z;for(const b of boards){const near=b.z-camZ<62&&b.z-camZ>-22;b.g.visible=near&&(b.active||!b.vanish||Math.sin(b.t*30)>-.4);if(b.mx){const px=b.x;b.x=b.ox+Math.sin(time*2*Math.PI/b.per+b.ph)*b.mx;b.dx=b.x-px;b.g.position.x=b.x}
    if(b.vanish&&b.t>0){b.t-=dt;if(b.t<=0){if(b.active){b.active=false;b.t=3;snd('pop')}else{b.active=true}}}if(b.vanish&&!b.active)b.g.visible=false
    if(!near)continue;for(const k of b.keys){if(k.press>0){k.press=Math.max(0,k.press-dt*1.4);k.m.position.y=b.y-.3-Math.min(.3,k.press)}
      if(k.lit>0){k.lit-=dt*1.1;if(k.lit<=0){k.m.material=k.side}}}}
  for(const p of pops){p.life-=dt;p.s.position.y+=p.v*dt;p.s.scale.set(1.6*Math.max(.01,p.life/.7),.4*Math.max(.01,p.life/.7),1);if(p.life<=0)world.remove(p.s)}for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1)}
// 진짜 키보드를 치면 가까운 키보드의 같은 글자 키가 눌려요
const CODE2CH={Enter:'⏎',Backspace:'⌫',ShiftLeft:'⇧',ShiftRight:'⇧',Tab:'⇥',CapsLock:'⇪',Space:'SPACE',ControlLeft:'Ctrl',ControlRight:'Ctrl',AltLeft:'⌥',AltRight:'⌥',MetaLeft:'⌘',MetaRight:'⌘',ArrowLeft:'◀',ArrowRight:'▶',Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/'};
function typeKey(e){if(state!=='play'||paused)return;let ch=CODE2CH[e.code];if(!ch&&/^Key[A-Z]$/.test(e.code))ch=e.code.slice(3);if(!ch&&/^Digit\d$/.test(e.code))ch=e.code.slice(5);if(!ch&&/^Numpad\d$/.test(e.code))ch=e.code.slice(6);if(!ch)return;
  let best=null,bd=1e9;for(const b of boards){if(!b.active)continue;const d=Math.hypot(b.x-pl.x,b.z-pl.z);if(d<bd){bd=d;best=b}}if(!best||bd>60)return;
  const ks=best.keys.filter(k=>k.ch===ch);if(!ks.length)return;const k=ks.reduce((a,c)=>Math.hypot(best.x+c.lx-pl.x,best.z+c.lz-pl.z)<Math.hypot(best.x+a.lx-pl.x,best.z+a.lz-pl.z)?c:a);pressKey(best,k)}

// ---------- 캐릭터
function limb(w,h,d,c,x,y,par){const p=new THREE.Group();p.position.set(x,y,0);A3D.cube(lam(c),w,h,d,0,-h/2,0,p);par.add(p);return p}
function makeChar(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.scale.setScalar(.62);
  const legL=limb(.48,1,.5,'#3a5aa0',-.26,1,b),legR=limb(.48,1,.5,'#3a5aa0',.26,1,b);A3D.cube(lam('#ff6ab0'),1.04,1.05,.55,0,1.52,0,b);
  const armL=limb(.44,1,.46,'#ffd8b0',-.75,2.02,b),armR=limb(.44,1,.46,'#ffd8b0',.75,2.02,b);A3D.cube(lam('#ffd8b0'),.82,.82,.82,0,2.47,0,b);A3D.cube(lam('#5a3a2a'),.88,.28,.88,0,2.9,0,b);
  for(const sx of [-.18,.18])A3D.cube(lam('#111111'),.13,.15,.04,sx,2.56,.42,b);A3D.cube(lam('#d84a6a'),.3,.07,.04,0,2.33,.42,b);
  const aura=new THREE.Mesh(new THREE.TorusGeometry(1.1,.08,8,30),new THREE.MeshBasicMaterial({color:0xffe066,transparent:true,opacity:.8}));aura.rotation.x=Math.PI/2;aura.position.y=.2;aura.visible=false;g.add(aura);
  scene.add(g);return {g,b,legL,legR,armL,armR,aura}}
const P=makeChar();
const CAM=A3D.cam(A3D.occlusion(V3,{objects:()=>blocks.filter(b=>b.mesh&&b.mesh.visible&&Math.abs(b.z-pl.z)<40).map(b=>b.mesh),player:P.g}));
const pl={x:0,y:0,z:0,vx:0,vy:0,vz:0,face:0,ground:null,coyote:0,buf:0,phase:0,R:.38,HT:1.15,stepAcc:0,cap:99,lastKey:null,airborne:false};
let state='title',paused=false,yaw=0,pitch=V3.camera.pitch,dist=V3.camera.dist,time=0,check=null,curSt=0,dragT=0,plusAcc=0,plusT=0,treadOn=0;

// ---------- 입력
const keys={},joy={x:0,y:0};
addEventListener('keydown',e=>{if(e.code==='KeyP'||e.code==='Escape'){if(!$('shopOv').hidden||!$('tpOv').hidden){closePanels();return}setPause(!paused);return}keys[e.code]=true;
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)pl.buf=.15}if(state!=='play'||e.repeat)return;typeKey(e);if(e.code==='KeyR')respawn(true);if(e.code==='KeyB')openShop();if(e.code==='KeyT')openTp()});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joyEnd()});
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
function updateBlocks(dt){updateKeys(dt);for(const b of blocks){if(!b.mesh)continue;
    if(b.press>0){b.press=Math.max(0,b.press-dt*1.6);b.mesh.position.set(b.x,b.y-b.h/2-Math.min(.16,b.press),b.z)}}
  for(const g of gates){const open=save.speed>=g.need;if(open===g.active){g.active=!open;g.mesh.visible=!open;g.lab.visible=!open;if(open&&state==='play'&&Math.abs(pl.z-g.z)<60){toast('🚪 문이 열렸어요!');snd('level')}}}
  for(const d of dusts){const b=d.b,x=b.x+Math.sin(time*d.sp*.5+d.ph)*(b.w/2-1.5);d.x=x;d.z=b.z+d.row;d.g.visible=b.active;d.g.position.set(x,b.y,d.z);d.g.rotation.y=Math.cos(time*d.sp*.5+d.ph)>0?Math.PI/2:-Math.PI/2;d.g.children[0].scale.y=1+Math.sin(time*10)*.06}}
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
  if(pl.buf>0&&!pl.ground&&pl.coyote<=0&&!pl.slam&&pl.vy<9){pl.buf=0;pl.slam=true;pl.vy=-26;snd('whoosh')}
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
  if(g){pl.lastG=g;if(g!==was){g.press=.3;if(g.type==='check')snd('keyBig');if(!was)pl.cap=99;if(pl.slam){pl.slam=false;slamAt(pl.x,pl.y,pl.z)}}
    if(g.type==='board'&&g.vanish&&g.t<=0&&g.active)g.t=1.1;
    if(g.type==='check'&&check!==g){check=g;const k=g.stage+1;if(k>save.reached){save.reached=k;store()}toast('🚩 '+stInfo[k].name)}
    else if(g.type==='safe'&&check!==g&&g.stage>=0){check=g}
    else if(g.type==='win'&&!pl.winLock){pl.winLock=true;save.wins+=g.wins;store();snd('win');toast('🏆 +'+g.wins+' · 로비로!');later(.9,()=>{pl.winLock=false;goLobby()})}
    else if(g.type==='escape'&&state==='play')escaped();
  }
  // 키캡 밟기: 새 키에 올라설 때마다 딸깍! 스피드 +1
  const bu=boardUnder(pl.x,pl.y,pl.z);if(bu){const k=keyAt(bu,pl.x,pl.z);if(k&&k!==pl.lastKey){pressKey(bu,k);if(k.bounce&&pl.ground){pl.vy=PL.jump*1.7;pl.ground=null;const st2=stInfo[stageAt(pl.z)];pl.cap=Math.max(PL.speed,vOf(st2&&st2.S?st2.S.need:0));snd('bounce',2)}}pl.lastKey=k}else pl.lastKey=null;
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
  $('bReb').hidden=save.speed<rebNeed();gateT-=dt;const cb=$('combo');setT(cb,combo>=5?'딸깍 x'+combo:'');cb.className=combo>=30?'big':''}
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;
  for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const fn=timers[i].fn;timers.splice(i,1);fn()}}
  if(!paused){time+=dt;updateBlocks(dt);if(state==='play'){updatePlayer(dt);hud(dt);saveT-=dt;if(saveT<=0){saveT=5;store()}}else if(state==='title')yaw+=dt*.12}
  const p=state==='title'?{x:0,y:0,z:6}:pl,cp=Math.cos(pitch),dd=state==='title'?22:dist;
  dragT-=dt;if(state==='play'&&!drag&&dragT<=0){let d=0-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*1.5)}
  camera.position.set(p.x-Math.sin(yaw)*cp*dd,p.y+1.4+Math.sin(pitch)*dd,p.z-Math.cos(yaw)*cp*dd);camera.lookAt(p.x,p.y+1.1,p.z);if(shake>0){shake-=dt;camera.position.x+=rand(-1,1)*shake;camera.position.y+=rand(-1,1)*shake}if(state==='play')CAM.fix(camera,p.x,p.y+1.1,p.z);else CAM.reset();
  sun.position.set(p.x+20,p.y+40,p.z+10);sun.target.position.set(p.x,p.y,p.z);
  renderer.render(scene,camera);requestAnimationFrame(frame)}
build();toTitle();requestAnimationFrame(frame);
window.__ke={pl,save,get state(){return state},startPlay,get stInfo(){return stInfo},get blocks(){return blocks},vOf,jumpDist,mult,openShop,rebirth,goLobby,placeAt,set yaw(v){yaw=v}};
});
