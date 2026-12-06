/* 꼬꼬 달리기 — 가운데 타일을 뒤집어 내 닭 앞 칸과 같은 그림이면 앞으로! 뛰어넘으면 깃털을 가져와요.
   그림·기억력은 data.json. 차례·결과 화면은 common/party.js. */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const TP=[];for(let c=0;c<7;c++)TP.push([0,c]);for(let r=1;r<7;r++)TP.push([r,6]);for(let c=5;c>=0;c--)TP.push([6,c]);for(let r=5;r>=1;r--)TP.push([r,0]);const N=TP.length;
let track=[],center=[],chk=[],busy=false,mem=[],flipped=[];
const board=$('board');
function setup(){do{track=shuffle(D.pictures.concat(D.pictures))}while(track.some((p,i)=>p===track[(i+1)%N]));
  center=shuffle(D.pictures.slice()).map((e,i)=>({e,i,up:false}));const n=PT.ps.length;
  chk=PT.ps.map((p,i)=>({pos:Math.floor(i*N/n),fe:[i]}));mem=PT.ps.map(()=>new Map());flipped=[];busy=false;build()}
function build(){board.innerHTML='';const hay=document.createElement('div');hay.id='hay';board.appendChild(hay);
  track.forEach((e,i)=>{const t=document.createElement('div');t.className='tl track';t.textContent=e;const [r,c]=TP[i];t.style.left='calc(var(--cs)*'+(c+.04)+')';t.style.top='calc(var(--cs)*'+(r+.04)+')';board.appendChild(t);track[i]={e,el:t}});
  center.forEach((c,k)=>{const b=document.createElement('button');b.className='tl ct';const col=k%4,row=Math.floor(k/4);b.style.left='calc(var(--cs)*'+(1.315+col*1.15)+')';b.style.top='calc(var(--cs)*'+(1.89+row*1.15)+')';
    const inn=document.createElement('div');inn.className='in';const f=document.createElement('div');f.className='f';f.textContent=c.e;const bk=document.createElement('div');bk.className='b';inn.append(f,bk);b.appendChild(inn);
    b.addEventListener('pointerdown',e=>{e.preventDefault();if(PT.canAct())flip(c)});board.appendChild(b);c.el=b});
  chk.forEach((ch,i)=>{const d=document.createElement('div');d.className='chk';d.style.setProperty('--c',PT.ps[i].c);const bd=document.createElement('div');bd.className='bd';bd.textContent='🐔';const fe=document.createElement('div');fe.className='fe';d.append(bd,fe);board.appendChild(d);ch.el=d;ch.feEl=fe});
  render()}
function render(){chk.forEach((ch,i)=>{const [r,c]=TP[ch.pos];ch.el.style.left='calc(var(--cs)*'+(c+.1)+')';ch.el.style.top='calc(var(--cs)*'+(r+.1)+')';ch.el.classList.toggle('turn',i===PT.turn&&PT.state==='play');
    ch.feEl.innerHTML='';for(const f of ch.fe){const e=document.createElement('i');e.style.setProperty('--fc',PT.ps[f].c);ch.feEl.appendChild(e)}});
  track.forEach(t=>t.el.classList.remove('goal'));if(PT.state==='play'&&chk.length){const g=target(PT.turn);track[g.to].el.classList.add('goal')}
  PT.left(PT.ps.map((p,i)=>(p.bot?p.e:p.name)+'🪶'+chk[i].fe.length).join('  '))}
// 내 앞 칸 (다른 닭이 있으면 그 닭들을 건너 다음 칸)
function target(i){let p=(chk[i].pos+1)%N;const over=[];while(true){const o=chk.findIndex(c=>c.pos===p);if(o<0)break;over.push(o);p=(p+1)%N}return {to:p,over}}
function flip(c){if(busy||c.up||PT.state!=='play')return;const i=PT.turn;c.up=true;c.el.classList.add('up');flipped.push(c);snd('swap');
  PT.ps.forEach((p,k)=>{if(p.bot&&Math.random()<D.botMemory)mem[k].set(c.i,c.e)});
  const g=target(i);
  if(c.e===track[g.to].e){c.el.classList.add('ok');busy=true;setTimeout(()=>{if(PT.state!=='play')return;chk[i].pos=g.to;snd('jump');
      if(g.over.length){for(const o of g.over){if(!chk[o].fe.length)continue;chk[i].fe.push(...chk[o].fe);chk[o].fe=[]}snd('goal');PT.big('깃털 가져왔다!','#ff8a3a')}
      render();busy=false;
      if(chk[i].fe.length>=PT.ps.length){PT.win(i,1200);return}
      if(center.every(x=>x.up)){setTimeout(()=>{for(const x of center){x.up=false;x.el.classList.remove('up','ok','no')}flipped=[]},500)}
      PT.say((PT.cur().bot?PT.cur().e+' ':'')+'맞았다! 한 번 더');if(PT.cur().bot)botStep()},450)}
  else{c.el.classList.add('no');busy=true;snd('bad');PT.say('꼬꼬! 다른 그림이에요');setTimeout(()=>{for(const x of flipped){x.up=false;x.el.classList.remove('up','ok','no')}flipped=[];busy=false;if(PT.state==='play')PT.next()},D.showTime*1000)}}
function botStep(){const i=PT.turn;setTimeout(()=>{if(PT.state!=='play'||PT.turn!==i||busy)return;const want=track[target(i).to].e;const down=center.filter(c=>!c.up);if(!down.length)return;
  const known=down.find(c=>mem[i].get(c.i)===want);const unk=down.filter(c=>!mem[i].has(c.i));const pick=known||(unk.length?unk:down)[Math.floor(Math.random()*(unk.length?unk:down).length)];flip(pick)},rand(D.botThink[0],D.botThink[1])*1000)}
function fit(){}
const PT=Party(D,{key:'chickenRace',recKey:'chickenGames',noPass:true,myTurn:'내 차례! 노란 칸과 같은 그림을 뒤집어요',theirTurn:n=>n+' 차례! 노란 칸 그림을 찾아요',
  onRound(){setup()},onHuman(){render()},onBot(){render();botStep()},onTitle(){board.innerHTML='';chk=[]}});
window.__cr={PT,get center(){return center},get track(){return track},target,flip,get busy(){return busy},get chk(){return chk}};
});
