/* 숫자 코드 맞히기 — 순서대로 놓인 상대의 숨은 숫자 타일을 추리해 맞혀요. 내 타일이 다 열리면 탈락.
   타일 수·도우미·컴퓨터 친구 실력은 data.json. 차례·기기 넘기기·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const V=t=>t.n*2+t.c;const CN=['검정','하양'];
let hands=[],pool=[],drawn=null,phase='idle',sel=null,busy=false,fails=new Map(),flashId=-1;
const out=i=>hands[i].every(t=>t.up);const alive=()=>hands.map((_,i)=>i).filter(i=>!out(i));
function deal(){pool=[];let id=0;for(let n=0;n<=D.max;n++)for(const c of [0,1])pool.push({n,c,up:false,id:id++});shuffle(pool);
  const k=D.deal[Math.min(2,PT.ps.length-2)];hands=PT.ps.map(()=>{const h=[];for(let j=0;j<k;j++)h.push(pool.pop());return h.sort((a,b)=>V(a)-V(b))});drawn=null;phase='idle';sel=null;busy=false;fails=new Map()}
// ---------- 추리 (who 가 아는 것으로 tile 이 될 수 있는 숫자)
function cands(who,ri,t){const row=hands[ri],k=row.indexOf(t);const known=new Set();
  hands.forEach((h,i)=>h.forEach(x=>{if(x.up||i===who)known.add(V(x))}));if(who===PT.turn&&drawn)known.add(V(drawn));
  let lo=-1,loK=-1,hi=(D.max+1)*2,hiK=row.length;for(let j=k-1;j>=0;j--){const x=row[j];if(x.up||ri===who){lo=V(x);loK=j;break}}for(let j=k+1;j<row.length;j++){const x=row[j];if(x.up||ri===who){hi=V(x);hiK=j;break}}
  const f=fails.get(t.id)||new Set(),out=[];for(let n=0;n<=D.max;n++){const v=n*2+t.c;if(known.has(v)||f.has(n))continue;if(v<lo+(k-loK)||v>hi-(hiK-k))continue;out.push(n)}return out}
// ---------- 그리기
function viewer(){if(PT.humans()===1)return PT.ps.findIndex(p=>!p.bot);const p=PT.cur();return PT.state==='play'&&p&&!p.bot?PT.turn:-1}
function tileEl(t,show){const d=document.createElement('div');d.className='tile '+(t.c?'w':'k')+(show||t.up?'':' hid')+(t.up?' up':'');d.textContent=t.n;if(t.id===flashId)d.classList.add('flash');return d}
function render(){if(!hands.length)return;const v=viewer(),cur=PT.turn,my=PT.canAct()&&!busy&&(phase==='guess'||phase==='after');
  const rb=$('rows');rb.innerHTML='';PT.ps.forEach((p,i)=>{if(i===v)return;const r=document.createElement('div');r.className='orow'+(out(i)?' out':'')+(i===cur&&PT.state==='play'?' turn':'');
    const nm=document.createElement('div');nm.className='nm';nm.textContent=(p.bot?p.e+' ':'')+p.name+(out(i)?' 탈락':'');const row=document.createElement('div');row.className='row';
    hands[i].forEach(t=>{const e=tileEl(t,false);if(my&&!t.up&&i!==cur){e.classList.add('can');e.addEventListener('pointerdown',ev=>{ev.preventDefault();pick(i,t)})}if(sel&&sel.t===t)e.classList.add('sel');row.appendChild(e)});
    r.append(nm,row);rb.appendChild(r)});
  $('pool').textContent='남은 타일 '+pool.length;const dr=$('drawn');dr.innerHTML='';
  if(drawn&&PT.state==='play'){if(cur===v){dr.textContent='뽑은 타일';dr.appendChild(tileEl(drawn,true))}else{dr.textContent=(PT.ps[cur].bot?PT.ps[cur].e+' ':'')+PT.ps[cur].name+'가 뽑은 타일';dr.appendChild(tileEl(drawn,false))}}
  $('stopBtn').hidden=!(my&&phase==='after');
  const mr=$('myRow');mr.innerHTML='';$('myName').textContent='';if(v<0)return;$('myName').textContent=(PT.humans()>1?PT.ps[v].name+'의 타일':'내 타일')+(out(v)?' · 탈락':'');
  hands[v].forEach(t=>{const e=tileEl(t,true);e.classList.add('mine');if(!t.up)e.classList.add('hid2');mr.appendChild(e)})}
// ---------- 놀이
function begin(){const i=PT.turn;if(out(i)){nextTurn();return}drawn=pool.length?pool.pop():null;phase='guess';sel=null;busy=false;render();if(PT.cur().bot)botTurn()}
function nextTurn(){if(PT.state!=='play')return;const al=alive();if(al.length<=1){PT.win(al[0],1200);return}let j=PT.turn;do{j=(j+1)%hands.length}while(out(j));PT.turn=j;PT.turnStart()}
function insert(i,t){hands[i].push(t);hands[i].sort((a,b)=>V(a)-V(b))}
function pick(i,t){if(!PT.canAct()||busy)return;sel={i,t};render();const nb=$('nums');nb.innerHTML='';const ok=D.helper?new Set(cands(PT.turn,i,t)):null;
  $('numT').textContent=(PT.ps[i].bot?PT.ps[i].e+' ':'')+PT.ps[i].name+'의 '+CN[t.c]+' 타일은 몇 번?';
  for(let n=0;n<=D.max;n++){const b=document.createElement('button');b.textContent=n;b.style.setProperty('--bg',t.c?'#fafaff':'#22253a');b.style.setProperty('--fg',t.c?'#1a2050':'#fff');if(ok&&!ok.has(n))b.classList.add('dim');b.onclick=()=>{$('numOv').hidden=true;guess(i,t,n)};nb.appendChild(b)}
  $('numOv').hidden=false;snd('click')}
$('numX').onclick=()=>{$('numOv').hidden=true;sel=null;render()};
function guess(i,t,n){if(PT.state!=='play'||busy)return;const me=PT.turn,P=PT.ps[me];busy=true;sel=null;
  if(t.n===n){t.up=true;flashId=t.id;snd('goal');PT.big('딩동! '+n,'#ffe066');PT.say((P.bot?P.e+' '+P.name+': ':'')+PT.ps[i].name+'의 '+CN[t.c]+' '+n+' 맞혔어요!');render();
    setTimeout(()=>{flashId=-1;if(PT.state!=='play')return;if(out(i)){PT.big((PT.ps[i].bot?PT.ps[i].e+' ':'')+PT.ps[i].name+' 탈락!','#ff8a8a');snd('slam')}
      if(alive().length<=1){render();PT.win(me,1400);return}busy=false;phase='after';if(!P.bot)PT.say('한 번 더 맞히거나 그만할 수 있어요');render();if(P.bot)botTurn()},900)}
  else{(fails.get(t.id)||fails.set(t.id,new Set()).get(t.id)).add(n);snd('bad');PT.big('땡!','#ff8a8a');PT.say((P.bot?P.e+' '+P.name+': ':'')+n+' 아니에요. '+(drawn?'뽑은 타일이 열려요':'내 타일 하나가 열려요'));
    if(drawn){drawn.up=true;insert(me,drawn);flashId=drawn.id;drawn=null}else{const hid=hands[me].filter(x=>!x.up);if(hid.length){const x=hid[Math.floor(Math.random()*hid.length)];x.up=true;flashId=x.id}}
    render();setTimeout(()=>{flashId=-1;if(PT.state!=='play')return;if(out(me)){PT.big((P.bot?P.e+' ':'')+P.name+' 탈락!','#ff8a8a')}busy=false;phase='idle';nextTurn()},1400)}}
function stop(){if(PT.state!=='play'||phase!=='after')return;if(drawn){insert(PT.turn,drawn);drawn=null}phase='idle';snd('place');PT.say('그만! 뽑은 타일은 몰래 숨겼어요');render();setTimeout(nextTurn,700)}
$('stopBtn').onclick=()=>{if(PT.canAct()&&!busy)stop()};
// ---------- 컴퓨터 친구
function botTurn(){const me=PT.turn;setTimeout(()=>{if(PT.state!=='play'||PT.turn!==me||busy)return;
  const opts=[];hands.forEach((h,i)=>{if(i===me||out(i))return;h.forEach(t=>{if(!t.up)opts.push({i,t,c:cands(me,i,t)})})});if(!opts.length){stop();return}
  opts.sort((a,b)=>a.c.length-b.c.length);
  if(phase==='after'){const best=opts[0];if(!(best.c.length===1||Math.random()<D.botBrave)){stop();return}}
  const o=Math.random()<D.botSkill?opts[0]:opts[Math.floor(Math.random()*opts.length)];const pool2=o.c.length?o.c:[...Array(D.max+1).keys()];const n=pool2[Math.floor(Math.random()*pool2.length)];
  sel={i:o.i,t:o.t};render();setTimeout(()=>{if(PT.state==='play'&&PT.turn===me)guess(o.i,o.t,n)},700)},rand(D.botThink[0],D.botThink[1])*1000)}
const PT=Party(D,{key:'codeTiles',recKey:'codeTileGames',myTurn:'내 차례! 상대 타일을 골라 숫자를 맞혀요',theirTurn:n=>n+' 차례! 상대 타일을 맞혀요',
  onRound(){deal();render()},onHuman(){begin()},onBot(){begin()},
  onTitle(){hands=[];$('rows').innerHTML='';$('myRow').innerHTML='';$('drawn').innerHTML='';$('pool').textContent='';$('myName').textContent='';$('numOv').hidden=true;$('stopBtn').hidden=true}});
new MutationObserver(()=>render()).observe(document.getElementById('ptPass'),{attributes:true,attributeFilter:['hidden']});
window.__ct={PT,get hands(){return hands},cands,guess,stop,get phase(){return phase},get busy(){return busy},get drawn(){return drawn}};
});
