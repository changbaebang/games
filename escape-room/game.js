/* 꼬마 탐정 방탈출 — 물건을 눌러 살펴보고, 가방 물건을 쓰고, 자물쇠를 풀어 방을 나가요.
   방·물건·자물쇠·힌트는 모두 data.json 에 있어요 (DATA.md). */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id);
const SAVE='escapeRoom.save';const save=Object.assign({done:{}},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(_){return {}}})());
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(_){}};
let R=null,ri=0,wall=0,flags={},bag=[],sel=null,view=null,t0=0,hintsUsed=0,lockCtx=null,sayT=null,state='title',timerI=null;
// ---------- 방 그리기
function hotEl(h,parent){if(h.unless&&flags[h.unless])return;if(h.show&&!flags[h.show])return;
  const b=document.createElement('button');b.className='th'+(/^[\p{Emoji}‍️]+$/u.test(h.e)?'':' txt');b.style.left=h.x+'%';b.style.top=h.y+'%';b.style.fontSize=h.s+'vmin';b.textContent=h.e;
  if(h.label){const l=document.createElement('span');l.className='lb';l.textContent=h.label;b.appendChild(l)}
  b.addEventListener('click',()=>{snd('click');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');run(h.act||{say:'…'},h)});parent.appendChild(b)}
function draw(){const w=R.walls[wall];const sc=document.body;sc.style.setProperty('--wall',R.color);sc.style.setProperty('--floor',R.floor);
  const box=$('things');box.innerHTML='';for(const h of w.items)hotEl(h,box);$('roomN').textContent=R.name;$('wallN').textContent=w.name;
  if(view){const V=R.views[view];$('viewN').textContent=V.name;$('viewCard').style.background=V.bg||'';const vb=$('viewBox');vb.innerHTML='';for(const h of V.items)hotEl(h,vb)}bagUI()}
function bagUI(){const b=$('bagItems');b.innerHTML='';for(const id of bag){const it=R.items[id];const e=document.createElement('button');e.textContent=it.e;e.title=it.name;if(sel===id)e.className='sel';
  e.onclick=()=>{snd('click');if(sel===id){sel=null;say(it.e+' '+it.name+': '+it.desc)}else{sel=id;say(it.e+' '+it.name+'을(를) 골랐어요. 쓸 곳을 눌러요!')}bagUI()};b.appendChild(e)}}
function say(t,ms){const s=$('say');s.textContent=t;s.hidden=false;clearTimeout(sayT);sayT=setTimeout(()=>{s.hidden=true},ms||3600)}
// ---------- 행동
function run(a,h){if(!a)return;
  if(a.if!=null){const yes=!!flags[a.if];const rest=Object.assign({},a);delete rest.if;delete rest.else;return run(yes?rest:a.else,h)}
  if(a.need){if(sel===a.need){sel=null;bagUI();snd('power');return run(a.then,h)}say(sel?'그건 여기에 안 맞아요. '+(a.fail||''):(a.fail||'무언가 필요해요.'));snd('bad');return}
  if(a.lock){openLock(a.lock,()=>run(a.then,h));return}
  if(a.flag)flags[a.flag]=true;
  if(a.take){if(!bag.includes(a.take))bag.push(a.take);flags['got_'+a.take]=true;const it=R.items[a.take];snd('coin');say('🎒 가방에 넣었어요: '+it.e+' '+it.name)}
  if(a.say&&!a.take)say(a.say);
  if(a.zoom){view=a.zoom;flags['seen_'+a.zoom]=true;$('viewOv').hidden=false}
  if(a.exit){clearRoom();return}
  draw()}
$('viewX').onclick=()=>{snd('click');view=null;$('viewOv').hidden=true;draw()};
$('viewOv').addEventListener('click',e=>{if(e.target===$('viewOv')){view=null;$('viewOv').hidden=true;draw()}});
// ---------- 자물쇠
function openLock(L,ok){const ui=$('lockUI');ui.innerHTML='';const st=[];$('lockP').textContent=L.prompt||'';$('lockT').textContent={code:'🔢 숫자 자물쇠',color:'🎨 색깔 자물쇠',arrow:'🧭 화살표 자물쇠',shape:'🔷 모양 자물쇠'}[L.type];
  if(L.type==='code'){for(let i=0;i<L.len;i++){st.push(0);const d=document.createElement('div');d.className='dial';const up=document.createElement('button');up.textContent='▲';const v=document.createElement('b');v.textContent='0';const dn=document.createElement('button');dn.textContent='▼';
      up.onclick=()=>{st[i]=(st[i]+1)%10;v.textContent=st[i];snd('tick')};dn.onclick=()=>{st[i]=(st[i]+9)%10;v.textContent=st[i];snd('tick')};d.append(up,v,dn);ui.appendChild(d)}}
  else if(L.type==='color'||L.type==='shape'){const ch=L.choices;for(let i=0;i<L.len;i++){st.push(-1);const s=document.createElement('div');s.className='slot';
      const paint=()=>{const k=ch[st[i]];if(L.type==='color'){s.style.background=k?D.colors[k]:'#fff';s.textContent=k?'':'?'}else s.textContent=k?D.shapes[k]:'?'};paint();s.onclick=()=>{st[i]=(st[i]+1)%ch.length;paint();snd('tick')};ui.appendChild(s)}}
  else if(L.type==='arrow'){const seq=document.createElement('div');seq.className='seq';const pad=document.createElement('div');pad.className='arrows';const show=()=>{seq.textContent=st.map(k=>D.arrows[k]).join(' ')||'· · · ·'};
    for(const k of ['','up','','left','x','right','','down','']){const b=document.createElement('button');if(!k){b.style.visibility='hidden'}else if(k==='x'){b.textContent='↩️';b.onclick=()=>{st.length=0;show();snd('click')}}else{b.textContent=D.arrows[k];b.onclick=()=>{if(st.length<L.len)st.push(k);show();snd('tick')}}pad.appendChild(b)}
    show();ui.append(seq,pad)}
  lockCtx={L,st,ok};$('lockOv').hidden=false}
$('lockGo').onclick=()=>{const {L,st,ok}=lockCtx;const got=L.type==='color'||L.type==='shape'?st.map(i=>L.choices[i]):st.slice();
  if(got.length===L.answer.length&&got.every((v,i)=>v===L.answer[i])){$('lockOv').hidden=true;snd('goal');ok()}
  else{const c=$('lockCard');c.classList.remove('bad');void c.offsetWidth;c.classList.add('bad');snd('bad');$('lockP').textContent='딸깍… 안 열려요. 단서를 다시 봐요!'}};
$('lockX').onclick=()=>{$('lockOv').hidden=true};
// ---------- 힌트·시간
$('hintB').onclick=()=>{if(state!=='play')return;const h=R.hints.find(x=>!flags[x.unless]);hintsUsed++;snd('select');say('💡 '+(h?h.t:'문으로 나가요!'),6000)};
function tick(){if(state!=='play')return;const s=Math.floor((performance.now()-t0)/1000);$('timer').textContent='⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
// ---------- 흐름
function enter(i){ri=i;R=D.rooms[i];wall=0;flags={};bag=[];sel=null;view=null;hintsUsed=0;state='play';t0=performance.now();
  ['titleOv','clearOv','viewOv','lockOv'].forEach(id=>$(id).hidden=true);draw();say('🔐 '+R.intro,5000);snd('go');clearInterval(timerI);timerI=setInterval(tick,500);tick()}
function clearRoom(){state='clear';clearInterval(timerI);const s=Math.round((performance.now()-t0)/1000);const stars=hintsUsed===0?3:hintsUsed<=2?2:1;
  const prev=save.done[R.id];save.done[R.id]={stars:Math.max(stars,prev?prev.stars:0),time:prev?Math.min(prev.time,s):s};store();
  try{Arcade.record&&Arcade.record('escapeRooms',Object.keys(save.done).length)}catch(_){}
  $('clearT').textContent=R.name+' 탈출 성공!';$('clearS').textContent=R.outro+' ('+Math.floor(s/60)+'분 '+(s%60)+'초 · 힌트 '+hintsUsed+'번)';$('clearStars').textContent='⭐'.repeat(stars)+'☆'.repeat(3-stars);
  const last=ri>=D.rooms.length-1;$('nextB').textContent=last?'처음 화면':'다음 방: '+D.rooms[ri+1].name;$('viewOv').hidden=true;setTimeout(()=>{$('clearOv').hidden=false;snd('win')},500)}
$('nextB').onclick=()=>{snd('click');if(ri<D.rooms.length-1)enter(ri+1);else toTitle()};$('listB').onclick=()=>{snd('click');toTitle()};
function toTitle(){state='title';clearInterval(timerI);['clearOv','viewOv','lockOv'].forEach(id=>$(id).hidden=true);$('titleOv').hidden=false;$('say').hidden=true;$('timer').textContent='';
  const box=$('roomList');box.innerHTML='';D.rooms.forEach((r,i)=>{const d=save.done[r.id];const open=i===0||save.done[D.rooms[i-1].id];const b=document.createElement('button');b.style.setProperty('--c',r.color);
    const a=document.createElement('span');a.textContent=(i+1)+'. '+r.name+(open?'':' 🔒');const c=document.createElement('span');c.textContent=d?'⭐'.repeat(d.stars)+' '+Math.floor(d.time/60)+':'+String(d.time%60).padStart(2,'0'):'';b.append(a,c);b.disabled=!open;b.onclick=()=>enter(i);box.appendChild(b)})}
$('homeBtn2').onclick=()=>{snd('click');toTitle()};
$('leftB').onclick=()=>{if(state!=='play')return;wall=(wall+3)%4;snd('swap');draw()};$('rightB').onclick=()=>{if(state!=='play')return;wall=(wall+1)%4;snd('swap');draw()};
addEventListener('keydown',e=>{if(state!=='play'||!$('lockOv').hidden)return;if(e.code==='ArrowLeft')$('leftB').onclick();if(e.code==='ArrowRight')$('rightB').onclick();if(e.code==='Escape'&&view)$('viewX').onclick()});
document.body.style.setProperty('--wall','#ffe4ec');document.body.style.setProperty('--floor','#e8b88a');toTitle();
function tapId(id){for(const [wi,w] of R.walls.entries()){const h=w.items.find(x=>x.id===id);if(h){wall=wi;draw();return run(h.act,h)}}for(const k in R.views){const h=R.views[k].items.find(x=>x.id===id);if(h)return run(h.act,h)}}
window.__er={tap:tapId,enter,run,get flags(){return flags},get bag(){return bag},set sel(v){sel=v},get R(){return R},get state(){return state},solve:(st)=>{lockCtx.st.length=0;st.forEach(v=>lockCtx.st.push(v));$('lockGo').onclick()},get wall(){return wall},setWall:w=>{wall=w;draw()}};
});
