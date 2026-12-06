/* 자연재해 살아남기 (3D) — 블록 섬 마을에 찾아오는 재난을 피해 끝까지 살아남아요. 데이터는 data.json */
Arcade.boot(D=>{
const snd=(...a)=>window.Arcade&&Arcade.play(...a);
const $=id=>document.getElementById(id),TAU=Math.PI*2,W=()=>innerWidth,H=()=>innerHeight;
const setT=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const MOBILE=matchMedia('(pointer:coarse)').matches,SAVE='disaster3d.save',PS=D.player;
const N=D.size,HN=N/2,YM=30;
const S=Object.assign({pts:0,items:{apple:1},hat:'',rounds:0,wins:0,streak:0,best:0,dis:{},seenTut:false},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||JSON.parse(localStorage.getItem(SAVE+'.bak'))||{}}catch(_){return {}}})());
function store(){try{const s=JSON.stringify(S);localStorage.setItem(SAVE,s);localStorage.setItem(SAVE+'.bak',s)}catch(_){}}
const DIS={};for(const d of D.disasters)DIS[d.id]=d;

// ---------- three.js
const V3=A3D.view(D,{"fov":{"land":62,"port":78},"far":400,"camera":{"dist":17,"pitch":0.82,"distMin":9,"distMax":30,"pitchMin":0.35,"pitchMax":1.35},"occlusion":{"min":7}});// 3D 설정: data.json 의 view3d 가 있으면 그 값을 써요 (docs/3D.md)
const {renderer,scene,camera}=A3D.setup(V3,{bg:'#8ad0ff',fog:[45,120]});scene.add(new THREE.HemisphereLight(0xffffff,0x88aa88,.95));const sun=new THREE.DirectionalLight(0xffffff,.6);sun.position.set(20,40,10);scene.add(sun);

const BOX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(.5,12,8),mc={};const lam=A3D.lam;/* 색 이름 → 공통 재질 */
function cube(m,w,h,d,x,y,z,par){const k=new THREE.Mesh(BOX,m);k.scale.set(w,h,d);k.position.set(x,y,z);(par||scene).add(k);return k}
cube(lam('#3a8ad8'),400,1,400,0,-1.6,0);cube(lam('#5ac85a'),N,1,N,0,-.5,0);cube(lam('#a8744a'),N+.02,3,N+.02,0,-2.4,0);
// 둘레 모래사장
for(const [w,d,x,z] of [[N+6,3,0,HN+1.5],[N+6,3,0,-HN-1.5],[3,N,HN+1.5,0],[3,N,-HN-1.5,0]])cube(lam('#f0dca0'),w,1,d,x,-.9,z);

// ---------- 블록 세상: # 돌(안 부서짐), d 흙, B 벽돌, W 나무, G 유리, L 잎, T 줄기
const TYPES={'#':'#9a9aa8',d:'#a8744a',B:'#e07a5a',W:'#d4a060',G:'#bfe8ff',L:'#4ab05a',T:'#8a5a3a'};
const BREAK=new Set(['B','W','G','L','T']),FLAM=new Set(['W','L','T']);
const grid=new Uint8Array(N*YM*N),hpG=new Uint8Array(N*YM*N),burn=new Float32Array(N*YM*N);const code=Object.keys(TYPES);const CI={};code.forEach((k,i)=>CI[k]=i+1);
const idx=(x,y,z)=>(y*N+(z+HN))*N+(x+HN);
const inB=(x,y,z)=>x>=-HN&&x<HN&&z>=-HN&&z<HN&&y>=0&&y<YM;
const getT=(x,y,z)=>inB(x,y,z)&&grid[idx(x,y,z)]?code[grid[idx(x,y,z)]-1]:0;
const solidV=(x,y,z)=>{if(y<0)return x>=-HN-3&&x<HN+3&&z>=-HN-3&&z<HN+3;return inB(x,y,z)&&grid[idx(x,y,z)]>0};
let dirty=true;
function setV(x,y,z,t){if(!inB(x,y,z))return;const i=idx(x,y,z);grid[i]=t?CI[t]:0;hpG[i]=t==='B'?3:1;burn[i]=0;dirty=true}
const inst={};for(const k of code){const cap=k==='W'||k==='B'?9000:4000;const m=new THREE.InstancedMesh(BOX,new THREE.MeshLambertMaterial({color:new THREE.Color(TYPES[k]),transparent:k==='G',opacity:k==='G'?.55:1}),cap);m.userData.cap=cap;m.count=0;scene.add(m);inst[k]=m}
const M4=new THREE.Matrix4();
let cut=null;// 지붕 아래에 들어가면 머리 위 블록을 잘라서 보여줘요
function rebuild(){const cnt={};for(const k of code)cnt[k]=0;for(let y=0;y<YM;y++)for(let z=-HN;z<HN;z++)for(let x=-HN;x<HN;x++){const v=grid[idx(x,y,z)];if(!v)continue;if(cut&&y>=cut.y&&(x+.5-cut.x)**2+(z+.5-cut.z)**2<30)continue;const k=code[v-1];const m=inst[k];if(cnt[k]>=m.userData.cap)continue;M4.makeTranslation(x+.5,y+.5,z+.5);m.setMatrixAt(cnt[k]++,M4)}for(const k of code){inst[k].count=cnt[k];inst[k].instanceMatrix.needsUpdate=true}dirty=false}
const KLABEL={bunker:'🪨 돌 대피소',cave:'🕳️ 동굴',tower:'🗼 전망탑',treehouse:'🌳 나무 위 집',bridge:'🌉 다리',wall:'🧱 돌담',house:'🏠 집',trailer:'🚐 캠핑카'};
let spots=[];
function addSpot(b){const [k,x,z]=b;let tx=x,tz=z,top=4,cx=x,cz=z;
  if(k==='bunker'){const w=b[3],d=b[4];tx=x+Math.floor(w/2);tz=z+d+1.5;cx=x+w/2;cz=z+d/2;top=6}
  else if(k==='cave'){const w=b[3],d=b[4];tx=x+Math.floor(w/2);tz=z-1;cx=x+w/2;cz=z+d/2;top=b[5]+1}
  else if(k==='tower'||k==='treehouse'){tx=x-1.5;tz=z-1.5;cx=x+1;cz=z+1;top=b[3]+6}
  else if(k==='bridge'){const len=b[3],h=b[4];if(b[5]==='z'){tx=x+1.5;tz=z-h-1;cx=x+1.5;cz=z+len/2}else{tx=x-h-1;tz=z+1.5;cx=x+len/2;cz=z+1.5}top=h+3}
  else if(k==='wall'){const len=b[3];if(b[4]==='z'){tx=x+2.5;tz=z+len/2;cx=x;cz=z+len/2}else{tx=x+len/2;tz=z+2;cx=x+len/2;cz=z}top=(b[5]||3)+2}
  else if(k==='house'){const w=b[3],d=b[4];tx=x+Math.floor(w/2);tz=z-1.5;cx=x+w/2;cz=z+d/2;top=b[5]*5+2}
  else if(k==='trailer'){tx=x-1;tz=z+2;cx=x+3;cz=z+2;top=5}else return;
  const lb=A3D.label(KLABEL[k]+' ⬇','#ffffff',4);lb.position.set(tx,3.4,tz);lb.visible=false;scene.add(lb);spots.push({k,b,tx,tz,cx,cz,top,lb})}
function goodKinds(){const s=new Set();const add=(...a)=>a.forEach(k=>s.add(k));for(const id of dis.size?dis:new Set(curDis)){
  if(id==='flood'||id==='volcano')add('tower','treehouse','bridge','house+');if(id==='tsunami')add('tower','treehouse','house++','seawall');
  if(id==='acid'||id==='snow'||id==='thunder')add('bunker','cave','house','trailer','bridge');if(id==='tornado'||id==='meteor'||id==='quake')add('bunker','cave');
  if(id==='sand')add('wallz','cave','bunker','house');if(id==='fire')add('bunker','cave','tower')}return s}
function spotOk(sp,G){const k=sp.k,b=sp.b;if(G.has(k))return true;if(k==='house'&&G.has('house+')&&b[5]>=2)return true;if(k==='house'&&G.has('house++')&&b[5]>=3)return true;
  if(k==='wall'&&b[4]==='z'&&(G.has('wallz')||G.has('seawall')&&(b[5]||3)>=5))return true;return false}
function buildMap(i){grid.fill(0);burn.fill(0);for(const s of spots)scene.remove(s.lb);spots=[];
  for(const b of D.maps[i].build){addSpot(b);const [k,x,z]=b;
    if(k==='tree'){for(let y=0;y<4;y++)setV(x,y,z,'T');for(let y=4;y<6;y++)for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)setV(x+dx,y,z+dz,'L');setV(x,6,z,'L')}
    else if(k==='hill'){const w=b[3],d=b[4],h=b[5];for(let l=0;l<h;l++)for(let xx=x+l;xx<x+w-l;xx++)for(let zz=z+l;zz<z+d-l;zz++)setV(xx,l,zz,'d')}
    else if(k==='trailer'){for(let y=0;y<3;y++)for(let xx=x;xx<x+6;xx++)for(let zz=z;zz<z+4;zz++){const edge=xx===x||xx===x+5||zz===z||zz===z+3;if(edge)setV(xx,y,zz,y===1&&zz===z+3&&xx>x&&xx<x+5?'G':'W')}for(const zz of [z+1,z+2])for(const y of [0,1])setV(x,y,zz,0);for(let xx=x;xx<x+6;xx++)for(let zz=z;zz<z+4;zz++)setV(xx,3,zz,'W');setV(x+6,0,z+1,'W');setV(x+6,0,z+2,'W');setV(x+7,0,z+1,0)}
    else if(k==='bunker'){// 흙 언덕 속 돌방: 지붕이 돌이라 별똥별·회오리·지진에 튼튼해요
      const w=b[3],d=b[4];for(let y=0;y<=3;y++)for(let xx=x;xx<x+w;xx++)for(let zz=z;zz<z+d;zz++){const edge=xx===x||xx===x+w-1||zz===z||zz===z+d-1;if(y===3||edge)setV(xx,y,zz,'#')}
      const cx=x+Math.floor(w/2);for(const dx of [-1,0])for(const y of [0,1])setV(cx+dx,y,z+d-1,0);
      for(let l=0;l<2;l++)for(let xx=x+l;xx<x+w-l;xx++)for(let zz=z+l;zz<z+d-l-1;zz++)setV(xx,4+l,zz,'d');
      for(const dx of [-2,1])for(let y=0;y<3;y++)setV(cx+dx,y,z+d,'#');for(const dx of [-2,-1,0,1])setV(cx+dx,3,z+d,'#')}
    else if(k==='cave'){// 돌 언덕 속 굴 (앞뒤로 뚫려 있어요)
      const w=b[3],d=b[4],h=b[5];for(let l=0;l<h;l++)for(let xx=x+l;xx<x+w-l;xx++)for(let zz=z;zz<z+d;zz++)setV(xx,l,zz,'#');
      const cx=x+Math.floor(w/2);for(let zz=z;zz<z+d;zz++)for(const dx of [-1,0])for(let y=0;y<3;y++)setV(cx+dx,y,zz,0);
      for(let zz=z+2;zz<z+d-2;zz++)for(const dx of [-3,-2,1,2]){const xx=cx+dx,hc=Math.min(xx-x,x+w-1-xx)+1;if(Math.min(hc,h)>=5)for(let y=0;y<3;y++)setV(xx,y,zz,0)}}
    else if(k==='tower'||k==='treehouse'){// 나선 계단을 빙글빙글 올라가는 탑 (treehouse 는 나무라 불에 타요)
      const h=b[3],tree=k==='treehouse',core=tree?'T':'#',step=tree?'W':'#';for(let y=0;y<=h+(tree?0:0);y++)for(const dx of [0,1])for(const dz of [0,1])setV(x+dx,y,z+dz,core);
      const ring=[];for(let i=-1;i<=2;i++)ring.push([i,-1]);for(let i=0;i<=2;i++)ring.push([2,i]);for(let i=1;i>=-1;i--)ring.push([i,2]);for(let i=1;i>=0;i--)ring.push([-1,i]);
      for(let s=0;s<h;s++){const [dx,dz]=ring[s%ring.length];setV(x+dx,s,z+dz,step)}
      const top=h;for(let dx=-2;dx<=3;dx++)for(let dz=-2;dz<=3;dz++)setV(x+dx,top,z+dz,tree?'W':'#');
      for(let s=h-3;s<h;s++){const [dx,dz]=ring[s%ring.length];setV(x+dx,top,z+dz,0)}
      for(let dx=-2;dx<=3;dx++)for(let dz=-2;dz<=3;dz++){const edge=dx===-2||dx===3||dz===-2||dz===3;if(edge&&(dx+dz)%2===0)setV(x+dx,top+1,z+dz,tree?'W':'#')}
      for(const [dx,dz] of [[-2,-2],[3,-2],[-2,3],[3,3]])for(let y=top+1;y<top+4;y++)setV(x+dx,y,z+dz,tree?'T':'W');
      for(let dx=-2;dx<=3;dx++)for(let dz=-2;dz<=3;dz++)setV(x+dx,top+4,z+dz,tree?'L':'W');if(tree)for(let dx=-1;dx<=2;dx++)for(let dz=-1;dz<=2;dz++)setV(x+dx,top+5,z+dz,'L')}
    else if(k==='bridge'){// 높은 다리: 위는 물을 피하고, 밑은 비를 피해요
      const len=b[3],h=b[4],ax=b[5]==='z';const P=(a,c,y,t)=>ax?setV(x+c,y,z+a,t):setV(x+a,y,z+c,t);
      for(let a=0;a<len;a++)for(let c=0;c<3;c++)P(a,c,h,'W');for(let a=0;a<len;a+=4)for(const c of [0,2])for(let y=0;y<h;y++)P(a,c,y,'#');
      for(let a=0;a<len;a++)for(const c of [0,2])if(a%2===0)P(a,c,h+1,'W');
      for(let s=1;s<=h;s++){for(let c=0;c<3;c++){P(-s,c,h-s,'#');P(len-1+s,c,h-s,'#')}}}
    else if(k==='wall'){// 돌담·방파제: 모래바람과 파도를 막아요
      const len=b[3],ax=b[4]==='z',h=b[5]||3;for(let a=0;a<len;a++)for(let y=0;y<h;y++)ax?setV(x,y,z+a,'#'):setV(x+a,y,z,'#')}
    else if(k==='house'){const w=b[3],d=b[4],fl=b[5],m=b[6];const slab=m==='#'?'#':'W';
      for(let f=0;f<fl;f++){const base=f*5;for(let y=base;y<base+4;y++)for(let xx=x;xx<x+w;xx++)for(let zz=z;zz<z+d;zz++){const edge=xx===x||xx===x+w-1||zz===z||zz===z+d-1;if(!edge)continue;let t=m;if(f>0&&y===base+1&&(xx+zz)%3===0)t='G';setV(xx,y,zz,t)}
        if(f===0){const cx=x+Math.floor(w/2);for(const dx of [-1,0])for(const y of [0,1,2]){setV(cx+dx,y,z,0);setV(cx+dx,y,z+d-1,0)}}
        for(let xx=x;xx<x+w;xx++)for(let zz=z;zz<z+d;zz++)setV(xx,base+4,zz,slab);
        if(f<fl-1){const dir=f%2===0?1:-1,sx=dir>0?x+1:x+w-2,sz=f%2===0?z+d-3:z+1,st=slab==='#'?'#':'W';for(let s=0;s<5;s++)for(let y=base;y<=base+s;y++)for(const dz of [0,1])setV(sx+dir*s,y,sz+dz,st);for(let s=1;s<=3;s++)for(const dz of [0,1])setV(sx+dir*s,base+4,sz+dz,0)}}
      const top=fl*5-1;for(let xx=x;xx<x+w;xx++)for(let zz=z;zz<z+d;zz++)if(xx===x||xx===x+w-1||zz===z||zz===z+d-1)if((xx+zz)%2===0)setV(xx,top+1,zz,m==='#'?'#':'B')}}
  rebuild()}
function lowAt(x,z){const vx=Math.floor(x),vz=Math.floor(z);for(let y=0;y<YM-2;y++)if(!solidV(vx,y,vz)&&!solidV(vx,y+1,vz))return y;return 0}
function topAt(x,z){const vx=Math.floor(x),vz=Math.floor(z);for(let y=YM-1;y>=0;y--)if(solidV(vx,y,vz)&&!solidV(vx,y+1,vz)&&!solidV(vx,y+2,vz))return y+1;return 0}
function behindWall(e,dir){const vx=Math.floor(e.x),vz=Math.floor(e.z),vy=Math.floor(e.y+.8);for(let k=1;k<=8;k++)if(getT(vx-dir*k,vy,vz)==='#'&&getT(vx-dir*k,vy+1,vz)==='#')return true;return sturdy(e)}
function sturdy(e){const vx=Math.floor(e.x),vz=Math.floor(e.z);for(let y=Math.floor(e.y+1.8);y<YM;y++){const t=getT(vx,y,vz);if(t==='#'||t==='d')return true}return false}
function roofed(e){const vx=Math.floor(e.x),vz=Math.floor(e.z);for(let y=Math.floor(e.y+1.8);y<YM;y++){const t=getT(vx,y,vz);if(t&&t!=='L')return true}return false}

// ---------- 생물
function limb(w,h,d,c,x,y,par){const p=new THREE.Group();p.position.set(x,y,0);cube(lam(c),w,h,d,0,-h/2,0,p);par.add(p);return p}
function makeKid(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.scale.setScalar(.55);const legL=limb(.48,1,.5,'#3a5aa0',-.26,1,b),legR=limb(.48,1,.5,'#3a5aa0',.26,1,b);cube(lam('#ff6a5a'),1.04,1.05,.55,0,1.52,0,b);
  const armL=limb(.42,.95,.44,'#ffd8b0',-.74,2.02,b),armR=limb(.42,.95,.44,'#ffd8b0',.74,2.02,b);cube(lam('#ffd8b0'),.82,.82,.82,0,2.47,0,b);cube(lam('#4a2a1a'),.88,.3,.88,0,2.9,0,b);for(const sx of [-.18,.18])cube(lam('#111'),.13,.15,.04,sx,2.56,.42,b);
  const hat=new THREE.Group();hat.position.y=3.05;b.add(hat);const bal=new THREE.Group();bal.position.set(.6,3.6,0);b.add(bal);const s=new THREE.Mesh(SPH,lam('#5ad86a'));s.scale.set(.9,1.1,.9);s.position.y=1.2;bal.add(s);cube(lam('#555'),.03,1.2,.03,0,.5,0,bal);scene.add(g);return {g,legL,legR,armL,armR,hat,bal}}
function makeAnimal(n){const g=new THREE.Group();const b=new THREE.Mesh(SPH,lam(n.c));b.scale.set(.9,.85,.9);b.position.y=.45;g.add(b);const dk=n.c==='#3a4a6a';for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(dk?'#ffffff':'#222222'));e.scale.setScalar(.1);e.position.set(ex,.55,.4);g.add(e)}
  if(n.ear==='long')for(const ex of [-.15,.15]){const e=new THREE.Mesh(SPH,lam(n.c));e.scale.set(.14,.5,.14);e.position.set(ex,1.05,0);g.add(e)}
  if(n.ear==='round')for(const ex of [-.3,.3]){const e=new THREE.Mesh(SPH,lam(n.c));e.scale.setScalar(.25);e.position.set(ex,.85,0);g.add(e)}
  if(n.ear==='cat')for(const ex of [-.25,.25]){const e=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,4),lam(n.c));e.position.set(ex,.92,0);g.add(e)}
  if(n.ear==='pig'){const e=new THREE.Mesh(SPH,lam('#ff8aa8'));e.scale.set(.25,.18,.12);e.position.set(0,.45,.45);g.add(e)}
  if(n.c==='#ffd23f'||n.c==='#3a4a6a'){const e=new THREE.Mesh(new THREE.ConeGeometry(.08,.25,4),lam('#ff9a3a'));e.rotation.x=Math.PI/2;e.position.set(0,.45,.5);g.add(e)}
  g.scale.setScalar(1.15);scene.add(g);return {g}}
function mkEnt(o){return Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,hp:PS.hp,air:100,cold:0,on:false,face:0,walk:0,dead:false,hitWave:false,tx:0,tz:0,think:0,R:.32,HT:1.6,burnT:0},o)}
const ME=makeKid();
// 카메라: 집·언덕이 가리면 앞으로 당기고, 그래도 가리면 윤곽
const CAM=A3D.cam(A3D.occlusion(V3,{solid:(x,y,z)=>solidV(Math.floor(x),Math.floor(y),Math.floor(z)),player:ME.g}));let P=mkEnt({me:true,name:'나'}),npcs=[],ents=[];
const npcMesh=D.npcs.map(n=>{const m=makeAnimal(n);m.g.visible=false;return m});

// ---------- 물리 (한 칸 턱은 저절로 올라가요)
function hitBox(x,y,z,r,h){const x0=Math.floor(x-r),x1=Math.floor(x+r),z0=Math.floor(z-r),z1=Math.floor(z+r),y0=Math.floor(y+.01),y1=Math.floor(y+h-.01);for(let yy=y0;yy<=y1;yy++)for(let zz=z0;zz<=z1;zz++)for(let xx=x0;xx<=x1;xx++)if(solidV(xx,yy,zz))return true;return false}
function physics(e,dt,mx,mz,jump){const bal=e.me&&S.items.balloon;const inW=waterY!=null&&e.y+.6<waterY;const g=PS.gravity*(bal?.6:1);
  const sp=PS.speed*(dis.has('snow')?.8:1)*(inW?.6:1);const acc=e.on?50:25;e.vx+=clamp(mx*sp-e.vx,-acc*dt,acc*dt);e.vz+=clamp(mz*sp-e.vz,-acc*dt,acc*dt);
  if(inW){e.vy-=g*.25*dt;e.vy=Math.max(e.vy,-3);if(jump)e.vy=Math.min(e.vy+30*dt,4.5)}else{e.vy-=g*dt;if(jump&&e.on){e.vy=PS.jump*(bal?1.15:1);e.on=false;if(e.me)snd('jump')}}
  e.vy=Math.max(e.vy,bal&&!inW?-9:-30);
  const steps=Math.ceil(Math.max(Math.abs(e.vx),Math.abs(e.vy),Math.abs(e.vz))*dt/.3)||1,sd=dt/steps;
  for(let s=0;s<steps;s++){
    let nx=e.x+e.vx*sd;if(hitBox(nx,e.y,e.z,e.R,e.HT)){const up=Math.floor(e.y+1.02);if(e.on&&!hitBox(nx,up,e.z,e.R,e.HT)&&!hitBox(e.x,up,e.z,e.R,e.HT))e.y=up;else{e.vx=0;nx=e.x}}e.x=nx;
    let nz=e.z+e.vz*sd;if(hitBox(e.x,e.y,nz,e.R,e.HT)){const up=Math.floor(e.y+1.02);if(e.on&&!hitBox(e.x,up,nz,e.R,e.HT)&&!hitBox(e.x,up,e.z,e.R,e.HT))e.y=up;else{e.vz=0;nz=e.z}}e.z=nz;
    let ny=e.y+e.vy*sd;const wasOn=e.on;e.on=false;if(hitBox(e.x,ny,e.z,e.R,e.HT)){if(e.vy<=0){ny=Math.floor(ny)+1;e.on=true}else ny=Math.ceil(ny+e.HT)-e.HT-1.001;e.vy=0}e.y=ny}
  e.x=clamp(e.x,-HN-2.5,HN+2.5);e.z=clamp(e.z,-HN-2.5,HN+2.5);if(e.y<-3){e.y=topAt(0,0);e.x=0;e.z=0;e.vy=0}
  const v=Math.hypot(e.vx,e.vz);if(v>.5&&Math.hypot(mx,mz)>.1)e.face=Math.atan2(e.vx,e.vz);e.walk+=dt*v*1.6}
function hurt(e,n,why){if(e.dead||n<=0)return;e.hp-=n;if(e.me){if(n>=3){fxFlash('rgba(255,60,60,.35)');if(n>=8)snd('hurt')}else dotT=.3}
  if(e.hp<=0){e.hp=0;e.dead=true;e.why=why;if(e.me){snd('lose');banner('😵 탈락했어요','다음 판에 다시 도전해요! ('+why+')',3);toast('👻 유령이 되어 구경해요')}else toast('😢 '+e.name+' 탈락')}}

// ---------- 재난
let dis=new Set(),waterY=null,waterT=null,lavaY=null,lavaT=null,wave=null,tornado=null,meteors=[],bolts=[],bombs=[],debris=[],floodHold=0,quakeT=0,shake=0,dotT=0;
const waterMesh=cube(new THREE.MeshLambertMaterial({color:0x3a9ae8,transparent:true,opacity:.6}),200,1,200,0,-10,0);waterMesh.visible=false;
const lavaMesh=cube(new THREE.MeshBasicMaterial({color:0xff6a2a}),N+6,1,N+6,0,-10,0);lavaMesh.visible=false;
const waveMesh=new THREE.Group();const wBody=cube(new THREE.MeshLambertMaterial({color:0x2a8ae8,transparent:true,opacity:.8}),6,1,N+8,0,0,0,waveMesh);const wFoam=cube(lam('#eaf8ff'),2,1,N+8.5,1.5,0,0,waveMesh);const wEyes=new THREE.Group();waveMesh.add(wEyes);
for(const ez of [-4,4]){const e=new THREE.Mesh(SPH,lam('#ffffff'));e.scale.set(.6,2,1.6);e.position.set(.2,0,ez);wEyes.add(e);const p=new THREE.Mesh(SPH,lam('#1a2a4a'));p.scale.set(.3,.9,.7);p.position.set(.45,0,ez);wEyes.add(p)}waveMesh.visible=false;scene.add(waveMesh);
const tornMesh=new THREE.Group();for(let i=0;i<14;i++){const r=.6+i*.28;const t=new THREE.Mesh(new THREE.CylinderGeometry(r+.28,r,1.3,14,1,true),new THREE.MeshLambertMaterial({color:0x9a9aa8,transparent:true,opacity:.55-i*.015,side:THREE.DoubleSide}));t.position.y=i*1.25+.6;tornMesh.add(t)}for(const ex of [-.5,.5]){const e=new THREE.Mesh(SPH,lam('#ffffff'));e.scale.setScalar(.6);e.position.set(ex,9,1.9);tornMesh.add(e);const p=new THREE.Mesh(SPH,lam('#222222'));p.scale.setScalar(.3);p.position.set(ex,9,2.15);tornMesh.add(p)}tornMesh.visible=false;scene.add(tornMesh);
const fireMesh=new THREE.InstancedMesh(BOX,new THREE.MeshBasicMaterial({color:0xff8a2a,transparent:true,opacity:.85}),3000);fireMesh.count=0;scene.add(fireMesh);
const rainGeo=new THREE.BufferGeometry();const RN=600;const rainPos=new Float32Array(RN*3);for(let i=0;i<RN;i++){rainPos[i*3]=rand(-30,30);rainPos[i*3+1]=rand(0,30);rainPos[i*3+2]=rand(-30,30)}rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));
const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0xffffff,size:.18}));rain.visible=false;scene.add(rain);
const fxObjs=[];function fxObj(m,life){scene.add(m);fxObjs.push({m,life})}
function startDis(id){dis.add(id);
  if(id==='flood'){let best=0;for(let x=-HN;x<HN;x++)for(let z=-HN;z<HN;z++)best=Math.max(best,topAt(x+.5,z+.5));waterY=-.5;waterT=clamp(best-1.5,3,9)}
  if(id==='tsunami'){wave={x:-HN-8,dir:1,h:11,sp:8};if(Math.random()<.5){wave.x=HN+8;wave.dir=-1}}
  if(id==='tornado')tornado={x:Math.random()<.5?-HN+3:HN-3,z:rand(-HN+4,HN-4),vx:0,vz:0,t:0};
  if(id==='fire'){const fl=[];for(let i=0;i<grid.length;i++)if(grid[i]&&FLAM.has(code[grid[i]-1]))fl.push(i);for(let k=0;k<4&&fl.length;k++)burn[pick(fl)]=.01}
  if(id==='volcano'){lavaY=-.5;lavaT=1.2}}
function breakV(x,y,z,force){if(!inB(x,y,z))return false;const i=idx(x,y,z),t=grid[i]?code[grid[i]-1]:0;if(!t||!BREAK.has(t))return false;hpG[i]-=force||1;if(hpG[i]>0&&hpG[i]<200)return false;grid[i]=0;burn[i]=0;dirty=true;
  if(debris.length<60){const m=cube(lam(TYPES[t]),.8,.8,.8,x+.5,y+.5,z+.5);debris.push({m,vx:rand(-2,2),vy:rand(0,3),vz:rand(-2,2),t:2.5})}return true}
function fxFlash(c){const f=$('fx');f.style.background=c;f.style.opacity=1;later(.15,()=>{f.style.opacity=0})}
function updDis(dt){
  if(waterY!=null&&waterT!=null){if(floodHold>0){floodHold-=dt;if(floodHold<=0)waterT=-1}waterY+=clamp(waterT-waterY,-1.2*dt,.9*dt);if(waterY<-.4&&waterT<0){waterY=null;waterT=null}}
  if(lavaY!=null)lavaY+=clamp(lavaT-lavaY,-dt,.06*dt);
  if(wave){wave.x+=wave.sp*wave.dir*dt;const cx=Math.floor(wave.x+wave.dir*2);for(let z=-HN;z<HN;z++)for(let y=0;y<wave.h;y++)if(Math.random()<dt*6)breakV(cx,y,z,2);
    for(const e of ents)if(!e.dead&&!e.hitWave&&Math.abs(e.x-wave.x)<2.4&&e.y<wave.h-.5&&!behindWall(e,wave.dir)){e.hitWave=true;hurt(e,35,'쓰나미');e.vx=wave.dir*14;e.vy=6;if(e.me)shake=.4}
    if(Math.abs(wave.x)>HN+14){wave=null;waterY=-.5;waterT=3.5;floodHold=12}}
  if(dis.has('quake')){shake=Math.max(shake,.12);quakeT-=dt;if(quakeT<=0){quakeT=.1;for(let k=0;k<5;k++){const x=Math.floor(rand(-HN,HN)),y=Math.floor(rand(0,YM)),z=Math.floor(rand(-HN,HN));if(getT(x,y,z))breakV(x,y,z,1)}}for(const e of ents)if(e.on&&Math.random()<dt*2)e.vy=3}
  if(dis.has('meteor')){if(Math.random()<dt*1.2){const al=ents.filter(e=>!e.dead);let tx=rand(-HN+2,HN-2),tz=rand(-HN+2,HN-2);if(al.length&&Math.random()<.35){const e=pick(al);tx=e.x+rand(-2,2);tz=e.z+rand(-2,2)}const ty=topAt(tx,tz);const ring=new THREE.Mesh(new THREE.RingGeometry(2.2,2.7,24),new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(tx,ty+.05,tz);scene.add(ring);const ball=new THREE.Mesh(SPH,new THREE.MeshBasicMaterial({color:0xff8a3a}));ball.scale.setScalar(1.6);scene.add(ball);meteors.push({tx,ty,tz,t:1.5,ring,ball})}
    for(const m of meteors){m.t-=dt;const k=Math.max(0,m.t/1.5);m.ball.position.set(m.tx+k*14,m.ty+k*40,m.tz+k*6);m.ring.material.opacity=.4+.4*Math.sin(time*16);if(m.t<=0&&!m.done){m.done=true;scene.remove(m.ring);scene.remove(m.ball);const cx=Math.floor(m.tx),cy=Math.floor(m.ty),cz=Math.floor(m.tz);for(let dy=-2;dy<=2;dy++)for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)if(dx*dx+dy*dy+dz*dz<=5)breakV(cx+dx,cy+dy,cz+dz,2);
      for(const e of ents)if(Math.hypot(e.x-m.tx,e.y-m.ty,e.z-m.tz)<3&&!sturdy(e))hurt(e,30,'별똥별');snd('boom');shake=Math.max(shake,.25);const b=new THREE.Mesh(SPH,new THREE.MeshBasicMaterial({color:0xffb030,transparent:true,opacity:.8}));b.scale.setScalar(5);b.position.set(m.tx,m.ty+1,m.tz);fxObj(b,.35)}}meteors=meteors.filter(m=>!m.done)}
  if(tornado){tornado.t-=dt;if(tornado.t<=0){tornado.t=rand(2,4);const a=Math.random()*TAU;tornado.vx=Math.cos(a)*3.5;tornado.vz=Math.sin(a)*3.5}tornado.x=clamp(tornado.x+tornado.vx*dt,-HN+2,HN-2);tornado.z=clamp(tornado.z+tornado.vz*dt,-HN+2,HN-2);
    for(let k=0;k<6;k++){const x=Math.floor(tornado.x+rand(-2,2)),z=Math.floor(tornado.z+rand(-2,2)),y=Math.floor(rand(0,14));if(Math.random()<dt*25)breakV(x,y,z,3)}
    for(const e of ents){if(e.dead||sturdy(e))continue;const d=Math.hypot(e.x-tornado.x,e.z-tornado.z);if(d<2.6){e.vy=Math.max(e.vy,7);const a=Math.atan2(e.z-tornado.z,e.x-tornado.x)+1.4;e.vx+=Math.cos(a)*30*dt;e.vz+=Math.sin(a)*30*dt;hurt(e,12*dt,'회오리바람')}}}
  if(dis.has('fire')){let n=0;for(let i=0;i<burn.length;i++){if(burn[i]<=0)continue;burn[i]+=dt;const x=i%N-HN,z=Math.floor(i/N)%N-HN,y=Math.floor(i/(N*N));
      if(Math.random()<dt*.5){const [dx,dy,dz]=pick([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]);if(inB(x+dx,y+dy,z+dz)){const j=idx(x+dx,y+dy,z+dz);if(grid[j]&&FLAM.has(code[grid[j]-1])&&burn[j]<=0)burn[j]=.01}}
      if(burn[i]>8){grid[i]=0;burn[i]=0;dirty=true;continue}if(n<3000){M4.makeScale(1.08,1.08+Math.sin(time*10+i)*.1,1.08);M4.setPosition(x+.5,y+.55,z+.5);fireMesh.setMatrixAt(n++,M4)}
      for(const e of ents)if(!e.dead&&Math.abs(e.x-(x+.5))<1.3&&Math.abs(e.z-(z+.5))<1.3&&e.y<y+1.6&&e.y+e.HT>y-.3)e.burnT=.2}
    fireMesh.count=n;fireMesh.instanceMatrix.needsUpdate=true;for(const e of ents){if(e.burnT>0){e.burnT-=dt;hurt(e,14*dt,'불')}}}
  if(dis.has('acid'))for(const e of ents)if(!e.dead&&!roofed(e))hurt(e,7*dt,'따끔 비');
  if(dis.has('sand'))for(const e of ents){if(e.dead)continue;const vx=Math.floor(e.x),vz=Math.floor(e.z),vy=Math.floor(e.y+.8);let shel=false;for(let k=1;k<=5;k++)if(solidV(vx-k,vy,vz)){shel=true;break}if(!shel){e.vx+=9*dt;hurt(e,4*dt,'모래바람')}}
  if(dis.has('snow'))for(const e of ents){if(e.dead)continue;e.cold=clamp(e.cold+(roofed(e)?-25:14)*dt,0,100);if(e.cold>=100)hurt(e,6*dt,'눈보라')}
  if(dis.has('volcano')){if(Math.random()<dt*1.1){const a=Math.random()*TAU;const b={x:Math.cos(a)*(HN+4),y:3,z:Math.sin(a)*(HN+4),vx:0,vy:rand(12,17),vz:0};const tx=rand(-HN+2,HN-2),tz=rand(-HN+2,HN-2);const Tt=b.vy/PS.gravity*2;b.vx=(tx-b.x)/Tt;b.vz=(tz-b.z)/Tt;b.m=new THREE.Mesh(SPH,new THREE.MeshBasicMaterial({color:0xff5a2a}));b.m.scale.setScalar(1.2);scene.add(b.m);bombs.push(b)}
    for(const b of bombs){b.vy-=PS.gravity*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.m.position.set(b.x,b.y,b.z);if(!b.done&&(solidV(Math.floor(b.x),Math.floor(b.y),Math.floor(b.z))||b.y<0)){b.done=true;scene.remove(b.m);const cx=Math.floor(b.x),cy=Math.floor(b.y),cz=Math.floor(b.z);for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){breakV(cx+dx,cy+dy,cz+dz,1);if(inB(cx+dx,cy+dy,cz+dz)){const j=idx(cx+dx,cy+dy,cz+dz);if(grid[j]&&FLAM.has(code[grid[j]-1])){burn[j]=.01;dis.add('fire')}}}for(const e of ents)if(Math.hypot(e.x-b.x,e.y-b.y,e.z-b.z)<2.2)hurt(e,25,'불덩이');snd('thud')}}bombs=bombs.filter(b=>!b.done);
    for(const e of ents)if(!e.dead&&e.y<lavaY-.3)hurt(e,10*dt,'용암')}
  if(dis.has('thunder')){if(Math.random()<dt*.8){const al=ents.filter(e=>!e.dead);let tx=rand(-HN+1,HN-1),tz=rand(-HN+1,HN-1);if(al.length&&Math.random()<.4){const e=pick(al);tx=e.x;tz=e.z}const cl=new THREE.Mesh(SPH,new THREE.MeshLambertMaterial({color:0x4a4a5a,transparent:true,opacity:.85}));cl.scale.set(7,2.4,7);cl.position.set(tx,22,tz);scene.add(cl);bolts.push({x:tx,z:tz,t:1.2,cl})}
    for(const b of bolts){b.t-=dt;b.cl.material.color.set(Math.sin(time*30)>0&&b.t<.6?0xfff0a0:0x4a4a5a);if(b.t<=0&&!b.done){b.done=true;scene.remove(b.cl);const ty=topAt(b.x,b.z);const bolt=cube(new THREE.MeshBasicMaterial({color:0xfff8a0}),.35,22-ty,.35,b.x,(22+ty)/2,b.z);fxObj(bolt,.25);fxFlash('rgba(255,255,220,.45)');
      for(const e of ents)if(!e.dead&&Math.hypot(e.x-b.x,e.z-b.z)<1.6&&!roofed(e))hurt(e,45,'번개');const vx=Math.floor(b.x),vz=Math.floor(b.z);for(let y=YM-1;y>=0;y--){const t=getT(vx,y,vz);if(t){if(FLAM.has(t)){burn[idx(vx,y,vz)]=.01;dis.add('fire')}break}}snd('zap');shake=Math.max(shake,.15)}}bolts=bolts.filter(b=>!b.done)}
  if(waterY!=null)for(const e of ents){if(e.dead)continue;if(e.y+1.45<waterY){e.air=Math.max(0,e.air-dt*14);if(e.air<=0)hurt(e,12*dt,'물에 빠짐')}else e.air=Math.min(100,e.air+dt*40)}
  for(const b of debris){b.vy-=PS.gravity*dt;b.m.position.x+=b.vx*dt;b.m.position.y+=b.vy*dt;b.m.position.z+=b.vz*dt;b.m.rotation.x+=dt*4;b.t-=dt;for(const e of ents)if(!e.dead&&!sturdy(e)&&b.vy<-4&&Math.abs(b.m.position.x-e.x)<.8&&Math.abs(b.m.position.z-e.z)<.8&&b.m.position.y>e.y&&b.m.position.y<e.y+e.HT){hurt(e,8,'무너진 블록');b.t=0}if(b.m.position.y<0)b.t=Math.min(b.t,.2);if(b.t<=0)scene.remove(b.m)}debris=debris.filter(b=>b.t>0)}
function resetDis(){dis.clear();waterY=waterT=lavaY=lavaT=null;wave=tornado=null;for(const m of meteors){scene.remove(m.ring);scene.remove(m.ball)}for(const b of bolts)scene.remove(b.cl);for(const b of bombs)scene.remove(b.m);for(const b of debris)scene.remove(b.m);meteors=[];bolts=[];bombs=[];debris=[];floodHold=0;fireMesh.count=0;burn.fill(0)}

// ---------- 동물 친구 생각
function bestSpot(kind,e){let best={x:e.x,z:e.z},bs=-1e9;for(let i=0;i<50;i++){const x=rand(-HN+1,HN-1),z=rand(-HN+1,HN-1),y=topAt(x,z);let s=-Math.hypot(x-e.x,z-e.z)*.15;
    if(kind==='high')s+=Math.min(y,4)*3-(y>6?12:0);if(kind==='roof'){const ly=lowAt(x,z);s+=roofed({x,y:ly,z})?20:-20}if(kind==='away'&&tornado)s+=Math.hypot(x-tornado.x,z-tornado.z)*.8;if(kind==='stone'){const ly=lowAt(x,z);s+=sturdy({x,y:ly,z})?30:(tornado?Math.hypot(x-tornado.x,z-tornado.z)*.5:-10)}if(s>bs){bs=s;best={x,z}}}return best}
function npcThink(e,dt){if(e.dead)return [0,0,false];if(state==='play'&&dis.size&&e.on&&safeNow(e)[0]&&(sturdy(e)||!dis.has('quake')&&!dis.has('meteor'))){e.think=Math.max(e.think,1);return [0,0,false]}e.think-=dt;if(e.think<=0){e.think=rand(2,4);let kind='wander';if(state==='play'){const ids=[...dis];if(ids.some(i=>i==='flood'||i==='tsunami'||i==='volcano'))kind='high';else if(ids.some(i=>['acid','snow','thunder','sand'].includes(i)))kind='roof';else if(ids.some(i=>i==='tornado'||i==='meteor'||i==='quake'))kind=Math.random()<.7?'stone':(ids.includes('tornado')?'away':'roof')}
    const t=kind==='wander'?{x:clamp(e.x+rand(-6,6),-HN+1,HN-1),z:clamp(e.z+rand(-6,6),-HN+1,HN-1)}:bestSpot(kind,e);e.tx=t.x;e.tz=t.z}
  if(e.slideT>0){e.slideT-=dt;return [e.sdx,e.sdz,false]}
  let dx=e.tx-e.x,dz=e.tz-e.z;const d=Math.hypot(dx,dz);if(d<.6){dx=dz=0}else{dx/=d;dz/=d}
  if(tornado){const td=Math.hypot(e.x-tornado.x,e.z-tornado.z);if(td<7&&td>0){dx=(e.x-tornado.x)/td;dz=(e.z-tornado.z)/td}}
  let jump=false;if(d>.6&&e.on&&Math.hypot(e.vx,e.vz)<.6){e.stuck=(e.stuck||0)+dt;if(e.stuck>.35){e.stuck=0;const sgn=Math.random()<.5?1:-1;e.sdx=-dz*sgn;e.sdz=dx*sgn;e.slideT=rand(.5,1.1);if(Math.random()<.3)jump=true}}else e.stuck=0;if(waterY!=null&&e.y+1<waterY)jump=true;return [dx*.85,dz*.85,jump]}

// ---------- 흐름
let state='title',stT=0,round=0,curDis=[],votes=[],myVote=-1,paused=false,time=0,appleUsed=false,mapIdx=0;
const timers=[];function later(t,fn){timers.push({t,fn})}
function toast(t){const el=$('toast');const d=document.createElement('div');d.textContent=t;el.appendChild(d);for(let g=0;g<5&&el.children.length>3;g++)el.children[0].remove();later(2.6,()=>d.remove())}
let bq=[],bt=0;function banner(t,s,dur){bq.push([t,s,dur||2.6])}
function updBanner(dt){const el=$('banner');if(bt>0){bt-=dt;if(bt<=0)el.classList.remove('on');return}if(bq.length){const [t,s,d]=bq.shift();el.innerHTML='<b></b><small></small>';el.querySelector('b').textContent=t;el.querySelector('small').textContent=s;el.classList.add('on');bt=d}}
function toLobby(){state='lobby';stT=D.round.lobby;const all=[...D.maps.keys()].sort(()=>Math.random()-.5);votes=all.slice(0,3);myVote=-1;resetDis();
  $('lobbyOv').hidden=false;$('titleOv').hidden=true;const v=$('vote');v.innerHTML='';votes.forEach((mi,k)=>{const b=document.createElement('button');b.innerHTML='<b></b><small>지도</small>';b.querySelector('b').textContent=D.maps[mi].name;b.onclick=()=>{myVote=k;snd('select');[...v.children].forEach((c,j)=>c.classList.toggle('me',j===k))};v.appendChild(b)});
  setT($('lStat'),'살아남은 판 '+S.wins+' / '+S.rounds+' · 연속 '+S.streak+' (최고 '+S.best+') · ⭐'+S.pts)}
function startRound(){const cnt=[0,0,0];cnt[myVote>=0?myVote:Math.floor(Math.random()*3)]+=myVote>=0?5:2;for(let i=0;i<6;i++)cnt[Math.floor(Math.random()*3)]++;let bi=0;for(let k=1;k<3;k++)if(cnt[k]>cnt[bi])bi=k;
  if(window.__forceMap!=null)votes[bi]=window.__forceMap;mapIdx=votes[bi];buildMap(mapIdx);$('lobbyOv').hidden=true;round++;const ids=D.disasters.map(d=>d.id);curDis=[pick(ids)];if(round>=D.double.from&&Math.random()<D.double.p){let o=pick(ids);while(o===curDis[0])o=pick(ids);curDis.push(o)}
  P=mkEnt({me:true,name:'나'});npcs=D.npcs.map((n,i)=>mkEnt({name:n.name,i}));ents=[P,...npcs];for(const e of ents){e.x=rand(-HN+3,HN-3);e.z=rand(-HN+3,HN-3);e.y=topAt(e.x,e.z)+.2;e.tx=e.x;e.tz=e.z}
  state='warn';stT=D.round.warn;appleUsed=false;banner('🗺️ '+D.maps[mapIdx].name,'곧 재난이 와요… 어디로 갈지 생각해요',2);snd('go');
  later(2.1,()=>{if(state!=='warn')return;const ws=curDis.map(i=>DIS[i]);banner('⚠️ '+ws.map(d=>d.icon+' '+d.warn).join(' + '),ws.map(d=>d.tip).join(' / '),3.8);snd('alert')})}
function startDisaster(){state='play';stT=D.round.time;for(const id of curDis)startDis(id);for(const e of npcs)e.think=0}
function endRound(){state='result';S.rounds++;const alive=!P.dead;let gain=0;for(const id of curDis){S.dis[id]=S.dis[id]||{seen:0,surv:0};S.dis[id].seen++;if(alive)S.dis[id].surv++}
  if(alive){S.wins++;S.streak++;S.best=Math.max(S.best,S.streak);gain=D.reward.survive+Math.min(D.reward.streakMax,(S.streak-1)*D.reward.streak)+(curDis.length>1?D.reward.double:0);S.pts+=gain;snd('win');Arcade.record&&Arcade.record('disasterWins',S.wins)}else S.streak=0;
  store();panel(alive?'🎉 살아남았어요!':'😢 이번엔 탈락',b=>{const p=document.createElement('p');p.textContent=curDis.map(i=>DIS[i].icon+' '+DIS[i].name).join(' + ')+(alive?' · ⭐ +'+gain+(S.streak>1?' (연속 '+S.streak+'판!)':''):' · '+(P.why||''));b.appendChild(p);
    const g=document.createElement('div');g.className='surv';for(const e of ents){const d=document.createElement('div');d.className=e.dead?'no':'ok';d.textContent=(e.dead?'✗ ':'✓ ')+e.name;g.appendChild(d)}b.appendChild(g);if(!alive){const q=document.createElement('p');q.className='small';q.textContent='💡 '+curDis.map(i=>DIS[i].tip).join(' / ');b.appendChild(q)}},[['다음 판',()=>{closePanel();toLobby()}]])}

// ---------- 입력
const keys={},joy={x:0,y:0};let yaw=Math.PI*.75,pitch=V3.camera.pitch,dist=V3.camera.dist;
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')useApple();if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=renderer.domElement,jb=$('joy'),kn=$('knob');let jid=null,jo={x:0,y:0},drag=null;
function joyMove(e){let x=e.clientX-jo.x,y=e.clientY-jo.y;const l=Math.hypot(x,y),mx=50;if(l>mx){x*=mx/l;y*=mx/l}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/mx;joy.y=y/mx}
function joyEnd(){jid=null;joy.x=joy.y=0;kn.style.transform='';jb.classList.remove('on');jb.style.left=jb.style.top=''}
cv.addEventListener('pointerdown',e=>{if(paused)return;if(e.pointerType==='touch'&&jid===null&&e.clientX<innerWidth*.5){jid=e.pointerId;jo={x:e.clientX,y:e.clientY};jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jb.classList.add('on');cv.setPointerCapture(e.pointerId);joyMove(e);return}if(drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===jid){joyMove(e);return}if(!drag||drag.id!==e.pointerId)return;const k=e.pointerType==='touch'?.009:.006;yaw-=(e.clientX-drag.x)*k;pitch=clamp(pitch+(e.clientY-drag.y)*k*.7,V3.camera.pitchMin,V3.camera.pitchMax);drag.x=e.clientX;drag.y=e.clientY});
const pEnd=e=>{if(e.pointerId===jid){joyEnd();return}if(drag&&drag.id===e.pointerId)drag=null};cv.addEventListener('pointerup',pEnd);cv.addEventListener('pointercancel',pEnd);
A3D.zoom(V3,{get:()=>dist,set:v=>{dist=v},wheelEl:cv});
let jHold=false;const jbtn=$('jBtn');jbtn.addEventListener('pointerdown',e=>{e.preventDefault();jHold=true;jbtn.classList.add('on')});for(const ev of ['pointerup','pointercancel','pointerleave'])jbtn.addEventListener(ev,()=>{jHold=false;jbtn.classList.remove('on')});
$('appleBtn').addEventListener('pointerdown',e=>{e.preventDefault();useApple()});
function useApple(){if(state!=='play'&&state!=='warn')return;if(P.dead||appleUsed)return;if(!(S.items.apple>0)){toast('사과가 없어요');return}if(P.hp>=PS.hp){toast('하트가 가득해요');return}S.items.apple--;appleUsed=true;P.hp=Math.min(PS.hp,P.hp+50);snd('power');toast('🍎 하트 +50');store()}

// ---------- 패널
function panel(title,build,btns){$('pTitle').textContent=title;const b=$('pBody');b.innerHTML='';build(b);const bb=$('pBtns');bb.innerHTML='';for(const [l,fn,soft] of btns){const e=document.createElement('button');e.className='btn'+(soft?' soft':'');e.textContent=l;e.onclick=()=>{snd('click');fn()};bb.appendChild(e)}$('panel').hidden=false;paused=state!=='lobby'&&state!=='result';joyEnd()}
const closePanel=()=>{$('panel').hidden=true;paused=false};
function row(b,ic,name,desc,btn,ok,fn){const r=document.createElement('div');r.className='row';r.innerHTML='<div class="ic"></div><div class="nm"><b></b><small></small></div>';r.querySelector('.ic').textContent=ic;r.querySelector('b').textContent=name;r.querySelector('small').textContent=desc;if(btn){const e=document.createElement('button');e.textContent=btn;e.disabled=!ok;e.onclick=()=>{fn();snd('coin')};r.appendChild(e)}b.appendChild(r)}
function openShop(){panel('🛒 상점 · ⭐'+S.pts,b=>{for(const it of D.shop){const own=S.items[it.id];if(it.stack)row(b,it.icon,it.name+' (가진 것 '+(own||0)+')',it.desc,'⭐'+it.price,S.pts>=it.price,()=>{S.pts-=it.price;S.items[it.id]=(own||0)+1;store();openShop()});
  else if(!own)row(b,it.icon,it.name,it.desc,'⭐'+it.price,S.pts>=it.price,()=>{S.pts-=it.price;S.items[it.id]=1;if(it.hat)S.hat=it.id;store();dressUp();openShop()});
  else if(it.hat)row(b,it.icon,it.name,S.hat===it.id?'쓰고 있어요':'가지고 있어요',S.hat===it.id?'벗기':'쓰기',true,()=>{S.hat=S.hat===it.id?'':it.id;store();dressUp();openShop()});else row(b,it.icon,it.name,'가지고 있어요 ✓','',false)}},[['닫기',closePanel]])}
function openBook(){panel('📖 재난 도감',b=>{for(const d of D.disasters){const s=S.dis[d.id];row(b,s?d.icon:'❓',s?d.name:'???',s?('살아남음 '+s.surv+' / '+s.seen+' · '+d.tip):'아직 못 만났어요','',false)}},[['닫기',closePanel]])}
$('shopBtn').onclick=()=>{snd('click');openShop()};$('bookBtn').onclick=()=>{snd('click');openBook()};
$('menuBtn').onclick=()=>{snd('click');if(state==='title')return;panel('잠깐 쉬기',b=>{const p=document.createElement('p');p.textContent='살아남은 판 '+S.wins+' / '+S.rounds+' · 최고 연속 '+S.best+' · ⭐'+S.pts;b.appendChild(p)},[['계속하기',closePanel],['처음 화면',()=>{closePanel();toTitle()},1]])};
function dressUp(){while(ME.hat.children.length)ME.hat.remove(ME.hat.children[0]);const h=S.hat&&D.shop.find(s=>s.id===S.hat);if(h){if(h.hat==='crown'){const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.55,.45,6),lam('#ffd23f'));c.position.y=.25;ME.hat.add(c)}else if(h.hat==='party'){const c=new THREE.Mesh(new THREE.ConeGeometry(.4,1,10),lam('#ff6ab0'));c.position.y=.5;ME.hat.add(c)}else{cube(lam(h.hat),1.4,.12,1.4,0,.05,0,ME.hat);cube(lam(h.hat),.9,.45,.9,0,.3,0,ME.hat)}}ME.bal.visible=!!S.items.balloon}

// ---------- 갱신
function update(dt){for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].fn;timers.splice(i,1);f()}}updBanner(dt);
  for(const o of fxObjs){o.life-=dt;if(o.life<=0)scene.remove(o.m)}for(let i=fxObjs.length-1;i>=0;i--)if(fxObjs[i].life<=0)fxObjs.splice(i,1);
  if(state==='title'||paused)return;stT-=dt;
  if(state==='lobby'){setT($('lCount'),'⏳ '+Math.ceil(stT)+'초 뒤에 시작! 지도를 골라요');if(stT<=0)startRound();return}
  if(state==='warn'&&stT<=0)startDisaster();
  if(state==='play'&&stT<=0){endRound();return}
  if(state==='play')updDis(dt);
  const fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx;let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;if(keys.ArrowLeft)yaw+=1.8*dt;if(keys.ArrowRight)yaw-=1.8*dt;
  let mx=fx*f+rx*s,mz=fz*f+rz*s;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}const jump=keys.Space||jHold;
  if(window.__autoMe&&!P.dead){const [a,b,j]=npcThink(P,dt);physics(P,dt,a,b,j)}else if(P.dead){P.x+=mx*10*dt;P.z+=mz*10*dt;P.y=clamp(P.y+(jump?8:0)*dt,0,30);P.vy=0}else physics(P,dt,mx,mz,jump);
  for(const e of npcs){const [a,b,j]=npcThink(e,dt);if(!e.dead)physics(e,dt,a,b,j)}
  shake=Math.max(0,shake-dt);dotT=Math.max(0,dotT-dt);if(state==='play'&&ents.every(e=>e.dead))stT=Math.min(stT,.5);hud()}
function safeNow(e){let ok=true,why='';for(const id of dis){if(id==='flood'&&waterT!=null&&e.y+1.45<waterT){ok=false;why='더 높은 곳으로!'}if(id==='tsunami'&&wave&&e.y<wave.h-.5){ok=false;why='아주 높은 곳으로!'}if((id==='acid'||id==='snow'||id==='thunder')&&!roofed(e)){ok=false;why='지붕 아래로!'}if(id==='volcano'&&e.y<lavaT-.3){ok=false;why='높은 곳으로!'}if(id==='tornado'&&tornado&&!sturdy(e)&&Math.hypot(e.x-tornado.x,e.z-tornado.z)<9){ok=false;why='회오리에서 멀리! 돌 대피소·동굴도 좋아요'}if(id==='tsunami'&&wave&&e.y<wave.h-.5&&behindWall(e,wave.dir)){ok=true;why=''}if(id==='meteor'&&!sturdy(e)&&e.on&&meteors.some(m=>Math.hypot(e.x-m.tx,e.z-m.tz)<3)){ok=false;why='빨간 동그라미에서 나와요! 돌 지붕 아래면 안전해요'}if(id==='sand'){const vx=Math.floor(e.x),vz=Math.floor(e.z),vy=Math.floor(e.y+.8);let sh=false;for(let k=1;k<=5;k++)if(solidV(vx-k,vy,vz)){sh=true;break}if(!sh){ok=false;why='벽 뒤로 숨어요!'}}if(id==='fire'&&e.burnT>0){ok=false;why='불에서 멀리!'}}return [ok,why]}
function hud(){$('hpFill').style.width=Math.max(0,P.hp)+'%';setT($('ptTxt'),S.pts);setT($('aliveTxt'),ents.filter(e=>!e.dead).length+'/'+ents.length);
  const ds=curDis.map(i=>DIS[i]);setT($('stage'),state==='warn'?'⚠️ '+ds.map(d=>d.icon+' '+d.name).join(' + ')+' · '+Math.ceil(stT):state==='play'?ds.map(d=>d.icon).join('')+' 버텨요! '+Math.ceil(stT)+'초':'');
  const uw=waterY!=null&&P.y+1.45<waterY&&!P.dead;$('airBox').hidden=!(uw||P.air<100)||P.dead;$('airFill').style.width=P.air+'%';$('coldBox').hidden=!dis.has('snow')||P.dead;$('coldFill').style.width=P.cold+'%';
  $('appleBtn').hidden=!(S.items.apple>0)||appleUsed||P.dead||state==='lobby';const sc=$('safe');if(state==='play'&&!P.dead){const [ok,why]=safeNow(P);setT(sc,ok?'✅ 지금은 안전해요':'⚠️ '+why);sc.className=ok?'ok':'bad';sc.hidden=false}else sc.hidden=true;$('fx').style.boxShadow=dotT>0?'inset 0 0 120px rgba(255,40,40,.6)':''}
function skyFor(){if(dis.has('acid'))return '#b8d890';if(dis.has('sand'))return '#e8c080';if(dis.has('snow'))return '#d8e4f0';if(dis.has('volcano'))return '#c87a5a';if(dis.has('thunder')||dis.has('tornado'))return '#7a8aa0';if(dis.has('meteor'))return '#5a4a8a';return '#8ad0ff'}
const skyC=new THREE.Color();
const guide=new THREE.Group();{const c=new THREE.Mesh(new THREE.ConeGeometry(.35,.9,12),new THREE.MeshBasicMaterial({color:0xffe066}));c.rotation.x=Math.PI/2;guide.add(c);const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,6,20),new THREE.MeshBasicMaterial({color:0xffe066}));r.rotation.x=Math.PI/2;r.position.z=-.9;guide.add(r)}guide.visible=false;scene.add(guide);
function nearestSpot(G){let best=null,bd=1e9;for(const s of spots){if(!spotOk(s,G))continue;const d=Math.hypot(s.tx-P.x,s.tz-P.z);if(d<bd){bd=d;best=s}}return best}
function guideUpd(){const playing=(state==='warn'||state==='play')&&!P.dead;const G=playing?goodKinds():new Set();
  for(const s of spots){const on=playing&&spotOk(s,G);s.lb.visible=on;if(on){s.lb.position.y=3.4+Math.sin(time*2.5+s.cx)*.3}}
  let showG=false;if(playing){const safe=state==='play'?safeNow(P)[0]:false;const sp=nearestSpot(G);if(sp&&!safe){const dx=sp.tx-P.x,dz=sp.tz-P.z,d=Math.hypot(dx,dz);if(d>1.5){showG=true;const a=Math.atan2(dx,dz);guide.position.set(P.x+Math.sin(a)*1.6,P.y+.35+Math.sin(time*6)*.1,P.z+Math.cos(a)*1.6);guide.rotation.y=a}}}
  guide.visible=showG;
  // 다가오는 재난 방향
  const th=$('threat');let txt='',ang=null;
  if(state==='play'&&tornado){const dx=tornado.x-P.x,dz=tornado.z-P.z;ang=Math.atan2(dx,dz);txt='🌪️ 회오리 '+Math.round(Math.hypot(dx,dz))+'m'}
  else if(state==='play'&&wave){const dx=wave.x-P.x;ang=Math.atan2(dx,0);txt='🌊 파도 '+Math.round(Math.abs(dx))+'m'}
  else if(state==='play'&&lavaY!=null){txt='🌋 용암 높이 '+Math.max(0,lavaY).toFixed(1)+' · 내 높이 '+P.y.toFixed(1)}
  else if(state==='play'&&waterT!=null&&waterY!=null){txt='🌊 물 높이 '+Math.max(0,waterY).toFixed(1)+' · 내 높이 '+P.y.toFixed(1)}
  if(txt){th.hidden=false;const ar=th.querySelector('i'),tt=th.querySelector('span');tt.textContent=txt;if(ang!=null){ar.style.display='';ar.style.transform='rotate('+(-(ang-yaw)*180/Math.PI)+'deg)'}else ar.style.display='none'}else th.hidden=true}
function lowRoof(e){const vx=Math.floor(e.x),vz=Math.floor(e.z),y0=Math.floor(e.y+1.8);for(let y=y0;y<y0+5;y++){const t=getT(vx,y,vz);if(t&&t!=='L')return true}return false}
function cutUpd(){let want=null;if(state!=='title'&&state!=='lobby'&&!P.dead&&lowRoof(P))want={x:P.x,z:P.z,y:Math.floor(P.y)+3};
  if(!want&&cut){cut=null;dirty=true}else if(want&&(!cut||cut.y!==want.y||Math.hypot(cut.x-want.x,cut.z-want.z)>1.2)){cut=want;dirty=true}}
function render(dt){cutUpd();guideUpd();if(dirty)rebuild();skyC.set(skyFor());scene.background.lerp(skyC,Math.min(1,dt*2));scene.fog.color.copy(scene.background);
  const set=(m,e)=>{m.g.position.set(e.x,e.y,e.z);let d=e.face-m.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));m.g.rotation.y+=d*Math.min(1,dt*12)};
  set(ME,P);ME.g.visible=state!=='title'&&state!=='lobby'&&(!P.dead||Math.floor(time*4)%2===0);if(P.dead)ME.g.position.y=P.y+Math.sin(time*3)*.2;const w=P.on?Math.sin(P.walk):0;ME.legL.rotation.x=w*.8;ME.legR.rotation.x=-w*.8;ME.armL.rotation.x=P.on?-w*.7:-2.4;ME.armR.rotation.x=P.on?w*.7:-2.4;
  npcMesh.forEach((m,i)=>{const e=npcs[i];if(!e||state==='title'||state==='lobby'){m.g.visible=false;return}set(m,e);m.g.visible=!e.dead;m.g.position.y=e.y+Math.abs(Math.sin(e.walk*1.5))*.15});
  waterMesh.visible=waterY!=null;if(waterY!=null)waterMesh.position.y=waterY-.5+Math.sin(time*2)*.05;lavaMesh.visible=lavaY!=null;if(lavaY!=null)lavaMesh.position.y=lavaY-.5;
  waveMesh.visible=!!wave;if(wave){waveMesh.position.set(wave.x,0,0);waveMesh.rotation.y=wave.dir>0?0:Math.PI;wBody.scale.y=wave.h;wBody.position.set(-3,wave.h/2,0);wFoam.position.set(.2,wave.h,0);wEyes.position.set(0,wave.h*.6,0)}
  tornMesh.visible=!!tornado;if(tornado){tornMesh.position.set(tornado.x,0,tornado.z);tornMesh.rotation.y+=dt*6}
  const wet=dis.has('acid')||dis.has('thunder')||dis.has('snow')||dis.has('sand');rain.visible=wet;if(wet){const pos=rainGeo.attributes.position;const sp=dis.has('snow')?3:dis.has('sand')?2:18;for(let i=0;i<RN;i++){let y=pos.array[i*3+1]-sp*dt;let x=pos.array[i*3]+(dis.has('sand')?14*dt:0);if(y<0)y+=30;if(x>30)x-=60;pos.array[i*3+1]=y;pos.array[i*3]=x}pos.needsUpdate=true;rain.position.set(P.x,0,P.z);rain.material.color.set(dis.has('acid')?0xa0ff60:dis.has('sand')?0xd8a860:0xffffff);rain.material.size=dis.has('snow')?.3:.15}
  const p=state==='title'||state==='lobby'?{x:0,y:2,z:0}:P;if(state==='title'||state==='lobby')yaw+=dt*.1;const cp=Math.cos(pitch),dd=state==='title'||state==='lobby'?34:dist;const sx=shake>0?rand(-.25,.25):0;
  camera.position.set(p.x-Math.sin(yaw)*cp*dd+sx,p.y+1.4+Math.sin(pitch)*dd,p.z-Math.cos(yaw)*cp*dd+sx);camera.lookAt(p.x,p.y+1.2,p.z);if(state==='title'||state==='lobby')CAM.reset();else CAM.fix(camera,p.x,p.y+1.2,p.z);renderer.render(scene,camera)}

// ---------- 시작
function toTitle(){state='title';resetDis();$('titleOv').hidden=false;$('lobbyOv').hidden=true;setT($('tRec'),S.rounds?'살아남은 판 '+S.wins+' · 최고 연속 '+S.best+' · ⭐'+S.pts:'')}
$('startBtn').onclick=()=>{snd('click');if(!S.seenTut){S.seenTut=true;store();banner('🏝️ 지도를 골라요','곧 재난이 시작돼요!',2.4)}toLobby()};
addEventListener('pagehide',store);
buildMap(0);dressUp();
let last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;time+=dt;update(dt);render(dt);requestAnimationFrame(frame)}
toTitle();requestAnimationFrame(frame);
window.__ds={P:()=>P,get ents(){return ents},get state(){return state},keys,S,closePanel,get curDis(){return curDis},startBtn:()=>$('startBtn').onclick(),forceDis:ids=>{curDis=ids},get paused(){return paused},buildMap,topAt,roofed,sturdy,behindWall,getT,solidV,physics:(e,dt,a,b,j)=>physics(e,dt,a,b,j)};
});
