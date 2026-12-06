/* 길 막기 — 내 말을 맞은편 끝까지 먼저! 한 칸 가거나 벽을 세워 상대를 돌아가게 해요.
   판 크기·벽 수·컴퓨터 친구 실력은 data.json. 차례·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id);
const N=D.size,S=N-1;let pos=[],hw=[],vw=[],wl=[],mode='move',pv=null,busy=false;
const goalR=p=>p===0?0:N-1;
function reset(){pos=[[N-1,N>>1],[0,N>>1]];hw=[];vw=[];for(let r=0;r<S;r++){hw.push(new Array(S).fill(false));vw.push(new Array(S).fill(false))}wl=[D.walls,D.walls];mode='move';pv=null;busy=false}
// ---------- 규칙
function blocked(H,Vv,r,c,dr,dc){if(dr===1)return (c<S&&H[r][c])||(c>0&&H[r][c-1]);if(dr===-1)return (c<S&&H[r-1][c])||(c>0&&H[r-1][c-1]);
  if(dc===1)return (r<S&&Vv[r][c])||(r>0&&Vv[r-1][c]);return (r<S&&Vv[r][c-1])||(r>0&&Vv[r-1][c-1])}
const inB=(r,c)=>r>=0&&c>=0&&r<N&&c<N;const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
function moves(P,H,Vv,p){const [r,c]=P[p],[or,oc]=P[1-p],out=[];
  for(const [dr,dc] of DIRS){const nr=r+dr,nc=c+dc;if(!inB(nr,nc)||blocked(H,Vv,r,c,dr,dc))continue;
    if(nr===or&&nc===oc){const jr=nr+dr,jc=nc+dc;if(inB(jr,jc)&&!blocked(H,Vv,nr,nc,dr,dc))out.push([jr,jc]);
      else for(const [sr,sc] of (dr?[[0,1],[0,-1]]:[[1,0],[-1,0]])){const tr=nr+sr,tc=nc+sc;if(inB(tr,tc)&&!blocked(H,Vv,nr,nc,sr,sc))out.push([tr,tc])}}
    else out.push([nr,nc])}return out}
function dist(H,Vv,from,p){const g=goalR(p);const seen=new Array(N*N).fill(-1);const q=[from];seen[from[0]*N+from[1]]=0;let h=0;
  while(h<q.length){const [r,c]=q[h++];const d=seen[r*N+c];if(r===g)return d;for(const [dr,dc] of DIRS){const nr=r+dr,nc=c+dc;if(!inB(nr,nc)||blocked(H,Vv,r,c,dr,dc)||seen[nr*N+nc]>=0)continue;seen[nr*N+nc]=d+1;q.push([nr,nc])}}return 999}
function wallOk(H,Vv,o,r,c){if(r<0||c<0||r>=S||c>=S)return false;
  if(o==='h'){if(H[r][c]||(c>0&&H[r][c-1])||(c<S-1&&H[r][c+1])||Vv[r][c])return false}else{if(Vv[r][c]||(r>0&&Vv[r-1][c])||(r<S-1&&Vv[r+1][c])||H[r][c])return false}
  const A=o==='h'?H:Vv;A[r][c]=true;const ok=dist(H,Vv,pos[0],0)<999&&dist(H,Vv,pos[1],1)<999;A[r][c]=false;return ok}
// ---------- 그리기
const bd=$('bd');let cs=40,gap=8;
function fit(){const bs=Math.floor(Math.min(innerWidth*.94,innerHeight-230));gap=Math.max(5,Math.round(bs*.018));cs=(bs-gap*(N+1))/N;bd.style.setProperty('--bs',bs+'px');render()}
const X=c=>gap+c*(cs+gap);
function render(){bd.innerHTML='';if(!pos.length)return;const my=PT.canAct()&&!busy;const mv=my&&mode==='move'?moves(pos,hw,vw,PT.turn):[];
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const b=document.createElement('button');b.className='cell'+(r===0?' g0':r===N-1?' g1':'');b.style.cssText=`left:${X(c)}px;top:${X(r)}px;width:${cs}px;height:${cs}px`;
    if(mv.some(([a,bb])=>a===r&&bb===c)){b.classList.add('mv');b.addEventListener('pointerdown',e=>{e.preventDefault();move([r,c])})}
    else if(my&&mode==='wall')b.addEventListener('pointerdown',e=>{e.preventDefault();pv={o:pv?pv.o:'h',r:Math.min(r,S-1),c:Math.min(c,S-1)};snd('click');render()});bd.appendChild(b)}
  const wallEl=(o,r,c,cls)=>{const w=document.createElement('div');w.className='wall '+(cls||'');const L=cs*2+gap;if(o==='h')w.style.cssText=`left:${X(c)}px;top:${X(r+1)-gap}px;width:${L}px;height:${gap}px`;else w.style.cssText=`left:${X(c+1)-gap}px;top:${X(r)}px;width:${gap}px;height:${L}px`;bd.appendChild(w);return w};
  for(let r=0;r<S;r++)for(let c=0;c<S;c++){if(hw[r][c])wallEl('h',r,c);if(vw[r][c])wallEl('v',r,c)}
  if(pv&&mode==='wall'&&my){const ok=wallOk(hw,vw,pv.o,pv.r,pv.c);wallEl(pv.o,pv.r,pv.c,'pv'+(ok?'':' bad'));$('putBtn').disabled=!ok}
  pos.forEach(([r,c],p)=>{const d=document.createElement('div');d.className='pawn'+(p===PT.turn&&PT.state==='play'?' turn':'');const s=cs*.82;d.style.cssText=`left:${X(c)+cs*.09}px;top:${X(r)+cs*.09}px;width:${s}px;height:${s}px;font-size:${s*.55}px`;d.style.setProperty('--c',PT.ps[p]?PT.ps[p].c:'#888');d.textContent=PT.ps[p]&&PT.ps[p].bot?PT.ps[p].e:D.pawns[p];bd.appendChild(d)});
  $('modeBtn').textContent=mode==='wall'?'🐾 말 움직이기':'🧱 벽 세우기 ('+(wl[PT.turn]||0)+')';$('modeBtn').disabled=!my||(mode==='move'&&!wl[PT.turn]);$('modeBtn').classList.toggle('on',mode==='wall');
  $('rotBtn').hidden=$('putBtn').hidden=!(my&&mode==='wall'&&pv);
  PT.left(PT.ps.map((p,i)=>(p.bot?p.e:D.pawns[i])+' 벽 '+wl[i]+' · 남은 길 '+dist(hw,vw,pos[i],i)).join('   '))}
addEventListener('resize',fit);
$('modeBtn').onclick=()=>{if(!PT.canAct()||busy)return;mode=mode==='move'?'wall':'move';pv=null;if(mode==='wall')PT.say('벽 세울 칸을 눌러요 (칸 아래쪽에 생겨요)');snd('click');render()};
$('rotBtn').onclick=()=>{if(!pv)return;pv.o=pv.o==='h'?'v':'h';snd('click');render()};
$('putBtn').onclick=()=>{if(pv&&PT.canAct())placeWall(pv.o,pv.r,pv.c)};
// ---------- 두기
function after(){if(PT.state!=='play')return;const p=PT.turn;if(pos[p][0]===goalR(p)){render();PT.big('도착!','#ff5a8a');PT.win(p,1200);return}mode='move';pv=null;busy=false;PT.next()}
function move(to){if(busy||PT.state!=='play')return;busy=true;pos[PT.turn]=to;snd('jump');render();setTimeout(after,350)}
function placeWall(o,r,c){if(busy||PT.state!=='play'||!wl[PT.turn]||!wallOk(hw,vw,o,r,c))return;busy=true;(o==='h'?hw:vw)[r][c]=true;wl[PT.turn]--;snd('place');render();setTimeout(after,350)}
// ---------- 컴퓨터 친구
function evalFor(p,H,Vv,P){const dm=dist(H,Vv,P[p],p),do_=dist(H,Vv,P[1-p],1-p);return (do_-dm)*10+(dm===0?1000:0)-(do_===0?1000:0)}
function candWalls(p,H,Vv){const out=[];const op=1-p;// 상대 최단 길 주변 벽
  const g=goalR(op);const prev=new Map();const q=[pos[op]];prev.set(pos[op][0]*N+pos[op][1],null);let end=null,h=0;
  while(h<q.length){const [r,c]=q[h++];if(r===g){end=[r,c];break}for(const [dr,dc] of DIRS){const nr=r+dr,nc=c+dc;if(!inB(nr,nc)||blocked(H,Vv,r,c,dr,dc)||prev.has(nr*N+nc))continue;prev.set(nr*N+nc,[r,c]);q.push([nr,nc])}}
  const cells=[];let cur=end;while(cur){cells.push(cur);cur=prev.get(cur[0]*N+cur[1])}
  const seen=new Set();for(const [r,c] of cells.slice(-6))for(const o of ['h','v'])for(let dr=-1;dr<=0;dr++)for(let dc=-1;dc<=0;dc++){const k=o+(r+dr)+','+(c+dc);if(seen.has(k))continue;seen.add(k);if(wallOk(H,Vv,o,r+dr,c+dc))out.push([o,r+dr,c+dc])}return out}
function bestAction(p,lvl){const acts=[];for(const m of moves(pos,hw,vw,p)){const P=pos.map(x=>x.slice());P[p]=m;acts.push({t:'m',m,v:evalFor(p,hw,vw,P)+2})}
  if(wl[p]>0)for(const [o,r,c] of candWalls(p,hw,vw)){const A=o==='h'?hw:vw;A[r][c]=true;let v=evalFor(p,hw,vw,pos)-(wl[p]<4?3:1);
    if(lvl>=2){// 상대가 가장 좋게 받아치면?
      let worst=1e9;for(const m of moves(pos,hw,vw,1-p)){const P=pos.map(x=>x.slice());P[1-p]=m;worst=Math.min(worst,evalFor(p,hw,vw,P))}v=Math.min(v,worst+1)}
    A[r][c]=false;acts.push({t:'w',o,r,c,v})}
  if(lvl>=2)for(const a of acts)if(a.t==='m'){let worst=1e9;const P0=pos.map(x=>x.slice());P0[p]=a.m;if(P0[p][0]===goalR(p)){a.v=1e6;continue}for(const m of moves(P0,hw,vw,1-p)){const P=P0.map(x=>x.slice());P[1-p]=m;worst=Math.min(worst,evalFor(p,hw,vw,P))}a.v=Math.min(a.v,worst+2)}
  acts.sort((a,b)=>b.v-a.v);if(lvl===0&&Math.random()<.35){const ms=acts.filter(a=>a.t==='m');return ms[Math.floor(Math.random()*ms.length)]}return acts[0]}
function botTurn(){const p=PT.turn;setTimeout(()=>{if(PT.state!=='play'||PT.turn!==p)return;const a=bestAction(p,(PT.mode&&PT.mode.level)||1);if(a.t==='m')move(a.m);else placeWall(a.o,a.r,a.c)},D.botThink*1000)}
const PT=Party(D,{key:'wallBlock',recKey:'wallBlockGames',noPass:true,myTurn:'내 차례! 한 칸 가거나 벽을 세워요',theirTurn:n=>n+' 차례!',
  onRound(){reset();fit()},onHuman(){mode='move';pv=null;busy=false;render()},onBot(){busy=false;render();botTurn()},onTitle(){pos=[];bd.innerHTML='';$('rotBtn').hidden=$('putBtn').hidden=true}});
window.__wb={PT,get pos(){return pos},moves:p=>moves(pos,hw,vw,p),move,placeWall,bestAction,get busy(){return busy},dist:p=>dist(hw,vw,pos[p],p)};
});
