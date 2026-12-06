"""실제 브라우저(소프트웨어 WebGL)로 게임을 켜서 잠깐 놀아 보고 오류·멈춤·그리기 횟수를 알려 줘요.

준비: pip 의 playwright 와 chromium, three.js r128 (three.min.js) 파일 한 개
  git clone --depth 1 --branch r128 --filter=blob:none --sparse https://github.com/mrdoob/three.js.git /tmp/threejs && (cd /tmp/threejs && git sparse-checkout set build)
쓰기: python3 tools/qa_play.py key-escape,dino-grow 12        (MOBILE=1 이면 휴대폰 화면)
결과: 게임마다 fps, dc(한 프레임 그리기 횟수 — 휴대폰은 500 아래가 좋아요), maxGap(가장 긴 멈춤 ms), errs(오류). 화면은 /tmp/qa/*.png
"""
import asyncio, sys, json, time, os, subprocess
os.makedirs("/tmp/qa",exist_ok=True)
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); THREE=open('/tmp/threejs/build/three.min.js','rb').read()
GAMES=sys.argv[1].split(',') ; SECS=float(sys.argv[2]) if len(sys.argv)>2 else 20
MOBILE=os.environ.get('MOBILE')=='1'
PROBE="""(()=>{window.__draws=0;for(const C of [WebGLRenderingContext,window.WebGL2RenderingContext].filter(Boolean))for(const m of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=C.prototype[m];if(o)C.prototype[m]=function(){window.__draws++;return o.apply(this,arguments)}}window.__qa={frames:0,errs:[],long:0,last:performance.now(),maxGap:0};const raf=window.requestAnimationFrame.bind(window);
 (function tick(){const n=performance.now();const g=n-__qa.last;if(g>__qa.maxGap)__qa.maxGap=g;__qa.last=n;__qa.frames++;raf(tick)})();
 addEventListener('error',e=>__qa.errs.push(String(e.message)+' @'+(e.filename||'').split('/').pop()+':'+e.lineno));
 addEventListener('unhandledrejection',e=>__qa.errs.push('reject '+String(e.reason)));})();"""
SEQ={'dig-kong':['text=지하 1층'],'night-rush':['text=네온 시티'],'item-kart':['text=사탕 마을'],'tsunami-run':['#startBtn'],'top-tower':['#startBtn'],'prank-mystery':['#startBtn'],'sky-crew':['#startBtn'],'key-escape':['#startBtn'],'dino-grow':['#startBtn'],'sky-obby':['#stageList button >> nth=0'],'disaster-survival':['#startBtn'],'hop-road':['#startBtn'],'rail-dash':['#startBtn'],'block-craft':['#playBtn'],'stick-drop':['#ptModes button >> nth=1'],'penguin-ice':['#ptModes button >> nth=1'],'wobble-tower':['#ptModes button >> nth=1'],'hippo-teeth':['#ptModes button >> nth=1'],'pop-barrel':['#modes button >> nth=1'],'color-night':['.chap .nights button >> nth=0','#goBtn']}
async def play(page, g, secs):
    clicked=[]
    if g in SEQ:
        for sel in SEQ[g]:
            try:
                await page.locator(sel).first.click(timeout=3000);clicked.append(sel);await page.wait_for_timeout(800)
            except Exception as e: clicked.append('FAIL '+sel)
        sels=[]
    else: sels=['#startBtn','#start','#playBtn','#goBtn','#btnStart','button.btn:visible','.btn:visible']
    for sel in ['#startBtn','#start','#playBtn','#goBtn','#btnStart','button.btn:visible','.btn:visible']:
        try:
            el=page.locator(sel).first
            if await el.count() and await el.is_visible():
                await el.click(timeout=1500); clicked.append(sel); break
        except Exception as e: pass
    await page.wait_for_timeout(1200)
    # 단계/모드 고르기 화면이 또 있으면 한 번 더
    for sel in ([] if g in SEQ else ['.stageBtn:visible','#stageList button:visible','.lv button:visible','button.btn:visible']):
        try:
            el=page.locator(sel).first
            if await el.count() and await el.is_visible():
                await el.click(timeout=1000); clicked.append('2:'+sel); break
        except Exception: pass
    t0=time.time();i=0
    keys=['KeyW','KeyD','KeyA','Space','KeyE','KeyW','KeyS']
    while time.time()-t0<secs:
        k=keys[i%len(keys)];i+=1
        try:
            await page.keyboard.down(k.replace('Key','') if k.startswith('Key') else ' ' if k=='Space' else k)
            await page.wait_for_timeout(350)
            await page.keyboard.up(k.replace('Key','') if k.startswith('Key') else ' ' if k=='Space' else k)
            if i%5==0 and not MOBILE: await page.mouse.click(560+ (i%3)*80, 470)
        except Exception as e: pass
    return clicked
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    await asyncio.sleep(1)
    out=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for g in GAMES:
            ctx=await b.new_context(viewport={'width':390,'height':780} if MOBILE else {'width':1280,'height':800},has_touch=MOBILE,is_mobile=MOBILE)
            await ctx.route('**/cdnjs.cloudflare.com/**',lambda r:r.fulfill(body=THREE,content_type='application/javascript'))
            await ctx.route('**/fonts.googleapis.com/**',lambda r:r.fulfill(body='',content_type='text/css'))
            await ctx.route('**/fonts.gstatic.com/**',lambda r:r.abort())
            await ctx.add_init_script(PROBE)
            page=await ctx.new_page();cons=[]
            page.on('console',lambda m:cons.append(m.type+': '+m.text) if m.type in('error','warning') else None)
            page.on('pageerror',lambda e:cons.append('PAGEERROR: '+str(e)))
            try:
                await page.goto(f'http://localhost:8765/{g}/',wait_until='load',timeout=20000)
                await page.wait_for_timeout(1500)
                fail=await page.evaluate("(()=>{const t=document.body.innerText;return t.includes('게임을 시작하지 못했어요')?t.slice(t.indexOf('게임을 시작하지')):''})()")
                clicked=await play(page,g,SECS)
                q=await page.evaluate("({frames:__qa.frames,maxGap:Math.round(__qa.maxGap),errs:__qa.errs.slice(0,5),dc:Math.round(window.__draws/Math.max(1,__qa.frames)),tri:0,obj:0})")
                await page.screenshot(path=f'/tmp/qa/{g}{"-m" if MOBILE else ""}.png')
                fps=q['frames']/(SECS+4)
                out.append({'g':g,'fps':round(fps,1),'dc':q.get('dc'),'tri':q.get('tri'),'obj':q.get('obj'),'maxGap':q['maxGap'],'fail':fail[:120],'clicked':clicked,'errs':q['errs'],'console':[c[:200] for c in cons if 'favicon' not in c][:6]})
            except Exception as e:
                out.append({'g':g,'EXC':str(e)[:200],'console':cons[:5]})
            await ctx.close()
        await b.close()
    srv.terminate()
    for o in out: print(json.dumps(o,ensure_ascii=False))
asyncio.run(main())
