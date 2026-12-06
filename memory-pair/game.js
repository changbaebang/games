/* 짝꿍 기억 카드 — 두 장씩 뒤집어 같은 그림 짝을 찾아요. 맞으면 한 번 더, 틀리면 다음 사람.
   난이도·그림 묶음·컴퓨터 친구 기억력은 data.json. 차례·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let lvI=1;try{lvI=+(localStorage.getItem('memoryPair.lv')||1)}catch(_){}
let cards=[],open=[],lock=false,pairs=[],tries=0,mem=[];
const LV=()=>D.levels[lvI];
function deal(){const L=LV(),th=D.themes[Math.floor(Math.random()*D.themes.length)];const pick=shuffle(th.e.slice()).slice(0,L.pairs);
  cards=shuffle(pick.concat(pick)).map((e,i)=>({e,i,up:false,got:false}));open=[];lock=false;tries=0;pairs=PT.ps.map(()=>0);mem=PT.ps.map(()=>new Map());build()}
function build(){const g=$('grid');g.innerHTML='';g.style.setProperty('--cols',LV().cols);
  for(const c of cards){const b=document.createElement('button');b.className='mc';b.setAttribute('aria-label','카드');const inn=document.createElement('div');inn.className='in';const f=document.createElement('div');f.className='f';f.textContent=c.e;const bk=document.createElement('div');bk.className='b';inn.append(f,bk);b.appendChild(inn);
    b.addEventListener('pointerdown',e=>{e.preventDefault();if(PT.canAct())flip(c)});g.appendChild(b);c.el=b}fit();score()}
function fit(){const L=LV(),cols=innerWidth<innerHeight?L.cols-1:L.cols,rows=Math.ceil(L.pairs*2/cols),gap=Math.max(5,Math.min(10,Math.min(innerWidth,innerHeight)*.014));
  const w=innerWidth-20,h=innerHeight-170;const cs=Math.floor(Math.min((w-gap*(cols-1))/cols,((h-gap*(rows-1))/rows)/1.2));$('grid').style.setProperty('--cs',Math.max(40,cs)+'px');$('grid').style.setProperty('--cols',cols)}
addEventListener('resize',fit);
function score(){if(PT.ps.length===1){PT.left('찾은 짝 '+pairs[0]+' / '+LV().pairs+' · '+tries+'번째');return}PT.left(PT.ps.map((p,i)=>(p.bot?p.e:'')+p.name+' '+pairs[i]+'쌍').join(' · '))}
function seen(c){PT.ps.forEach((p,i)=>{if(p.bot&&Math.random()<D.botMemory)mem[i].set(c.i,c.e)})}
function flip(c){if(lock||c.up||c.got||open.length>=2||PT.state!=='play')return;c.up=true;c.el.classList.add('up');snd('swap');open.push(c);seen(c);
  if(open.length<2){if(PT.cur().bot)botStep();return}
  lock=true;tries++;const [a,b]=open;
  if(a.e===b.e){setTimeout(()=>{if(PT.state!=='play')return;a.got=b.got=true;for(const x of [a,b]){x.el.style.setProperty('--c',PT.cur().c);x.el.classList.add('got')}snd('goal');pairs[PT.turn]++;open=[];lock=false;
      PT.ps.forEach((_,i)=>{mem[i].delete(a.i);mem[i].delete(b.i)});score();
      if(cards.every(x=>x.got)){finish();return}PT.say((PT.cur().bot?PT.cur().e+' ':'')+(PT.humans()===1&&!PT.cur().bot?'짝꿍! 한 번 더!':PT.cur().name+' 짝꿍! 한 번 더'));if(PT.cur().bot)botStep()},500)}
  else{setTimeout(()=>{if(PT.state!=='play')return;a.up=b.up=false;a.el.classList.remove('up');b.el.classList.remove('up');open=[];lock=false;score();PT.next()},D.showTime*1000)}}
function finish(){const best=Math.max(...pairs);const win=pairs.indexOf(best);const tie=pairs.filter(x=>x===best).length>1;
  PT.win(win,900,PT.ps.length===1?'두 장씩 '+tries+'번 만에 '+LV().pairs+'짝을 모두 찾았어요!':tie?'비겼어요! 짝을 '+best+'쌍씩 찾았어요.':'짝을 '+best+'쌍 찾았어요!')}
// ---------- 컴퓨터 친구
function botStep(){const me=PT.turn;setTimeout(()=>{if(PT.state!=='play'||PT.turn!==me||lock&&open.length>=2)return;const M=mem[me];const left=cards.filter(c=>!c.got&&!c.up);
  let pickC=null;
  if(open.length===0){const by={};for(const [i,e] of M){const c=cards[i];if(c.got||c.up)continue;(by[e]=by[e]||[]).push(c)}const pair=Object.values(by).find(a=>a.length>=2);
    pickC=pair?pair[0]:null;if(!pickC){const unk=left.filter(c=>!M.has(c.i));pickC=(unk.length?unk:left)[Math.floor(Math.random()*(unk.length?unk:left).length)]}}
  else{const a=open[0];const mate=[...M].find(([i,e])=>e===a.e&&i!==a.i&&!cards[i].got&&!cards[i].up);if(mate)pickC=cards[mate[0]];else{const unk=left.filter(c=>!M.has(c.i));const pool=unk.length?unk:left;pickC=pool[Math.floor(Math.random()*pool.length)]}}
  if(pickC)flip(pickC)},rand(D.botThink[0],D.botThink[1])*1000)}
// ---------- 시작
const PT=Party(D,{key:'memoryPair',recKey:'memoryGames',noPass:true,soloTitle:'짝을 다 찾았어요!',myTurn:'내 차례! 카드 두 장을 뒤집어요',theirTurn:n=>n+' 차례! 두 장을 뒤집어요',
  onRound(){deal()},onBot(){botStep()},onHuman(){},onTitle(){cards=[];$('grid').innerHTML=''}});
// 난이도 고르기를 처음 화면 카드 안에 넣어요
{const lv=$('levels');$('ptModes').parentNode.insertBefore(lv,$('ptModes'));$('lvBox').remove();lv.style.marginBottom='8px';
  const ui=()=>{lv.innerHTML='';D.levels.forEach((l,i)=>{const b=document.createElement('button');b.textContent=l.name;if(i===lvI)b.className='on';b.onclick=()=>{lvI=i;try{localStorage.setItem('memoryPair.lv',i)}catch(_){}snd('click');ui()};lv.appendChild(b)})};ui()}
window.__mp={PT,get cards(){return cards},flip,get open(){return open},get lock(){return lock},get pairs(){return pairs}};
});
