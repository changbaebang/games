/* 알록달록 밤친구들 — 밤에 깨어난 장난감 친구들 몰래 물건을 모으는 숨바꼭질 (1·2·3장).
   지도·밤 미션·친구 설정은 data.json. 무서운 장면 없이 "깜짝!" 하고 하트만 줄어요. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const W=()=>innerWidth,H=()=>innerHeight,$=id=>document.getElementById(id),TAU=Math.PI*2;
const SAVE='colorNight.save';
const setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const save=Object.assign({prog:{},done:{},stars:{}},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(_){return {}}})());
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(_){}};
const C=D.cell,WH=D.wallH,PL=D.player,NZ=D.noise;
const hasB=w=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0};
const JO={이가:['이','가'],을를:['을','를'],은는:['은','는'],에게:['에게','에게'],으로:['으로','로']};const josa=(w,k)=>w+(hasB(w)?JO[k][0]:JO[k][1]);

// ---------- three.js
const V3=A3D.view(D,{"fov":{"land":58,"port":72},"far":300,"camera":{"dist":15,"pitch":1.08,"distMin":8,"distMax":26,"zoomTop":64},"occlusion":{"mode":"xray"}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#2a2850'});
scene.add(new THREE.HemisphereLight(0xffffff,0x6a60a0,1));const sun=new THREE.DirectionalLight(0xffffff,.35);sun.position.set(8,30,12);scene.add(sun);
const SPH=new THREE.SphereGeometry(.5,14,10),CYL=new THREE.CylinderGeometry(.5,.5,1,16),CONE=new THREE.ConeGeometry(.5,1,12);const lam=A3D.lam;/* 색 이름 → 공통 재질 */
const fc={};const fade=c=>fc[c]||(fc[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c),transparent:true,opacity:.22,depthWrite:false}));
const glow=c=>new THREE.MeshBasicMaterial({color:new THREE.Color(c)});
const LAMP=glow('#fff4a0'),LAMP_HOT=glow('#ff8a5a'),coneM=c=>new THREE.MeshBasicMaterial({color:new THREE.Color(c),transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}),CONE_M=coneM('#fff4a0'),CONE_HOT=coneM('#ff8a5a');
function cube(m,w,h,d,x,y,z,par){return A3D.cube(typeof m==='string'?lam(m):m,w,h,d,x,y,z,par||world)}
function mesh(geo,m,par,sx,sy,sz,x,y,z){const k=new THREE.Mesh(geo,typeof m==='string'?lam(m):m);k.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);k.position.set(x||0,y||0,z||0);par.add(k);return k}
const emo=(e,size)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='96px sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(255,255,200,.9)';x.shadowBlur=14;x.fillText(e,64,70);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(size,size,1);return s};
const label=(text,color,size)=>A3D.label(text,color,size,{stroke:'rgba(30,20,60,.9)'});
const world=new THREE.Group();scene.add(world);

// ---------- 지도
let M=null,G=null,ROWS=0,COLS=0,OX=0,OZ=0,cellWall={},walls=[],trackLoop=[],castles=[],nestP=null,exitP=null,startP=null,exitMesh=null,basket=null;
const cx=c=>c*C-OX+C/2,cz=r=>r*C-OZ+C/2;const cellOf=(x,z)=>[Math.floor((z+OZ)/C),Math.floor((x+OX)/C)];
const chAt=(r,c)=>r<0||c<0||r>=ROWS||c>=COLS?'#':G[r][c];
const solidCell=(r,c)=>{const k=chAt(r,c);return k==='#'||k==='f'};
const roomOf=(x,z)=>{const [r,c]=cellOf(x,z);for(const m of M.rooms)if(r>=m.r0&&r<=m.r1&&c>=m.c0&&c<=m.c1)return m;return null};
const roomName=(x,z)=>{const m=roomOf(x,z);return m?m.name:'복도'};
const roomByName=n=>M.rooms.find(m=>m.name===n);
function freeNear(r,c){if(!solidCell(r,c))return [r,c];const seen=new Set([r*100+c]),q=[[r,c]];while(q.length){const [a,b]=q.shift();for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const nr=a+dr,nc=b+dc,k=nr*100+nc;if(seen.has(k)||nr<0||nc<0||nr>=ROWS||nc>=COLS||chAt(nr,nc)==='#')continue;if(!solidCell(nr,nc))return [nr,nc];seen.add(k);q.push([nr,nc])}}return [r,c]}
const roomMid=m=>freeNear((m.r0+m.r1)>>1,(m.c0+m.c1)>>1);
const P2=(rc)=>({x:cx(rc[1]),z:cz(rc[0])});
function bfsCells(r0,c0,r1,c1){if(solidCell(r1,c1))return null;const prev=new Map(),k=(r,c)=>r*100+c;prev.set(k(r0,c0),-1);const q=[[r0,c0]];let h=0;
  while(h<q.length){const [r,c]=q[h++];if(r===r1&&c===c1)break;for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+dr,nc=c+dc,kk=k(nr,nc);if(prev.has(kk)||solidCell(nr,nc))continue;prev.set(kk,k(r,c));q.push([nr,nc])}}
  if(!prev.has(k(r1,c1)))return null;const p=[];let cur=k(r1,c1);while(cur!==k(r0,c0)&&cur!==-1){p.unshift([Math.floor(cur/100),cur%100]);cur=prev.get(cur)}return p}
function clearWorld(){while(world.children.length)world.remove(world.children[0])}
function buildMap(mk){M=D.maps[mk];G=M.grid.map(r=>r.split(''));ROWS=G.length;COLS=G[0].length;OX=COLS*C/2;OZ=ROWS*C/2;cellWall={};walls=[];clearWorld();
  scene.background=new THREE.Color(M.bg||'#2a2850');
  // 바닥: 한 장의 그림(방 색·쌩쌩이 길)
  const px=16,cv=document.createElement('canvas');cv.width=COLS*px;cv.height=ROWS*px;const g=cv.getContext('2d');
  g.fillStyle='#5a5480';g.fillRect(0,0,cv.width,cv.height);
  const tints=['#ffffff','#ffe8f0','#e8f4ff','#fff4d8','#e8ffe8','#f4e8ff','#ffeede','#e0fff8','#fff8e0'];
  M.rooms.forEach((m,i)=>{g.fillStyle=M.floor;g.fillRect(m.c0*px,m.r0*px,(m.c1-m.c0+1)*px,(m.r1-m.r0+1)*px);g.globalAlpha=.45;g.fillStyle=tints[i%tints.length];g.fillRect(m.c0*px,m.r0*px,(m.c1-m.c0+1)*px,(m.r1-m.r0+1)*px);g.globalAlpha=1;
    g.strokeStyle='rgba(0,0,0,.06)';for(let r=m.r0;r<=m.r1;r++)for(let c=m.c0;c<=m.c1;c++)if((r+c)%2)g.strokeRect(c*px+1,r*px+1,px-2,px-2)});
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(G[r][c]!=='#'&&!roomOf(cx(c),cz(r))){g.fillStyle='#b8b0d8';g.fillRect(c*px,r*px,px,px)}
  // 쌩쌩이 길
  trackLoop=[];const mids=M.track.map(id=>roomMid(M.rooms.find(m=>m.id===id)));
  for(let i=0;i<mids.length;i++){const a=mids[i],b=mids[(i+1)%mids.length];const p=bfsCells(a[0],a[1],b[0],b[1])||[];if(!i)trackLoop.push(a);for(const q of p)trackLoop.push(q)}
  g.fillStyle='rgba(80,160,255,.55)';for(const [r,c] of trackLoop){g.beginPath();g.arc(c*px+px/2,r*px+px/2,px*.22,0,TAU);g.fill()}
  const tex=new THREE.CanvasTexture(cv);const fl=new THREE.Mesh(new THREE.PlaneGeometry(COLS*C,ROWS*C),new THREE.MeshLambertMaterial({map:tex,color:new THREE.Color('#b4aec4')}));fl.rotation.x=-Math.PI/2;world.add(fl);
  // 벽: 붙은 칸끼리 최대 3×3 으로 합쳐요 (그리기 횟수 줄이기)
  const used=new Set(),wc=M.wall||'#8a80c0';
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(G[r][c]!=='#'||used.has(r*100+c))continue;let w=1;while(w<3&&c+w<COLS&&G[r][c+w]==='#'&&!used.has(r*100+c+w))w++;let h=1;
    while(h<3&&r+h<ROWS){let ok=true;for(let k=0;k<w;k++)if(G[r+h][c+k]!=='#'||used.has((r+h)*100+c+k))ok=false;if(!ok)break;h++}
    const col=((r>>1)+(c>>1))%2?wc:shade(wc,.08);const x=cx(c)-C/2+w*C/2,z=cz(r)-C/2+h*C/2;const m=cube(col,w*C,WH,h*C,x,WH/2,z);const wo={m,base:lam(col),fade:fade(col)};walls.push(wo);
    for(let a=0;a<h;a++)for(let b=0;b<w;b++){used.add((r+a)*100+c+b);cellWall[(r+a)*100+c+b]=wo}}
  // 상자 더미
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(G[r][c]==='f'){const k=new THREE.Group();k.position.set(cx(c),0,cz(r));world.add(k);cube('#c8945a',C*.9,1,C*.9,0,.5,0,k);cube('#d8a86a',C*.6,.7,C*.6,(r%2?.1:-.1),1.35,0,k);cube('#8a6a3a',C*.92,.06,.12,0,1.01,0,k)}
  // 방 이름
  for(const m of M.rooms){const l=label(m.name,'#ffffff',3.2);l.position.set((cx(m.c0)+cx(m.c1))/2,WH+.9,cz(m.r0)+.3);world.add(l)}
  // 환풍구
  for(const [r,c] of M.vents){cube('#4a4a6a',1.5,.08,1.5,cx(c),.05,cz(r));for(let i=-1;i<=1;i++)cube('#2a2a40',1.3,.1,.14,cx(c),.08,cz(r)+i*.4)}
  // 통통 성(펄럭이에게서 빠져나오는 곳)
  castles=(M.castles||[]).map(rc=>{const p=P2(rc);const k=new THREE.Group();k.position.set(p.x,0,p.z);world.add(k);mesh(CYL,'#ff8ac8',k,1.6,.5,1.6,0,.25,0);mesh(CYL,'#ffe066',k,1.2,.12,1.2,0,.56,0);for(let i=0;i<4;i++){const a=i/4*TAU;mesh(CONE,['#6ab8ff','#7ad84a','#ff9a3a','#a87ae8'][i],k,.35,.6,.35,Math.sin(a)*.7,.8,Math.cos(a)*.7)}return p});
  nestP=M.nest?P2(M.nest):null;if(nestP){const k=new THREE.Group();k.position.set(nestP.x,0,nestP.z);world.add(k);const t=new THREE.Mesh(new THREE.TorusGeometry(.9,.25,6,14),lam('#a8783a'));t.rotation.x=-Math.PI/2;t.position.y=.2;k.add(t);const nl=label('둥지','#c8ff9a',2);nl.position.y=1.6;k.add(nl)}
  exitP=P2(M.exit);{const k=new THREE.Group();k.position.set(exitP.x,0,exitP.z);world.add(k);exitMesh={g:k,door:cube('#8a6a4a',1.8,2.4,.3,0,1.2,0,k),glow:new THREE.Mesh(new THREE.RingGeometry(.8,1.1,20),new THREE.MeshBasicMaterial({color:0x7aff9a,transparent:true,opacity:.85,side:THREE.DoubleSide})),tag:label('🚪 출구','#ffffff',2.4)};exitMesh.glow.rotation.x=-Math.PI/2;exitMesh.glow.position.y=.1;k.add(exitMesh.glow);exitMesh.tag.position.y=3;k.add(exitMesh.tag)}
  startP=P2(freeNear(M.start[0],M.start[1]))}
function shade(hex,k){const n=parseInt(hex.slice(1),16);const f=v=>clamp(Math.round(v+(255-v)*k),0,255);return '#'+[n>>16,n>>8&255,n&255].map(f).map(v=>v.toString(16).padStart(2,'0')).join('')}

// ---------- 나 (모자 달린 아이)
const ME=(()=>{const g=new THREE.Group(),body=new THREE.Group();g.add(body);mesh(SPH,'#ffd23f',body,.9,.95,.85,0,.55,0);mesh(SPH,'#ffe0c8',body,.62,.6,.5,0,.68,.2);
  for(const ex of [-.13,.13])mesh(SPH,'#2a2050',body,.1,.13,.08,ex,.72,.44);mesh(SPH,'#ff9ab0',body,.1,.06,.05,-.25,.6,.4);mesh(SPH,'#ff9ab0',body,.1,.06,.05,.25,.6,.4);
  for(const ex of [-.28,.28])mesh(SPH,'#ffd23f',body,.22,.3,.22,ex,1,0);mesh(SPH,'#ff6a5a',body,.3,.3,.3,0,1.05,-.2);
  const box=new THREE.Group();box.visible=false;g.add(box);cube('#c8945a',1.2,1.05,1.2,0,.52,0,box);cube('#a8743a',1.22,.06,.2,0,1.06,0,box);cube('#e8c48a',.5,.3,.02,0,.6,.61,box);
  const nm=label('나','#ffe066',1.8);nm.position.y=1.7;g.add(nm);scene.add(g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.94,1,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.06;scene.add(ring);ring.visible=false;
  const arrow=new THREE.Group();const ah=mesh(CONE,glow('#ffe066'),arrow,.5,.9,.5,0,0,0);ah.rotation.x=Math.PI/2;arrow.visible=false;scene.add(arrow);
  return {g,body,box,nm,ring,arrow}})();

// ---------- 밤친구 모양 (새로 만든 장난감 친구들)
function makeFriend(id){const f=D.friends[id],c=f.c,c2=f.c2,g=new THREE.Group(),body=new THREE.Group();g.add(body);const P={};
  const eyes=(y,z,s,par,closed)=>{for(const ex of [-.18,.18]){mesh(SPH,'#ffffff',par||body,closed?.0001:.24*s,.26*s,.12,ex*s,y,z);mesh(SPH,'#2a2050',par||body,.12*s,closed?.03:.14*s,.1,ex*s,closed?y:y-.02,z+.07)}};
  if(f.kind==='chase'){mesh(SPH,c,body,1.7,1.9,1.5,0,.95,0);mesh(SPH,c2,body,1.4,.5,1.3,0,1.8,0);eyes(1.25,.68,1.3);mesh(SPH,'#ff8aa8',body,.18,.1,.08,-.42,1.02,.66);mesh(SPH,'#ff8aa8',body,.18,.1,.08,.42,1.02,.66);
    P.armL=mesh(SPH,c,body,.4,.7,.4,-.85,.9,.1);P.armR=mesh(SPH,c,body,.4,.7,.4,.85,.9,.1)}
  else if(f.kind==='ear'){mesh(SPH,c,body,1.1,1.9,1,0,1,0);mesh(SPH,c2,body,.8,1,.4,0,.8,.35);eyes(1.45,.46,1.1,null,true);
    for(const s of [-1,1]){const a=new THREE.Group();a.position.set(s*.25,1.85,0);a.rotation.z=-s*.35;body.add(a);mesh(CYL,c,a,.07,1,.07,0,.5,0);mesh(SPH,c2,a,.3,.3,.3,0,1.05,0);P[s<0?'antL':'antR']=a}}
  else if(f.kind==='track'){const ball=new THREE.Group();ball.position.y=.85;body.add(ball);mesh(SPH,c,ball,1.7);const st=new THREE.Mesh(new THREE.TorusGeometry(.82,.09,6,24),lam(c2));ball.add(st);P.ball=ball;eyes(1.05,.8,1.1)}
  else if(f.kind==='vent'){const b=new THREE.Group();body.add(b);mesh(SPH,c,b,1.5,1.3,1.5,0,.45,0);mesh(SPH,c2,b,.7,.4,.5,0,.4,.5);eyes(.85,.62,1.2,b);P.blob=b;
    P.peek=new THREE.Group();body.add(P.peek);for(const ex of [-.25,.25]){mesh(SPH,glow('#fff4a0'),P.peek,.32,.36,.2,ex,.14,0);mesh(SPH,'#2a2050',P.peek,.14,.18,.1,ex,.14,.1)}}
  else if(f.kind==='fly'){const b=new THREE.Group();b.position.y=0;body.add(b);const nose=mesh(CONE,c,b,.9,1.8,.9,0,0,.3);nose.rotation.x=Math.PI/2;mesh(SPH,c,b,.95,.8,1.1,0,0,-.35);eyes(.25,.3,1,b);
    P.wl=new THREE.Group();P.wr=new THREE.Group();P.wl.position.set(-.3,.1,-.2);P.wr.position.set(.3,.1,-.2);b.add(P.wl,P.wr);cube(c2,1.6,.06,.9,-.8,0,0,P.wl);cube(c2,1.6,.06,.9,.8,0,0,P.wr);cube(c,.3,.5,.06,0,.3,-.8,b);P.fb=b}
  else if(f.kind==='watch'){mesh(CYL,c,body,1.1,1.9,1.1,0,.95,0);for(const y of [.5,1.3])mesh(CYL,c2,body,1.14,.22,1.14,0,y,0);mesh(CYL,'#ffffff',body,.9,.5,.9,0,2.15,0);P.lamp=mesh(SPH,LAMP,body,.8,.8,.8,0,2.2,0);mesh(CONE,c2,body,1.1,.5,1.1,0,2.65,0);
    mesh(SPH,'#ffffff',body,.7,.7,.2,0,1.6,.52);P.pupil=mesh(SPH,'#2a2050',body,.32,.32,.1,0,1.6,.62);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(2.2,f.sight*.9,16,1,true),CONE_M);cone.rotation.x=-Math.PI/2;cone.position.set(0,.4,f.sight*.45+.4);body.add(cone);P.cone=cone}
  else if(f.kind==='stomp'){mesh(CYL,c,body,1.5,1.2,1.5,0,.95,0);mesh(CYL,c2,body,1.56,.16,1.56,0,1.55,0);mesh(CYL,c2,body,1.56,.16,1.56,0,.35,0);mesh(CYL,'#fff8e8',body,1.4,.04,1.4,0,1.62,0);eyes(1.05,.76,1.1);
    for(const s of [-1,1])mesh(CYL,c,body,.25,.4,.25,s*.4,.15,0);P.sl=new THREE.Group();P.sr=new THREE.Group();P.sl.position.set(-.8,1.1,0);P.sr.position.set(.8,1.1,0);body.add(P.sl,P.sr);for(const s of [P.sl,P.sr]){mesh(CYL,'#c8945a',s,.1,1,.1,0,.4,0);mesh(SPH,'#ffffff',s,.25,.25,.25,0,.95,0)}}
  const nm=label(f.name,c,2.2);nm.position.y=f.kind==='watch'?3.4:f.kind==='fly'?1.2:f.kind==='vent'?1.6:2.6;g.add(nm);
  const mark=label('!','#ff6a3a',3);mark.position.y=nm.position.y+.9;mark.visible=false;g.add(mark);scene.add(g);return {g,body,nm,mark,P}}

// ---------- 놀이 상태
let nextAct=null,state='title',paused=false,time=0,chap=null,ni=0,night=null,F=[],items=[],progress=0,lastProg=0,exitOpen=false,toasts=0;
const me={x:0,z:0,vx:0,vz:0,face:0,walk:0,box:false,run:false,sneak:false,hearts:3,bag:0,inv:0,carried:null,str:0,noise:0,moving:false};
const timers=[];function later(t,fn){timers.push({t,fn})}
function chapter(id){return D.chapters.find(c=>c.id===id)}
function startNight(cid,n){document.body.classList.remove('title');chap=chapter(cid);ni=n;night=chap.nights[n];buildMap(chap.map);
  for(const f of F)scene.remove(f.m.g);F=[];
  // 물건 놓기: 시작 방을 빼고 방마다 고르게
  for(const it of items)world.remove(it.s);items=[];
  const sRoom=roomOf(startP.x,startP.z),drop=night.deliver?roomByName(night.deliver):null;
  let rooms=M.rooms.filter(m=>m!==sRoom&&m!==drop);if(night.escape)rooms=rooms.slice().sort((a,b)=>dist2(roomMidP(b),startP)-dist2(roomMidP(a),startP)).slice(0,Math.max(night.count+1,4));
  rooms=shuffle(rooms);const used=new Set();const I=D.items[night.item];
  for(let i=0;i<night.count;i++){const m=rooms[i%rooms.length];let rc=null;for(let t=0;t<40;t++){const r=Math.floor(rand(m.r0,m.r1+1)),c=Math.floor(rand(m.c0,m.c1+1));if(solidCell(r,c)||used.has(r*100+c)||used.has(r*100+c+1)||used.has(r*100+c-1)||used.has((r+1)*100+c)||used.has((r-1)*100+c))continue;rc=[r,c];break}
    if(!rc)rc=roomMid(m);used.add(rc[0]*100+rc[1]);const s=emo(I.e,night.escape?2:1.5);const p=P2(rc);s.position.set(p.x,.9,p.z);world.add(s);items.push({x:p.x,z:p.z,s,got:false,ph:Math.random()*TAU})}
  basket=null;if(drop){const p=P2(roomMid(drop));const k=new THREE.Group();k.position.set(p.x,0,p.z);world.add(k);mesh(CYL,'#ffb84a',k,1.8,.8,1.8,0,.4,0);mesh(CYL,'#ffe0a0',k,1.6,.05,1.6,0,.82,0);const t=label(I.e+' 여기에 넣어요','#ffffff',3.2);t.position.y=2.2;k.add(t);
    const ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.7,24),new THREE.MeshBasicMaterial({color:0xffe066,transparent:true,opacity:.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;k.add(ring);basket={x:p.x,z:p.z,room:drop,ring,k}}
  progress=0;exitOpen=false;exitMesh.g.visible=!!night.escape;exitMesh.glow.visible=false;exitMesh.door.material=lam('#8a6a4a');
  me.hearts=PL.hearts;me.bag=0;resetMe(startP);
  // 친구들: 시작 자리에서 먼 곳에
  const far=M.rooms.filter(m=>m!==sRoom).sort((a,b)=>dist2(roomMidP(b),startP)-dist2(roomMidP(a),startP));let fi=0;
  for(const id of night.friends){const d=D.friends[id];const f={id,d,x:0,z:0,vx:0,vz:0,face:0,walk:0,path:[],dest:null,st:'patrol',t:rand(0,1.5),m:makeFriend(id),seen:false,saw:false,lost:0,last:null,rep:0,stk:0,y:0,stomp:0,home:far[fi%far.length]};fi++;F.push(f)}
  for(const f of F)homeF(f);
  state='intro';paused=false;showIntro();hud()}
function dist2(a,b){return (a.x-b.x)**2+(a.z-b.z)**2}
const roomMidP=m=>P2(roomMid(m));
function resetMe(p){me.x=p.x;me.z=p.z;me.vx=me.vz=0;me.box=false;me.carried=null;me.str=0;me.inv=2.5;$('struggle').hidden=true;lastProg=time}
function homeF(f){const k=f.d.kind;f.path=[];f.st='patrol';f.saw=false;f.lost=0;f.last=null;f.t=rand(.5,2);f.y=0;
  if(k==='track'){let bi=0,bd=-1;for(let i=0;i<trackLoop.length;i+=3){const d=dist2(P2(trackLoop[i]),startP);if(d>bd){bd=d;bi=i}}f.ti=bi;const p=P2(trackLoop[bi]);f.x=p.x;f.z=p.z}
  else if(k==='vent'){const vs=M.vents.map(P2).sort((a,b)=>dist2(b,startP)-dist2(a,startP));const p=vs[F.filter(o=>o.d.kind==='vent').indexOf(f)%vs.length];f.vent=p;f.x=p.x;f.z=p.z;f.st='hide';f.t=rand(6,9)}
  else if(k==='fly'){const p=nestP||roomMidP(f.home);f.x=p.x;f.z=p.z;f.y=4.2;f.st='patrol'}
  else{const p=roomMidP(f.home);f.x=p.x+rand(-1,1);f.z=p.z+rand(-1,1)}}

// ---------- 보이는지·길 찾기
function los(ax,az,bx,bz){const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.5);for(let i=1;i<n;i++){const [r,c]=cellOf(ax+(bx-ax)*i/n,az+(bz-az)*i/n);if(solidCell(r,c))return false}return true}
function canSee(f){if(me.inv>0||me.carried)return false;const d=Math.hypot(me.x-f.x,me.z-f.z);if(d>f.d.sight)return false;
  if(me.box){const boxMove=me.moving;if(!(f.saw||(f.d.kind==='watch'&&boxMove)))return false}
  if(f.d.kind==='watch'&&f.st!=='chase'){let a=Math.atan2(me.x-f.x,me.z-f.z)-f.face;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>.75&&d>2.5)return false}
  return los(f.x,f.z,me.x,me.z)}
function goTo(e,x,z){const [r0,c0]=cellOf(e.x,e.z),[r1,c1]=cellOf(x,z);const t=freeNear(r1,c1);const p=bfsCells(r0,c0,t[0],t[1]);e.path=p||[];e.path.push([x,z,1]);if(!p)e.path=[];e.dest={x,z};return !!p}
function hit(x,z,R){for(const [ox,oz] of [[-R,-R],[R,-R],[-R,R],[R,R]]){const [r,c]=cellOf(x+ox,z+oz);if(solidCell(r,c))return true}return false}
function move(e,dt,mx,mz,sp,R){e.vx+=clamp(mx*sp-e.vx,-40*dt,40*dt);e.vz+=clamp(mz*sp-e.vz,-40*dt,40*dt);let nx=e.x+e.vx*dt;if(hit(nx,e.z,R)){nx=e.x;e.vx=0}e.x=nx;let nz=e.z+e.vz*dt;if(hit(e.x,nz,R)){nz=e.z;e.vz=0}e.z=nz;
  const v=Math.hypot(e.vx,e.vz);if(v>.3)e.face=Math.atan2(e.vx,e.vz);e.walk+=dt*v*2;return v}
function follow(e,dt,sp){if(!e.path.length){move(e,dt,0,0,sp,.4);return false}const p=e.path[0];const tx=p[2]?p[0]:cx(p[1]),tz=p[2]?p[1]:cz(p[0]);const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);
  if(d<(p[2]?.35:.5)){e.path.shift();return e.path.length>0}const v=move(e,dt,dx/d,dz/d,sp,.4);
  if(v<.2){e.stk+=dt;if(e.stk>1.2){e.stk=0;if(e.dest)goTo(e,e.dest.x,e.dest.z);else e.path=[]}}else e.stk=0;return true}
function randomSpot(m){m=m||pick(M.rooms);for(let t=0;t<30;t++){const r=Math.floor(rand(m.r0,m.r1+1)),c=Math.floor(rand(m.c0,m.c1+1));if(!solidCell(r,c))return P2([r,c])}return roomMidP(m)}

// ---------- 밤친구 움직임
function caught(f){if(state!=='play'||me.inv>0)return;
  if(f.d.kind==='fly'){me.carried=f;me.str=0;me.box=false;f.st='carry';snd('whoosh');toast('🪁 '+josa(f.d.name,'이가')+' 잡아 올렸어요!');$('struggle').hidden=false;return}
  me.hearts--;state='caught';snd('pop');joyEnd();
  const face=$('cFace');face.style.background=`radial-gradient(circle at 50% 75%, ${f.d.c2} 0 22%, ${f.d.c} 23%)`;setT($('cTitle'),'깜짝!');setT($('cTxt'),josa(f.d.name,'이가')+' "찾았다~!" 하고 웃어요. 하트 '+Math.max(0,me.hearts)+'개 남았어요');$('caughtOv').hidden=false;
  later(1.7,()=>{$('caughtOv').hidden=true;if(me.hearts<=0){state='fail';$('failOv').hidden=false;snd('lose');return}state='play';resetMe(startP);for(const o of F)homeF(o);toast('❤️ 다시 살금살금!')})}
function stompAt(f){f.stomp=7;snd('slam');A3D&&shock(f.x,f.z,f.d.c);toast('🥁 쿵! 친구들이 몰려와요');for(const o of F){if(o===f||o.d.kind==='track'||o.d.kind==='vent')continue;if(Math.hypot(o.x-f.x,o.z-f.z)<D.stompR){o.st='search';o.t=6;if(o.d.kind==='fly'){o.tx=me.x;o.tz=me.z}else goTo(o,me.x,me.z)}}}
const shocks=[];function shock(x,z,c){const r=new THREE.Mesh(new THREE.RingGeometry(.8,1.1,32),new THREE.MeshBasicMaterial({color:new THREE.Color(c),transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.set(x,.15,z);scene.add(r);shocks.push({r,t:0})}
function updFriend(f,dt){const k=f.d.kind,dP=Math.hypot(me.x-f.x,me.z-f.z);f.mk=false;
  if(k==='track'){const tgt=P2(trackLoop[(f.ti+1)%trackLoop.length]);const dx=tgt.x-f.x,dz=tgt.z-f.z,d=Math.hypot(dx,dz),s=f.d.speed*dt;if(d<=s){f.x=tgt.x;f.z=tgt.z;f.ti=(f.ti+1)%trackLoop.length}else{f.x+=dx/d*s;f.z+=dz/d*s;f.face=Math.atan2(dx,dz)}f.walk+=dt*f.d.speed;
    if(dP<D.catchR+.3&&!me.carried&&me.inv<=0)caught(f);f.mk=dP<7;return}
  if(k==='vent'){f.t-=dt;const near=dP<f.d.sight&&!me.box&&me.inv<=0&&!me.carried;
    if(f.st==='hide'){if(near){f.st='peek';f.t=.75;snd('pop')}else if(f.t<=0){f.st='move';f.t=1.6;snd('whoosh')}}
    else if(f.st==='peek'){f.mk=true;if(f.t<=0){if(dP<f.d.sight+.7&&!me.box)caught(f);f.st='hide';f.t=rand(3,5)}}
    else if(f.st==='move'){if(f.t<=0){const vs=M.vents.map(P2).filter(v=>Math.hypot(v.x-me.x,v.z-me.z)>4&&!F.some(o=>o!==f&&o.vent===v));const ch=pick(vs.length?vs:M.vents.map(P2));f.vent=ch;f.x=ch.x;f.z=ch.z;f.st='hide';f.t=rand(6,10)}}
    return}
  if(k==='fly'){f.stomp=Math.max(0,f.stomp-dt);
    if(f.st==='carry'){const tgt=nestP||startP;const dx=tgt.x-f.x,dz=tgt.z-f.z,d=Math.hypot(dx,dz),s=f.d.speed*.55*dt;if(d>s){f.x+=dx/d*s;f.z+=dz/d*s;f.face=Math.atan2(dx,dz)}me.x=f.x;me.z=f.z;f.y+=(3.2-f.y)*dt*3;
      if(d<.6){me.hearts--;me.carried=null;$('struggle').hidden=true;snd('thud');f.st='rest';f.t=D.flyCarry;me.x=tgt.x;me.z=tgt.z;const fr=freeNear(...cellOf(me.x,me.z));me.x=cx(fr[1]);me.z=cz(fr[0]);me.inv=3;
        if(me.hearts<=0){state='fail';$('failOv').hidden=false;snd('lose')}else toast('🪺 둥지에 내려놨어요! 하트 '+me.hearts+'개')}return}
    f.y+=(4.2-f.y)*dt*2;
    if(f.st==='rest'){f.t-=dt;if(f.t<=0)f.st='patrol';}
    const sees=f.st!=='rest'&&canSee(f);if(sees&&f.st!=='chase'&&f.st!=='notice'){f.st='notice';f.t=D.notice;snd('alert')}
    if(f.st==='notice'){f.mk=true;f.t-=dt;if(f.t>0)return;f.st=sees?'chase':'patrol'}
    if(sees&&f.st==='chase'){f.lost=0;f.tx=me.x;f.tz=me.z}
    if(f.st==='chase'){f.mk=true;if(!sees){f.lost+=dt;if(f.lost>2){f.st='patrol';f.tx=null}}const dx=f.tx-f.x,dz=f.tz-f.z,d=Math.hypot(dx,dz);if(sees){f.tx=me.x;f.tz=me.z}if(d>.1){const s=f.d.chase*dt;f.x+=dx/d*Math.min(s,d);f.z+=dz/d*Math.min(s,d);f.face=Math.atan2(dx,dz)}f.y+=(1.6-f.y)*dt*4;
      if(dP<1.2&&sees)caught(f);return}
    if(f.st==='search'){f.t-=dt;if(f.t<=0)f.st='patrol'}
    if(f.tx==null||Math.hypot(f.tx-f.x,f.tz-f.z)<.5){const p=randomSpot();f.tx=p.x;f.tz=p.z}
    const dx=f.tx-f.x,dz=f.tz-f.z,d=Math.hypot(dx,dz);if(d>.1){const s=f.d.speed*dt;f.x+=dx/d*Math.min(s,d);f.z+=dz/d*Math.min(s,d);f.face=Math.atan2(dx,dz)}return}
  // 걷는 친구들 (chase · ear · watch · stomp)
  f.stomp=Math.max(0,f.stomp-dt);const sees=k!=='ear'&&canSee(f);
  if(k==='ear'&&me.noise>0&&dP<me.noise&&me.inv<=0&&!me.carried){if(f.st!=='listen')snd('tick');f.st='listen';f.lost=0;f.last={x:me.x,z:me.z};f.rep-=dt;if(f.rep<=0){f.rep=.4;goTo(f,me.x,me.z)}}
  if(sees&&f.st!=='chase'&&f.st!=='notice'){f.st='notice';f.t=D.notice;f.face=Math.atan2(me.x-f.x,me.z-f.z);snd('alert')}
  if(f.st==='notice'){f.mk=true;move(f,dt,0,0,0,.4);f.t-=dt;if(f.t>0)return;if(!sees){f.st='search';f.t=1.5;f.path=[];return}if(k==='stomp'&&f.stomp<=0)stompAt(f)}
  if(sees){f.st='chase';f.lost=0;f.last={x:me.x,z:me.z};f.rep-=dt;if(f.rep<=0){f.rep=.35;goTo(f,me.x,me.z)}}
  if(f.st==='chase'||f.st==='listen'){f.mk=true;if(!sees&&f.st==='chase'){f.lost+=dt;if(f.lost>2.4||!f.path.length){f.st='search';f.t=2;f.path=[]}}
    if(f.st==='listen'&&!f.path.length){f.st='search';f.t=2.5}
    follow(f,dt,f.d.chase*(f.st==='listen'?.9:1));
    const can=!me.box||f.saw||(k==='watch'&&me.moving);if(dP<D.catchR&&can&&k!=='ear'||dP<D.catchR&&k==='ear'&&!me.box)caught(f);return}
  if(f.st==='search'){f.t-=dt;if(f.path.length)follow(f,dt,f.d.speed*1.2);else{move(f,dt,0,0,0,.4);f.face+=dt*2.2}if(f.t<=0&&!f.path.length)f.st='patrol';
    if(dP<D.catchR&&!me.box&&me.inv<=0)caught(f);return}
  // 둘러보기
  if(!f.path.length){f.t-=dt;move(f,dt,0,0,0,.4);if(f.t<=0){const m=Math.random()<.5?f.home:pick(M.rooms);const p=randomSpot(m);goTo(f,p.x,p.z);f.t=rand(.8,2.2)}}else follow(f,dt,f.d.speed);
  if(dP<D.catchR&&!me.box&&me.inv<=0)caught(f)}

// ---------- 입력
const keys={},joy={x:0,y:0};let runT=false,sneakT=false;
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){if(state==='play'||paused)setPause(!paused);return}keys[e.code]=true;if(e.repeat)return;
  if(e.code==='Space'||e.code==='KeyH'||e.code==='KeyE'){e.preventDefault();act('box')}else if(e.code==='KeyC'||e.code==='ControlLeft')act('sneak');else if(e.code==='KeyR')act('run')});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jO={x:0,y:0};
function joyMove(e){let x=e.clientX-jO.x,y=e.clientY-jO.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(paused||state!=='play')return;if(jid===null){jid=e.pointerId;jO={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');try{cv.setPointerCapture(e.pointerId)}catch(_){}joyMove(e)}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid)joyMove(e)});const pEnd=e=>{if(e.pointerId===jid)joyEnd()};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
for(const [id,a] of [['bBox','box'],['bRun','run'],['bSneak','sneak']])$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();act(a)});
function act(a){if(state!=='play'||paused)return;
  if(a==='box'){if(me.carried){me.str++;snd('bounce',1+me.str*.05);const onC=castles.some(p=>Math.hypot(p.x-me.x,p.z-me.z)<2.2);if(onC||me.str>=12)escapeFly(onC);return}
    me.box=!me.box;snd(me.box?'place':'click');if(me.box){for(const f of F)f.saw=f.st==='chase'&&canSeeRaw(f)}else for(const f of F)f.saw=false;return}
  if(a==='run'){runT=!runT;if(runT)sneakT=false;snd('click')}
  if(a==='sneak'){sneakT=!sneakT;if(sneakT)runT=false;snd('click')}}
function canSeeRaw(f){const d=Math.hypot(me.x-f.x,me.z-f.z);return d<=Math.max(f.d.sight,3)&&los(f.x,f.z,me.x,me.z)}
function escapeFly(onC){const f=me.carried;me.carried=null;$('struggle').hidden=true;f.st='rest';f.t=4;const fr=freeNear(...cellOf(me.x,me.z));me.x=cx(fr[1]);me.z=cz(fr[0]);me.inv=2.2;snd(onC?'jump2':'jump');toast(onC?'🏰 통통! 빠져나왔어요':'💪 버둥버둥 탈출!')}

// ---------- 갱신
function toast(t){const el=$('toast');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function update(dt){for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].fn;timers.splice(i,1);f()}}
  for(let i=shocks.length-1;i>=0;i--){const s=shocks[i];s.t+=dt;s.r.scale.setScalar(1+s.t*18);s.r.material.opacity=Math.max(0,.8-s.t*.8);if(s.t>1){scene.remove(s.r);shocks.splice(i,1)}}
  if(state!=='play')return;
  me.inv=Math.max(0,me.inv-dt);
  // 나
  if(!me.carried){let mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x,mz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+joy.y;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
    if(window.__auto){const r=window.__auto(dt);mx=r[0];mz=r[1]}
    const run=(keys.ShiftLeft||keys.ShiftRight||runT)&&!me.box,sn=sneakT&&!run;const sp=me.box?PL.box:run?PL.run:sn?PL.sneak:PL.walk;const v=move(me,dt,mx,mz,sp,.36);me.moving=v>.6;
    me.mode=me.box?'box':run?'run':sn?'sneak':'walk';me.noise=!me.moving?0:me.box?NZ.sneak:run?NZ.run:sn?NZ.sneak:NZ.walk}
  else{me.moving=false;me.noise=0}
  // 물건
  const I=D.items[night.item];const cap=night.deliver?3:99;
  for(const it of items){if(it.got)continue;if(Math.hypot(it.x-me.x,it.z-me.z)<1.25&&!me.carried){if(me.bag>=cap){if(!it.full||time-it.full>3){it.full=time;toast('🎒 가방이 가득! '+night.deliver+'에 넣어요')}continue}
    it.got=true;world.remove(it.s);snd('coin');lastProg=time;if(night.deliver){me.bag++}else{progress++;checkGoal()}}}
  if(basket&&me.bag>0&&roomOf(me.x,me.z)===basket.room){progress+=me.bag;me.bag=0;snd('goal');lastProg=time;toast(I.e+' 쏙! '+progress+' / '+night.count);checkGoal()}
  if(exitOpen&&Math.hypot(exitP.x-me.x,exitP.z-me.z)<1.6){chapterClear();return}
  for(const f of F)if(state==='play')updFriend(f,dt);
  if(me.carried){$('strFill').style.width=Math.min(100,me.str/12*100)+'%';setT($('strTip'),castles.length?'📦 버튼을 마구! 통통 성 위면 바로 탈출':'📦 버튼을 마구 눌러요!')}
  hud()}
function checkGoal(){if(progress<night.count)return;if(night.escape){if(!exitOpen){exitOpen=true;exitMesh.glow.visible=true;exitMesh.door.material=lam('#7aff9a');snd('level');toast('🚪 출구가 열렸어요! 탈출!')}return}
  nightClear()}
function nightClear(){state='morning';snd('win');joyEnd();const st=me.hearts;const key=chap.id+'_'+ni;save.stars[key]=Math.max(save.stars[key]||0,st);save.prog[chap.id]=Math.max(save.prog[chap.id]||0,ni+1);store();Arcade.record&&Arcade.record('colorNightNights',D.chapters.reduce((a,c)=>a+(save.prog[c.id]||0),0));
  setT($('mTitle'),'아침이 왔어요!');setT($('mTxt'),night.name+' 성공! 친구들이 다시 잠들었어요.');setT($('mStars'),'⭐'.repeat(st)+'☆'.repeat(PL.hearts-st));const last=ni+1>=chap.nights.length;nextAct=last?null:(()=>startNight(chap.id,ni+1));setT($('nextBtn'),last?'처음 화면':'다음 밤');$('mornOv').hidden=false}
function chapterClear(){state='morning';snd('win');joyEnd();const st=me.hearts;const key=chap.id+'_'+ni;save.stars[key]=Math.max(save.stars[key]||0,st);save.prog[chap.id]=chap.nights.length;save.done[chap.id]=1;store();Arcade.record&&Arcade.record('colorNightChaps',Object.keys(save.done).length);
  const nx=D.chapters[D.chapters.indexOf(chap)+1];setT($('mTitle'),'탈출 성공! 🎉');setT($('mTxt'),chap.name+'을 모두 끝냈어요! '+(nx?'다음은 '+nx.name+'!':'세 장을 모두 끝냈어요. 최고!'));setT($('mStars'),'⭐'.repeat(st)+'☆'.repeat(PL.hearts-st));
  nextAct=nx?(()=>startNight(nx.id,0)):null;setT($('nextBtn'),nx?nx.name.split(' · ')[0]+' 하러 가기':'처음 화면');$('mornOv').hidden=false}
$('nextBtn').onclick=()=>{snd('click');$('mornOv').hidden=true;const f=nextAct;nextAct=null;if(f)f();else toTitle()};
function hud(){if(!night)return;const I=D.items[night.item];setT($('nightName'),chap.name+' · '+night.name);
  let g=I.e+' '+I.name+' '+progress+' / '+night.count;if(night.deliver)g+=' → '+night.deliver;if(exitOpen)g='🚪 출구로 탈출!';setT($('goal'),g);$('barFill').style.width=(progress/night.count*100)+'%';
  setT($('hearts'),'❤️'.repeat(Math.max(0,me.hearts))+'🤍'.repeat(Math.max(0,PL.hearts-me.hearts)));setT($('bag'),night.deliver?'🎒 '+me.bag+'/3':'');
  setT($('roomName'),M?roomName(me.x,me.z):'');const mt=$('modeTag');const md=me.carried?'':me.mode;mt.className=md||'';setT(mt,me.carried?'🪁 버둥버둥!':md==='box'?'📦 상자 속':md==='run'?'🏃 달리는 중 (소리 큼)':md==='sneak'?'🤫 살금살금':'');
  $('bBox').classList.toggle('on',me.box);$('bBox').classList.toggle('str',!!me.carried);setT($('boxTxt'),me.carried?'버둥!':me.box?'나오기':'숨기');$('bRun').classList.toggle('on',runT);$('bSneak').classList.toggle('on',sneakT)}

// ---------- 그리기
function hintTarget(){if(exitOpen)return exitP;if(basket&&(me.bag>=3||(me.bag>0&&!items.some(i=>!i.got))))return basket;const showAll=time-lastProg>D.hint;if(!showAll&&!(basket&&me.bag>0&&time-lastProg>D.hint*.5))return null;
  let best=null,bd=1e9;for(const it of items){if(it.got)continue;const d=dist2(it,me);if(d<bd){bd=d;best=it}}return best}
function draw(dt){const T=time;
  // 나
  const g=ME.g;g.visible=!!night&&state!=='title';g.position.set(me.x,me.carried?me.carried.y-1.2:0,me.z);let d=me.face-g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));g.rotation.y+=d*Math.min(1,dt*12);
  ME.body.visible=!me.box;ME.box.visible=me.box;ME.body.position.y=me.moving?Math.abs(Math.sin(me.walk*1.4))*.12:0;ME.box.position.y=me.box&&me.moving?Math.abs(Math.sin(me.walk*1.4))*.08:0;
  ME.body.rotation.z=me.carried?Math.sin(T*18)*.3:0;
  if(me.inv>0&&!me.carried)ME.body.visible=!me.box&&Math.sin(T*20)>-.3;
  const ears=F.some(f=>f.d.kind==='ear');ME.ring.visible=ears&&me.noise>0&&state==='play';if(ME.ring.visible){ME.ring.position.set(me.x,.06,me.z);ME.ring.scale.setScalar(me.noise)}
  const ht=state==='play'&&!me.carried?hintTarget():null;ME.arrow.visible=!!ht;if(ht){const a=Math.atan2(ht.x-me.x,ht.z-me.z);ME.arrow.position.set(me.x+Math.sin(a)*1.7,.5+Math.sin(T*5)*.1,me.z+Math.cos(a)*1.7);ME.arrow.rotation.y=a}
  // 물건
  for(const it of items)if(!it.got)it.s.position.y=.9+Math.sin(T*2.5+it.ph)*.18;
  if(basket)basket.ring.material.opacity=me.bag>0?.5+Math.sin(T*6)*.4:.35;
  if(exitMesh&&exitOpen)exitMesh.glow.scale.setScalar(1+Math.sin(T*5)*.15);
  // 친구들
  let alarm=false;
  for(const f of F){const m=f.m,k=f.d.kind,P=m.P;m.g.position.set(f.x,f.y,f.z);let dd=f.face-m.g.rotation.y;dd=Math.atan2(Math.sin(dd),Math.cos(dd));m.g.rotation.y+=dd*Math.min(1,dt*8);
    const hop=Math.abs(Math.sin(f.walk*1.2));m.mark.visible=!!f.mk&&state==='play';if(f.mk&&k!=='track')alarm=true;
    if(k==='chase'){m.body.position.y=hop*.18;m.body.scale.set(1+hop*.04,1-hop*.05,1);P.armL.rotation.x=Math.sin(f.walk)*.6;P.armR.rotation.x=-Math.sin(f.walk)*.6}
    else if(k==='ear'){m.body.position.y=hop*.12;P.antL.rotation.x=Math.sin(T*3)*.25;P.antR.rotation.x=Math.sin(T*3+1)*.25;if(f.st==='listen'){P.antL.rotation.z=.15;P.antR.rotation.z=-.15}else{P.antL.rotation.z=.35;P.antR.rotation.z=-.35}}
    else if(k==='track'){P.ball.rotation.x+=dt*f.d.speed*1.2}
    else if(k==='vent'){const up=f.st==='peek';P.blob.visible=up;P.peek.visible=f.st==='hide';P.blob.position.y=up?Math.min(0,-1+(.75-f.t)*5):-1;P.blob.scale.set(1+Math.sin(T*10)*.06,1-Math.sin(T*10)*.06,1);P.peek.scale.setScalar(Math.sin(T*1.3+f.x)>.92?.15:1);m.nm.visible=up||Math.hypot(me.x-f.x,me.z-f.z)<8;m.g.visible=f.st!=='move'}
    else if(k==='fly'){const fl=Math.sin(T*(f.st==='chase'?16:8))*.5;P.wl.rotation.z=fl;P.wr.rotation.z=-fl;P.fb.rotation.x=f.st==='chase'?.35:0}
    else if(k==='watch'){{const hot=f.st==='chase';if(P.hot!==hot){P.hot=hot;P.lamp.material=hot?LAMP_HOT:LAMP;P.cone.material=hot?CONE_HOT:CONE_M}}m.body.position.y=hop*.08;if(f.st==='search')m.body.rotation.y=Math.sin(T*2)*.8;else m.body.rotation.y=0}
    else if(k==='stomp'){m.body.position.y=hop*.12;const s=f.stomp>6?Math.sin(T*30)*.8:Math.sin(f.walk)*.3;P.sl.rotation.x=s;P.sr.rotation.x=-s}}
  $('alarm').className=alarm&&state==='play'?'on':''}

// ---------- 카메라·시야
let camD=V3.camera.dist,DIST=V3.camera.dist;const PITCH=V3.camera.pitch;const CAM=A3D.cam(A3D.occlusion(V3,{objects:()=>walls.map(w=>w.m),player:()=>ME.g}));
A3D.zoom(V3,{get:()=>DIST,set:v=>{DIST=v},wheelEl:cv});
const fadedNow=new Set();
function updateCamera(dt){if(state==='title'||!M){camera.position.set(Math.sin(time*.1)*12,36,Math.cos(time*.1)*10+18);camera.lookAt(0,0,0);return}
  const tgt={x:me.x,y:1,z:me.z};camD+=(DIST-camD)*Math.min(1,dt*6);camera.position.set(tgt.x,tgt.y+Math.sin(PITCH)*camD,tgt.z+Math.cos(PITCH)*camD);camera.lookAt(tgt.x,tgt.y,tgt.z);CAM.fix(camera,tgt.x,tgt.y,tgt.z);
  // 나와 카메라 사이 벽은 투명하게
  fadedNow.clear();for(const oy of [1.3,.3])for(const ox of [-.5,0,.5]){const ax=me.x+ox,ay=oy,az=me.z,bx=camera.position.x+ox,by=camera.position.y,bz=camera.position.z,L=Math.hypot(bx-ax,by-ay,bz-az);for(let t=.25;t<L;t+=.25){const y=ay+(by-ay)*t/L;if(y>WH+.2)break;const [r,c]=cellOf(ax+(bx-ax)*t/L,az+(bz-az)*t/L);const w=cellWall[r*100+c];if(w)fadedNow.add(w)}}
  for(const w of walls){const m=fadedNow.has(w)?w.fade:w.base;if(w.m.material!==m)w.m.material=m}
  // 밤: 내 주변만 밝게
  const vis=$('vision');const R=11;const a=new THREE.Vector3(me.x,0,me.z).project(camera),b=new THREE.Vector3(me.x+R,0,me.z).project(camera);
  const sx=(a.x+1)/2*W(),sy=(1-a.y)/2*H(),rp=Math.abs(b.x-a.x)/2*W();const key=Math.round(sx)+','+Math.round(sy)+','+Math.round(rp);if(vis._k!==key){vis._k=key;vis.style.background=`radial-gradient(circle ${Math.round(rp)}px at ${Math.round(sx)}px ${Math.round(sy)}px, rgba(20,12,50,0) 60%, rgba(20,12,50,.72) 100%)`}}

// ---------- 화면들
function showIntro(){setT($('inChap'),chap.name);setT($('inNight'),night.name);setT($('inSay'),night.say);const box=$('inFriends');box.innerHTML='';
  const prev=new Set();for(let i=0;i<ni;i++)for(const id of chap.nights[i].friends)prev.add(id);
  for(const id of night.friends){const f=D.friends[id];const d=document.createElement('div');d.className='fchip'+(prev.has(id)?'':' new');const i=document.createElement('i');i.style.background=`radial-gradient(circle at 50% 75%, ${f.c2} 0 22%, ${f.c} 23%)`;const s=document.createElement('span');s.textContent=(prev.has(id)?'':'NEW ')+f.name;d.title=f.say;d.append(i,s);box.appendChild(d)}
  const nf=night.friends.filter(id=>!prev.has(id));if(nf.length){const p=document.createElement('p');p.className='small';p.style.width='100%';p.textContent=nf.map(id=>D.friends[id].name+': '+D.friends[id].say).join(' / ');box.appendChild(p)}
  for(const id of ['titleOv','mornOv','failOv','pauseOv','caughtOv','dexOv'])$(id).hidden=true;$('introOv').hidden=false;snd('select')}
$('goBtn').onclick=()=>{snd('go');$('introOv').hidden=true;state='play';lastProg=time;toast('🌙 '+night.name+' 시작!')};
function toTitle(){state='title';paused=false;night=null;for(const f of F)scene.remove(f.m.g);F=[];clearWorld();M=null;items=[];$('alarm').className='';$('vision').style.background='';$('vision')._k='';$('struggle').hidden=true;
  for(const id of ['pauseOv','mornOv','failOv','introOv','caughtOv','dexOv'])$(id).hidden=true;$('titleOv').hidden=false;document.body.classList.add('title');chapUI()}
function chapUI(){const box=$('chapters');box.innerHTML='';const cols=['#6a5ae8','#3a9ac8','#c85a8a'];
  D.chapters.forEach((c,i)=>{const d=document.createElement('div');d.className='chap';d.style.background=cols[i%3];const b=document.createElement('b');b.textContent=(save.done[c.id]?'🏆 ':'')+c.name;const p=save.prog[c.id]||0;const dots=document.createElement('span');dots.className='dots';dots.textContent=c.nights.map((_,j)=>j<p?'●':'○').join('');
    const nb=document.createElement('div');nb.className='nights';c.nights.forEach((n,j)=>{const bt=document.createElement('button');bt.textContent=(j<p?'⭐'.repeat(save.stars[c.id+'_'+j]||0)+' ':'')+n.name;bt.disabled=j>p;if(j<p)bt.className='done';bt.onclick=()=>{snd('click');startNight(c.id,j)};nb.appendChild(bt)});
    d.append(b,dots,nb);box.appendChild(d)})}
$('dexBtn').onclick=()=>{snd('click');const box=$('dexList');box.innerHTML='';for(const id in D.friends){const f=D.friends[id];const r=document.createElement('div');r.className='dex';const i=document.createElement('i');i.style.background=`radial-gradient(circle at 50% 78%, ${f.c2} 0 20%, ${f.c} 21%)`;const t=document.createElement('div');const b=document.createElement('b');b.textContent=f.name;const s=document.createElement('span');s.textContent=' '+f.say;t.append(b,document.createElement('br'),s);r.append(i,t);box.appendChild(r)}$('dexOv').hidden=false};
$('dexClose').onclick=()=>{$('dexOv').hidden=true};
function setPause(on){if(state!=='play')on=false;paused=on;$('pauseOv').hidden=!on;if(on){joyEnd();for(const k in keys)keys[k]=false}}
$('pauseBtn').onclick=()=>{snd('click');if(state==='play'||paused)setPause(!paused)};$('resumeBtn').onclick=()=>setPause(false);
$('restartBtn').onclick=()=>{snd('click');paused=false;$('pauseOv').hidden=true;startNight(chap.id,ni)};
$('quitBtn').onclick=$('mQuit').onclick=$('fQuit').onclick=()=>{snd('click');toTitle()};
$('retryBtn').onclick=()=>{snd('click');startNight(chap.id,ni)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')setPause(true)});
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;if(!paused){time+=dt;update(dt);if(night)draw(dt)}updateCamera(dt);renderer.render(scene,camera);requestAnimationFrame(frame)}
toTitle();requestAnimationFrame(frame);
window.__cn={startNight,act,go:()=>$('goBtn').onclick(),get me(){return me},get F(){return F},get items(){return items},get state(){return state},get progress(){return progress},get night(){return night},get basket(){return basket},get exitP(){return exitP},get exitOpen(){return exitOpen},get M(){return M},cellOf,bfsCells,P2,save,setState:s=>{state=s}};
});
