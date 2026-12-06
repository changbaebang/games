/* 도둑잡기 — 옆 사람 카드를 한 장씩 뽑아 짝을 버리고, 마지막까지 도둑 카드를 든 사람이 걸려요.
   카드 그림·짝 수는 data.json. 차례·기기 넘기기·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const T=D.thief;let hands=[],busy=false,lastNew=null,picked=null;
const active=i=>hands[i]&&hands[i].length>0;
function nextActive(i){const n=hands.length;for(let k=1;k<=n;k++){const j=(i+k)%n;if(active(j))return j}return -1}
function dropPairs(i){const h=hands[i],out=[];const seen={};for(let k=0;k<h.length;k++){const c=h[k];if(c===T)continue;if(seen[c]!=null){out.push(c);h.splice(k,1);h.splice(seen[c],1);return dropPairs(i).concat(out)}seen[c]=k}return out}
function deal(){const cards=[];D.pictures.slice(0,D.pairs).forEach(p=>cards.push(p,p));cards.push(T);shuffle(cards);hands=PT.ps.map(()=>[]);cards.forEach((c,k)=>hands[k%hands.length].push(c));
  let n=0;hands.forEach((_,i)=>{n+=dropPairs(i).length});PT.say('짝 '+n+'쌍을 먼저 버렸어요!');lastNew=null;picked=null}
// ---------- 그리기
function viewer(){if(PT.humans()===1)return PT.ps.findIndex(p=>!p.bot);const p=PT.cur();return PT.state==='play'&&p&&!p.bot?PT.turn:-1}
function cardEl(c,face){const d=document.createElement('div');d.className='oc '+(face?'face':'back')+(face&&c===T?' thief':'');if(face)d.textContent=c;return d}
function render(){if(!hands.length)return;const v=viewer(),cur=PT.turn,tg=PT.state==='play'?nextActive(cur):-1;
  const ob=$('others');ob.innerHTML='';PT.ps.forEach((p,i)=>{const s=document.createElement('span');s.textContent=(p.bot?p.e+' ':'')+p.name+(active(i)?' '+hands[i].length+'장':' 통과!');if(!active(i))s.className='safe';ob.appendChild(s)});
  const th=$('tHand');th.innerHTML='';$('tName').textContent='';
  if(tg>=0&&tg!==v){const tp=PT.ps[tg];$('tName').textContent=(PT.ps[cur].bot&&cur!==v?(PT.ps[cur].e+' '+PT.ps[cur].name+' → '):'')+(tp.bot?tp.e+' ':'')+tp.name+'의 카드';
    hands[tg].forEach((c,k)=>{const e=cardEl(c,false);if(picked&&picked.from===tg&&picked.k===k)e.classList.add('pick');if(v===cur&&PT.canAct()&&!busy){e.classList.add('can');e.addEventListener('pointerdown',ev=>{ev.preventDefault();take(cur,tg,k)})}th.appendChild(e)})}
  else if(tg===v&&v>=0){$('tName').textContent=PT.ps[cur].e+' '+PT.ps[cur].name+'가 내 카드를 골라요…'}
  const hb=$('hand');hb.innerHTML='';$('myName').textContent='';if(v<0)return;$('myName').textContent=(PT.humans()>1?PT.ps[v].name+'의 카드':'내 카드')+(active(v)?'':' · 통과!');
  hands[v].forEach((c,k)=>{const e=cardEl(c,true);if(c===lastNew&&k===hands[v].length-1)e.classList.add('new');if(picked&&picked.from===v&&picked.k===k)e.style.transform='translateY(-24px)';hb.appendChild(e)})}
function flyPairs(list){const b=$('pairsFly');b.innerHTML='';for(const c of list){const e1=cardEl(c,true),e2=cardEl(c,true);b.append(e1,e2)}}
// ---------- 놀이
function take(i,from,k){if(busy||PT.state!=='play')return;busy=true;picked={from,k};render();snd('swap');
  setTimeout(()=>{if(PT.state!=='play')return;const c=hands[from].splice(k,1)[0];hands[i].push(c);lastNew=c;picked=null;const p=dropPairs(i);
    const me=PT.ps[i],fp=PT.ps[from];
    if(p.length){flyPairs(p);snd('goal');PT.say((me.bot?me.e+' ':'')+(PT.humans()===1&&!me.bot?'짝이다! '+c+c+' 버려요':me.name+' 짝 '+c+c+'!'))}
    else if(c===T){const look=!me.bot||PT.humans()>1;PT.say(look?'앗! 도둑 너구리를 뽑았어요 🤫':(me.e+' '+me.name+'가 한 장 뽑았어요'));if(look)snd('bad')}
    else PT.say((me.bot?me.e+' '+me.name+'가 ':'')+'짝이 없어요');
    if(!active(from))PT.big((fp.bot?fp.e+' ':'')+fp.name+' 통과!','#ffe066');
    if(!active(i))setTimeout(()=>PT.big((me.bot?me.e+' ':'')+(PT.humans()===1&&!me.bot?'나':me.name)+' 통과!','#ffe066'),400);
    render();
    const left=hands.map((_,j)=>j).filter(active);
    if(left.length<=1){const loser=left[0];setTimeout(()=>{snd('slam');PT.big(T+' 도둑!','#ff8a8a');PT.finish(loser,1800)},900);return}
    setTimeout(()=>{busy=false;if(PT.state!=='play')return;PT.turn=nextActive(i);PT.turnStart();render()},1100)},450)}
function botTurn(){const i=PT.turn;setTimeout(()=>{if(PT.state!=='play'||PT.turn!==i||busy)return;const tg=nextActive(i);if(tg<0)return;
  if(PT.ps[tg].bot&&Math.random()<D.botShuffle)shuffle(hands[tg]);take(i,tg,Math.floor(Math.random()*hands[tg].length))},rand(D.botThink[0],D.botThink[1])*1000)}
const PT=Party(D,{key:'oldMaid',recKey:'oldMaidGames',myTurn:'내 차례! 카드를 한 장 뽑아요',theirTurn:n=>n+' 차례! 한 장 뽑아요',
  endTitle:p=>PT.iga(p.name)+' 도둑 너구리를 갖고 있었어요!',
  onRound(){busy=false;deal();if(!active(PT.turn)){PT.turn=nextActive(PT.turn)}render()},
  onHuman(){busy=false;if(!active(PT.turn)){PT.turn=nextActive(PT.turn);PT.turnStart();return}render()},
  onBot(){busy=false;if(!active(PT.turn)){PT.turn=nextActive(PT.turn);PT.turnStart();return}render();botTurn()},
  onTitle(){hands=[];$('others').innerHTML='';$('tHand').innerHTML='';$('hand').innerHTML='';$('tName').textContent='';$('myName').textContent=''}});
new MutationObserver(()=>render()).observe(document.getElementById('ptPass'),{attributes:true,attributeFilter:['hidden']});
window.__om={PT,get hands(){return hands},take,nextActive,get busy(){return busy}};
});
