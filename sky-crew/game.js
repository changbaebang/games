/* 비행선 장난꾸러기 — 구름 비행선 속에 숨은 장난꾸러기를 찾아요!
   선원은 미션을 하고 회의에서 투표하고, 장난꾸러기는 몰래 친구를 꽁꽁 얼려요. 설정은 data.json. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const W=()=>innerWidth,H=()=>innerHeight,$=id=>document.getElementById(id),TAU=Math.PI*2;
const MOBILE=matchMedia('(pointer:coarse)').matches,SAVE='skyCrew.save';
const setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const save=Object.assign({coins:0,own:{},hat:'',me:'rab',imps:1,games:0,wins:0,impMiss:0},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(_){return {}}})());
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(_){}};
const C=D.cell,WH=D.wallH,RU=D.rules,V=D.vision;
const hasB=w=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0};
const JO={이가:['이','가'],을를:['을','를'],은는:['은','는'],이랑:['이랑','랑'],이야:['이야','야']};const jo=(w,k)=>w+(hasB(w)?JO[k][0]:JO[k][1]);
const fmt=(s,v)=>s.replace(/\{(\w+)(?:\|(\S+?))?\}/g,(_,k,j)=>v[k]==null?'':j?jo(String(v[k]),j):v[k]);

// ---------- three.js
const renderer=new THREE.WebGLRenderer({antialias:!MOBILE||devicePixelRatio<2});renderer.setPixelRatio(Math.min(devicePixelRatio,MOBILE?1.5:2));renderer.setSize(W(),H());$('game').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#1a2340');const camera=new THREE.PerspectiveCamera(55,W()/H(),.1,300);
scene.add(new THREE.HemisphereLight(0xffffff,0x8090b0,1));const sun=new THREE.DirectionalLight(0xffffff,.4);sun.position.set(8,30,12);scene.add(sun);
function fit(){camera.aspect=W()/H();camera.fov=camera.aspect<1?70:55;camera.updateProjectionMatrix();renderer.setSize(W(),H())}addEventListener('resize',fit);fit();
const BOX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(.5,12,8),mc={};const lam=c=>mc[c]||(mc[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c)}));
const fc={};const fade=c=>fc[c]||(fc[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c),transparent:true,opacity:.25,depthWrite:false}));
const GHOST=new THREE.MeshLambertMaterial({color:new THREE.Color('#dff0ff'),transparent:true,opacity:.4,depthWrite:false});
const ICE=new THREE.MeshLambertMaterial({color:new THREE.Color('#aee8ff'),transparent:true,opacity:.55});
function cube(m,w,h,d,x,y,z,par){const k=new THREE.Mesh(BOX,m);k.scale.set(w,h,d);k.position.set(x,y,z);(par||scene).add(k);return k}
function label(text,color,size){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.font='40px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='rgba(15,20,45,.9)';g.strokeText(text,128,32);g.fillStyle=color||'#fff';g.fillText(text,128,32);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(size||2,(size||2)/4,1);return s}

// ---------- 지도
const G=D.grid.map(r=>r.split(''));const ROWS=G.length,COLS=G[0].length,OX=COLS*C/2,OZ=ROWS*C/2;
const cx=c=>c*C-OX+C/2,cz=r=>r*C-OZ+C/2;const cellOf=(x,z)=>[Math.floor((z+OZ)/C),Math.floor((x+OX)/C)];
const chAt=(r,c)=>r<0||c<0||r>=ROWS||c>=COLS?'#':G[r][c];const dk=(r,c)=>r*100+c;
const closed=new Set();
function solidCell(r,c,ghost){if(ghost)return r<=0||c<=0||r>=ROWS-1||c>=COLS-1;const k=chAt(r,c);if(k==='#'||k==='E'||k==='f')return true;return k==='D'&&closed.has(dk(r,c))}
const walkC=(r,c,ghost)=>!solidCell(r,c,ghost);
function roomOf(x,z){const [r,c]=cellOf(x,z);for(const m of D.rooms)if(r>=m.r0&&r<=m.r1&&c>=m.c0&&c<=m.c1)return m;return null}
const roomName=(x,z)=>{const m=roomOf(x,z);return m?m.name:'복도'};
const cellWall={},walls=[],doorMesh={},stMesh={},ventPos={};let tableX=0,tableZ=0;
{const tints={A1:'#ffe9c8',B1:'#fff4dc',C1:'#dfeeff',A2:'#fff0b8',B2:'#d8f4d0',C2:'#e8f6ff',A3:'#efe0d0',B3:'#f0e8d8',C3:'#e6e0ff'};
  cube(lam('#c8cfe0'),COLS*C,.2,ROWS*C,0,-.1,0);
  for(const m of D.rooms){const w=(m.c1-m.c0+1)*C,d=(m.r1-m.r0+1)*C;cube(lam(tints[m.id]||'#ffffff'),w,.06,d,cx(m.c0)-C/2+w/2,.02,cz(m.r0)-C/2+d/2);const l=label(m.name,'#ffffff',3.4);l.position.set(cx(m.c0)-C/2+w/2,WH+.8,cz(m.r0)+.2);scene.add(l)}
  for(let r=0;r<ROWS;r++){let c=0;while(c<COLS){if(G[r][c]==='#'){let e=c;while(e<COLS&&G[r][e]==='#'&&e-c<2)e++;const w=(e-c)*C,x=cx(c)-C/2+w/2,z=cz(r);const wc=(r+c)%2?'#9aa8c8':'#a8b4d2';const m=cube(lam(wc),w,WH,C,x,WH/2,z);const cap=cube(lam('#e8eef8'),w,.12,C+.02,x,WH+.06,z);const wo={x,z,w,d:C,m,cap,base:lam(wc),fade:fade(wc)};walls.push(wo);for(let k=c;k<e;k++)cellWall[r*100+k]=wo;c=e;continue}
    const k=G[r][c];if(k==='f'){const m=cube(lam(pick(['#c8945a','#8ab0d8','#d88a9a'])),C*.8,1,C*.8,cx(c),.5,cz(r));walls.push({x:cx(c),z:cz(r),w:C,d:C,m,low:1})}
    if(k==='D'){const m=cube(lam('#ff9a5a'),C,WH,C*.9,cx(c),WH/2,cz(r));m.visible=false;doorMesh[dk(r,c)]=m;cube(lam('#ffd0a8'),C,.04,C,cx(c),.04,cz(r))}
    if(k==='E'){tableX+=cx(c)/4;tableZ+=cz(r)/4}c++}}
  const t=new THREE.Mesh(new THREE.CylinderGeometry(C*.95,C*.95,.9,20),lam('#8ad0ff'));t.position.set(tableX,.45,tableZ);scene.add(t);const bt=new THREE.Mesh(SPH,lam('#ff3a4a'));bt.scale.set(.8,.5,.8);bt.position.set(tableX,1,tableZ);scene.add(bt);
  for(const v of D.vents){const x=cx(v.cell[1]),z=cz(v.cell[0]);ventPos[v.id]={x,z,v};cube(lam('#5a6478'),1.3,.08,1.3,x,.05,z);for(let i=-1;i<=1;i++)cube(lam('#30384a'),1.1,.1,.12,x,.07,z+i*.35)}
  for(const s of D.stations){const x=cx(s.cell[1]),z=cz(s.cell[0]);cube(lam('#6a7a9a'),1.2,.08,1.2,x,.05,z);const ring=new THREE.Mesh(new THREE.RingGeometry(.75,.95,20),new THREE.MeshBasicMaterial({color:0xffe040,transparent:true,opacity:.9,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.1,z);ring.visible=false;scene.add(ring);
    const icon=label({wires:'🔌',card:'💳',trash:'🗑️',numbers:'🔢',download:'💾',fuel:'⛽',align:'🔭',scan:'🩺'}[s.game]||'⭐','#fff',1.8);icon.position.set(x,1.5,z);scene.add(icon);stMesh[s.id]={x,z,ring,icon,s}}}
const fixPos=k=>{const c=k==='lights'?D.fix.lights:D.fix.crit[k];return {x:cx(c[1]),z:cz(c[0])}};
const fixMesh=[];for(const k of ['lights',0,1]){const p=fixPos(k);const m=cube(lam('#ff4a5a'),1.2,1.1,1.2,p.x,.55,p.z);m.visible=false;fixMesh.push({k,m})}
const holdRing=new THREE.Mesh(new THREE.RingGeometry(.6,.85,20),new THREE.MeshBasicMaterial({color:0x7aff9a,transparent:true,opacity:.8,side:THREE.DoubleSide}));holdRing.rotation.x=-Math.PI/2;holdRing.visible=false;scene.add(holdRing);
function setDoors(room,on){for(const [r,c] of room.doors){const k=dk(r,c);if(on)closed.add(k);else closed.delete(k);doorMesh[k].visible=on;
  if(on)for(const e of ents){const [er,ec]=cellOf(e.x,e.z);if(er===r&&ec===c&&e.alive){for(const [dr,dc] of [[0,1],[0,-1],[1,0],[-1,0]])if(walkC(r+dr,c+dc)){e.x=cx(c+dc);e.z=cz(r+dr);break}}}}}

// ---------- 동물
function makeAnimal(a,isMe){const g=new THREE.Group(),body=new THREE.Group();g.add(body);const b=new THREE.Mesh(SPH,lam(a.c));b.scale.set(.9,.85,.9);b.position.y=.45;body.add(b);const dk2=a.c==='#3a4a6a';
  for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(dk2?'#ffffff':'#222222'));e.scale.setScalar(.1);e.position.set(ex,.55,.4);body.add(e)}
  if(a.ear==='long')for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(a.c));e.scale.set(.14,.5,.14);e.position.set(ex,1.05,0);body.add(e)}
  if(a.ear==='round')for(const ex of [-.3,.3]){const e=new THREE.Mesh(SPH,lam(a.id==='panda'?'#222222':a.c));e.scale.setScalar(.25);e.position.set(ex,.85,0);body.add(e)}
  if(a.ear==='cat')for(const ex of [-.25,.25]){const e=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,4),lam(a.c));e.position.set(ex,.92,0);body.add(e)}
  if(a.ear==='pig'){const e=new THREE.Mesh(SPH,lam('#ff8aa8'));e.scale.set(.25,.18,.12);e.position.set(0,.45,.45);body.add(e)}
  if(a.id==='chick'||a.id==='owl'){const e=new THREE.Mesh(new THREE.ConeGeometry(.08,.25,4),lam('#ff9a3a'));e.rotation.x=Math.PI/2;e.position.set(0,.45,.5);body.add(e)}
  const pack=cube(lam('#7a8aa8'),.5,.45,.25,0,.5,-.45,body);const hat=new THREE.Group();hat.position.y=1;body.add(hat);
  const nm=label(isMe?'나':a.name,isMe?'#ffe066':'#ffffff',1.9);nm.position.y=1.55;g.add(nm);g.scale.setScalar(1.15);scene.add(g);return {g,body,nm,hat,mats:[]}}
function ghostify(m){m.body.traverse(o=>{if(o.material&&o!==m.body){o.material=GHOST}})}
function dressHat(m){while(m.hat.children.length)m.hat.remove(m.hat.children[0]);const h=save.hat&&D.shop.find(s=>s.id===save.hat);if(!h)return;
  if(h.hat==='crown'){const c=new THREE.Mesh(new THREE.CylinderGeometry(.32,.36,.3,6),lam('#ffd23f'));c.position.y=.15;m.hat.add(c)}else if(h.hat==='party'){const c=new THREE.Mesh(new THREE.ConeGeometry(.28,.7,10),lam('#ff6ab0'));c.position.y=.35;m.hat.add(c)}
  else if(h.hat==='leaf'){const c=new THREE.Mesh(SPH,lam('#5ad86a'));c.scale.set(.35,.12,.2);c.position.set(.12,.2,0);c.rotation.z=.5;m.hat.add(c);cube(lam('#3a8a3a'),.05,.25,.05,0,.1,0,m.hat)}
  else{cube(lam(h.hat),.9,.08,.9,0,0,0,m.hat);cube(lam(h.hat),.55,.3,.55,0,.18,0,m.hat)}}

// ---------- 놀이 상태
let ents=[],me=null,bodies=[],state='title',paused=false,time=0,sabo=null,saboCd=0,meetN=0,task=null,mapMode='',endInfo=null;
const timers=[];function later(t,fn){timers.push({t,fn})}
const ST=id=>D.stations.find(s=>s.id===id);
function mkEnt(i,a,isMe){return {i,a,name:a.name,me:isMe,imp:false,alive:true,x:0,z:0,vx:0,vz:0,face:0,walk:0,mesh:makeAnimal(a,isMe),tasks:[],path:[],mode:'task',timer:0,cd:RU.firstCd,inVent:null,btn:RU.meetings,hold:null,
  mem:{seen:{},sus:{},clear:{},known:null,knownRoom:'',vent:null,pairs:{},pair:null},dest:null,fix:null}}
function giveTasks(e){const st=shuffle(D.stations).slice(0,RU.tasksPer);e.tasks=st.map(s=>({st:s.id,done:false}))}
function startGame(){for(const e of ents)scene.remove(e.mesh.g);for(const b of bodies)scene.remove(b.m);bodies=[];closed.clear();for(const k in doorMesh)doorMesh[k].visible=false;
  const mine=D.animals.find(a=>a.id===save.me)||D.animals[0];const others=shuffle(D.animals.filter(a=>a!==mine)).slice(0,7);
  me=mkEnt(0,mine,true);ents=[me,...others.map((a,i)=>mkEnt(i+1,a,false))];dressHat(me.mesh);
  const nImp=save.imps===2?2:1;const pMe=Math.min(.45,(1+save.impMiss*.5)/8*nImp);let imps=[];if(Math.random()<pMe)imps.push(me);for(const e of shuffle(ents.slice(1)))if(imps.length<nImp)imps.push(e);for(const e of imps)e.imp=true;
  save.impMiss=me.imp?0:save.impMiss+1;store();
  for(const e of ents){giveTasks(e);e.cd=RU.firstCd}
  sabo=null;saboCd=RU.saboCd*.5;meetN=0;task=null;$('taskOv').hidden=true;$('mapOv').hidden=true;$('ventUI').hidden=true;
  toTable();for(const id of ['titleOv','endOv','pauseOv','shopOv'])$(id).hidden=true;
  state='intro';$('shhOv').hidden=false;snd('alert');
  later(1.4,()=>{$('shhOv').hidden=true;showRole()})}
function showRole(){const rn=$('roleName');rn.className=me.imp?'imp':'crew';rn.textContent=me.imp?'장난꾸러기':'선원';
  $('roleDesc').textContent=me.imp?'몰래 친구들을 꽁꽁 얼려요! 들키지 않게 가짜 미션도 하는 척해요.':(save.imps===2?'장난꾸러기가 2명':'장난꾸러기가 1명')+' 숨어 있어요. 미션을 끝내고 장난꾸러기를 찾아요!';
  const box=$('roleTeam');box.innerHTML='';for(const e of (me.imp?ents.filter(o=>o.imp):ents))box.appendChild(mini(e,me.imp));$('roleOv').hidden=false;snd(me.imp?'bad':'level');
  later(2.8,()=>{$('roleOv').hidden=true;state='play';toast(me.imp?'❄️ 몰래몰래!':'✋ 미션을 시작해요!');taskUI()})}
function mini(e,red){const d=document.createElement('div');d.className='mini';const b=document.createElement('b');b.textContent=e.a.e;b.style.background=red&&e.imp?'#e8384a':'#3a4a7a';const s=document.createElement('span');s.textContent=e.me?'나':e.name;d.append(b,s);return d}
function toTable(){ents.forEach((e,i)=>{const a=i/ents.length*TAU;e.x=tableX+Math.sin(a)*3.4;e.z=tableZ+Math.cos(a)*3.4;e.vx=e.vz=0;e.path=[];e.inVent=null;e.hold=null;e.fix=null;e.mode='task';e.timer=rand(0,2);e.dest=null;e.mesh.g.visible=true})}

// ---------- 보이는지
function losP(ax,az,bx,bz){const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.5);for(let i=1;i<n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;const [r,c]=cellOf(x,z);const k=chAt(r,c);if(k==='#'||(k==='D'&&closed.has(dk(r,c))))return false}return true}
const visR=e=>!e.alive?99:e.imp?V.imp:(sabo&&sabo.type==='lights'?V.dark:V.crew);
function sees(a,x,z){return Math.hypot(x-a.x,z-a.z)<=visR(a)&&losP(a.x,a.z,x,z)}
const seesE=(a,b)=>b.alive&&!b.inVent&&sees(a,b.x,b.z);
function bfs(e,tx,tz){const gh=!e.alive;const [r0,c0]=cellOf(e.x,e.z),[r1,c1]=cellOf(tx,tz);if(!walkC(r1,c1,gh))return [];const prev=new Map(),k=(r,c)=>r*100+c;prev.set(k(r0,c0),-1);const q=[[r0,c0]];let h=0;
  while(h<q.length){const [r,c]=q[h++];if(r===r1&&c===c1)break;for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+dr,nc=c+dc,kk=k(nr,nc);if(prev.has(kk)||!walkC(nr,nc,gh))continue;prev.set(kk,k(r,c));q.push([nr,nc])}}
  if(!prev.has(k(r1,c1)))return null;const p=[];let cur=k(r1,c1);while(cur!==k(r0,c0)&&cur!==-1){p.unshift([Math.floor(cur/100),cur%100]);cur=prev.get(cur)}p.push([tx,tz,1]);return p}
function goTo(e,x,z){const p=bfs(e,x,z);e.path=p||[];e.dest={x,z};return !!p}

// ---------- 움직이기
function hit(e,x,z){const R=.38,gh=!e.alive;for(const [ox,oz] of [[-R,-R],[R,-R],[-R,R],[R,R]]){const [r,c]=cellOf(x+ox,z+oz);if(solidCell(r,c,gh))return true}return false}
function move(e,dt,mx,mz,sp){e.vx+=clamp(mx*sp-e.vx,-50*dt,50*dt);e.vz+=clamp(mz*sp-e.vz,-50*dt,50*dt);let nx=e.x+e.vx*dt;if(hit(e,nx,e.z)){nx=e.x;e.vx=0}e.x=nx;let nz=e.z+e.vz*dt;if(hit(e,e.x,nz)){nz=e.z;e.vz=0}e.z=nz;
  const v=Math.hypot(e.vx,e.vz);if(v>.3)e.face=Math.atan2(e.vx,e.vz);e.walk+=dt*v*2}
function follow(e,dt,sp){if(!e.path.length){move(e,dt,0,0,sp);return false}const p=e.path[0];const tx=p[2]?p[0]:cx(p[1]),tz=p[2]?p[1]:cz(p[0]);const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);
  if(d<(p[2]?.3:.45)){e.path.shift();return e.path.length>0}if(!p[2]&&solidCell(p[0],p[1],!e.alive)){e.path=[];move(e,dt,0,0,sp);return false}move(e,dt,dx/d,dz/d,sp);if(Math.hypot(e.vx,e.vz)<.2){e.stuck=(e.stuck||0)+dt;if(e.stuck>1.5&&e.dest){e.stuck=0;goTo(e,e.dest.x,e.dest.z)}}else e.stuck=0;return true}

// ---------- 얼리기·신고·환풍구
function freeze(k,v){if(!v.alive||!k.alive||state!=='play')return;v.alive=false;v.hold=null;k.x=v.x;k.z=v.z;k.cd=RU.killCd;snd('pop');
  const m=new THREE.Group();const ice=cube(ICE,1.3,1.3,1.3,0,.65,0,m);const em=label(v.a.e,'#fff',2.4);em.scale.set(1.3,1.3,1);em.position.y=.7;m.add(em);m.position.set(v.x,0,v.z);scene.add(m);
  const room=roomName(v.x,v.z);bodies.push({id:v.i,x:v.x,z:v.z,m,room,t:time,found:false});
  // 본 친구는 기억해요
  for(const n of ents){if(n===k||n===v||!n.alive||n.imp)continue;if(sees(n,k.x,k.z)){n.mem.known=k.i;n.mem.knownRoom=room;n.mem.knownV=v.i}
    for(const o of ents){const s=n.mem.seen[o.i];if(o!==k&&s&&time-s.t<2.5&&Math.hypot(s.x-v.x,s.z-v.z)>10)n.mem.clear[o.i]=1;const pr=n.mem.pairs[v.i+'-'+o.i];if(o!==n&&o!==v&&pr&&time-pr.t<20){n.mem.sus[o.i]=(n.mem.sus[o.i]||0)+28;n.mem.pair={a:o.i,b:v.i,room:pr.room}}}}
  ghostify(v.mesh);v.mesh.nm.visible=false;v.mode='task';v.path=[];
  if(v.me){closeTask();closeMap();$('killIcon').textContent=k.a.e+' ❄️ '+v.a.e;$('killTxt').textContent=jo(k.name,'이가')+' 장난꾸러기였어요! 이제 유령이 되어 미션을 도와요.';$('killOv').hidden=false;state='killed';snd('hurt');later(2.4,()=>{$('killOv').hidden=true;if(state==='killed'){state='play';checkEnd()}})}
  if(k.me)toast('❄️ 꽁!');checkEnd()}
function nearBody(e,r){let best=null,bd=r;for(const b of bodies){const d=Math.hypot(b.x-e.x,b.z-e.z);if(d<bd&&losP(e.x,e.z,b.x,b.z)){bd=d;best=b}}return best}
function ventNear(e){for(const id in ventPos){const p=ventPos[id];if(Math.hypot(p.x-e.x,p.z-e.z)<1.3)return id}return null}
function ventIn(e,id){e.inVent=id;const p=ventPos[id];e.x=p.x;e.z=p.z;e.vx=e.vz=0;snd('whoosh');ventSeen(e);if(e.me)ventUI()}
function ventOut(e){const id=e.inVent;e.inVent=null;snd('whoosh');ventSeen(e,id);if(e.me)$('ventUI').hidden=true}
function ventGo(e,id){e.inVent=id;const p=ventPos[id];e.x=p.x;e.z=p.z;if(e.me)ventUI()}
function ventSeen(e,id){const p=ventPos[id||e.inVent];for(const n of ents){if(n===e||!n.alive||n.imp)continue;if(sees(n,p.x,p.z))n.mem.vent=e.i}}
function ventUI(){const box=$('ventUI');box.innerHTML='';const v=ventPos[me.inVent].v;for(const l of v.links){const b=document.createElement('button');const p=ventPos[l];b.textContent='➡️ '+roomName(p.x,p.z);b.onclick=()=>{snd('click');ventGo(me,l)};box.appendChild(b)}
  const o=document.createElement('button');o.className='out';o.textContent='⬆️ 나가기';o.onclick=()=>ventOut(me);box.appendChild(o);box.hidden=false}

// ---------- 방해
function doSabo(type,by,room){if(sabo||saboCd>0||state!=='play')return false;saboCd=RU.saboCd;
  if(type==='doors'){setDoors(room,true);sabo=null;later(RU.doorTime,()=>setDoors(room,false));for(const e of ents)if(e.path.length&&e.dest)goTo(e,e.dest.x,e.dest.z);if(roomOf(me.x,me.z)===room||!me.imp)toast('🚪 '+room.name+' 문이 잠겼어요!');snd('bad');return true}
  sabo={type,t:type==='crit'?RU.critTime:0,by};snd('alert');if(type==='lights')toast('💡 불이 꺼졌어요! 전기실에서 켜요');else{toast('🚨 풍선 엔진 위기! 버튼 2개를 동시에!');$('alarm').className='on'}
  // 동물 선원들이 고치러 가요
  const ks=type==='crit'?[0,1]:['lights'];assignFix(ks,true);for(const f of fixMesh)f.m.visible=ks.includes(f.k);return true}
function assignFix(ks,first){const crew=ents.filter(e=>!e.me&&e.alive&&!e.imp);for(const k of ks){if(crew.some(e=>e.fix===k))continue;const p=fixPos(k);let best=null,bd=1e9;for(const e of crew){if(e.fix!=null)continue;const d=Math.hypot(e.x-p.x,e.z-p.z);if(d<bd){bd=d;best=e}}if(best){best.fix=k;best.fixWait=first?(sabo&&sabo.type==='crit'?rand(4,8):rand(2,5)):.5;best.path=[]}}}
function endSabo(){if(!sabo)return;const t=sabo.type;sabo=null;$('alarm').className='';for(const f of fixMesh)f.m.visible=false;for(const e of ents){e.fix=null;e.hold=null}toast(t==='lights'?'💡 불이 켜졌어요!':'✅ 엔진 위기를 막았어요!');snd('level')}
function updSabo(dt){saboCd-=dt;if(!sabo)return;sabo.chk=(sabo.chk||0)-dt;if(sabo.chk<=0){sabo.chk=1;assignFix(sabo.type==='crit'?[0,1]:['lights'])}if(sabo.type==='crit'){sabo.t-=dt;const h=[0,1].map(k=>ents.some(e=>e.alive&&e.hold===k&&Math.hypot(e.x-fixPos(k).x,e.z-fixPos(k).z)<1.8));if(h[0]&&h[1]){sabo.both=(sabo.both||0)+dt;if(sabo.both>.6)endSabo()}else sabo.both=0;if(sabo&&sabo.t<=0){end('imp','풍선 엔진이 펑! 하고 멈췄어요')}}}

// ---------- 동물 선원 생각
const spN=()=>D.speed*D.npcSpeed;
function npc(e,dt){const sp=spN();
  if(e.inVent){e.timer-=dt;if(e.timer<=0){if(e.ventHops>0&&Math.random()<.6){e.ventHops--;ventGo(e,pick(ventPos[e.inVent].v.links));e.timer=rand(.6,1.4)}else{ventOut(e);e.mode='task';e.timer=0;e.path=[]}}return}
  // 고치러 가기
  if(e.alive&&sabo&&e.fix!=null){if(e.fixWait>0){e.fixWait-=dt;follow(e,dt,sp);return}const p=fixPos(e.fix);const d=Math.hypot(p.x-e.x,p.z-e.z);
    if(d<1.4){move(e,dt,0,0,sp);if(sabo.type==='crit')e.hold=e.fix;else{e.timer=(e.fixT||0)+dt;e.fixT=e.timer;if(e.fixT>3){e.fixT=0;endSabo()}}return}if(!e.path.length)goTo(e,p.x,p.z);follow(e,dt,sp);return}
  if(e.alive&&!e.imp){const b=nearBody(e,visR(e));if(b&&!b.found){report(e,b);return}}
  if(e.alive&&e.imp)return impThink(e,dt,sp);
  // 미션
  e.timer-=dt;if(e.mode==='doing'){move(e,dt,0,0,sp);if(e.timer<=0){const t=e.tasks.find(t=>!t.done&&t.st===e.cur);if(t){t.done=true;if(ST(t.st).game==='scan')scanSeen(e)}e.mode='task';e.timer=rand(.3,2.5);taskUI();checkEnd()}return}
  if(e.mode==='idle'){move(e,dt,0,0,sp);if(e.timer<=0)e.mode='task';return}
  if(!e.path.length){if(e.dest&&e.cur&&Math.hypot(e.dest.x-e.x,e.dest.z-e.z)<1){e.mode='doing';e.timer=ST(e.cur).game==='scan'?6:rand(...RU.npcTask)*(me.imp?1.4:1);e.dest=null;e.scanning=ST(e.cur).game==='scan';return}
    if(e.timer>0){move(e,dt,0,0,sp);return}const left=e.tasks.filter(t=>!t.done);if(left.length){const t=pick(left);e.cur=t.st;const s=ST(t.st);goTo(e,cx(s.cell[1]),cz(s.cell[0]))}else{e.cur=null;const rm=pick(D.rooms);goTo(e,cx((rm.c0+rm.c1)>>1),cz((rm.r0+rm.r1)>>1));e.mode='idle';e.timer=rand(3,7)}}
  follow(e,dt,sp)}
function scanSeen(e){for(const n of ents){if(n===e||!n.alive||n.imp)continue;if(seesE(n,e))n.mem.clear[e.i]=2}e.scanning=false}
function witnesses(k,v){return ents.some(n=>n!==k&&n!==v&&n.alive&&!n.imp&&!n.inVent&&(sees(n,k.x,k.z)||sees(n,v.x,v.z)))}
function impThink(e,dt,sp){e.cd-=dt;e.think=(e.think||0)-dt;
  if(e.think<=0){e.think=.3;
    if(e.cd<=0&&!(sabo&&sabo.type==='crit')){const tg=ents.filter(o=>o.alive&&!o.imp&&!o.inVent&&seesE(e,o)).map(o=>({o,d:Math.hypot(o.x-e.x,o.z-e.z)+(o.me?4:0)})).sort((a,b)=>a.d-b.d);
      const t=tg.find(t=>!witnesses(e,t.o));if(t){if(e.mode!=='hunt'){e.mode='hunt';e.tgt=t.o;e.risky=Math.random()<.3}}else if(e.mode==='hunt'&&!e.risky)e.mode='task'}
    if(e.mode!=='hunt'&&saboCd<=0&&!sabo&&Math.random()<.05){const r=Math.random();if(r<.5)doSabo('lights',e);else if(r<.82){const near=ents.filter(o=>o.alive&&!o.imp).map(o=>roomOf(o.x,o.z)).filter(Boolean);if(near.length)doSabo('doors',e,pick(near))}else if(ents.filter(o=>o.alive&&!o.imp).length>2)doSabo('crit',e)}}
  if(e.mode==='hunt'){const t=e.tgt;if(!t||!t.alive||t.inVent){e.mode='task';return}const d=Math.hypot(t.x-e.x,t.z-e.z);
    if(d<1.3){if(!witnesses(e,t)||e.risky){freeze(e,t);e.mode='flee';const v=ventNear(e)||Object.keys(ventPos).find(id=>Math.hypot(ventPos[id].x-e.x,ventPos[id].z-e.z)<7&&losP(e.x,e.z,ventPos[id].x,ventPos[id].z));
        if(v&&Math.random()<.65){e.ventTo=v;goTo(e,ventPos[v].x,ventPos[v].z)}else{const s=pick(D.stations);goTo(e,cx(s.cell[1]),cz(s.cell[0]))}}else e.mode='task';return}
    if(!e.path.length||Math.random()<dt*2)goTo(e,t.x,t.z);follow(e,dt,sp*1.08);return}
  if(e.mode==='flee'){if(e.ventTo&&Math.hypot(ventPos[e.ventTo].x-e.x,ventPos[e.ventTo].z-e.z)<.8){ventIn(e,e.ventTo);e.ventTo=null;e.ventHops=1+Math.floor(Math.random()*2);e.timer=rand(.8,1.6);e.mode='task';return}
    if(!follow(e,dt,sp)){e.mode='task';e.ventTo=null}return}
  // 가짜 미션
  e.timer-=dt;if(e.mode==='doing'){move(e,dt,0,0,sp);if(e.timer<=0){e.mode='task';e.timer=rand(.5,3)}return}
  if(!e.path.length){if(e.dest&&Math.hypot(e.dest.x-e.x,e.dest.z-e.z)<1){e.mode='doing';e.timer=rand(4,8);e.dest=null;return}if(e.timer>0){move(e,dt,0,0,sp);return}
    const b=bodies.find(b=>!b.found&&sees(e,b.x,b.z));if(b&&ents.some(o=>o!==e&&o.alive&&!o.imp&&Math.hypot(o.x-b.x,o.z-b.z)<9)&&Math.random()<.4){report(e,b);return}
    const s=ST(pick(e.tasks).st);goTo(e,cx(s.cell[1]),cz(s.cell[0]))}follow(e,dt,sp)}
function memTick(){for(const n of ents){if(n.me||!n.alive)continue;const vis=[];for(const o of ents){if(o===n||!o.alive||o.inVent)continue;if(seesE(n,o)){n.mem.seen[o.i]={t:time,x:o.x,z:o.z,room:roomName(o.x,o.z)};vis.push(o)}}
  for(let a=0;a<vis.length;a++)for(let b=a+1;b<vis.length;b++){const o=vis[a],p=vis[b];if(Math.hypot(o.x-p.x,o.z-p.z)<6){const v={t:time,room:roomName(o.x,o.z)};n.mem.pairs[o.i+'-'+p.i]=v;n.mem.pairs[p.i+'-'+o.i]=v}}}}

// ---------- 회의
let mt=null;
function report(by,body){if(state!=='play')return;state='splash';closeTask();closeMap();$('ventUI').hidden=true;if(body)body.found=true;for(const e of ents){if(e.inVent){e.inVent=null}}
  if(sabo&&sabo.type==='lights')endSabo();
  $('splashIcon').textContent=body?'📢':'🚨';$('splashTxt').textContent=body?'얼음 친구 신고!':'긴급 회의!';$('splashSub').textContent=(by.me?'내가':jo(by.name,'이가'))+(body?' '+jo(ents[body.id].name,'을를')+' 찾았어요':' 비상 버튼을 눌렀어요');$('splashOv').hidden=false;snd('alert');
  // 몸 근처에 있던 친구를 수상하게 여겨요
  if(body)for(const n of ents){if(n.me||!n.alive||n.imp)continue;for(const o of ents){const s=n.mem.seen[o.i];if(s&&o!==n&&time-s.t<25&&s.room===body.room)n.mem.sus[o.i]=(n.mem.sus[o.i]||0)+34}}
  later(1.7,()=>{$('splashOv').hidden=true;meeting(by,body)})}
function meeting(by,body){state='meeting';meetN++;mt={by,body,phase:'talk',t:RU.discuss,votes:{},chat:0,sel:null,myMsgs:3,said:{}};
  const g=$('mGrid');g.innerHTML='';for(const e of ents){const b=document.createElement('button');b.className='pc'+(e.alive?'':' dead')+(me.imp&&e.imp?' imp':'');b.innerHTML='<span class="em"></span><span class="nm"></span><span class="vd"></span>';
    b.querySelector('.em').textContent=e.a.e;b.querySelector('.em').style.background=e.a.c;b.querySelector('.nm').textContent=e.me?'나 ('+e.name+')':e.name;if(e===by){const r=document.createElement('span');r.className='rp';r.textContent=body?'📢':'🚨';b.appendChild(r)}
    b.onclick=()=>{if(!me.alive||!e.alive||mt.votes[me.i]!==undefined)return;snd('click');mt.sel=e===mt.sel?null:e;for(const c of g.children)c.classList.remove('sel');if(mt.sel)b.classList.add('sel');mUI()};e.card=b;g.appendChild(b)}
  $('mChat').innerHTML='';$('meetOv').hidden=false;mUI();
  if(by.me)chat(me,body?ents[body.id].name+' 얼음을 '+body.room+'에서 찾았어!':'다들 모여! 할 말이 있어!');
  const talk=buildTalk(by,body);let t=.8;for(const s of talk){later(t,()=>{if(state==='meeting')say(s)});t+=rand(.9,1.6)}
  // 투표 시간에 동물들이 표를 던져요
  for(const e of ents){if(e.me||!e.alive)continue;later(RU.discuss+rand(1.5,RU.vote-3),()=>{if(state==='meeting'&&mt&&mt.votes[e.i]===undefined)castVote(e,npcVote(e))})}}
function chat(e,txt){const d=document.createElement('div');if(e.me)d.className='me';const b=document.createElement('b');b.textContent=e.a.e+' '+(e.me?'나':e.name)+': ';const sp=document.createElement('span');sp.textContent=txt;d.append(b,sp);const box=$('mChat');box.appendChild(d);box.scrollTop=box.scrollHeight;snd('click')}
function say(s){if(!s.e.alive&&!s.e.me)return;chat(s.e,s.txt);if(s.eff)applyEff(s.e,s.eff);
  if(s.eff&&s.eff.acc&&s.eff.w>=20){const t=s.eff.acc;if(!t.me&&t.alive&&!mt.said['d'+t.i]){mt.said['d'+t.i]=1;later(rand(.7,1.3),()=>{if(state==='meeting')say({e:t,txt:fmt(pick(D.lines.defend),{room:roomName(t.x,t.z)}),eff:{def:t,w:8}})})}
    const ag=ents.find(o=>!o.me&&o.alive&&!o.imp&&o!==s.e&&o!==t&&(o.mem.sus[t.i]||0)>=45&&!mt.said['a'+o.i]);if(ag&&Math.random()<.7){mt.said['a'+ag.i]=1;later(rand(1,1.8),()=>{if(state==='meeting')say({e:ag,txt:fmt(pick(D.lines.agree),{a:t.name}),eff:{acc:t,w:10}})})}}}
function applyEff(sp,eff){for(const n of ents){if(n.me||!n.alive||n.imp||n===sp)continue;const m=n.mem;const trust=(m.known===sp.i||m.vent===sp.i)?0:m.clear[sp.i]?1.4:1;
  if(eff.acc){const t=eff.acc;if(t===n)continue;let w=eff.w*trust;if(m.clear[t.i]&&eff.w<85)w*=.3;if(m.known===t.i)w=0;m.sus[t.i]=(m.sus[t.i]||0)+w}
  if(eff.def)m.sus[eff.def.i]=(m.sus[eff.def.i]||0)-eff.w*trust}}
function buildTalk(rep,body){const L=D.lines,out=[],alive=ents.filter(e=>e.alive&&!e.me);const S=(e,k,v,eff)=>out.push({e,txt:fmt(pick(L[k]),v),eff});const nm=i=>ents[i].name;
  if(rep&&!rep.me){if(body)S(rep,'report',{room:body.room,b:nm(body.id)});else S(rep,'button',{})}
  const order=[...alive.filter(e=>e===rep),...shuffle(alive.filter(e=>e!==rep))];
  for(const n of order){const m=n.mem;
    if(n.imp){if(Math.random()<.4){const c=ents.filter(o=>o.alive&&!o.imp&&o!==n);if(c.length){const t=c.sort((a,b)=>susAvg(b)-susAvg(a))[Math.random()<.6?0:Math.floor(Math.random()*c.length)];S(n,'near',{a:t.name,room:pick(D.rooms).name},{acc:t,w:22});continue}}
      const s=ST(pick(n.tasks).st);S(n,'task',{room:roomName(cx(s.cell[1]),cz(s.cell[0])),task:D.tasks[s.game]});continue}
    if(m.known!=null&&ents[m.known].alive){S(n,'saw',{a:nm(m.known),b:m.knownV!=null?nm(m.knownV):'친구',room:m.knownRoom},{acc:ents[m.known],w:95});continue}
    if(m.vent!=null&&ents[m.vent].alive){S(n,'vent',{a:nm(m.vent)},{acc:ents[m.vent],w:75});continue}
    if(m.pair&&ents[m.pair.a].alive&&body&&body.id===m.pair.b){S(n,'pair',{a:nm(m.pair.a),b:nm(m.pair.b),room:m.pair.room},{acc:ents[m.pair.a],w:24});m.pair=null;continue}
    let top=null,ts=29;for(const o of ents){if(o===n||!o.alive)continue;const s=m.sus[o.i]||0;if(s>ts&&!m.clear[o.i]){ts=s;top=o}}
    if(top&&Math.random()<.85){S(n,'near',{a:top.name,room:body?body.room:roomName(top.x,top.z)},{acc:top,w:18});continue}
    const cl=Object.keys(m.clear).map(Number).filter(i=>ents[i].alive&&ents[i]!==n);if(cl.length&&Math.random()<.6){const o=ents[pick(cl)];S(n,m.clear[o.i]===2?'scan':'with',{a:o.name,room:roomName(n.x,n.z)},{def:o,w:25});continue}
    if(n.cur&&Math.random()<.6){const s=ST(n.cur);S(n,'task',{room:roomName(cx(s.cell[1]),cz(s.cell[0])),task:D.tasks[s.game]});continue}S(n,'none',{})}
  return out}
const susAvg=o=>{let s=0,k=0;for(const n of ents)if(!n.me&&n.alive&&!n.imp){s+=n.mem.sus[o.i]||0;k++}return k?s/k:0};
function npcVote(e){if(e.imp){const c=ents.filter(o=>o.alive&&!o.imp);let best=null,bs=30;for(const o of c){const s=susAvg(o);if(s>bs){bs=s;best=o}}return best?best.i:(Math.random()<.25&&c.length?pick(c).i:-1)}
  const m=e.mem;if(m.known!=null&&ents[m.known].alive)return m.known;if(m.vent!=null&&ents[m.vent].alive)return m.vent;let best=null,bs=38;for(const o of ents){if(o===e||!o.alive)continue;const s=(m.sus[o.i]||0)-(m.clear[o.i]?40:0);if(s>bs){bs=s;best=o}}return best?best.i:-1}
function castVote(e,t){mt.votes[e.i]=t;e.card.classList.add('voted');if(Object.keys(mt.votes).length>=ents.filter(o=>o.alive).length&&mt.phase==='vote')mt.t=Math.min(mt.t,1)}
function mUI(){const p=mt.phase,alive=me.alive,voted=mt.votes[me.i]!==undefined;setT($('mTitle'),p==='talk'?'💬 이야기 시간':p==='vote'?'🗳️ 누가 장난꾸러기일까?':'📊 투표 결과');
  $('mVote').disabled=!(alive&&p==='vote'&&mt.sel&&!voted);$('mSkip').disabled=!(alive&&p==='vote'&&!voted);
  const ch=$('mChips');ch.innerHTML='';if(!alive||p==='result'){const s=document.createElement('span');s.textContent=alive?'':'👻 유령은 투표할 수 없어요';s.style.fontSize='14px';ch.appendChild(s);return}
  const add=(t,fn,dis)=>{const b=document.createElement('button');b.textContent=t;b.disabled=dis||mt.myMsgs<=0;b.onclick=()=>{mt.myMsgs--;fn();mUI()};ch.appendChild(b)};const s=mt.sel;
  add(s?'🤔 '+s.name+' 수상해!':'🤔 (친구를 골라요) 수상해!',()=>{chat(me,s.name+' 수상해!');applyEff(me,{acc:s,w:30});say2(s)},!s||s===me);
  add(s?'👀 '+jo(s.name,'이가')+' 얼리는 거 봤어!':'👀 봤어!',()=>{chat(me,jo(s.name,'이가')+' 얼리는 거 봤어!');applyEff(me,{acc:s,w:60});say2(s)},!s||s===me);
  add('🙅 나 아니야!',()=>{chat(me,'나 아니야! 진짜야!');applyEff(me,{def:me,w:15})});add('⏭️ 건너뛰자',()=>chat(me,'잘 모르겠어… 건너뛰자.'))}
function say2(t){if(t.alive&&!t.me)later(.9,()=>{if(state==='meeting')say({e:t,txt:fmt(pick(D.lines.defend),{room:roomName(t.x,t.z)}),eff:{def:t,w:6}})});const o=ents.find(n=>!n.me&&n.alive&&n!==t&&Math.random()<.5);if(o)later(1.6,()=>{if(state==='meeting'){const ag=(o.mem.sus[t.i]||0)>=40&&!o.imp;chat(o,fmt(pick(D.lines[ag?'agree':'doubt']),{a:t.name}))}})}
$('mVote').onclick=()=>{if(!mt||!mt.sel)return;snd('click');castVote(me,mt.sel.i);mUI()};$('mSkip').onclick=()=>{if(!mt)return;snd('click');castVote(me,-1);mUI()};
function updMeeting(dt){if(!mt)return;mt.t-=dt;setT($('mTime'),mt.phase==='result'?'':'⏱ '+Math.max(0,Math.ceil(mt.t)));
  if(mt.t>0)return;if(mt.phase==='talk'){mt.phase='vote';mt.t=RU.vote;snd('go');mUI();return}
  if(mt.phase==='vote'){mt.phase='result';mt.t=3;tally();mUI();return}
  if(mt.phase==='result'){$('meetOv').hidden=true;eject();mt.phase='done'}}
function tally(){const cnt={};for(const e of ents){if(!e.alive)continue;const v=mt.votes[e.i]===undefined?-1:mt.votes[e.i];cnt[v]=(cnt[v]||0)+1;
    const card=v<0?null:ents[v].card;if(card){const i=document.createElement('i');i.style.background=e.a.c;i.title=e.name;card.querySelector('.vd').appendChild(i)}}
  let best=-1,bc=cnt[-1]||0,tie=false;for(const k in cnt){const n=+k;if(n<0)continue;if(cnt[k]>bc){bc=cnt[k];best=n;tie=false}else if(cnt[k]===bc&&best!==-1)tie=true}
  mt.out=tie?-2:best;const sk=document.createElement('div');sk.textContent='⏭️ 건너뛰기 '+(cnt[-1]||0)+'표';$('mChat').appendChild(sk);$('mChat').scrollTop=1e6;snd('pop')}
function eject(){state='eject';const o=mt.out;const ov=$('ejectOv');const nImp=ents.filter(e=>e.alive&&e.imp).length;
  if(o>=0){const e=ents[o];e.alive=false;e.ejected=true;ghostify(e.mesh);e.mesh.nm.visible=false;$('ejBal').textContent='🎈'+e.a.e;$('ejTxt').textContent=(e.me?'나는':jo(e.name,'은는'))+' 장난꾸러기'+(e.imp?'였어요!':'가 아니었어요…');
    const left=ents.filter(x=>x.alive&&x.imp).length;$('ejSub').textContent='장난꾸러기 '+left+'명 남았어요';if(e.imp&&!me.imp){save.coins+=D.reward.eject;coinsUp()}}
  else{$('ejBal').textContent='☁️';$('ejTxt').textContent=o===-2?'동점! 아무도 안 나갔어요':'아무도 내보내지 않았어요';$('ejSub').textContent='장난꾸러기 '+nImp+'명 남았어요'}
  const b=$('ejBal');b.style.animation='none';void b.offsetWidth;b.style.animation='';ov.hidden=false;snd(o>=0?'whoosh':'click');
  later(4.2,()=>{ov.hidden=true;mt=null;for(const b of bodies)scene.remove(b.m);bodies=[];endSabo();toTable();for(const e of ents){e.cd=RU.killCd;for(const k in e.mem.seen)e.mem.seen[k].t-=60}saboCd=Math.max(saboCd,12);state='play';checkEnd()})}

// ---------- 이기고 지기
function totalTasks(){let a=0,d=0;for(const e of ents){if(e.imp)continue;for(const t of e.tasks){a++;if(t.done)d++}}return [d,a]}
function checkEnd(){if(state!=='play'&&state!=='killed'&&state!=='eject')return;if(state==='eject')return;const ci=ents.filter(e=>e.alive&&!e.imp).length,ii=ents.filter(e=>e.alive&&e.imp).length;
  if(ii===0){end('crew','장난꾸러기를 모두 찾았어요!');return}if(ii>=ci){end('imp','장난꾸러기가 비행선을 차지했어요');return}const [d,a]=totalTasks();if(d>=a){end('crew','미션을 모두 끝냈어요!')}}
function end(win,why){if(state==='end')return;state='end';closeTask();closeMap();$('ventUI').hidden=true;$('alarm').className='';const myWin=(win==='imp')===me.imp;
  const gain=me.tasks.filter(t=>t.done).length*D.reward.task+(myWin?(me.imp?D.reward.impWin:D.reward.win):0);save.coins+=gain;save.games++;if(myWin)save.wins++;store();coinsUp();Arcade.record&&Arcade.record('skyCrewWins',save.wins);
  const t=$('endTitle');t.className=win;t.textContent=win==='imp'?'😈 장난꾸러기 승리!':'🎉 선원 승리!';$('endTxt').textContent=why+' · '+(myWin?'이겼어요!':'아쉬워요!')+' 🪙 +'+gain;
  const box=$('endTeam');box.innerHTML='';for(const e of ents.filter(e=>win==='imp'?e.imp:!e.imp))box.appendChild(mini(e,true));snd(myWin?'win':'lose');later(1.2,()=>{$('endOv').hidden=false})}

// ---------- 미니게임
const tc=$('tc'),tg=tc.getContext('2d');let tp={x:0,y:0,down:false};
function tcPos(e){const r=tc.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*320,y:(e.clientY-r.top)/r.height*320}}
tc.addEventListener('pointerdown',e=>{e.preventDefault();tc.setPointerCapture&&tc.setPointerCapture(e.pointerId);const p=tcPos(e);tp={x:p.x,y:p.y,down:true};if(task)tDown(p)});
tc.addEventListener('pointermove',e=>{const p=tcPos(e);tp.x=p.x;tp.y=p.y;if(task&&tp.down)tMove(p)});
const tUpH=e=>{tp.down=false;if(task)tUp(tcPos(e))};tc.addEventListener('pointerup',tUpH);tc.addEventListener('pointercancel',tUpH);
const COLS4=['#ff4a4a','#3a8aff','#ffd23f','#ff6ad8'];
function openTask(type,st){const T={type,st,t:0,prog:0,msg:''};
  if(type==='wires'){T.L=shuffle(COLS4);T.R=shuffle(COLS4);T.link={};T.drag=null}
  if(type==='card'){T.cx=40;T.drag=false}
  if(type==='numbers'){T.nums=shuffle([1,2,3,4,5,6,7,8,9,10]);T.next=1}
  if(type==='align'){T.hits=0;T.center=rand(.25,.75);T.w=.13}
  if(type==='switches'){T.sw=[0,1,2,3,4].map(()=>Math.random()<.5);if(T.sw.every(Boolean))T.sw[2]=false}
  task=T;setT($('tkName'),(D.tasks[type]||'')+(st?' · '+roomName(cx(ST(st).cell[1]),cz(ST(st).cell[0])):''));setT($('tkMsg'),'');$('taskOv').hidden=false;if(type==='scan')me.scanning=true;snd('click')}
function closeTask(){if(!task)return;task=null;me&&(me.scanning=false);$('taskOv').hidden=true}
function taskDone(){const T=task;if(!T)return;T.ok=true;setT($('tkMsg'),'✅ 잘했어요!');snd('coin');
  later(.55,()=>{if(task!==T)return;if(T.type==='switches'){if(sabo&&sabo.type==='lights')endSabo()}else{const t=me.tasks.find(t=>t.st===T.st&&!t.done);if(t){t.done=true;if(T.type==='scan')scanSeen(me);save.coins+=D.reward.task;coinsUp()}toast('✅ 미션 완료!')}closeTask();taskUI();checkEnd()})}
const msg=t=>{if(task){task.msg=t;setT($('tkMsg'),t)}};
function tDown(p){const T=task;if(T.ok)return;
  if(T.type==='wires'){for(let i=0;i<4;i++){if(T.link[i]==null&&Math.hypot(p.x-34,p.y-(60+i*66))<30){T.drag=i;snd('click')}}}
  if(T.type==='card'&&p.x>T.cx-10&&p.x<T.cx+100&&p.y>190&&p.y<270){T.drag=true;T.t0=time;T.off=p.x-T.cx}
  if(T.type==='numbers'){for(let i=0;i<10;i++){const bx=28+(i%5)*56,by=110+Math.floor(i/5)*80;if(p.x>bx&&p.x<bx+52&&p.y>by&&p.y<by+70){if(T.nums[i]===T.next){T.next++;snd('click');if(T.next>10)taskDone()}else{T.next=1;msg('앗! 1부터 다시');snd('bad')}}}}
  if(T.type==='download'&&!T.go&&p.y>210&&p.y<270){T.go=true;snd('click')}
  if(T.type==='align'){const pos=(Math.sin(T.t*2.4)+1)/2;if(Math.abs(pos-T.center)<T.w){T.hits++;snd('coin');T.center=rand(.2,.8);T.w=Math.max(.08,T.w-.02);if(T.hits>=3)taskDone();else msg('좋아요! '+T.hits+'/3')}else{msg('조금만 더! 노란 칸에서 눌러요');snd('bad')}}
  if(T.type==='switches'){for(let i=0;i<5;i++){const bx=24+i*58;if(p.x>bx&&p.x<bx+46&&p.y>90&&p.y<230){T.sw[i]=!T.sw[i];snd('click');if(T.sw.every(Boolean))taskDone()}}}}
function tMove(p){const T=task;if(T.type==='card'&&T.drag){T.cx=clamp(p.x-T.off,40,215);if(T.cx>=214){T.drag=false;const dt=time-T.t0;if(dt<.45){msg('너무 빨라요! 천천히 쓱~');snd('bad');T.cx=40}else if(dt>1.6){msg('너무 느려요! 조금 더 빨리');snd('bad');T.cx=40}else taskDone()}}}
function tUp(p){const T=task;if(T.type==='wires'&&T.drag!=null){for(let j=0;j<4;j++){if(Math.hypot(p.x-286,p.y-(60+j*66))<36&&T.R[j]===T.L[T.drag]&&!Object.values(T.link).includes(j)){T.link[T.drag]=j;snd('coin')}}T.drag=null;if(Object.keys(T.link).length===4)taskDone()}
  if(T.type==='card'&&T.drag){T.drag=false;msg('끝까지 쓱 밀어요!');T.cx=40}}
function drawTask(dt){const T=task;if(!T)return;T.t+=dt;const g=tg;g.clearRect(0,0,320,320);g.fillStyle='#1a2240';g.fillRect(0,0,320,320);g.font='22px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';
  const bar=(x,y,w,h,v,c)=>{g.fillStyle='#2a3658';g.fillRect(x,y,w,h);g.fillStyle=c||'#3ccf6e';g.fillRect(x,y,w*clamp(v,0,1),h)};
  if(T.type==='wires'){g.fillStyle='#2a3658';g.fillRect(14,30,32,260);g.fillRect(274,30,32,260);for(let i=0;i<4;i++){const y=60+i*66;g.fillStyle=T.L[i];g.fillRect(14,y-12,40,24);g.fillStyle=T.R[i];g.fillRect(266,y-12,40,24)}
    g.lineWidth=12;g.lineCap='round';for(const i in T.link){g.strokeStyle=T.L[i];g.beginPath();g.moveTo(54,60+i*66);g.lineTo(266,60+T.link[i]*66);g.stroke()}
    if(T.drag!=null){g.strokeStyle=T.L[T.drag];g.beginPath();g.moveTo(54,60+T.drag*66);g.lineTo(tp.x,tp.y);g.stroke()}g.fillStyle='#cdd6ee';g.fillText('같은 색끼리 이어요',160,16)}
  if(T.type==='card'){g.fillStyle='#4a5a7a';g.fillRect(20,170,280,14);g.fillStyle='#cdd6ee';g.fillText('카드를 오른쪽으로 쓱~',160,60);g.fillStyle='#7ad8ff';g.fillRect(T.cx-10,195,100,62);g.fillStyle='#fff';g.font='30px Jua';g.fillText('💳',T.cx+40,226);g.fillStyle='#3ccf6e';g.fillRect(290,150,16,54)}
  if(T.type==='trash'){const on=tp.down&&tp.x>230;if(on)T.prog+=dt/2.2;else T.prog=Math.max(0,T.prog-dt*.2);g.fillStyle='#4a5a7a';g.fillRect(60,60,140,200);g.fillStyle='#8a6a4a';g.fillRect(64,60+196*T.prog,132,196*(1-T.prog));g.fillStyle=on?'#ffd23f':'#cdd6ee';g.fillRect(250,on?180:100,40,60);g.fillStyle='#cdd6ee';g.font='18px Jua';g.fillText('오른쪽 손잡이를 꾹~',160,24);if(T.prog>=1)taskDone()}
  if(T.type==='numbers'){g.fillStyle='#cdd6ee';g.fillText('1부터 10까지 순서대로!',160,50);for(let i=0;i<10;i++){const bx=28+(i%5)*56,by=110+Math.floor(i/5)*80;g.fillStyle=T.nums[i]<T.next?'#3ccf6e':'#4a5a7a';g.fillRect(bx,by,52,70);g.fillStyle='#fff';g.font='28px Jua';g.fillText(T.nums[i],bx+26,by+36)}}
  if(T.type==='download'){if(T.go)T.prog+=dt/6;g.fillStyle='#cdd6ee';g.fillText(T.go?'내려받는 중… 기다려요':'버튼을 눌러요',160,70);g.font='60px Jua';g.fillText('💾',160,140);bar(40,180,240,20,T.prog);g.fillStyle=T.go?'#4a5a7a':'#3a8aff';g.fillRect(90,215,140,50);g.fillStyle='#fff';g.font='22px Jua';g.fillText('내려받기',160,240);if(T.prog>=1)taskDone()}
  if(T.type==='fuel'){const on=tp.down&&tp.y>230;if(on)T.prog+=dt/3;g.fillStyle='#4a5a7a';g.fillRect(110,40,100,170);g.fillStyle='#ffb84d';g.fillRect(114,206-162*T.prog,92,162*T.prog);g.fillStyle=on?'#ffd23f':'#ff8a3a';g.fillRect(80,240,160,56);g.fillStyle='#fff';g.fillText('⛽ 꾹 누르기',160,268);if(T.prog>=1)taskDone()}
  if(T.type==='align'){const pos=(Math.sin(T.t*2.4)+1)/2;g.fillStyle='#cdd6ee';g.fillText('별이 노란 칸에 오면 톡!',160,50);g.fillStyle='#2a3658';g.fillRect(30,150,260,40);g.fillStyle='#ffd23f';g.fillRect(30+260*(T.center-T.w),150,260*T.w*2,40);g.font='34px Jua';g.fillText('⭐',30+260*pos,170);g.fillStyle='#cdd6ee';g.font='20px Jua';g.fillText(T.hits+' / 3',160,240)}
  if(T.type==='scan'){T.prog+=dt/6;g.fillStyle='#cdd6ee';g.fillText('가만히 서 있어요… 검사 중',160,40);g.font='90px Jua';g.fillText(me.a.e,160,160);g.fillStyle='rgba(122,255,154,.6)';const y=80+((T.t*90)%160);g.fillRect(60,y,200,6);bar(40,260,240,20,T.prog);if(T.prog>=1)taskDone()}
  if(T.type==='switches'){g.fillStyle='#cdd6ee';g.fillText('스위치를 모두 위로!',160,50);for(let i=0;i<5;i++){const bx=24+i*58;g.fillStyle='#2a3658';g.fillRect(bx,90,46,140);g.fillStyle=T.sw[i]?'#3ccf6e':'#e8384a';g.fillRect(bx+4,T.sw[i]?94:162,38,64)}g.font='40px Jua';g.fillText(T.sw.every(Boolean)?'💡':'🌑',160,280)}}
$('tkClose').onclick=()=>{snd('click');closeTask()};

// ---------- 지도
const mc2=$('mapC'),mg=mc2.getContext('2d');
function openMap(mode){mapMode=mode;$('mapOv').hidden=false;setT($('mapTitle'),mode==='sabo'?'💥 방해 작전':'🗺️ 지도');const sb=$('saboBtns');sb.innerHTML='';
  if(mode==='sabo'){const add=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.disabled=!!sabo||saboCd>0;b.onclick=()=>{fn();closeMap()};sb.appendChild(b)};add('💡 불 끄기',()=>doSabo('lights',me));add('🚨 엔진 위기',()=>doSabo('crit',me));
    setT($('mapHint'),saboCd>0?'⏳ '+Math.ceil(saboCd)+'초 뒤에 다시 쓸 수 있어요':'방을 누르면 그 방 문을 잠가요')}else setT($('mapHint'),'노란 ! 는 내 미션, 빨간 ! 는 고쳐야 할 곳이에요');drawMap()}
function closeMap(){$('mapOv').hidden=true;mapMode=''}
function drawMap(){const g=mg,s=10;g.clearRect(0,0,340,260);for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const k=G[r][c];g.fillStyle=k==='#'?'#0f1630':k==='D'&&closed.has(dk(r,c))?'#ff9a5a':'#5a6a92';g.fillRect(c*s,r*s,s,s)}
  g.font='14px Jua, sans-serif';g.textAlign='center';g.textBaseline='middle';for(const m of D.rooms){g.fillStyle='#fff';g.fillText(m.name,((m.c0+m.c1+1)/2)*s,((m.r0+m.r1+1)/2)*s)}
  g.font='16px Jua';for(const t of me.tasks){if(t.done)continue;const st=ST(t.st);g.fillStyle=me.imp?'#ff9aa8':'#ffe040';g.fillText('!',st.cell[1]*s+5,st.cell[0]*s+5)}
  if(sabo){for(const k of sabo.type==='crit'?[0,1]:['lights']){const c=k==='lights'?D.fix.lights:D.fix.crit[k];g.fillStyle='#ff3a4a';g.fillText('!',c[1]*s+5,c[0]*s+5)}}
  const [r,c]=cellOf(me.x,me.z);g.fillStyle=me.a.c;g.beginPath();g.arc(c*s+5,r*s+5,5,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}
mc2.addEventListener('pointerdown',e=>{if(mapMode!=='sabo')return;const b=mc2.getBoundingClientRect();const c=Math.floor((e.clientX-b.left)/b.width*34),r=Math.floor((e.clientY-b.top)/b.height*26);const m=D.rooms.find(m=>r>=m.r0&&r<=m.r1&&c>=m.c0&&c<=m.c1);if(m&&doSabo('doors',me,m))closeMap()});
$('mapClose').onclick=()=>{snd('click');closeMap()};

// ---------- 입력
const keys={},joy={x:0,y:0};
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){if(task)closeTask();else if(mapMode)closeMap();else setPause(!paused);return}keys[e.code]=true;if(e.repeat)return;
  const m={KeyE:'use',Space:'use',KeyR:'report',KeyQ:'kill',KeyV:'vent',KeyG:'sabo',KeyM:'map',Tab:'map'}[e.code];if(m){e.preventDefault();act(m)}});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jO={x:0,y:0};
function joyMove(e){let x=e.clientX-jO.x,y=e.clientY-jO.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(paused||state!=='play')return;if(jid===null&&(e.pointerType!=='mouse'||true)){jid=e.pointerId;jO={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');cv.setPointerCapture(e.pointerId);joyMove(e)}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid)joyMove(e)});const pEnd=e=>{if(e.pointerId===jid)joyEnd()};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
for(const [id,a] of [['bUse','use'],['bReport','report'],['bKill','kill'],['bVent','vent'],['bSabo','sabo'],['bMap','map']]){$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();act(a)})}
function useTarget(){if(!me)return null;const near=(x,z,r)=>Math.hypot(x-me.x,z-me.z)<r;
  if(sabo&&me.alive){if(sabo.type==='lights'&&!me.imp&&near(fixPos('lights').x,fixPos('lights').z,1.7))return {k:'lights'};if(sabo.type==='crit'&&!me.imp)for(const k of [0,1])if(near(fixPos(k).x,fixPos(k).z,1.7))return {k:'crit',n:k}}
  for(const t of me.tasks){if(t.done)continue;const s=stMesh[t.st];if(near(s.x,s.z,1.6))return {k:'task',t}}
  if(me.alive&&me.btn>0&&near(tableX,tableZ,3)&&!(sabo&&sabo.type==='crit'))return {k:'button'};return null}
function act(a){if(state!=='play'||paused||!me)return;if(task&&a!=='map')return;
  if(a==='map'){if(mapMode)closeMap();else{closeTask();openMap('map')}snd('click');return}
  if(me.inVent&&a!=='vent')return;
  if(a==='use'){const u=useTarget();if(!u)return;if(u.k==='task'){if(me.imp){toast('🤫 하는 척만 해요!');return}openTask(ST(u.t.st).game,u.t.st)}else if(u.k==='lights')openTask('switches',null);else if(u.k==='crit'){me.hold=u.n;snd('click');toast('✋ 꾹! 다른 친구도 반대편 버튼을 눌러야 해요')}
    else if(u.k==='button'){me.btn--;report(me,null)}return}
  if(a==='report'&&me.alive){const b=nearBody(me,3);if(b)report(me,b);return}
  if(a==='kill'&&me.imp&&me.alive&&me.cd<=0){let best=null,bd=1.7;for(const o of ents){if(o.imp||!o.alive||o.inVent)continue;const d=Math.hypot(o.x-me.x,o.z-me.z);if(d<bd){bd=d;best=o}}if(best)freeze(me,best);return}
  if(a==='vent'&&me.imp&&me.alive){if(me.inVent)ventOut(me);else{const v=ventNear(me);if(v)ventIn(me,v)}return}
  if(a==='sabo'&&me.imp){closeTask();openMap('sabo');snd('click')}}
function actsUI(){const im=me&&me.imp,al=me&&me.alive;$('bKill').hidden=!(im&&al);$('bVent').hidden=!(im&&al);$('bSabo').hidden=!im;$('bReport').hidden=!al;
  if(!me||state!=='play')return;const u=useTarget();$('bUse').classList.toggle('ready',!!u&&!me.inVent);$('bReport').classList.toggle('ready',!!nearBody(me,3));
  if(im&&al){const canK=me.cd<=0&&ents.some(o=>!o.imp&&o.alive&&!o.inVent&&Math.hypot(o.x-me.x,o.z-me.z)<1.7);$('bKill').classList.toggle('ready',canK&&!me.inVent);setT($('killCd'),me.cd>0?Math.ceil(me.cd)+'초':'얼리기');$('bVent').classList.toggle('ready',!!me.inVent||!!ventNear(me))}}
function taskUI(){if(!me)return;const ul=$('tList');ul.innerHTML='';setT($('tTitle'),me.imp?'가짜 미션 (하는 척!)':me.alive?'내 미션':'👻 유령 미션');
  for(const t of me.tasks){const s=ST(t.st);const li=document.createElement('li');li.textContent=roomName(cx(s.cell[1]),cz(s.cell[0]))+': '+D.tasks[s.game];if(t.done)li.className='done';if(me.imp)li.className='fake';ul.appendChild(li)}
  const [d,a]=totalTasks();$('tFill').style.width=(d/a*100)+'%';
  for(const id in stMesh){const m=stMesh[id];m.ring.visible=me.tasks.some(t=>t.st===id&&!t.done)}}
$('zIn').onclick=()=>{snd('click');DIST=clamp(DIST-3,7,26)};$('zOut').onclick=()=>{snd('click');DIST=clamp(DIST+3,7,26)};
cv.addEventListener('wheel',e=>{e.preventDefault();DIST=clamp(DIST+e.deltaY*.012,7,26)},{passive:false});
$('tFold').onclick=()=>$('tasks').classList.toggle('fold');

// ---------- 갱신
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function coinsUp(){store()}
let memT=0;
function update(dt){for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].fn;timers.splice(i,1);f()}}
  if(state==='meeting'){updMeeting(dt);return}
  if(state!=='play'&&state!=='killed')return;
  // 나
  if(!task&&!me.inVent&&!mapMode){let mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x,mz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+joy.y;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
    if(window.__auto){const r=window.__auto(me,dt);mx=r[0];mz=r[1]}move(me,dt,mx,mz,D.speed*(me.alive?1:1.15));if(me.hold!=null&&Math.hypot(me.x-fixPos(me.hold).x,me.z-fixPos(me.hold).z)>1.8)me.hold=null}else move(me,dt,0,0,D.speed);
  if(me.imp&&me.alive&&!me.inVent)me.cd-=dt;
  for(const e of ents)if(!e.me&&state!=='end')npc(e,dt);
  memT-=dt;if(memT<=0){memT=.2;memTick()}
  updSabo(dt);
  if(state==='play'&&window.__autoAct)window.__autoAct();
  // 모양과 보이기
  const meG=!me.alive;for(const e of ents){const m=e.mesh;let vis;if(e===me)vis=!e.inVent;else if(!e.alive)vis=meG&&!e.ejected;else vis=!e.inVent&&(meG||seesE(me,e)||(me.imp&&e.imp));m.g.visible=vis;
    m.g.position.set(e.x,e.alive?0:.4+Math.sin(time*2+e.i)*.15,e.z);let d=e.face-m.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));m.g.rotation.y+=d*Math.min(1,dt*12);m.body.position.y=e.alive?Math.abs(Math.sin(e.walk*1.4))*.14:0;
    if(me.imp&&e.imp&&!e.me&&!m.red){m.red=1;scene.remove(m.nm);m.nm=label(e.name,'#ff6a7a',1.9);m.nm.position.y=1.55;m.g.add(m.nm)}}
  for(const b of bodies)b.m.visible=meG||sees(me,b.x,b.z);
  const sc=ents.find(e=>e.scanning&&e.alive&&e.mesh.g.visible);holdRing.visible=!!sc||me.hold!=null;if(sc){holdRing.position.set(sc.x,.12,sc.z);holdRing.scale.setScalar(1+Math.sin(time*6)*.15)}else if(me.hold!=null)holdRing.position.set(me.x,.12,me.z);
  for(const f of fixMesh)if(f.m.visible)f.m.material=lam(Math.sin(time*8)>0?'#ff4a5a':'#ffb0b8');
  hud();actsUI();if(mapMode&&Math.random()<.2)drawMap()}
function hud(){if(!me)return;const rt=$('roleTag');rt.className=!me.alive?'ghost':me.imp?'imp':'';setT(rt,!me.alive?'👻 유령':me.imp?'😈 장난꾸러기':'🧑‍✈️ 선원');setT($('roomName'),roomName(me.x,me.z));
  setT($('saboTxt'),sabo?(sabo.type==='lights'?'💡 불 꺼짐! 전기실에서 고쳐요':'🚨 엔진 위기 '+Math.ceil(sabo.t)+'초 · 엔진실+조종실 버튼'):'');const [d,a]=totalTasks();$('tFill').style.width=(d/a*100)+'%'}

// ---------- 카메라·시야
let camD=14;const CAM=Arcade.cam3d({mode:'xray',objects:()=>walls.map(w=>w.m),player:()=>me&&me.mesh.g});const PITCH=1.08;let DIST=14;
function updateCamera(dt){let p=state==='title'?{x:Math.sin(time*.1)*10,z:Math.cos(time*.1)*8}:me;if(state==='title'){camera.position.set(p.x,34,p.z+18);camera.lookAt(p.x,0,p.z);return}
  const tgt={x:p.x,y:1,z:p.z};camD+=(DIST-camD)*Math.min(1,dt*6);camera.position.set(tgt.x,tgt.y+Math.sin(PITCH)*camD,tgt.z+Math.cos(PITCH)*camD);camera.lookAt(tgt.x,tgt.y,tgt.z);
  if(me.inVent)CAM.xray(false);else CAM.fix(camera,tgt.x,tgt.y,tgt.z);
  // 나보다 아래(화면 앞쪽) 벽은 투명하게
  const faded=new Set();for(const oy of [1.3,.3])for(const ox of [-.5,0,.5]){const ax=p.x+ox,ay=oy,az=p.z,bx=camera.position.x+ox,by=camera.position.y,bz=camera.position.z,L=Math.hypot(bx-ax,by-ay,bz-az);for(let t=.25;t<L;t+=.25){const y=ay+(by-ay)*t/L;if(y>WH+.2)break;const [r,c]=cellOf(ax+(bx-ax)*t/L,az+(bz-az)*t/L);const w=cellWall[r*100+c];if(w)faded.add(w)}}
  for(const w of walls){if(!w.fade)continue;const f=faded.has(w),m=f?w.fade:w.base;if(w.m.material!==m){w.m.material=m;w.cap.material=f?fade('#e8eef8'):lam('#e8eef8')}}
  // 시야: 내 주변만 밝게
  const vis=$('vision');if(!me.alive){if(vis.style.background)vis.style.background='';return}const R=visR(me);const a=new THREE.Vector3(p.x,0,p.z).project(camera),b=new THREE.Vector3(p.x+R,0,p.z).project(camera);
  const sx=(a.x+1)/2*W(),sy=(1-a.y)/2*H(),rp=Math.abs(b.x-a.x)/2*W();const key=Math.round(sx)+','+Math.round(sy)+','+Math.round(rp);if(vis._k!==key){vis._k=key;vis.style.background=`radial-gradient(circle ${Math.round(rp)}px at ${Math.round(sx)}px ${Math.round(sy)}px, rgba(8,12,30,0) 70%, rgba(8,12,30,.88) 100%)`}}

// ---------- 처음 화면·상점
function pickUI(){const box=$('pick');box.innerHTML='';for(const a of D.animals){const b=document.createElement('button');b.textContent=a.e;b.title=a.name;b.className=save.me===a.id?'on':'';b.onclick=()=>{snd('click');save.me=a.id;store();pickUI()};box.appendChild(b)}
  for(const b of $('impSel').children){b.className=+b.dataset.n===save.imps?'on':'';b.onclick=()=>{snd('click');save.imps=+b.dataset.n;store();pickUI()}}}
function toTitle(){state='title';paused=false;for(const id of ['pauseOv','endOv','shopOv','roleOv','meetOv','ejectOv','splashOv','killOv','taskOv','mapOv'])$(id).hidden=true;$('titleOv').hidden=false;$('alarm').className='';$('vision').style.background='';$('ventUI').hidden=true;
  pickUI();setT($('tRec'),save.games?'이긴 판 '+save.wins+' / '+save.games+' · 🪙'+save.coins:'');}
function openShop(){const box=$('shopList');box.innerHTML='';setT($('shopCoins'),'가진 금화 🪙 '+save.coins);for(const it of D.shop){const r=document.createElement('div');r.className='row';const s=document.createElement('span');s.textContent=it.name;const bt=document.createElement('button');r.append(s,bt);
  if(!save.own[it.id]){bt.textContent='🪙'+it.price;bt.disabled=save.coins<it.price;bt.onclick=()=>{save.coins-=it.price;save.own[it.id]=1;save.hat=it.id;snd('coin');store();openShop()}}else{const on=save.hat===it.id;bt.textContent=on?'쓰는 중':'쓰기';bt.className=on?'on':'';bt.onclick=()=>{save.hat=on?'':it.id;store();openShop()}}box.appendChild(r)}$('shopOv').hidden=false}
function setPause(on){if(state!=='play')on=false;paused=on;$('pauseOv').hidden=!on;if(on){joyEnd();for(const k in keys)keys[k]=false}}
$('startBtn').onclick=()=>{snd('click');startGame()};$('againBtn').onclick=()=>{snd('click');startGame()};$('shopBtn').onclick=()=>{snd('click');openShop()};$('shopClose').onclick=()=>{$('shopOv').hidden=true};
$('pauseBtn').onclick=()=>{snd('click');setPause(!paused)};$('resumeBtn').onclick=()=>setPause(false);$('quitBtn').onclick=$('endQuit').onclick=()=>{snd('click');toTitle()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')setPause(true)});
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;if(!paused){time+=dt;update(dt);drawTask(dt)}if(me||state==='title')updateCamera(dt);renderer.render(scene,camera);requestAnimationFrame(frame)}
toTitle();requestAnimationFrame(frame);
window.__sc={startGame,doSabo,openTask,tDown:p=>tDown(p),tUp:p=>tUp(p),tMove:p=>tMove(p),report,get ents(){return ents},get me(){return me},get state(){return state},act,save,get mt(){return mt},get sabo(){return sabo},totalTasks,get bodies(){return bodies},get task(){return task},taskDone,castVote,useTarget};
});
