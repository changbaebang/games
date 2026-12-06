/* 사목 떨어뜨리기 — 돌아가며 동전을 떨어뜨려 넷을 먼저 이으면 이겨요.
   판 크기·컴퓨터 친구 실력(depth)은 data.json. 차례·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id);
const R=D.rows,Cn=D.cols,W=D.win;let B=[],busy=false,hov=-1;
const wrap=$('wrap');wrap.style.setProperty('--cols',Cn);wrap.style.setProperty('--rows',R);
function fitCs(){const cs=Math.floor(Math.min((innerWidth*.94-20)/Cn,(innerHeight-210)/(R+1)));wrap.style.setProperty('--cs',cs+'px')}fitCs();addEventListener('resize',fitCs);
function build(){const a=$('arrows');a.innerHTML='';const h=$('holes');h.innerHTML='';$('coins').innerHTML='';
  for(let c=0;c<Cn;c++){const b=document.createElement('button');b.textContent='⬇';b.addEventListener('pointerdown',e=>{e.preventDefault();human(c)});b.addEventListener('pointerenter',()=>{hov=c;arrows()});a.appendChild(b)}
  for(let r=0;r<R;r++)for(let c=0;c<Cn;c++){const d=document.createElement('div');d.addEventListener('pointerdown',e=>{e.preventDefault();human(c)});d.addEventListener('pointerenter',()=>{hov=c;arrows()});h.appendChild(d)}}
build();
function arrows(){const can=PT.canAct()&&!busy;[...$('arrows').children].forEach((b,c)=>{b.classList.toggle('on',can&&B.length&&B[0][c]<0);b.classList.toggle('hov',can&&c===hov);b.textContent=can&&c===hov?D.coins[PT.turn]:'⬇'})}
const lowest=(b,c)=>{for(let r=R-1;r>=0;r--)if(b[r][c]<0)return r;return -1};
function lineAt(b,r,c){const p=b[r][c];for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const cells=[[r,c]];for(const s of [1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<R&&cc>=0&&cc<Cn&&b[rr][cc]===p){cells.push([rr,cc]);rr+=dr*s;cc+=dc*s}}if(cells.length>=W)return cells}return null}
function drop(c){if(busy||PT.state!=='play')return;const r=lowest(B,c);if(r<0)return;const p=PT.turn;B[r][c]=p;busy=true;
  const e=document.createElement('div');e.className='coin';e.style.setProperty('--c',PT.ps[p].c);e.textContent=D.coins[p];e.style.left='calc(var(--cs)*'+c+')';e.style.top='calc(var(--cs)*-1.2)';$('coins').appendChild(e);e._rc=[r,c];
  requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.top='calc(var(--cs)*'+r+')'}));snd('drop');setTimeout(()=>snd('place'),380);arrows();
  setTimeout(()=>{if(PT.state!=='play')return;const L=lineAt(B,r,c);
    if(L){for(const ce of $('coins').children)if(L.some(([a,b])=>ce._rc&&ce._rc[0]===a&&ce._rc[1]===b))ce.classList.add('win');PT.big('넷!','#3a6ae8');PT.win(p,1300);return}
    if(B[0].every(x=>x>=0)){PT.say('꽉 찼어요! 비겼어요');setTimeout(()=>{if(PT.state==='play'){PT.state='over';PT.round()}},1800);return}
    busy=false;PT.next()},520)}
function human(c){if(!PT.canAct())return;drop(c)}
// ---------- 컴퓨터 친구 (알파베타)
function score(b,me){let s=0;const op=1-me;const win=(cells)=>{let m=0,o=0;for(const [r,c] of cells){if(b[r][c]===me)m++;else if(b[r][c]===op)o++}if(m&&o)return 0;if(m===3)return 6;if(m===2)return 2;if(o===3)return -7;if(o===2)return -2;return 0};
  for(let r=0;r<R;r++)for(let c=0;c<Cn;c++)for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const rr=r+dr*(W-1),cc=c+dc*(W-1);if(rr<0||rr>=R||cc<0||cc>=Cn)continue;const cells=[];for(let k=0;k<W;k++)cells.push([r+dr*k,c+dc*k]);s+=win(cells)}
  for(let r=0;r<R;r++)if(b[r][Cn>>1]===me)s+=2;return s}
const ORD=[3,2,4,1,5,0,6].filter(c=>c<Cn);
function nega(b,depth,a,bb,p){let best=-1e9,move=-1;const moves=ORD.filter(c=>b[0][c]<0);if(!moves.length)return [0,-1];
  for(const c of moves){const r=lowest(b,c);b[r][c]=p;let v;if(lineAt(b,r,c))v=1000+depth;else if(depth<=1)v=score(b,p);else v=-nega(b,depth-1,-bb,-a,1-p)[0];
    b[r][c]=-1;if(v>best){best=v;move=c}if(v>a)a=v;if(a>=bb)break}return [best,move]}
function botTurn(){const p=PT.turn,m=PT.mode||{};setTimeout(()=>{if(PT.state!=='play'||PT.turn!==p)return;const free=ORD.filter(c=>B[0][c]<0);let c;
  if(Math.random()<(m.mistake||0))c=free[Math.floor(Math.random()*free.length)];else{const b=B.map(r=>r.slice());c=nega(b,m.depth||4,-1e9,1e9,p)[1];if(c<0)c=free[0]}drop(c)},D.botThink*1000)}
const PT=Party(D,{key:'fourDrop',recKey:'fourDropGames',noPass:true,myTurn:'내 차례! 동전을 떨어뜨릴 줄을 눌러요',theirTurn:n=>n+' 차례!',
  onRound(){B=[];for(let r=0;r<R;r++)B.push(new Array(Cn).fill(-1));$('coins').innerHTML='';busy=false;arrows()},
  onHuman(){busy=false;arrows()},onBot(){busy=false;arrows();botTurn()},onTitle(){B=[];$('coins').innerHTML='';arrows()}});
window.__fd={PT,get B(){return B},drop,get busy(){return busy},nega};
});
