/* arcade3d.js — 3D 게임 공통 도우미 (three.js r128)
 * 사용법과 data.json 의 view3d 설정은 docs/3D.md 에 정리돼 있어요.
 *
 *   const V3 = A3D.view(D, { fov:{land:62,port:78}, camera:{dist:10} });   // 게임 기본값 + data.json view3d
 *   const { renderer, scene, camera, fit } = A3D.setup(V3, { bg:'#9fd8ff', fog:[60,180], shadows:true });
 *   const CAM = A3D.cam(A3D.occlusion(V3, { objects:()=>[world], player:P.g }));  // 벽 가림 처리
 *   A3D.zoom(V3, { get:()=>dist, set:v=>dist=v });                           // ＋/－ 버튼과 마우스 휠
 *   매 프레임: 카메라를 놓고 lookAt 한 다음  CAM.fix(camera, x, y, z)
 */
(function () {
  'use strict';
  var MOBILE = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches);

  // ---------- 설정: 공통 기본값 ← 게임 기본값 ← data.json 의 view3d
  var DEF = {
    fov: { land: 62, port: 78 },          // 가로 화면·세로 화면 시야각
    near: 0.1, far: 300,
    pixelRatio: { mobile: 1.5, desktop: 2 },
    antialias: 'auto',                    // auto: 고해상도 휴대폰에서는 끔
    camera: { dist: 10, pitch: 0.45, distMin: 5, distMax: 20, pitchMin: 0.1, pitchMax: 1.3, zoomStep: 2.5, zoomButtons: true, zoomTop: 64 },
    occlusion: { mode: 'auto', min: 1.4, pad: 0.35, up: 0.55, fadeOpacity: 0.25, xray: true }
  };
  function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  function merge(a, b) { var o = {}, k; for (k in a) o[k] = isObj(a[k]) ? merge(a[k], {}) : a[k]; if (b) for (k in b) { if (k.charAt(0) === '_') continue; o[k] = isObj(b[k]) && isObj(o[k]) ? merge(o[k], b[k]) : b[k]; } return o; }
  function view(D, game) { return merge(merge(DEF, game || {}), (D && D.view3d) || {}); }

  // ---------- 렌더러·장면·카메라·화면 맞춤
  function setup(V, o) {
    o = o || {}; V = V || DEF;
    var W = function () { return innerWidth; }, H = function () { return innerHeight; };
    var aa = V.antialias === 'auto' ? (!MOBILE || devicePixelRatio < 2) : !!V.antialias;
    var renderer = new THREE.WebGLRenderer({ antialias: aa });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, MOBILE ? V.pixelRatio.mobile : V.pixelRatio.desktop));
    renderer.setSize(W(), H());
    if (o.shadows) { renderer.shadowMap.enabled = true; if (o.shadows === 'soft') renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
    var mount = typeof o.mount === 'string' ? document.getElementById(o.mount) : (o.mount || document.getElementById('game'));
    if (mount) mount.appendChild(renderer.domElement);
    var scene = new THREE.Scene();
    if (o.bg) scene.background = new THREE.Color(o.bg);
    if (o.fog) scene.fog = new THREE.Fog(new THREE.Color(o.fogColor || o.bg || '#ffffff'), o.fog[0], o.fog[1]);
    var camera = new THREE.PerspectiveCamera(V.fov.land, W() / H(), o.near != null ? o.near : V.near, o.far != null ? o.far : V.far);
    if (o.order) camera.rotation.order = o.order;
    function fit() {
      camera.aspect = W() / H();
      var f = camera.aspect < 1 ? V.fov.port : V.fov.land;
      if (o.onFit) o.onFit(f); else camera.fov = f;
      camera.updateProjectionMatrix(); renderer.setSize(W(), H());
    }
    addEventListener('resize', fit); fit();
    return { renderer: renderer, scene: scene, camera: camera, fit: fit, MOBILE: MOBILE };
  }

  // ---------- 재질·상자·글자
  var mc = {}, fc = {}, BOX = null;
  function lam(c) { return mc[c] || (mc[c] = new THREE.MeshLambertMaterial({ color: new THREE.Color(c) })); }
  function fade(c, op) { var k = c + '|' + (op || 0.25); return fc[k] || (fc[k] = new THREE.MeshLambertMaterial({ color: new THREE.Color(c), transparent: true, opacity: op || 0.25, depthWrite: false })); }
  function cube(m, w, h, d, x, y, z, par, sh) {
    if (!BOX) BOX = new THREE.BoxGeometry(1, 1, 1);
    var k = new THREE.Mesh(BOX, typeof m === 'string' ? lam(m) : m); k.scale.set(w, h, d); k.position.set(x, y, z);
    if (sh) { k.castShadow = true; k.receiveShadow = true; }
    if (par) par.add(k); return k;
  }
  // 글자 스프라이트. o.hi=true 면 두 배 해상도(멀리서 보는 큰 글자)
  function label(text, color, size, o) {
    o = o || {}; var k = o.hi ? 2 : 1, c = document.createElement('canvas'); c.width = 256 * k; c.height = 64 * k; var g = c.getContext('2d');
    g.font = (o.hi ? 64 : 40) + 'px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = o.hi ? 12 : 8; g.strokeStyle = o.stroke || 'rgba(20,30,60,.85)';
    g.strokeText(text, 128 * k, 32 * k); g.fillStyle = color || '#fff'; g.fillText(text, 128 * k, 32 * k);
    var sz = size || (o.hi ? 4 : 2), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); s.scale.set(sz, sz / 4, 1); return s;
  }

  // ---------- 확대·축소: ＋/－ 버튼(자동으로 만들어요)과 마우스 휠
  var zoomCss = false;
  function zoom(V, o) {
    var C = V.camera, min = o.min != null ? o.min : C.distMin, max = o.max != null ? o.max : C.distMax, step = o.step || C.zoomStep;
    function set(v) { o.set(Math.max(min, Math.min(max, v))); }
    if (o.wheel !== false) (o.wheelEl || window).addEventListener('wheel', function (e) { if (o.when && !o.when()) return; e.preventDefault(); set(o.get() + e.deltaY * (o.wheelSpeed || 0.01) * (max - min) / 15); }, { passive: false });
    if (C.zoomButtons !== false && o.buttons !== false) {
      if (!zoomCss) { zoomCss = true; var st = document.createElement('style'); st.textContent = '.a3dZoom{position:fixed;right:max(10px,env(safe-area-inset-right));display:flex;flex-direction:column;gap:6px;z-index:6}.a3dZoom button{width:44px;height:44px;border:0;border-radius:12px;background:rgba(20,40,80,.55);color:#fff;font:24px/1 Jua,sans-serif;touch-action:manipulation}.a3dZoom button:active{transform:scale(.92)}'; document.head.appendChild(st); }
      var box = document.createElement('div'); box.className = 'a3dZoom'; box.style.top = 'calc(' + (o.top || C.zoomTop) + 'px + env(safe-area-inset-top))';
      var bi = document.createElement('button'), bo = document.createElement('button'); bi.textContent = '＋'; bo.textContent = '－'; bi.setAttribute('aria-label', '가까이'); bo.setAttribute('aria-label', '멀리');
      var hit = function (d) { return function (e) { e.preventDefault(); e.stopPropagation(); if (window.Arcade && Arcade.play) Arcade.play('click'); set(o.get() + d); }; };
      bi.addEventListener('pointerdown', hit(-step)); bo.addEventListener('pointerdown', hit(step));
      box.appendChild(bi); box.appendChild(bo); document.body.appendChild(box);
      return { el: box, set: set };
    }
    return { set: set };
  }

  // ---------- 벽 가림 처리 (A3D.cam)
  function make(o) {
    o = o || {};
    var st = { d: null, last: 0, faded: new Map(), xr: null, xrOf: null, rc: null }, fcache = {};
    var MIN = o.min == null ? 1.4 : o.min, PAD = o.pad == null ? 0.35 : o.pad, UP = o.up == null ? 0.55 : o.up;
    function fadeMat(m) {
      if (Array.isArray(m)) return m.map(fadeMat);
      if (!m || m.__arcFade) return m;
      var k = m.uuid; if (!fcache[k]) { var c = m.clone(); c.transparent = true; c.opacity = Math.min(m.opacity == null ? 1 : m.opacity, o.fadeOpacity || 0.25); c.depthWrite = false; c.__arcFade = 1; fcache[k] = c; }
      return fcache[k];
    }
    function shown(ob) { for (var p = ob; p; p = p.parent) { if (p.visible === false) return false; } return true; }
    function ignored(ob) { var ig = o.ignore ? (typeof o.ignore === 'function' ? o.ignore() : o.ignore) : []; for (var p = ob; p; p = p.parent) { if (p.userData && p.userData.__x) return true; if (ig.indexOf(p) >= 0) return true; if (o.player && p === o.player) return true; } return false; }
    function clearish(ob) { var m = ob.material; if (Array.isArray(m)) m = m[0]; if (!m) return true; if (m.__arcFade) return false; return m.transparent && m.opacity != null && m.opacity < 0.6; }
    function cast(T, dx, dy, dz, L, fades, cam) {
      var best = L, hard = false;
      if (o.solid) { for (var t = 0.3; t < best; t += 0.2) { if (o.solid(T.x + dx * t, T.y + dy * t, T.z + dz * t)) { best = t; hard = true; break; } } }
      if (o.objects && window.THREE) {
        if (!st.rc) st.rc = new THREE.Raycaster();
        st.rc.set(new THREE.Vector3(T.x, T.y, T.z), new THREE.Vector3(dx, dy, dz)); st.rc.near = 0.05; st.rc.far = best; st.rc.camera = cam;
        var list = typeof o.objects === 'function' ? o.objects() : o.objects, hits = [];
        try { hits = st.rc.intersectObjects(list, true); } catch (e) { hits = []; }
        for (var i = 0; i < hits.length; i++) {
          var h = hits[i], ob = h.object;
          if (!ob.isMesh || ob.isSprite || !shown(ob) || ignored(ob) || clearish(ob)) continue;
          if (ob.userData && ob.userData.noOcclude) continue;
          var pull = ob.isInstancedMesh || (ob.userData && ob.userData.solidView) || (o.pullAll === true);
          if (pull) { if (h.distance < best) { best = h.distance; hard = true; } break; }
          fades.add(ob);
        }
      }
      return { d: best, hard: hard };
    }
    function buildX(root) {
      var list = [], xs = [];
      root.traverse(function (m) { if (m.isMesh && !m.isInstancedMesh && m.geometry && !(m.userData && m.userData.__x)) list.push(m); });
      list.forEach(function (m) {
        var src = Array.isArray(m.material) ? m.material[0] : m.material, col = new THREE.Color('#ffffff'); if (src && src.color && col.copy) col.copy(src.color);
        if (col.lerp) col.lerp(new THREE.Color('#ffffff'), 0.35);
        var mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6, depthTest: false, depthWrite: false });
        var c = new THREE.Mesh(m.geometry, mat); c.userData.__x = 1; c.renderOrder = 999; c.visible = false; m.add(c); xs.push(c);
      });
      return xs;
    }
    function setX(on) {
      if (!o.player || !window.THREE) return;
      if (!on && !st.xr) return;
      var pl = typeof o.player === 'function' ? o.player() : o.player; if (!pl) return;
      if (st.xrOf !== pl) { st.xr = buildX(pl); st.xrOf = pl; }
      for (var i = 0; i < st.xr.length; i++) st.xr[i].visible = on;
    }
    return {
      fix: function (camera, tx, ty, tz) {
        var now = (window.performance ? performance.now() : Date.now()), dt = Math.min(0.1, st.last ? (now - st.last) / 1000 : 0.016); st.last = now;
        var c = camera.position, dx = c.x - tx, dy = c.y - ty, dz = c.z - tz, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (!(L > 0.01)) return; dx /= L; dy /= L; dz /= L;
        var fades = new Set(), T = { x: tx, y: ty, z: tz };
        if (o.mode === 'xray') { var sv = o.pullAll; o.pullAll = true; var q = cast(T, dx, dy, dz, L, fades, camera); o.pullAll = sv; setX(q.hard); return L; }
        var a = cast(T, dx, dy, dz, L, fades, camera), b = cast({ x: tx, y: ty + UP, z: tz }, dx, dy, dz, L, fades, camera);
        var hit = Math.min(a.d, b.d), hard = a.hard || b.hard;
        var want = hard ? Math.max(MIN, Math.min(L, hit - PAD)) : L;
        if (st.d == null || want < st.d || st.d > L) st.d = want; else st.d += (want - st.d) * Math.min(1, dt * (o.ease || 3));
        if (st.d > L) st.d = L;
        c.set(tx + dx * st.d, ty + dy * st.d, tz + dz * st.d);
        // 얇은 물체는 반투명하게 (카메라와 캐릭터 사이에 있는 것만)
        var keep = new Set();
        fades.forEach(function (ob) {
          if (!st.faded.has(ob)) { st.faded.set(ob, ob.material); }
          var orig = st.faded.get(ob); if (ob.material !== fadeMat(orig)) ob.material = fadeMat(orig); keep.add(ob);
        });
        st.faded.forEach(function (orig, ob) { if (!keep.has(ob)) { if (ob.material && ob.material.__arcFade) ob.material = orig; st.faded.delete(ob); } });
        // 그래도 가리면 윤곽 보여주기
        setX(hard && hit - PAD < MIN + 0.05 || (o.xrayWhen ? o.xrayWhen() : false));
        return st.d;
      },
      xray: setX,
      reset: function () { st.d = null; st.faded.forEach(function (orig, ob) { if (ob.material && ob.material.__arcFade) ob.material = orig; }); st.faded.clear(); setX(false); }
    };
  }

  // ---------- 멀리 있는 물체는 그리지 않기 (안개 너머라 어차피 안 보여요. 휴대폰이 덜 버벅여요)
  // A3D.cull(scene, { range: 200 }) → 매 프레임 .update(x, z). 게임이 스스로 숨긴 물체는 건드리지 않아요. 움직이는 큰 물체는 반지름이 커서 숨겨지지 않아요.
  function cull(root, o) {
    o = o || {}; var R = o.range || 200, n = 0, box = null, sph = null;
    return { update: function (x, z) {
      if (!window.THREE || (n++ % (o.every || 8))) return;
      if (!box) { box = new THREE.Box3(); sph = new THREE.Sphere(); }
      var kids = root.children;
      for (var i = 0; i < kids.length; i++) {
        var c = kids[i], u = c.userData;
        if (c.isLight || c.isCamera || u.noCull) continue;
        if (u.__cr == null) { try { box.setFromObject(c); box.getBoundingSphere(sph); u.__cr = isFinite(sph.radius) ? sph.radius : 1e9; u.__ox = sph.center.x - c.position.x; u.__oz = sph.center.z - c.position.z; } catch (e) { u.__cr = 1e9; u.__ox = u.__oz = 0; } }
        var far = Math.hypot(c.position.x + u.__ox - x, c.position.z + u.__oz - z) - u.__cr > R;
        if (far && c.visible) { c.visible = false; u.__culled = true; }
        else if (!far && u.__culled) { c.visible = true; u.__culled = false; }
      }
    } };
  }

  function occlusion(V, o) { var r = merge(V.occlusion, {}); for (var k in o) r[k] = o[k]; if (r.mode === 'auto') delete r.mode; if (r.xray === false) delete r.player; return r; }

  window.A3D = { MOBILE: MOBILE, DEF: DEF, view: view, merge: merge, setup: setup, lam: lam, fade: fade, cube: cube, label: label, zoom: zoom, cam: make, occlusion: occlusion, cull: cull };
  if (window.Arcade) window.Arcade.cam3d = make;
})();
