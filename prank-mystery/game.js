/* 장난꾸러기를 찾아라 — 친구들 사이에 숨은 장난꾸러기! 탐정은 비눗방울로 잡고, 친구들은 사탕을 모으며 피해요.
   데이터는 data.json. 카메라는 벽에 가리면 저절로 앞으로 당겨져요. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const W=()=>innerWidth,H=()=>innerHeight,$=id=>document.getElementById(id),TAU=Math.PI*2;
const MOBILE=matchMedia('(pointer:coarse)').matches,SAVE='prankMystery.save';
const setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const save=Object.assign({coins:0,own:{},hat:'',bub:'',fea:'',rounds:0,wins:0,prMiss:0,deMiss:0},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(_){return {}}})());
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(_){}};
const C=D.cell,WH=D.wallH;

// ---------- three.js
const renderer=new THREE.WebGLRenderer({antialias:!MOBILE||devicePixelRatio<2});renderer.setPixelRatio(Math.min(devicePixelRatio,MOBILE?1.5:2));renderer.setSize(W(),H());$('game').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#bfe6ff');const camera=new THREE.PerspectiveCamera(62,W()/H(),.1,300);
scene.add(new THREE.HemisphereLight(0xffffff,0xa0a0c0,1));const sun=new THREE.DirectionalLight(0xffffff,.45);sun.position.set(10,30,5);scene.add(sun);
function fit(){camera.aspect=W()/H();camera.fov=camera.aspect<1?76:62;camera.updateProjectionMatrix();renderer.setSize(W(),H())}addEventListener('resize',fit);fit();
const BOX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(.5,12,8),mc={};const lam=c=>mc[c]||(mc[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c)}));const fc={};const fade=c=>fc[c]||(fc[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c),transparent:true,opacity:.32,depthWrite:false}));
let world=new THREE.Group();scene.add(world);
function cube(m,w,h,d,x,y,z,par){const k=new THREE.Mesh(BOX,m);k.scale.set(w,h,d);k.position.set(x,y,z);(par||world).add(k);return k}
function label(text,color,size){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.font='40px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='rgba(20,30,60,.85)';g.strokeText(text,128,32);g.fillStyle=color||'#fff';g.fillText(text,128,32);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(size||2,(size||2)/4,1);return s}

// ---------- 지도
let MAP,G,ROWS,COLS,OX,OZ,walls=[],candySpots=[],cellWall={};
const cx=c=>c*C-OX+C/2,cz=r=>r*C-OZ+C/2;
const cellOf=(x,z)=>[Math.floor((z+OZ)/C),Math.floor((x+OX)/C)];
const chAt=(r,c)=>r<0||c<0||r>=ROWS||c>=COLS?'#':G[r][c];
function solidAt(x,y,z){const [r,c]=cellOf(x,z);const ch=chAt(r,c);if(ch==='#')return y<WH;if(ch==='f')return y<1;return y<0}
const walk=(r,c)=>{const ch=chAt(r,c);return ch!=='#'&&ch!=='f'};
function buildMap(i){scene.remove(world);world=new THREE.Group();scene.add(world);MAP=D.maps[i];G=MAP.grid;ROWS=G.length;COLS=G[0].length;OX=COLS*C/2;OZ=ROWS*C/2;walls=[];candySpots=[];cellWall={};
  const fl=cube(lam('#f6e4c8'),COLS*C,.2,ROWS*C,0,-.1,0);const tints=['#ffe0e8','#e0f0ff','#e8ffe0','#fff4d0','#f0e0ff'];
  for(let r=0;r<ROWS;r++){let c=0;while(c<COLS){if(G[r][c]==='#'){let e=c;while(e<COLS&&G[r][e]==='#'&&e-c<2)e++;const w=(e-c)*C;const wc=r%5===0||r===ROWS-1?'#c89ad8':'#e8b8f0';const m=cube(lam(wc),w,WH,C,cx(c)-C/2+w/2,WH/2,cz(r));const wo={x:cx(c)-C/2+w/2,y:WH,z:cz(r),w,h:WH,d:C,m,base:lam(wc),fade:fade(wc)};walls.push(wo);for(let k=c;k<e;k++)cellWall[r*100+k]=wo;wo.cap=cube(lam('#ffffff'),w,.15,C+.02,cx(c)-C/2+w/2,WH+.05,cz(r));c=e}else{if(G[r][c]==='f'){const k=cube(lam(pick(['#ffb84d','#7ac8ff','#ff8ab0','#8ad86a'])),C*.85,1,C*.85,cx(c),.5,cz(r));walls.push({x:cx(c),y:1,z:cz(r),w:C*.85,h:1,d:C*.85,m:k})}
      if(G[r][c]==='c')candySpots.push([r,c]);if(G[r][c]!=='#'&&Math.random()<.04)cube(lam(pick(tints)),C*.9,.05,C*.9,cx(c),.03,cz(r));c++}}}
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(walk(r,c)&&Math.random()<.18)candySpots.push([r,c])}

// ---------- 캐릭터
function limb(w,h,d,c,x,y,par){const p=new THREE.Group();p.position.set(x,y,0);cube(lam(c),w,h,d,0,-h/2,0,p);par.add(p);return p}
function featherMesh(){const g=new THREE.Group();const q=new THREE.Mesh(new THREE.ConeGeometry(.16,.9,6),new THREE.MeshLambertMaterial({color:new THREE.Color(save.fea?'#ff7ad8':'#fff6a0')}));q.position.y=.45;g.add(q);const s=cube(lam('#8a5a3a'),.05,.4,.05,0,-.1,0,g);return g}
function gunMesh(){const g=new THREE.Group();cube(lam('#3a8aff'),.22,.22,.6,0,0,.1,g);const b=new THREE.Mesh(SPH,new THREE.MeshLambertMaterial({color:new THREE.Color(save.bub||'#aef0ff'),transparent:true,opacity:.8}));b.scale.setScalar(.32);b.position.set(0,.18,-.05);g.add(b);return g}
function makeKid(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.scale.setScalar(.55);const legL=limb(.48,1,.5,'#3a5aa0',-.26,1,b),legR=limb(.48,1,.5,'#3a5aa0',.26,1,b);cube(lam('#ff6a5a'),1.04,1.05,.55,0,1.52,0,b);
  const armL=limb(.42,.95,.44,'#ffd8b0',-.74,2.02,b),armR=limb(.42,.95,.44,'#ffd8b0',.74,2.02,b);cube(lam('#ffd8b0'),.82,.82,.82,0,2.47,0,b);cube(lam('#4a2a1a'),.88,.3,.88,0,2.9,0,b);for(const sx of [-.18,.18])cube(lam('#111111'),.13,.15,.04,sx,2.56,.42,b);
  const hat=new THREE.Group();hat.position.y=3.05;b.add(hat);const hand=new THREE.Group();hand.position.set(0,-.95,.15);hand.scale.setScalar(1.8);armR.add(hand);scene.add(g);return {g,body:b,legL,legR,armL,armR,hat,hand}}
function makeAnimal(n){const g=new THREE.Group(),body=new THREE.Group();g.add(body);const b=new THREE.Mesh(SPH,lam(n.c));b.scale.set(.9,.85,.9);b.position.y=.45;body.add(b);const dk=n.c==='#3a4a6a';for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(dk?'#ffffff':'#222222'));e.scale.setScalar(.1);e.position.set(ex,.55,.4);body.add(e)}
  if(n.ear==='long')for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(n.c));e.scale.set(.14,.5,.14);e.position.set(ex,1.05,0);body.add(e)}if(n.ear==='round')for(const ex of [-.3,.3]){const e=new THREE.Mesh(SPH,lam(n.c));e.scale.setScalar(.25);e.position.set(ex,.85,0);body.add(e)}
  if(n.ear==='cat')for(const ex of [-.25,.25]){const e=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,4),lam(n.c));e.position.set(ex,.92,0);body.add(e)}if(n.ear==='pig'){const e=new THREE.Mesh(SPH,lam('#ff8aa8'));e.scale.set(.25,.18,.12);e.position.set(0,.45,.45);body.add(e)}
  if(n.c==='#ffd23f'||n.c==='#3a4a6a'){const e=new THREE.Mesh(new THREE.ConeGeometry(.08,.25,4),lam('#ff9a3a'));e.rotation.x=Math.PI/2;e.position.set(0,.45,.5);body.add(e)}
  const hand=new THREE.Group();hand.position.set(.45,.45,.25);body.add(hand);const nm=label(n.name,'#ffffff',1.8);nm.position.y=1.45;g.add(nm);g.scale.setScalar(1.2);scene.add(g);return {g,body,hand,nm}}
const ME=makeKid();const NPCM=D.npcs.map(makeAnimal);
function dressUp(){while(ME.hat.children.length)ME.hat.remove(ME.hat.children[0]);const h=save.hat&&D.shop.find(s=>s.id===save.hat);if(h){if(h.hat==='crown'){const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.55,.45,6),lam('#ffd23f'));c.position.y=.25;ME.hat.add(c)}else if(h.hat==='party'){const c=new THREE.Mesh(new THREE.ConeGeometry(.4,1,10),lam('#ff6ab0'));c.position.y=.5;ME.hat.add(c)}else{cube(lam(h.hat),1.4,.12,1.4,0,.05,0,ME.hat);cube(lam(h.hat),.9,.45,.9,0,.3,0,ME.hat)}}}

// ---------- 놀이 상태
let ents=[],me=null,shots=[],candies=[],gunDrop=null,state='title',paused=false,time=0,left=0,introT=0,myCandy=0,endInfo=null;
const ROLE={pr:{name:'장난꾸러기',icon:'😈',desc:'몰래 깃털을 꺼내 친구들에게 간지럼을 태워요! 탐정에게 들키지 않게 조심해요.'},de:{name:'탐정',icon:'🕵️',desc:'누가 장난꾸러기일까? 깃털을 꺼내는 친구를 찾아 비눗방울을 쏴요! 친구를 맞히면 내가 미끄러져요.'},fr:{name:'친구',icon:'🙂',desc:'사탕을 모으며 장난꾸러기를 피해요! 탐정이 쓰러지면 비눗방울 총을 주워 영웅이 될 수 있어요.'}};
function mkEnt(o){return Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,on:true,face:0,walk:0,alive:true,armed:false,gun:false,cd:0,path:[],think:0,know:false,tagT:0,armT:0,fallT:0,seen:{}},o)}
function startRound(){const mi=Math.floor(Math.random()*D.maps.length);buildMap(mi);shots.forEach(s=>scene.remove(s.m));shots=[];candies.forEach(c=>scene.remove(c.m));candies=[];if(gunDrop){scene.remove(gunDrop.m);gunDrop=null}
  me=mkEnt({me:true,name:'나',mesh:ME});ents=[me,...D.npcs.map((n,i)=>mkEnt({name:n.name,mesh:NPCM[i],n}))];
  // 역할 (안 걸릴수록 확률이 올라가요)
  const pPr=Math.min(.5,(1+save.prMiss*.6)/8),pDe=Math.min(.5,(1+save.deMiss*.6)/8);const r=Math.random();let myRole=r<pPr?'pr':r<pPr+pDe?'de':'fr';
  const others=ents.slice(1).sort(()=>Math.random()-.5);me.role=myRole;let k=0;for(const e of others){e.role='fr'}if(myRole!=='pr')others[k++].role='pr';if(myRole!=='de')others[k++].role='de';for(const e of ents){e.gun=e.role==='de';if(e.role==='pr'){e.rest=rand(9,14);e.sneak=true}}
  save.prMiss=myRole==='pr'?0:save.prMiss+1;save.deMiss=myRole==='de'?0:save.deMiss+1;
  const free=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(walk(r,c))free.push([r,c]);free.sort(()=>Math.random()-.5);ents.forEach((e,i)=>{const [r,c]=free[i%free.length];e.x=cx(c);e.z=cz(r);e.mesh.g.visible=true;e.mesh.g.rotation.set(0,0,0);e.mesh.body.rotation.set(0,0,0);setHand(e)});
  myCandy=0;left=D.round;introT=D.intro;state='intro';const R=ROLE[myRole];setT($('roleIcon'),R.icon);setT($('roleName'),'너는 '+R.name+'!');setT($('roleDesc'),R.desc);setT($('roleMap'),'🗺️ '+MAP.name);$('roleOv').hidden=false;
  for(const id of ['titleOv','endOv','pauseOv','shopOv'])$(id).hidden=true;snd(myRole==='pr'?'alert':'go');actsUI();yaw=Math.random()*TAU}
function setHand(e){const h=e.mesh.hand;while(h.children.length)h.remove(h.children[0]);if(!e.alive)return;if(e.armed)h.add(featherMesh());else if(e.gun)h.add(gunMesh())}
function tag(e,by){if(!e.alive)return;e.alive=false;e.fallT=1.5;e.armed=false;snd('pop');pop(e.x,2.4,e.z,'깔깔! 😆','#ffd23f');
  if(e.gun){e.gun=false;dropGun(e.x,e.z)}setHand(e);if(e.me){toast('😆 간지럼에 쓰러졌어요! 구경해요');$('roleTag').className='out'}
  if(by&&by.me&&by.role==='pr'){save.coins+=D.reward.tag;coinsUp()}
  for(const o of ents)if(o.alive&&!o.me&&o!==by&&los(o,by)&&Math.hypot(o.x-e.x,o.z-e.z)<14)o.know=true;checkEnd()}
function dropGun(x,z){const m=gunMesh();m.scale.setScalar(1.6);const ring=new THREE.Mesh(new THREE.RingGeometry(.6,.85,20),new THREE.MeshBasicMaterial({color:0x7ad8ff,transparent:true,opacity:.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=-.4;m.add(ring);m.position.set(x,.5,z);scene.add(m);gunDrop={x,z,m};toast('🫧 탐정이 쓰러졌어요! 비눗방울 총이 떨어졌어요');snd('alert')}
function checkEnd(){if(state!=='play')return;const pr=ents.find(e=>e.role==='pr');if(!pr.alive){end('fr');return}if(!ents.some(e=>e.alive&&e.role!=='pr'))end('pr')}
function end(win){state='end';const pr=ents.find(e=>e.role==='pr');let gain=myCandy*D.reward.candy;let title;const myWin=(win==='pr')===(me.role==='pr');
  if(myWin){gain+=me.role==='pr'?D.reward.prankster:me.hero?D.reward.hero:me.role==='de'?D.reward.detective:D.reward.win;save.wins++}save.rounds++;save.coins+=gain;coinsUp();Arcade.record&&Arcade.record('prankWins',save.wins);
  title=win==='pr'?'😈 장난꾸러기 승리!':'🎉 친구들 승리!';setT($('endTitle'),title);$('endTxt').textContent=(myWin?'이겼어요! ':'아쉬워요! ')+'🍬 '+myCandy+'개 · 🪙 +'+gain+(me.hero&&myWin?' · 🦸 영웅!':'');
  $('who').textContent='장난꾸러기는 '+pr.name+(pr.me?'(나)':'')+' 였어요 · 탐정은 '+ents.find(e=>e.role==='de').name+(ents.find(e=>e.role==='de').me?'(나)':'');snd(myWin?'win':'lose');later(1.2,()=>{$('endOv').hidden=false})}

// ---------- 보이는지
function los(a,b){if(!a||!b)return false;const d=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(d/.5);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;const [r,c]=cellOf(x,z);if(chAt(r,c)==='#')return false}return true}
function bfs(a,b){const [r0,c0]=a,[r1,c1]=b;if(!walk(r1,c1))return [];const prev=new Map(),k=(r,c)=>r*100+c;prev.set(k(r0,c0),-1);const q=[[r0,c0]];let h=0;
  while(h<q.length){const [r,c]=q[h++];if(r===r1&&c===c1)break;for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+dr,nc=c+dc,kk=k(nr,nc);if(prev.has(kk)||!walk(nr,nc))continue;prev.set(kk,k(r,c));q.push([nr,nc])}}
  if(!prev.has(k(r1,c1)))return [];const p=[];let cur=k(r1,c1);while(cur!==k(r0,c0)&&cur!==-1){p.unshift([Math.floor(cur/100),cur%100]);cur=prev.get(cur)}return p}
function goTo(e,x,z){e.path=bfs(cellOf(e.x,e.z),cellOf(x,z))}
function randCell(){for(let i=0;i<50;i++){const r=Math.floor(Math.random()*ROWS),c=Math.floor(Math.random()*COLS);if(walk(r,c))return [cx(c),cz(r)]}return [0,0]}

// ---------- 몸 움직이기
function hit(x,y,z,R){for(const [ox,oz] of [[-R,-R],[R,-R],[-R,R],[R,R]])if(solidAt(x+ox,y+.05,z+oz)||solidAt(x+ox,y+1.2,z+oz))return true;return false}
function move(e,dt,mx,mz,jump,sp){const R=.33;e.vx+=clamp(mx*sp-e.vx,-40*dt,40*dt);e.vz+=clamp(mz*sp-e.vz,-40*dt,40*dt);
  if(jump&&e.on){e.vy=D.jump;e.on=false;if(e.me)snd('jump')}e.vy-=D.gravity*dt;
  let nx=e.x+e.vx*dt;if(hit(nx,e.y,e.z,R)){nx=e.x;e.vx=0}e.x=nx;let nz=e.z+e.vz*dt;if(hit(e.x,e.y,nz,R)){nz=e.z;e.vz=0}e.z=nz;
  let ny=e.y+e.vy*dt;e.on=false;let floorY=0;for(const [ox,oz] of [[-R,-R],[R,-R],[-R,R],[R,R]]){const [r,c]=cellOf(e.x+ox,e.z+oz);if(chAt(r,c)==='f')floorY=1}if(ny<=floorY&&e.vy<=0&&e.y>=floorY-.3){ny=floorY;e.vy=0;e.on=true}else if(ny<0){ny=0;e.vy=0;e.on=true}e.y=ny;
  const v=Math.hypot(e.vx,e.vz);if(v>.4)e.face=Math.atan2(e.vx,e.vz);e.walk+=dt*v*1.8}
function follow(e,dt,sp){if(!e.path.length){move(e,dt,0,0,false,sp);return false}const [r,c]=e.path[0];const tx=cx(c),tz=cz(r);const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);if(d<.35){e.path.shift();return true}move(e,dt,dx/d,dz/d,false,sp);return true}

// ---------- 비눗방울·깃털 날리기
function fire(e,kind,dir){const m=kind==='bub'?new THREE.Mesh(SPH,new THREE.MeshLambertMaterial({color:new THREE.Color(e.me&&save.bub?save.bub:'#aef0ff'),transparent:true,opacity:.75})):featherMesh();if(kind==='bub')m.scale.setScalar(.55);else{m.rotation.x=Math.PI/2}
  const s={x:e.x+Math.sin(dir)*.6,z:e.z+Math.cos(dir)*.6,vx:Math.sin(dir)*(kind==='bub'?20:15),vz:Math.cos(dir)*(kind==='bub'?20:15),owner:e,kind,life:1.4,m};m.position.set(s.x,1.1,s.z);if(kind!=='bub')m.rotation.y=dir;scene.add(m);shots.push(s);snd(kind==='bub'?'shoot':'whoosh')}
function aimDir(e,range){let best=null,bd=.62;for(const o of ents){if(o===e||!o.alive)continue;const dx=o.x-e.x,dz=o.z-e.z,d=Math.hypot(dx,dz);if(d>range||!los(e,o))continue;let a=Math.atan2(dx,dz)-e.face;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(a<bd){bd=a;best=o}}return best?Math.atan2(best.x-e.x,best.z-e.z):e.face}
function shotHit(s,o){scene.remove(s.m);s.life=0;const e=s.owner;
  if(s.kind==='bub'){if(o.role==='pr'){tag(o,e);pop(o.x,2.8,o.z,'뽀글뽀글! 잡았다!','#7ad8ff');if(e.me)toast('🎉 장난꾸러기를 잡았어요!');return}
    // 친구를 맞히면 탐정도 미끄러져요
    tag(o,null);pop(o.x,2.8,o.z,'앗, 친구였어요!','#ff8a8a');if(e.alive){e.alive=false;e.fallT=1.5;const had=e.gun;e.gun=false;setHand(e);if(had)dropGun(e.x,e.z);if(e.me){toast('😵 친구를 맞혀서 미끄러졌어요');$('roleTag').className='out'}}checkEnd()}
  else tag(o,e)}

// ---------- 동물 친구 생각
function npc(e,dt){const sp=D.speed*.88;const pr=ents.find(o=>o.role==='pr');
  if(e.role==='pr'){e.think-=dt;e.cd-=dt;
    if(e.rest>0){e.rest-=dt;if(e.armed&&e.armT<=0){e.armed=false;setHand(e)}e.think-=dt;if(e.think<=0||!e.path.length){e.think=rand(3,6);const c=candies.length&&Math.random()<.6?pick(candies):null;if(c)goTo(e,c.x,c.z);else{const [x,z]=randCell();goTo(e,x,z)}}follow(e,dt,sp*.85);return}
    const hunters=ents.filter(o=>o.alive&&o.gun);const watched=hunters.some(h=>Math.hypot(h.x-e.x,h.z-e.z)<12&&los(h,e));const targets=ents.filter(o=>o.alive&&o!==e);if(!targets.length)return;
    if(!e.tgt||!e.tgt.alive||e.think<=0){e.think=3;e.tgt=targets.map(o=>({o,s:Math.hypot(o.x-e.x,o.z-e.z)+hunters.reduce((a,h)=>a+(h!==o&&Math.hypot(h.x-o.x,h.z-o.z)<7?12:0),0)+(o.me?5:0)})).sort((a,b)=>a.s-b.s)[0].o;goTo(e,e.tgt.x,e.tgt.z)}
    const t=e.tgt,d=Math.hypot(t.x-e.x,t.z-e.z);
    if(d<1.6&&los(e,t)&&!(watched&&e.sneak)){if(!e.armed){e.armed=true;e.armT=.35;setHand(e)}else if(e.armT<=0){tag(t,e);e.think=0;e.rest=rand(5,9);e.sneak=Math.random()<.75;later(1.6,()=>{if(e.alive){e.armed=false;setHand(e)}})}e.armT-=dt;e.face=Math.atan2(t.x-e.x,t.z-e.z);move(e,dt,0,0,false,sp);return}
    if(d<7&&d>2.5&&e.cd<=0&&!watched&&los(e,t)&&Math.random()<dt*.35){e.cd=6;e.rest=rand(3,6);e.armed=true;e.armT=1.6;setHand(e);e.face=Math.atan2(t.x-e.x,t.z-e.z);later(.35,()=>{if(e.alive&&state==='play'){fire(e,'fea',Math.atan2(t.x-e.x,t.z-e.z)+rand(-.12,.12));later(1.2,()=>{if(e.alive){e.armed=false;setHand(e)}})}});}
    if(!e.path.length||Math.random()<dt*.6)goTo(e,t.x,t.z);follow(e,dt,sp*(d<5?1.05:1));return}
  if(e.gun){e.cd-=dt;if(!e.know&&pr.alive&&pr.armed&&los(e,pr)&&Math.hypot(pr.x-e.x,pr.z-e.z)<14)e.know=true;
    if(e.know&&pr.alive){const d=Math.hypot(pr.x-e.x,pr.z-e.z);if(d<10&&los(e,pr)){e.face=Math.atan2(pr.x-e.x,pr.z-e.z);move(e,dt,0,0,false,sp);if(e.cd<=0){e.cd=2.4;const err=Math.random()<.62?0:rand(.25,.5)*(Math.random()<.5?-1:1);fire(e,'bub',e.face+err)}return}if(!e.path.length||Math.random()<dt)goTo(e,pr.x,pr.z);follow(e,dt,sp);return}
    if(!e.path.length){const [x,z]=randCell();goTo(e,x,z)}follow(e,dt,sp*.8);return}
  // 친구
  if(gunDrop&&Math.hypot(gunDrop.x-e.x,gunDrop.z-e.z)<12&&los(e,{x:gunDrop.x,z:gunDrop.z})&&(e.wantGun??(e.wantGun=Math.random()<.5))){goTo(e,gunDrop.x,gunDrop.z);follow(e,dt,sp);return}
  const danger=pr.alive&&(pr.armed||e.know)&&los(e,pr)&&Math.hypot(pr.x-e.x,pr.z-e.z)<10;if(pr.armed&&los(e,pr)&&Math.hypot(pr.x-e.x,pr.z-e.z)<14)e.know=true;
  if(danger){e.flee=(e.flee||0)-dt;if(e.flee<=0||!e.path.length){e.flee=1.2;let best=null,bd=-1;for(let i=0;i<14;i++){const [x,z]=randCell();const s=Math.hypot(x-pr.x,z-pr.z)-Math.hypot(x-e.x,z-e.z)*.3;if(s>bd){bd=s;best=[x,z]}}goTo(e,best[0],best[1])}follow(e,dt,sp*1.05);return}
  e.think-=dt;if(e.think<=0||!e.path.length){e.think=rand(3,6);const c=candies.length&&Math.random()<.7?pick(candies):null;if(c)goTo(e,c.x,c.z);else{const [x,z]=randCell();goTo(e,x,z)}}follow(e,dt,sp*.85)}

// ---------- 입력
const keys={},joy={x:0,y:0};let yaw=0,pitch=.98,dist=12,jumpQ=false;
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){setPause(!paused);return}keys[e.code]=true;if(e.repeat)return;if(e.code==='Space'){e.preventDefault();jumpQ=true}if(e.code==='KeyQ')act('equip');if(e.code==='KeyE')act(me&&me.role==='pr'?'tag':'shoot');if(e.code==='KeyF')act('throw')});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jo={x:0,y:0},drag=null,specI=0;
function joyMove(e){let x=e.clientX-jo.x,y=e.clientY-jo.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(paused||state==='title')return;if(me&&!me.alive&&state==='play'){specI++;return}if(e.pointerType==='touch'&&jid===null&&e.clientX<innerWidth*.5){jid=e.pointerId;jo={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');cv.setPointerCapture(e.pointerId);joyMove(e);return}if(drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid){joyMove(e);return}if(!drag||drag.id!==e.pointerId)return;const k=e.pointerType==='touch'?.009:.006;yaw-=(e.clientX-drag.x)*k;pitch=clamp(pitch+(e.clientY-drag.y)*k*.7,.5,1.4);drag.x=e.clientX;drag.y=e.clientY});
const pEnd=e=>{if(e.pointerId===jid){joyEnd();return}if(drag&&drag.id===e.pointerId)drag=null};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
cv.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist+e.deltaY*.01,5,22)},{passive:false});
$('zIn').onclick=()=>{snd('click');dist=clamp(dist-2.5,5,22)};$('zOut').onclick=()=>{snd('click');dist=clamp(dist+2.5,5,22)};
const tj=$('tJump');tj.addEventListener('pointerdown',e=>{e.preventDefault();jumpQ=true});
for(const [id,a] of [['bEquip','equip'],['bTag','tag'],['bThrow','throw'],['bShoot','shoot']]){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();b.classList.add('on');act(a)});for(const ev of ['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>b.classList.remove('on'))}
function act(a){if(state!=='play'||paused||!me||!me.alive)return;
  if(a==='equip'&&me.role==='pr'){me.armed=!me.armed;setHand(me);snd('click');actsUI();if(me.armed)for(const o of ents)if(o!==me&&o.alive&&los(o,me)&&Math.hypot(o.x-me.x,o.z-me.z)<14)o.know=true;return}
  if(a==='tag'&&me.role==='pr'&&me.armed&&me.cd<=0){let best=null,bd=2;for(const o of ents){if(o===me||!o.alive)continue;const d=Math.hypot(o.x-me.x,o.z-me.z);if(d<bd&&los(me,o)){bd=d;best=o}}me.cd=.5;me.swing=.3;if(best){me.face=Math.atan2(best.x-me.x,best.z-me.z);tag(best,me)}else snd('whoosh');return}
  if(a==='throw'&&me.role==='pr'&&me.armed&&me.cd<=0){me.cd=3.5;fire(me,'fea',aimDir(me,14));toast('🪶 휙!');return}
  if(a==='shoot'&&me.gun&&me.cd<=0){me.cd=2.2;fire(me,'bub',aimDir(me,18));return}}
function actsUI(){const r=me&&me.alive&&state!=='end'?me.role:null;$('bEquip').hidden=r!=='pr';$('bTag').hidden=!(r==='pr'&&me.armed);$('bThrow').hidden=!(r==='pr'&&me.armed);$('bShoot').hidden=!(me&&me.alive&&me.gun);$('bEquip').innerHTML=me&&me.armed?'🪶<br>넣기':'🪶<br>꺼내기'}

// ---------- 갱신
const timers=[];function later(t,fn){timers.push({t,fn})}
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
const pops=[];function pop(x,y,z,t,c){const s=label(t,c,3);s.position.set(x,y,z);scene.add(s);pops.push({s,life:1.2})}
function coinsUp(){setT($('coins'),save.coins);store()}
function update(dt){for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].fn;timers.splice(i,1);f()}}
  for(const p of pops){p.life-=dt;p.s.position.y+=dt;if(p.life<=0)scene.remove(p.s)}for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
  if(state==='intro'){introT-=dt;if(introT<=0){state='play';$('roleOv').hidden=true;toast(me.role==='pr'?'😈 몰래몰래!':me.role==='de'?'🕵️ 장난꾸러기를 찾아요!':'🍬 사탕을 모아요!')}return}
  if(state!=='play'&&state!=='end')return;
  if(state==='play'){left-=dt;if(left<=0){left=0;end('fr');return}}
  // 나
  if(me.alive&&state==='play'){const fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx;let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;if(keys.ArrowLeft)yaw+=1.8*dt;if(keys.ArrowRight)yaw-=1.8*dt;
    let mx=fx*f+rx*s,mz=fz*f+rz*s;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}if(window.__auto){const r=window.__auto(me,dt);mx=r[0];mz=r[1]}move(me,dt,mx,mz,jumpQ,D.speed);me.cd-=dt}jumpQ=false;
  for(const e of ents)if(!e.me&&e.alive&&state==='play')npc(e,dt);
  // 총 줍기
  if(gunDrop)for(const e of ents){if(!e.alive||e.role==='pr'||e.gun)continue;if(Math.hypot(gunDrop.x-e.x,gunDrop.z-e.z)<.9){e.gun=true;e.hero=true;e.know=e.know||false;scene.remove(gunDrop.m);gunDrop=null;setHand(e);toast(e.me?'🦸 비눗방울 총을 주웠어요! 영웅이 되어 장난꾸러기를 잡아요':'🦸 '+e.name+'이(가) 비눗방울 총을 주웠어요!');snd('power');if(e.me){$('roleTag').className='de';actsUI()}break}}
  // 날아가는 것
  for(const s of shots){if(s.life<=0)continue;s.life-=dt;const n=3;for(let k=0;k<n&&s.life>0;k++){s.x+=s.vx*dt/n;s.z+=s.vz*dt/n;const [r,c]=cellOf(s.x,s.z);if(chAt(r,c)==='#'){s.life=0;break}for(const o of ents){if(o===s.owner||!o.alive)continue;if(Math.hypot(o.x-s.x,o.z-s.z)<.6){shotHit(s,o);break}}}s.m.position.set(s.x,1.1,s.z);if(s.life<=0)scene.remove(s.m)}shots=shots.filter(s=>s.life>0);
  // 사탕
  if(state==='play'&&candies.length<12&&Math.random()<dt*1.5&&candySpots.length){const [r,c]=pick(candySpots);const x=cx(c)+rand(-.5,.5),z=cz(r)+rand(-.5,.5);const m=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.18,10),lam(pick(['#ff8ab0','#ffd23f','#8ad8ff','#a8ff8a'])));m.rotation.z=Math.PI/2;m.position.set(x,.45,z);scene.add(m);candies.push({x,z,m})}
  for(let i=candies.length-1;i>=0;i--){const c=candies[i];c.m.rotation.y+=dt*3;for(const e of ents){if(!e.alive||e.role==='pr')continue;if(Math.hypot(e.x-c.x,e.z-c.z)<.8){scene.remove(c.m);candies.splice(i,1);if(e.me){myCandy++;snd('coin')}break}}}
  // 모양
  for(const e of ents){const m=e.mesh;if(!e.alive){if(e.fallT>0){e.fallT-=dt;m.body.rotation.x=Math.min(1.5,m.body.rotation.x+dt*5);if(e.fallT<=0)m.g.visible=false}continue}
    m.g.position.set(e.x,e.y,e.z);let d=e.face-m.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));m.g.rotation.y+=d*Math.min(1,dt*12);
    if(e.me){const w=e.on?Math.sin(e.walk):0;ME.legL.rotation.x=w*.8;ME.legR.rotation.x=-w*.8;ME.armL.rotation.x=e.on?-w*.7:-2.4;ME.armR.rotation.x=(e.armed||e.gun)?-1.4+(e.swing>0?Math.sin(e.swing*20):0):e.on?w*.7:-2.4;if(e.swing>0)e.swing-=dt}
    else m.body.position.y=Math.abs(Math.sin(e.walk*1.4))*.15}
  if(state==='play')hud()}
function hud(){const m=Math.max(0,Math.ceil(left));setT($('time'),Math.floor(m/60)+':'+String(m%60).padStart(2,'0'));setT($('candy'),myCandy);setT($('alive'),ents.filter(e=>e.alive).length);
  const R=me.alive?(me.hero?{name:'영웅',icon:'🦸'}:ROLE[me.role]):{name:'구경 중 (화면을 누르면 다른 친구)',icon:'👻'};setT($('roleTag'),R.icon+' '+R.name);$('roleTag').className=!me.alive?'out':me.gun?'de':me.role;actsUI()}

// ---------- 카메라: 벽에 가리면 당겨요
function camHit(from,to){const dx=to.x-from.x,dy=to.y-from.y,dz=to.z-from.z,L=Math.hypot(dx,dy,dz);let best=L;const n=Math.ceil(L/.25);for(let i=1;i<=n;i++){const t=i/n*L;const x=from.x+dx/L*t,y=from.y+dy/L*t,z=from.z+dz/L*t;if(solidAt(x,y,z)){best=t;break}}return best}
let camD=10;const CAM=Arcade.cam3d({mode:'xray',objects:()=>[world],player:ME.g});
function updateCamera(dt){let p;if(state==='title'||!me)p={x:0,y:0,z:0};else if(me.alive)p=me;else{const al=ents.filter(e=>e.alive);p=al.length?al[specI%al.length]:me}
  if(state==='title')yaw+=dt*.12;const cp=Math.cos(pitch),want=state==='title'?28:dist;const tgt={x:p.x,y:p.y+1.2,z:p.z};const cam={x:tgt.x-Math.sin(yaw)*cp*want,y:tgt.y+Math.sin(pitch)*want,z:tgt.z-Math.cos(yaw)*cp*want};
  const d=want;camD+=(d-camD)*Math.min(1,dt*6);
  camera.position.set(tgt.x-Math.sin(yaw)*cp*camD,tgt.y+Math.sin(pitch)*camD,tgt.z-Math.cos(yaw)*cp*camD);camera.lookAt(tgt.x,tgt.y,tgt.z);if(state!=='title'&&me&&me.alive)CAM.fix(camera,tgt.x,tgt.y,tgt.z);else CAM.xray(false);
  // 나와 카메라 사이를 가리는 벽만 투명하게 (카메라는 당기지 않아요)
  const faded=new Set();if(state!=='title')for(const oy of [1.3,.3]){const ax=p.x,ay=p.y+oy,az=p.z,bx=camera.position.x,by=camera.position.y,bz=camera.position.z,L=Math.hypot(bx-ax,by-ay,bz-az);for(let t=.25;t<L;t+=.25){const y=ay+(by-ay)*t/L;if(y>WH+.2)break;const [r,c]=cellOf(ax+(bx-ax)*t/L,az+(bz-az)*t/L);const w=cellWall[r*100+c];if(w)faded.add(w)}}
  for(const w of walls){if(!w.fade)continue;const f=faded.has(w),m=f?w.fade:w.base;if(w.m.material!==m){w.m.material=m;if(w.cap)w.cap.material=f?fade('#ffffff'):lam('#ffffff')}}}

// ---------- 상점·흐름
function openShop(){const box=$('shopList');box.innerHTML='';setT($('shopCoins'),'가진 금화 🪙 '+save.coins);for(const it of D.shop){const r=document.createElement('div');r.className='shopRow';r.innerHTML='<div class="nm"><b></b></div><button></button>';r.querySelector('b').textContent=it.name;const bt=r.querySelector('button');const slot=it.hat?'hat':it.bub?'bub':'fea',val=it.hat?it.id:it.bub||it.fea;
  if(!save.own[it.id]){bt.textContent='🪙'+it.price;bt.disabled=save.coins<it.price;bt.onclick=()=>{save.coins-=it.price;save.own[it.id]=1;save[slot]=val;snd('coin');coinsUp();dressUp();openShop()}}else{const on=save[slot]===val;bt.textContent=on?'쓰는 중':'쓰기';bt.className=on?'on':'';bt.onclick=()=>{save[slot]=on?'':val;store();dressUp();openShop()}}box.appendChild(r)}$('shopOv').hidden=false}
function setPause(on){if(state!=='play')on=false;paused=on;$('pauseOv').hidden=!on;if(on){joyEnd();for(const k in keys)keys[k]=false}}
function toTitle(){state='title';paused=false;for(const id of ['pauseOv','endOv','shopOv','roleOv'])$(id).hidden=true;$('titleOv').hidden=false;setT($('roleTag'),'');const pp=Math.round(Math.min(.5,(1+save.prMiss*.6)/8)*100),pd=Math.round(Math.min(.5,(1+save.deMiss*.6)/8)*100);setT($('tRec'),'다음 판 확률 😈 '+pp+'% · 🕵️ '+pd+'%'+(save.rounds?' · 이긴 판 '+save.wins+'/'+save.rounds:''));actsUI()}
$('startBtn').onclick=()=>{snd('click');startRound()};$('againBtn').onclick=()=>{snd('click');startRound()};$('shopBtn').onclick=$('endShop').onclick=()=>{snd('click');openShop()};$('shopClose').onclick=()=>{$('shopOv').hidden=true};
$('pauseBtn').onclick=()=>{snd('click');setPause(!paused)};$('resumeBtn').onclick=()=>setPause(false);$('quitBtn').onclick=$('endQuit').onclick=()=>{snd('click');toTitle()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;if(!paused){time+=dt;update(dt)}updateCamera(dt);renderer.render(scene,camera);requestAnimationFrame(frame)}
buildMap(0);dressUp();toTitle();coinsUp();requestAnimationFrame(frame);
window.__pm={startRound,get ents(){return ents},get me(){return me},get state(){return state},act,save,get left(){return left}};
});
