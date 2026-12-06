/* 딱딱 야구 — 칠 때는 공이 홈에 올 때 맞춰 치기, 던질 때는 공 종류와 자리 고르기. 3회 경기 또는 홈런 더비.
   공 종류·타이밍·컴퓨터 친구 실력은 data.json (미터 단위). */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,pick=a=>a[Math.floor(Math.random()*a.length)];
const V3=A3D.view(D,{"fov":{"land":50,"port":68},"far":400,"camera":{"dist":0,"pitch":0}});// 3D 설정: data.json 의 view3d (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#7ac8ff'});
scene.add(new THREE.HemisphereLight(0xffffff,0x5a8a4a,.9));const sun=new THREE.DirectionalLight(0xffffff,.5);sun.position.set(-20,40,20);scene.add(sun);
const lam=A3D.lam,MZ=-18.4,FEN=D.fence;
// ---------- 야구장
const grass=new THREE.Mesh(new THREE.CircleGeometry(FEN+20,48,Math.PI*.25-.1,Math.PI*.5+.2),lam('#5ac85a'));grass.rotation.x=-Math.PI/2;scene.add(grass);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lam('#4aa84a'));ground.rotation.x=-Math.PI/2;ground.position.y=-.05;scene.add(ground);
const dirt=new THREE.Mesh(new THREE.CircleGeometry(29,40,Math.PI*.25-.05,Math.PI*.5+.1),lam('#d89a5a'));dirt.rotation.x=-Math.PI/2;dirt.position.y=.01;scene.add(dirt);
const inf=new THREE.Mesh(new THREE.PlaneGeometry(19,19),lam('#5ac85a'));inf.rotation.x=-Math.PI/2;inf.rotation.z=Math.PI/4;inf.position.set(0,.02,-19.4);scene.add(inf);
const mound=new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.9,.25,24),lam('#d89a5a'));mound.position.set(0,.12,MZ);scene.add(mound);
const BASE=[[19.4,-19.4],[0,-38.8],[-19.4,-19.4]];for(const [x,z] of BASE)A3D.cube(lam('#ffffff'),.6,.08,.6,x,.05,z,scene);
const plate=new THREE.Mesh(new THREE.CircleGeometry(.4,5),lam('#ffffff'));plate.rotation.x=-Math.PI/2;plate.position.set(0,.03,0);scene.add(plate);
for(const s of [-1,1])A3D.cube(lam('#ffffff'),.1,.03,FEN*1.05,s*FEN*.37,.04,-FEN*.37,scene).rotation.y=s*Math.PI/4;
// 담장·관중
const fence=new THREE.Mesh(new THREE.CylinderGeometry(FEN,FEN,3,48,1,true,Math.PI*.75,Math.PI*.5),new THREE.MeshLambertMaterial({color:0x2a6a3a,side:THREE.DoubleSide}));fence.position.y=1.5;scene.add(fence);
const stand=new THREE.Mesh(new THREE.CylinderGeometry(FEN+18,FEN+3,14,48,1,true,Math.PI*.75,Math.PI*.5),new THREE.MeshLambertMaterial({color:0x4a5a9a,side:THREE.DoubleSide}));stand.position.y=7;scene.add(stand);
const fans=['🐶','🐱','🐰','🦊','🐻','🐼','🐸','🐯','🐧','🐷'];for(let i=0;i<46;i++){const a=Math.PI*.78+i/45*Math.PI*.44,r=FEN+5+(i%3)*4;const f=A3D.label(fans[i%10],'#fff',3);f.position.set(Math.cos(a)*r,4+(i%3)*3.5,Math.sin(a)*r);scene.add(f)}
A3D.cube(lam('#2a6a3a'),40,3,.4,0,1.5,7,scene);for(let r=0;r<4;r++)A3D.cube(lam(['#4a5a9a','#5a6aaa'][r%2]),46,1.2,2,0,3.6+r*1.2,8.5+r*2,scene);for(let i=0;i<20;i++){const f=A3D.label(fans[(i*3)%10],'#fff',1.8);f.position.set(-19+i*2,4.8+(i%4)*1.2,9+(i%4)*2);scene.add(f)}
const hrSign=A3D.label('홈런 '+FEN+'m','#ffe066',16);hrSign.position.set(0,7,-FEN);scene.add(hrSign);
// ---------- 사람들
function person(c,face){const g=new THREE.Group();const S=new THREE.SphereGeometry(.5,12,8);const add=(col,sx,sy,sz,x,y,z)=>{const k=new THREE.Mesh(S,lam(col));k.scale.set(sx,sy,sz);k.position.set(x,y,z);g.add(k);return k};
  g.userData.body=add(c,.75,.95,.55,0,.95,0);add('#ffe0c8',.6,.58,.55,0,1.7,0);add(c,.66,.2,.62,0,2.02,0);for(const s of [-1,1]){add('#2a2a3a',.24,.5,.24,s*.17,.3,0);if(face)add('#2a2050',.08,.1,.05,s*.12,1.75,.27)}scene.add(g);return g}
const pitcher=person('#a8743a',true);pitcher.position.set(0,.25,MZ);
const batter=person('#ff5a5a',false);batter.position.set(-1.05,0,.35);batter.rotation.y=Math.PI/2;
const bat=new THREE.Group();{const b=new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,1.05,10),lam('#c8945a'));b.position.y=.5;bat.add(b)}bat.position.set(.25,1.35,.1);batter.add(bat);
const FPOS=[[0,MZ],[19,-21],[6,-34],[-6,-34],[-19,-21],[-35,-55],[0,-66],[35,-55]];const fielders=FPOS.slice(1).map(([x,z])=>{const f=person('#a8743a',false);f.position.set(x,0,z);f.rotation.y=Math.PI;f.scale.setScalar(.9);return f});
const ballM=new THREE.Mesh(new THREE.SphereGeometry(.12,14,10),lam('#ffffff'));scene.add(ballM);const seam=new THREE.Mesh(new THREE.TorusGeometry(.12,.012,4,20),lam('#ff3a3a'));ballM.add(seam);
const shadow=new THREE.Mesh(new THREE.CircleGeometry(.14,14),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.25}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);
const zoneBox=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.12,side:THREE.DoubleSide}));zoneBox.position.set(0,.9,0);scene.add(zoneBox);
const zoneEdge=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(.9,.9)),new THREE.LineBasicMaterial({color:0xffffff}));zoneEdge.position.copy(zoneBox.position);scene.add(zoneEdge);
const BAT_CAM={p:new THREE.Vector3(.35,1.7,3.6),l:new THREE.Vector3(0,1.15,-18)};const PITCH_CAM={p:new THREE.Vector3(1.5,2.9,MZ-3.4),l:new THREE.Vector3(0,1.1,0)};const camP=BAT_CAM.p.clone(),camL=BAT_CAM.l.clone();let camTP=BAT_CAM.p,camTL=BAT_CAM.l;
// ---------- 경기 상태
let mode=null,state='title',half=0,inning=1,runs=[0,0],line=[[],[]],outs=0,balls=0,strikes=0,bases=[false,false,false],P=null,swing=-1,fly=null,T=0,lvl=null,dPlayers=[],dTurn=0,dLeft=0,dHR=0,pickType=0,best=0;
try{best=+(localStorage.getItem('homeRun.best')||0)}catch(_){}
const batting=()=>mode.kind==='derby'||half===0;// 사람이 치는 중?
function say(t){$('msg').textContent=t}
function toast(t,c){const el=$('toast');el.textContent=t;el.style.webkitTextStrokeColor=c||'';el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function sbUI(){if(!mode){$('line').textContent='';$('cnt').textContent='';return}
  if(mode.kind==='derby'){const p=dPlayers[dTurn];$('line').textContent=(dPlayers.length>1?p.name+' · ':'')+'홈런 '+dHR+' · 남은 공 '+dLeft;$('cnt').textContent='';}
  else{$('line').textContent='나 '+runs[0]+' : '+runs[1]+' '+D.bot.e+' · '+inning+'회'+(half?'말':'초');$('cnt').textContent='B'+balls+' S'+strikes+' O'+outs}
  ['b1','b2','b3'].forEach((c,i)=>document.querySelector('#bases .'+c).classList.toggle('on',bases[i]));$('bases').style.display=mode.kind==='derby'?'none':''}
function start(m){mode=m;lvl=D.levels[m.level||0];$('titleOv').hidden=true;$('endOv').hidden=true;runs=[0,0];line=[[],[]];inning=1;half=0;
  if(m.kind==='derby'){dPlayers=[];for(let i=0;i<(m.humans||1);i++)dPlayers.push({name:m.humans>1?D.players[i].name:'나',c:D.players[i].c,hr:0});dTurn=0;startDerbyTurn();return}
  newHalf()}
function startDerbyTurn(){dLeft=D.derby;dHR=0;bases=[false,false,false];batter.userData.body.material=lam(dPlayers[dTurn].c);if(dPlayers.length>1){$('passT').textContent=dPlayers[dTurn].name+' 차례!';$('passOv').hidden=false;state='pass';sbUI();return}nextPitch()}
$('passBtn').onclick=()=>{$('passOv').hidden=true;nextPitch()};
function newHalf(){outs=0;balls=0;strikes=0;bases=[false,false,false];line[half][inning-1]=0;batter.userData.body.material=lam(half===0?'#ff5a5a':D.bot.c);pitcher.userData.body.material=lam(half===0?D.bot.c:'#ff5a5a');
  toast(inning+'회'+(half?'말':'초'));say(half===0?'내 공격! 공이 오면 ⚾ 치기':'내가 던질 차례! 공 종류와 자리를 골라요');setTimeout(nextPitch,1300)}
function resetBall(){ballM.position.set(.3,1.9,MZ+.6);ballM.visible=true;fly=null;P=null;swing=-1;bat.rotation.set(0,0,0);const C=mode&&!batting()?PITCH_CAM:BAT_CAM;camTP=C.p;camTL=C.l;camP.copy(C.p);camL.copy(C.l)}
function nextPitch(){if(state==='end')return;resetBall();sbUI();
  if(batting()){state='wait';$('pitchUI').hidden=true;$('zone').hidden=true;$('swingBtn').hidden=false;
    setTimeout(()=>{if(state!=='wait')return;const pt=mode.kind==='derby'?pick([0,0,2,2,1]):Math.floor(Math.random()*D.pitches.length);const inZ=mode.kind==='derby'||Math.random()<lvl.zone;
      const cx=inZ?rand(-.3,.3):(Math.random()<.5?-1:1)*rand(.55,.8),cy=inZ?.9+rand(-.3,.3):(Math.random()<.5?.9+(Math.random()<.5?-1:1)*rand(.55,.75):.9+rand(-.3,.3));throwPitch(pt,cx,cy,inZ)},rand(900,1500))}
  else{state='choose';$('swingBtn').hidden=true;$('pitchUI').hidden=false;$('zone').hidden=false;placeZone();typesUI()}}
function throwPitch(pt,x,y,inZ){const p=D.pitches[pt];P={type:pt,p,x,y,inZ,t:0,T:p.time,done:false,cpuSwing:null};state='pitch';snd('swap');pitcher.rotation.x=-.4;setTimeout(()=>pitcher.rotation.x=0,300);
  if(!batting()){const L=lvl;const sw=Math.random()<(inZ?L.swing:L.chase);if(sw){const guess=Math.random()<L.guess;const edge=Math.abs(x)>.2||Math.abs(y-.9)>.2;let q=Math.random()*(.55+L.power*.55)+(guess?.18:0)-(edge?.12:0)-(inZ?0:.3)-(pt===2&&!guess?.15:0);
      P.cpuSwing={at:P.T+(guess?rand(-.03,.03):(Math.random()<.5?-1:1)*rand(.04,.12)),q:clamp(q,0,1)}}}}
function pitchPos(P,t){const k=clamp(t/P.T,0,1.3);const x=.3+(P.x-.3)*k+P.p.bend*Math.sin(Math.min(k,1)*Math.PI)*(P.x>=0?1:-1)*.6;const y=1.9+(P.y-1.9)*k+P.p.drop*k*(1-k)*-1.2+(k>1?-(k-1)*3:0);return [x,y,(MZ+.6)*(1-k)]}
// ---------- 치기
function doSwing(){if(state!=='pitch'||!P||swing>=0||!batting())return;swing=P.t;snd('click');const e=P.t-P.T;const W=D.window;
  if(Math.abs(e)>W.ok){/* 헛스윙 */return}
  let q=Math.abs(e)<=W.perfect?rand(.8,1):Math.abs(e)<=W.good?rand(.55,.86):rand(.25,.6);if(!P.inZ)q*=.6;if(mode.kind==='derby')q=Math.min(1,q+.04);
  hit(q,e)}
function hit(q,e){P.done=true;state='fly';snd(q>.85?'slam':'pop');const dir=clamp(e/D.window.ok,-1,1)*.65+rand(-.18,.18);// 이르면 왼쪽(3루), 늦으면 오른쪽(1루)
  let res,dist,apex;if(q>=.9){res='HR';dist=rand(FEN+5,FEN+30);apex=rand(22,32)}else if(q>=.75){res=Math.random()<.3?'3B':'2B';dist=rand(50,FEN-6);apex=rand(8,14)}else if(q>=.55){if(Math.random()<.7){res='1B';dist=rand(28,45);apex=rand(2,6)}else{res='OUT_F';dist=rand(40,62);apex=rand(16,24)}}else if(q>=.35){if(Math.random()<.7){res=Math.random()<.5?'OUT_G':'OUT_F';dist=res==='OUT_G'?rand(15,30):rand(30,50);apex=res==='OUT_G'?.5:rand(14,22)}else{res='1B';dist=rand(25,38);apex=rand(1,4)}}else{res='FOUL';dist=rand(15,30);apex=rand(6,14)}
  let a=dir;if(res==='FOUL')a=(Math.random()<.5?-1:1)*rand(.9,1.2);const tx=Math.sin(a)*dist,tz=-Math.cos(a)*dist;const ft=res==='OUT_G'?1.2:clamp(1.2+apex*.08,1.3,3.2);
  fly={x0:ballM.position.x,y0:ballM.position.y,z0:ballM.position.z,tx,tz,apex,ft,t:0,res};camTP=new THREE.Vector3(0,22,18);camTL=new THREE.Vector3(tx*.5,0,tz*.6);
  setTimeout(()=>result(res),ft*1000+300)}
function result(res){if(state==='end')return;const name={HR:'홈런!!',['3B']:'3루타!',['2B']:'2루타!',['1B']:'안타!',OUT_F:'뜬공 아웃',OUT_G:'땅볼 아웃',FOUL:'파울'}[res];
  const meBat=batting();toast(name,res==='HR'?'#ff3a3a':'');if(res==='HR')snd('win');else if(res.startsWith('OUT'))snd(meBat?'bad':'coin');else if(res!=='FOUL')snd(meBat?'goal':'bad');
  if(mode.kind==='derby'){if(res==='HR')dHR++;dLeft--;sbUI();setTimeout(()=>{if(dLeft<=0)derbyEnd();else nextPitch()},900);return}
  if(res==='FOUL'){if(strikes<2)strikes++;sbUI();setTimeout(nextPitch,900);return}
  if(res.startsWith('OUT')){outs++;balls=strikes=0;sbUI();setTimeout(afterPlay,900);return}
  const k={HR:4,['3B']:3,['2B']:2,['1B']:1}[res];advance(k);balls=strikes=0;sbUI();setTimeout(afterPlay,1000)}
function advance(k,walk){let r=0;if(walk){if(bases[0]&&bases[1]&&bases[2])r=1;else if(bases[0]&&bases[1])bases[2]=true;else if(bases[0])bases[1]=true;bases[0]=true}
  else{for(let i=2;i>=0;i--)if(bases[i]){bases[i]=false;if(i+k>=3)r++;else bases[i+k]=true}if(k>=4)r++;else bases[k-1]=true}
  if(r){runs[half]+=r;line[half][inning-1]=(line[half][inning-1]||0)+r;setTimeout(()=>toast(r+'점!','#2a9a5a'),700)}sbUI()}
function call(strike){if(strike){strikes++;snd('tick');say(batting()?'스트라이크!':'스트라이크! 좋아요');if(strikes>=3){outs++;balls=strikes=0;toast('삼진 아웃!');sbUI();setTimeout(afterPlay,900);return}}
  else{balls++;say('볼!');if(balls>=4){balls=strikes=0;toast('볼넷');advance(1,true);sbUI();setTimeout(afterPlay,900);return}}sbUI();setTimeout(nextPitch,700)}
function afterPlay(){if(state==='end')return;if(outs>=3){if(half===0){half=1;newHalf();return}
  if(inning>=D.innings&&runs[0]!==runs[1]||inning>=D.innings+2){gameEnd();return}inning++;half=0;newHalf();return}nextPitch()}
function gameEnd(){state='end';$('swingBtn').hidden=true;$('pitchUI').hidden=true;$('zone').hidden=true;const w=runs[0]>runs[1]?0:runs[0]<runs[1]?1:-1;
  $('endE').textContent=w===0?'🏆':w===1?'😆':'🤝';$('endT').textContent=w===0?'내가 이겼어요!':w===1?D.bot.e+' '+D.bot.name+' 승리!':'비겼어요!';$('endS').textContent='나 '+runs[0]+' : '+runs[1]+' '+D.bot.name;
  setTimeout(()=>{$('endOv').hidden=false;snd(w===1?'lose':'win')},500);if(w===0)try{const k='homeRun.wins',t=(+localStorage.getItem(k)||0)+1;localStorage.setItem(k,t);Arcade.record&&Arcade.record('baseballWins',t)}catch(_){}}
function derbyEnd(){dPlayers[dTurn].hr=dHR;if(dTurn<dPlayers.length-1){dTurn++;state='pass';setTimeout(startDerbyTurn,900);return}
  state='end';$('swingBtn').hidden=true;const solo=dPlayers.length===1;if(solo&&dHR>best){best=dHR;try{localStorage.setItem('homeRun.best',best)}catch(_){}Arcade.record&&Arcade.record('derbyBest',best)}
  const r=dPlayers.slice().sort((a,b)=>b.hr-a.hr);$('endE').textContent='💥';$('endT').textContent=solo?'홈런 '+dHR+'개!':(r[0].hr===r[1].hr?'비겼어요!':r[0].name+' 승리!');$('endS').textContent=dPlayers.map(p=>p.name+' 홈런 '+p.hr).join(' · ');
  setTimeout(()=>{$('endOv').hidden=false;snd('win')},500);bestUI()}
// ---------- 던지기 (사람)
function typesUI(){const b=$('ptypes');b.innerHTML='';D.pitches.forEach((p,i)=>{const e=document.createElement('button');e.textContent=p.e+' '+p.name;if(i===pickType)e.className='on';e.onclick=()=>{pickType=i;snd('click');typesUI()};b.appendChild(e)})}
function placeZone(){const z=$('zone');const v=new THREE.Vector3();const c1=v.set(-.75,1.65,0).clone().project(camera),c2=new THREE.Vector3(.75,.15,0).project(camera);
  const x1=(c1.x+1)/2*innerWidth,y1=(1-c1.y)/2*innerHeight,x2=(c2.x+1)/2*innerWidth,y2=(1-c2.y)/2*innerHeight;const w=Math.max(230,x2-x1),h=Math.max(230,y2-y1),cx=(x1+x2)/2,cy=(y1+y2)/2;
  z.style.left=cx-w/2+'px';z.style.top=cy-h/2+'px';z.style.width=w+'px';z.style.height=h+'px';
  if(!z.children.length)for(let r=0;r<5;r++)for(let c=0;c<5;c++){const b=document.createElement('button');const inn=r>0&&r<4&&c>0&&c<4;b.className=inn?'in':'out';b.textContent=inn?'':'볼';
    b.onclick=()=>{if(state!=='choose')return;const x=(c-2)*.3,y=.9+(2-r)*.3;$('zone').hidden=true;$('pitchUI').hidden=true;throwPitch(pickType,x,y,inn)};z.appendChild(b)}}
addEventListener('resize',()=>{if(state==='choose')placeZone()});
// ---------- 입력
$('swingBtn').addEventListener('pointerdown',e=>{e.preventDefault();doSwing()});
renderer.domElement.addEventListener('pointerdown',()=>{if(state==='pitch'&&batting())doSwing()});
addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();doSwing()}});
D.modes.forEach(m=>{const b=document.createElement('button');b.className='ptBtn'+(m.kind==='derby'?' soft':'');b.textContent=m.name;b.onclick=()=>{snd('go');start(m)};$('modes').appendChild(b)});
function bestUI(){$('best').textContent=best?'홈런 더비 최고 기록 '+best+'개':''}bestUI();
$('againBtn').onclick=()=>start(mode);$('homeBtn').onclick=$('homeBtn2').onclick=()=>{state='title';mode=null;$('endOv').hidden=true;$('passOv').hidden=true;$('titleOv').hidden=false;$('swingBtn').hidden=true;$('pitchUI').hidden=true;$('zone').hidden=true;say('');resetBall();sbUI()};
// ---------- 갱신
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
  if(state==='pitch'&&P&&!P.done){P.t+=dt;const [x,y,z]=pitchPos(P,P.t);ballM.position.set(x,y,z);ballM.rotation.x+=dt*20;
    if(P.cpuSwing&&P.t>=P.cpuSwing.at&&swing<0){swing=P.t;if(Math.abs(P.cpuSwing.at-P.T)<=D.window.ok&&P.cpuSwing.q>.2){hit(P.cpuSwing.q,P.cpuSwing.at-P.T)}}
    if(P.t>P.T+.3&&!P.done){P.done=true;ballM.visible=false;if(swing>=0&&batting()){call(true);say('헛스윙!')}else if(swing>=0){call(true)}else call(P.inZ)}}
  if(swing>=0){const k=clamp((P?P.t:0)-swing,0,.25)/.25;bat.rotation.z=-k*2.6;bat.rotation.x=k*.6}
  if(fly){fly.t+=dt;const k=clamp(fly.t/fly.ft,0,1);const x=fly.x0+(fly.tx-fly.x0)*k,z=fly.z0+(fly.tz-fly.z0)*k;const y=fly.res==='OUT_G'?Math.max(.12,fly.y0*(1-k)+Math.abs(Math.sin(k*Math.PI*3))*(1-k)*1.2):fly.y0*(1-k)+fly.apex*4*k*(1-k)+.12*k;ballM.position.set(x,y,z);ballM.visible=true}
  shadow.position.set(ballM.position.x,.03,ballM.position.z);shadow.visible=ballM.visible&&state!=='title';
  zoneBox.visible=zoneEdge.visible=state!=='title'&&!fly;if(state==='choose')placeZone();
  camP.lerp(camTP,Math.min(1,dt*2.5));camL.lerp(camTL,Math.min(1,dt*2.5));camera.position.copy(camP);camera.lookAt(camL);
  if(state==='title'){camTP=new THREE.Vector3(Math.sin(T*.15)*30,20,20);camTL=new THREE.Vector3(0,0,-30)}
  renderer.render(scene,camera);requestAnimationFrame(frame)}
resetBall();requestAnimationFrame(frame);sbUI();
window.__hr={get state(){return state},doSwing,get P(){return P},start,get runs(){return runs},get inning(){return inning},get half(){return half},throwPitch,get dHR(){return dHR},get outs(){return outs}};
});
