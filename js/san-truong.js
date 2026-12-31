/* Sân trường 3D của Học cùng Mít (dùng three.js, giấy phép MIT, tệp js/vendor/three.min.js).
   Bé bấm vào một ngôi nhà: con vật của bé đi tới, cửa mở, bé bước vào lớp. Bấm xuống sân: bé đi tới chỗ đó.
   Ngày, hoàng hôn, đêm đổi theo giờ thật trên máy. Máy yếu thì tắt bóng đổ và giảm độ nét để chạy mượt. */
(function (g) {
  const T = () => g.THREE;
  let W = null; /* trạng thái dùng lại giữa các lần vẽ trang chủ */

  const supported = () => {
    try { const c = document.createElement('canvas'); return !!(g.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; }
  };
  const lowEnd = () => (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 2;

  /* Vẽ ảnh SVG lên canvas ở độ phân giải cao rồi dùng làm texture, để hình con vật luôn nét */
  const texFrom = (src, size = 256) => {
    const THREE = T(), c = document.createElement('canvas'); c.width = c.height = size;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const im = new Image();
    im.onload = () => { const x = c.getContext('2d'); x.clearRect(0, 0, size, size); x.drawImage(im, 0, 0, size, size); tex.needsUpdate = true; };
    im.src = src;
    return tex;
  };
  const sprite = (src, s = 1.6) => {
    const THREE = T(), m = new THREE.Sprite(new THREE.SpriteMaterial({ map: texFrom(src), transparent: true, depthWrite: false }));
    m.scale.set(s, s, s); m.center.set(0.5, 0); return m;
  };
  const textTex = (lines, { w = 512, h = 128, bg = '#fffdf7', fg = '#7a3e12', font = 'Lexend, Nunito, sans-serif' } = {}) => {
    const THREE = T(), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `700 ${Math.round(h * 0.42)}px ${font}`; x.fillText(lines, w / 2, h / 2 + 2);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const mat = (color, extra = {}) => new (T().MeshStandardMaterial)(Object.assign({ color, roughness: 0.85, metalness: 0 }, extra));

  /* ---------- Dựng cảnh ---------- */
  const PLACES = {
    toan: { x: -11, z: -8, w: 7, d: 6, h: 4.4, wall: '#e3edf9', roof: '#2e6fb8', trim: '#1f4f86' },
    tv: { x: 0, z: -9, w: 8.4, d: 6, h: 6, wall: '#fbeadf', roof: '#c0582f', trim: '#8a3a1a', floors: 2 },
    ta: { x: 4.8, z: -8, w: 7, d: 6, h: 4.4, wall: '#e2f5ee', roof: '#1f8a70', trim: '#14634f' },
    exam: { x: 11, z: -8, w: 7, d: 6, h: 4.4, wall: '#ede7f6', roof: '#6b4fa3', trim: '#4a3478' },
    lib: { x: -12.5, z: 5, w: 5, d: 4, h: 3, wall: '#fff3d6', roof: '#2e7a4b', trim: '#1d5533' },
    gift: { x: 12.5, z: 5, w: 5, d: 4, h: 3, wall: '#fff0e8', roof: '#c2410c', trim: '#7c2a08' }
  };
  const RANK = { x: -5, z: 3.5 };
  /* Lớp có Tiếng Anh (lớp 1, 2): 4 nhà hàng sau dàn đều; lớp khác ẩn nhà Tiếng Anh */
  const ROW3 = { toan: -11, tv: 0, exam: 11 }, ROW4 = { toan: -14.4, tv: -4.8, ta: 4.8, exam: 14.4 };
  function layout(has4) { const X = has4 ? ROW4 : ROW3; ['toan', 'tv', 'ta', 'exam'].forEach((k) => { const h = W.houses[k]; if (!h) return; h.visible = k in X; const x = k in X ? X[k] : 1000; h.position.x = x; h.userData.door.x = x; }); }
  const BOUNDS = { x0: -15, x1: 15, z0: -3.6, z1: 10.5 };

  function building(key, P) {
    const THREE = T(), gr = new THREE.Group(); gr.position.set(P.x, 0, P.z); gr.userData.key = key;
    /* Mặt tiền màu nước (img/ai/mat-tien-*.webp) dán lên mặt trước; máy yếu giữ màu trơn */
    const wallM = mat(P.wall), front = lowEnd() ? wallM : new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 });
    if (front !== wallM) new THREE.TextureLoader().load(`img/ai/mat-tien-${key}.webp`, (t) => { t.colorSpace = THREE.SRGBColorSpace; front.map = t; front.needsUpdate = true; }, undefined, () => { front.color.set(P.wall); });
    const body = new THREE.Mesh(new THREE.BoxGeometry(P.w, P.h, P.d), [wallM, wallM, wallM, wallM, front, wallM]); body.position.y = P.h / 2; body.castShadow = body.receiveShadow = true; gr.add(body);
    const base = new THREE.Mesh(new THREE.BoxGeometry(P.w + 0.3, 0.35, P.d + 0.3), mat('#cdbb98')); base.position.y = 0.17; gr.add(base);
    /* mái kiểu kim tự tháp kéo dài theo chiều ngang */
    const rh = Math.min(2.6, P.w * 0.36), roof = new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2 * 1.0, 1, 4, 1), mat(P.roof, { roughness: 0.6 }));
    roof.rotation.y = Math.PI / 4; roof.scale.set((P.w + 1) * 1.0, rh, (P.d + 1) * 1.0); roof.position.y = P.h + rh / 2; roof.castShadow = true; gr.add(roof);
    const eave = new THREE.Mesh(new THREE.BoxGeometry(P.w + 0.9, 0.18, P.d + 0.9), mat(P.trim)); eave.position.y = P.h + 0.05; gr.add(eave);
    /* cửa ra vào có bản lề để mở ra */
    const hinge = new THREE.Group(); hinge.position.set(-0.75, 0, P.d / 2 + 0.02); gr.add(hinge);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.3, 0.12), mat('#a8743f')); door.position.set(0.75, 1.15 + 0.3, 0); hinge.add(door);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), mat('#f3d27a', { metalness: 0.6, roughness: 0.3 })); knob.position.set(1.25, 1.4, 0.08); hinge.add(knob);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.55, 0.08), mat(P.trim)); frame.position.set(0, 1.42, P.d / 2 - 0.02); gr.add(frame);
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.3), new THREE.MeshBasicMaterial({ color: '#3b2a1a' })); dark.position.set(0, 1.45, P.d / 2 + 0.005); gr.add(dark);
    /* cửa sổ: ban đêm sáng đèn */
    const wins = [];
    const floors = P.floors || 1, cols = P.w > 6 ? 2 : 1;
    for (let f = 0; f < floors; f++) for (let s = -1; s <= 1; s += 2) for (let c = 0; c < cols; c++) {
      if (f === 0 && Math.abs(s * (1.4 + c * 1.6)) < 1.2) continue;
      const wm = new THREE.MeshStandardMaterial({ color: '#bfe1f6', emissive: '#ffd27a', emissiveIntensity: 0, roughness: 0.3 });
      const wq = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.95), wm);
      const y = floors === 1 ? P.h * 0.55 : 1.9 + f * 2.4;
      wq.position.set(s * (1.6 + c * 1.6), y, P.d / 2 + 0.01); gr.add(wq); wins.push(wm);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 0.15), mat('#ffffff')); sill.position.set(wq.position.x, y - 0.55, P.d / 2 + 0.05); gr.add(sill);
    }
    if (floors === 2) { const band = new THREE.Mesh(new THREE.BoxGeometry(P.w + 0.05, 0.14, P.d + 0.05), mat(P.trim)); band.position.y = 3.1; gr.add(band); }
    gr.userData = { key, hinge, wins, body, top: P.h + rh, door: new THREE.Vector3(P.x, 0, P.z + P.d / 2 + 1.3) };
    return gr;
  }
  function tree(x, z, s = 1) {
    const THREE = T(), gr = new THREE.Group(); gr.position.set(x, 0, z); gr.scale.setScalar(s);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.6, 6), mat('#8a5a33')); trunk.position.y = 0.8; trunk.castShadow = true; gr.add(trunk);
    const greens = ['#4f9e4f', '#5cb85c', '#3f8f45'];
    [[0, 2.3, 0, 1.25], [0.6, 1.9, 0.2, 0.9], [-0.6, 1.95, -0.1, 0.9], [0, 2.9, 0, 0.8]].forEach(([a, b, c, r], i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), mat(greens[i % 3], { flatShading: true })); m.position.set(a, b, c); m.castShadow = true; gr.add(m); });
    gr.userData.sway = Math.random() * 6; return gr;
  }
  function bush(x, z) {
    const THREE = T(), gr = new THREE.Group(); gr.position.set(x, 0, z);
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), mat('#58a85a', { flatShading: true })); b.position.y = 0.45; b.scale.set(1.4, 0.9, 1); gr.add(b);
    ['#f27c6b', '#ffd34d', '#ffffff', '#e86fb1'].forEach((c, i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), mat(c)); f.position.set(Math.cos(i * 1.7) * 0.6, 0.75 + (i % 2) * 0.12, Math.sin(i * 1.7) * 0.35 + 0.25); gr.add(f); });
    return gr;
  }
  function cloud() {
    const THREE = T(), gr = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.95 });
    for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1 + Math.random() * 0.6, 10, 8), m); s.position.set(i * 1.3 - 2, Math.random() * 0.5, Math.random() * 0.6); s.scale.y = 0.7; gr.add(s); }
    return gr;
  }
  function butterfly(color) {
    const THREE = T(), gr = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    const geo = new THREE.CircleGeometry(0.22, 6);
    const l = new THREE.Mesh(geo, m), r = new THREE.Mesh(geo, m); l.position.x = -0.2; r.position.x = 0.2;
    const lp = new THREE.Group(), rp = new THREE.Group(); lp.add(l); rp.add(r); gr.add(lp, rp);
    gr.userData = { lp, rp, t: Math.random() * 10, cx: (Math.random() - 0.5) * 24, cz: Math.random() * 10 - 1 };
    return gr;
  }
  function flag() {
    const THREE = T(), gr = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 7, 8), mat('#cfd6dd', { metalness: 0.5, roughness: 0.35 })); pole.position.y = 3.5; pole.castShadow = true; gr.add(pole);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), mat('#f3d27a', { metalness: 0.6 })); ball.position.y = 7.05; gr.add(ball);
    const c = document.createElement('canvas'); c.width = 300; c.height = 200; const x = c.getContext('2d');
    x.fillStyle = '#da251d'; x.fillRect(0, 0, 300, 200); x.fillStyle = '#ffff00'; x.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 26 : 64; x.lineTo(150 + Math.cos(a) * r, 100 + Math.sin(a) * r); } x.fill();
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.PlaneGeometry(2.1, 1.4, 12, 4);
    const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 }));
    cloth.position.set(1.12, 6.2, 0); cloth.castShadow = true; gr.add(cloth);
    gr.userData = { cloth, base: geo.attributes.position.array.slice() };
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.75, 0.3, 12), mat('#bcae8e')); stand.position.y = 0.15; gr.add(stand);
    return gr;
  }
  function podium() {
    const THREE = T(), gr = new THREE.Group(); gr.position.set(RANK.x, 0, RANK.z); gr.userData.key = 'rank';
    [[0, 1.3, '#ffd34d'], [-1.45, 0.85, '#d5dbe3'], [1.45, 0.6, '#e9b48a']].forEach(([x, h, c], i) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, h, 1.4), mat(c, { roughness: 0.5, metalness: 0.15 })); b.position.set(x, h / 2, 0); b.castShadow = b.receiveShadow = true; gr.add(b);
      const n = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: textTex(String(i + 1), { w: 128, h: 128, bg: c, fg: '#5b4300' }) })); n.position.set(x, h / 2, 0.71); gr.add(n);
    });
    gr.userData.spots = [[0, 1.3], [-1.45, 0.85], [1.45, 0.6]];
    gr.userData.door = new THREE.Vector3(RANK.x, 0, RANK.z + 2.2);
    gr.userData.top = 3.2;
    return gr;
  }
  function gate() {
    const THREE = T(), gr = new THREE.Group(); gr.position.set(0, 0, 12.2);
    [-4.2, 4.2].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4, 0.8), mat('#e8d3a8')); p.position.set(x, 2, 0); p.castShadow = true; gr.add(p); const cap = new THREE.Mesh(new THREE.BoxGeometry(1, 0.3, 1), mat('#b0532c')); cap.position.set(x, 4.1, 0); gr.add(cap); });
    const green = mat('#2e7a4b'), sign = new THREE.MeshStandardMaterial({ map: textTex('TRƯỜNG HỌC CÙNG MÍT', { w: 1024, h: 120, bg: '#2e7a4b', fg: '#fff7d6' }) });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(9.4, 1.1, 0.5), [green, green, green, green, sign, green]);
    beam.position.set(0, 3.7, 0); gr.add(beam);
    /* hàng rào hai bên cổng */
    const fm = mat('#f6f0e0');
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 13; i++) { const x = s * (5 + i * 1.0); const pk = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.16), fm); pk.position.set(x, 0.55, 0); gr.add(pk); }
    for (let s = -1; s <= 1; s += 2) { const rail = new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.12, 0.1), fm); rail.position.set(s * 11, 0.8, 0); gr.add(rail); }
    return gr;
  }
  function bench(x, z, r = 0) {
    const THREE = T(), gr = new THREE.Group(); gr.position.set(x, 0, z); gr.rotation.y = r;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.15, 0.6), mat('#b07a45')); seat.position.y = 0.55; gr.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 0.1), mat('#b07a45')); back.position.set(0, 0.9, -0.27); gr.add(back);
    [-0.9, 0.9].forEach((a) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.55, 0.5), mat('#555')); l.position.set(a, 0.27, 0); gr.add(l); });
    return gr;
  }

  function build(host) {
    const THREE = T(), low = lowEnd();
    const wrap = document.createElement('div'); wrap.className = 'st-wrap';
    const renderer = new THREE.WebGLRenderer({ antialias: !low, alpha: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(g.devicePixelRatio || 1, low ? 1.25 : 1.75));
    renderer.shadowMap.enabled = !low; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = 'st-canvas'; renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute('aria-label', 'Sân trường. Dùng phím mũi tên để đi, hoặc bấm vào tên ngôi nhà để vào.');
    wrap.appendChild(renderer.domElement);
    const ui = document.createElement('div'); ui.className = 'st-ui'; wrap.appendChild(ui);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 200);
    const hemi = new THREE.HemisphereLight('#eef7ff', '#8cb86a', 1.6); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff3dd', 2.2); sun.position.set(-14, 26, 14); sun.castShadow = !low;
    sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 20, bottom: -20, near: 1, far: 70 }); sun.shadow.bias = -0.0008;
    scene.add(sun);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 90), mat('#9fd27e')); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.userData.ground = true; scene.add(ground);
    const yardShape = new THREE.Shape(); const rr = (x, y, w, h, r) => { yardShape.moveTo(x + r, y); yardShape.lineTo(x + w - r, y); yardShape.quadraticCurveTo(x + w, y, x + w, y + r); yardShape.lineTo(x + w, y + h - r); yardShape.quadraticCurveTo(x + w, y + h, x + w - r, y + h); yardShape.lineTo(x + r, y + h); yardShape.quadraticCurveTo(x, y + h, x, y + h - r); yardShape.lineTo(x, y + r); yardShape.quadraticCurveTo(x, y, x + r, y); };
    rr(-17, -4.5, 34, 16.5, 3);
    const yard = new THREE.Mesh(new THREE.ShapeGeometry(yardShape), mat('#e9d8ab', { side: THREE.DoubleSide })); yard.rotation.x = -Math.PI / 2; yard.position.y = 0.02; yard.scale.y = -1; yard.receiveShadow = true; yard.userData.ground = true; scene.add(yard);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(4, 9), mat('#d9c48f')); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.03, 15); path.userData.ground = true; scene.add(path);
    /* vạch kẻ ô nhảy lò cò trên sân */
    for (let i = 0; i < 5; i++) { const sq = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 })); sq.rotation.x = -Math.PI / 2; sq.position.set(8 + (i % 2 ? 0.5 : -0.5) * (i === 2 ? 0 : 1), 0.04, 7.5 - i); scene.add(sq); }

    const houses = {};
    Object.entries(PLACES).forEach(([k, P]) => { const b = building(k, P); houses[k] = b; scene.add(b); });
    const pod = podium(); houses.rank = pod; scene.add(pod);
    const fl = flag(); fl.position.set(5, 0, 1.5); scene.add(fl);
    scene.add(gate());
    const trees = [[-20, -10, 1.3], [-18, 0, 1.1], [-19, 10, 1.2], [20, -10, 1.3], [18.5, 0, 1.1], [19, 10, 1.2], [-6, -12.5, 1], [6, -12.5, 1.05], [-24, -3, 1.4], [24, -3, 1.4], [-9, 15, 1], [9, 15, 1]].map(([x, z, s]) => { const t = tree(x, z, s); scene.add(t); return t; });
    [[-6.5, -4.2], [6.5, -4.2], [-16.5, -4], [16.5, -4], [-3, 11], [3, 11]].forEach(([x, z]) => scene.add(bush(x, z)));
    scene.add(bench(9, 9.5), bench(-9.5, 9.5));
    const clouds = Array.from({ length: 5 }, (_, i) => { const c = cloud(); c.position.set(-30 + i * 14, 14 + Math.random() * 4, -24 - Math.random() * 10); c.userData.v = 0.4 + Math.random() * 0.5; scene.add(c); return c; });
    const flies = ['#ffd34d', '#f27c6b', '#8fd3ff', '#e86fb1'].map((c) => { const b = butterfly(c); scene.add(b); return b; });
    /* sao ban đêm */
    const sg = new THREE.BufferGeometry(), sp = [];
    for (let i = 0; i < 160; i++) sp.push((Math.random() - 0.5) * 140, 18 + Math.random() * 30, -40 - Math.random() * 30);
    sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.5, transparent: true, opacity: 0.9 })); scene.add(stars);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(2, 16, 16), new THREE.MeshBasicMaterial({ color: '#fff6cc' })); moon.position.set(24, 28, -50); scene.add(moon);
    const sunBall = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 16), new THREE.MeshBasicMaterial({ color: '#ffd34d' })); sunBall.position.set(-26, 26, -50); scene.add(sunBall);

    /* bé và Mít */
    const me = new THREE.Group(); me.position.set(0, 0, 8); scene.add(me);
    const shadowBlob = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.22, depthWrite: false })); shadowBlob.rotation.x = -Math.PI / 2; shadowBlob.position.y = 0.05; me.add(shadowBlob);
    const mit = new THREE.Group(); mit.position.set(3.4, 0, 7.4); scene.add(mit);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.7, 24), new THREE.MeshBasicMaterial({ color: '#ffd34d', transparent: true, opacity: 0.9, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; ring.visible = false; scene.add(ring);

    W = { THREE, renderer, scene, camera, wrap, ui, houses, me, mit, ring, fl, trees, clouds, flies, stars, moon, sunBall, hemi, sun, ground, low,
      meSprite: null, mitSprite: null, friendSprites: [], labels: {}, tags: {}, icons: {}, target: null, enterKey: null, enterT: 0, zoom: 1, running: false, host: null,
      ray: new THREE.Raycaster(), v2: new THREE.Vector2(), v3: new THREE.Vector3(), camT: new THREE.Vector3(0, 0, 2), clock: new THREE.Clock(), keys: {}, last: '' };
    bindInput();
  }

  /* ---------- Nhãn HTML (chữ tiếng Việt luôn nét) ---------- */
  function setUi(opts) {
    const ui = W.ui; ui.innerHTML = '';
    const mk = (cls, html, key) => { const d = document.createElement(key ? 'button' : 'div'); d.className = cls; d.innerHTML = html; if (key) { d.type = 'button'; d.dataset.key = key; d.addEventListener('click', (e) => { e.stopPropagation(); walkTo(key); }); } ui.appendChild(d); return d; };
    W.labels = {};
    Object.entries(opts.buildings).forEach(([k, b]) => { W.labels[k] = mk(`st-label st-${k}`, `<b>${b.label}</b>${b.sub ? `<small>${b.sub}</small>` : ''}${b.star ? '<i class="st-star" aria-hidden="true">★</i>' : ''}`, k); W.labels[k].setAttribute('aria-label', `${b.label}${b.sub ? ', ' + b.sub : ''}`); });
    W.tags = { me: mk('st-tag me', esc(opts.name)), mit: mk('st-bubble', esc(opts.mitLines[0] || '')) };
    W.mitLines = opts.mitLines; W.mitIdx = 0; W.mitAt = 0;
    W.friendTags = (opts.friends || []).slice(0, 3).map((f) => mk('st-tag friend', esc(f.ten)));
    const bar = mk('st-bar', `<button type="button" data-z="-1" aria-label="Phóng to">＋</button><button type="button" data-z="1" aria-label="Thu nhỏ">－</button><button type="button" class="st-simple" aria-label="Xem sân trường dạng đơn giản">2D</button>`);
    bar.addEventListener('click', (e) => { const z = e.target.closest('[data-z]'); if (z) { W.zoom = Math.min(1.45, Math.max(0.65, W.zoom + 0.15 * +z.dataset.z)); } if (e.target.closest('.st-simple') && W.opts.onSimple) W.opts.onSimple(); e.stopPropagation(); });
  }
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Điều khiển ---------- */
  function bindInput() {
    const el = W.renderer.domElement; let down = null;
    el.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    el.addEventListener('pointerup', (e) => {
      if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null; if (moved > 12) return;
      const r = el.getBoundingClientRect(); W.v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      W.ray.setFromCamera(W.v2, W.camera);
      const hits = W.ray.intersectObjects(W.scene.children, true);
      for (const h of hits) {
        let o = h.object; while (o && !(o.userData && o.userData.key) && o.parent) o = o.parent;
        if (o && o.userData && o.userData.key && W.opts.buildings[o.userData.key]) return walkTo(o.userData.key);
        if (h.object.userData.ground) { const p = h.point; return walkPoint(p.x, p.z); }
      }
    });
    el.addEventListener('pointermove', (e) => {
      if (W.low) return; const r = el.getBoundingClientRect(); W.v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      W.ray.setFromCamera(W.v2, W.camera); const h = W.ray.intersectObjects(Object.values(W.houses), true)[0];
      el.style.cursor = h ? 'pointer' : 'default';
    });
    el.addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) { W.keys[k] = true; W.target = null; e.preventDefault(); } });
    el.addEventListener('keyup', (e) => { W.keys[e.key.toLowerCase()] = false; });
    el.addEventListener('blur', () => { W.keys = {}; });
  }
  const clampP = (x, z) => [Math.max(BOUNDS.x0, Math.min(BOUNDS.x1, x)), Math.max(BOUNDS.z0, Math.min(BOUNDS.z1, z))];
  function walkPoint(x, z) { if (W.enterKey) return; const [a, b] = clampP(x, z); W.target = new W.THREE.Vector3(a, 0, b); W.goKey = null; ringAt(a, b); W.opts.onSound && W.opts.onSound('tap'); }
  function walkTo(key) {
    if (W.enterKey) return; const h = W.houses[key]; if (!h) return;
    const d = h.userData.door; W.target = d.clone(); W.goKey = key; ringAt(d.x, d.z); W.opts.onSound && W.opts.onSound('tap');
    if (!W.running) enter(key);
  }
  function ringAt(x, z) { W.ring.position.x = x; W.ring.position.z = z; W.ring.visible = true; W.ring.userData.t = 0; }
  function enter(key) {
    W.enterKey = key; W.enterT = 0; W.target = null; W.ring.visible = false;
    if (key === 'rank') W.enterT = 0.6; /* bục bảng vàng không có cửa thì vào ngay */
    W.opts.onSound && W.opts.onSound('pop');
  }

  /* ---------- Vòng vẽ ---------- */
  function skyFor(h) {
    if (h >= 6 && h < 17) return { sky: '#bfe3fb', fog: '#d6eefc', hemi: 1.6, sun: 2.6, night: 0, sunset: 0 };
    if ((h >= 17 && h < 18.7) || (h >= 5 && h < 6)) return { sky: '#ffc9a3', fog: '#ffdcc0', hemi: 1.2, sun: 1.8, night: 0.25, sunset: 1 };
    return { sky: '#1d2b52', fog: '#26365f', hemi: 0.75, sun: 0.5, night: 1, sunset: 0 };
  }
  function applySky() {
    const d = new Date(), h = g.SanTruong.hour != null ? g.SanTruong.hour : d.getHours() + d.getMinutes() / 60, s = skyFor(h), THREE = W.THREE;
    if (!W.skyTex) { W.skyTex = {}; const md = (d.getMonth() + 1) * 100 + d.getDate(), sk = md >= 1215 ? 'noel' : md >= 601 && md <= 820 ? 'he' : md >= 115 && md <= 228 ? 'tet' : md >= 916 && md <= 1015 ? 'trung-thu' : (md >= 501 && md <= 531) || (md >= 1016 && md <= 1104) ? 'mua' : 'ngay'; ['ngay', 'dem'].forEach((k) => new THREE.TextureLoader().load(`img/ai/sky-${k === 'ngay' ? sk : k}.webp`, (t) => { t.colorSpace = THREE.SRGBColorSpace; W.skyTex[k] = t; applySky(); })); }
    W.scene.background = (s.night ? W.skyTex.dem : !s.sunset && W.skyTex.ngay) || new THREE.Color(s.sky); W.scene.fog = new THREE.Fog(s.fog, 45, 110);
    W.hemi.intensity = s.hemi; W.sun.intensity = s.sun; W.sun.color.set(s.sunset ? '#ffc58a' : s.night ? '#a9b8ff' : '#fff3dd');
    W.stars.visible = W.moon.visible = s.night === 1; W.sunBall.visible = s.night !== 1;
    W.sunBall.material.color.set(s.sunset ? '#ff9a52' : '#ffd34d'); W.sunBall.position.y = s.sunset ? 12 : 26;
    Object.values(W.houses).forEach((hh) => (hh.userData.wins || []).forEach((m) => { m.emissiveIntensity = s.night ? 1.1 : 0; }));
    W.night = s.night;
  }
  function resize() {
    const r = W.wrap.getBoundingClientRect(); if (!r.width) return;
    const w = Math.round(r.width), h = Math.round(r.height);
    if (W.last === w + 'x' + h) return; W.last = w + 'x' + h;
    W.renderer.setSize(w, h, false); W.camera.aspect = w / h; W.camera.updateProjectionMatrix();
  }
  const proj = (v, el, dy = 0) => {
    W.v3.copy(v); W.v3.y += dy; W.v3.project(W.camera);
    const vis = W.v3.z < 1 && Math.abs(W.v3.x) < 2.6 && Math.abs(W.v3.y) < 1.4;
    el.style.display = vis ? '' : 'none'; if (!vis) return;
    const r = W.wrap.clientWidth, b = W.wrap.clientHeight, hw = (el.offsetWidth || 80) / 2 + 4, hh = (el.offsetHeight || 30) + 4;
    const rx = (W.v3.x + 1) / 2 * r, x = Math.max(hw, Math.min(r - hw, rx)), edge = x !== rx;
    const y = Math.max(hh, Math.min(b - 4, (1 - W.v3.y) / 2 * b + (edge ? hh + 6 : 0)));
    el.classList.toggle('edge', edge); el.classList.toggle('edge-l', edge && rx < x);
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
  };
  let skip = 0;
  function frame() {
    if (!W.running) return;
    requestAnimationFrame(frame);
    if (W.low && (skip++ & 1)) return; /* máy yếu: 30 khung hình mỗi giây là đủ */
    const dt = Math.min(0.05, W.clock.getDelta()) * (W.low ? 2 : 1), t = W.clock.elapsedTime;
    resize();
    const me = W.me;
    /* đi lại */
    let moving = false;
    const kx = (W.keys.arrowright || W.keys.d ? 1 : 0) - (W.keys.arrowleft || W.keys.a ? 1 : 0), kz = (W.keys.arrowdown || W.keys.s ? 1 : 0) - (W.keys.arrowup || W.keys.w ? 1 : 0);
    if (!W.enterKey && (kx || kz)) {
      const [x, z] = clampP(me.position.x + kx * 7 * dt, me.position.z + kz * 7 * dt); me.position.x = x; me.position.z = z; moving = true; if (kx) W.face = kx;
      /* đi tới gần cửa nhà nào thì vào nhà đó */
      for (const [k, hh] of Object.entries(W.houses)) if (W.opts.buildings[k] && hh.userData.door.distanceTo(me.position) < 0.8) { me.position.copy(hh.userData.door); enter(k); break; }
    } else if (W.target && !W.enterKey) {
      const d = W.v3.copy(W.target).sub(me.position); d.y = 0; const L = d.length();
      if (L < 0.08) { me.position.copy(W.target); W.target = null; W.ring.visible = false; if (W.goKey) enter(W.goKey); }
      else { const step = Math.min(L, 7.5 * dt); me.position.addScaledVector(d.normalize(), step); moving = true; if (Math.abs(d.x) > 0.05) W.face = Math.sign(d.x); }
    }
    if (W.meSprite) {
      W.meSprite.position.y = moving ? Math.abs(Math.sin(t * 12)) * 0.28 : Math.sin(t * 2) * 0.04;
      W.meSprite.material.rotation = moving ? Math.sin(t * 12) * 0.08 : 0;
      W.meSprite.scale.x = Math.abs(W.meSprite.scale.x) * (W.face < 0 ? -1 : 1);
    }
    /* vào nhà: cửa mở, bé bước vào rồi chuyển trang */
    if (W.enterKey) {
      const hh = W.houses[W.enterKey]; W.enterT += dt;
      if (hh.userData.hinge) hh.userData.hinge.rotation.y = -Math.min(1, W.enterT / 0.35) * 1.6;
      if (W.enterT > 0.3 && W.meSprite) { const k = Math.max(0, 1 - (W.enterT - 0.3) / 0.35); W.meSprite.scale.set(1.7 * k * (W.face < 0 ? -1 : 1), 1.7 * k, 1); if (hh.userData.hinge) me.position.z = hh.userData.door.z - (1 - k) * 1.3; }
      if (W.enterT > 0.7) { const key = W.enterKey; W.enterKey = null; W.lastKey = key; W.opts.onEnter(key); resetAfterEnter(key); return; }
    }
    if (W.ring.visible) { W.ring.userData.t += dt; const s = 1 + Math.sin(W.ring.userData.t * 6) * 0.12; W.ring.scale.set(s, s, s); }
    /* Mít nhìn theo bé và đổi lời nhắn */
    if (W.mitSprite) W.mitSprite.position.y = Math.abs(Math.sin(t * 2.2)) * 0.15;
    if (t - W.mitAt > 6 && W.mitLines.length > 1) { W.mitAt = t; W.mitIdx = (W.mitIdx + 1) % W.mitLines.length; W.tags.mit.textContent = W.mitLines[W.mitIdx]; }
    /* cảnh vật chuyển động */
    W.clouds.forEach((c) => { c.position.x += c.userData.v * dt; if (c.position.x > 45) c.position.x = -45; });
    W.flies.forEach((b) => { const u = b.userData; u.t += dt; b.position.set(u.cx + Math.sin(u.t * 0.5) * 6, 1.4 + Math.sin(u.t * 1.7) * 0.6, u.cz + Math.sin(u.t * 0.37) * 3); b.rotation.y = Math.cos(u.t * 0.5) > 0 ? 0.5 : -2.6; const f = Math.sin(u.t * 18) * 0.9; u.lp.rotation.y = f; u.rp.rotation.y = -f; b.visible = !W.night; });
    W.trees.forEach((tr) => { tr.rotation.z = Math.sin(t * 0.9 + tr.userData.sway) * 0.02; });
    const cl = W.fl.userData.cloth, pa = cl.geometry.attributes.position, base = W.fl.userData.base;
    for (let i = 0; i < pa.count; i++) { const x = base[i * 3]; pa.array[i * 3 + 2] = Math.sin(x * 2.4 - t * 4) * 0.16 * (x + 1.05); }
    pa.needsUpdate = true;
    Object.entries(W.icons).forEach(([k, ic], i) => { ic.position.y = W.houses[k].userData.top + 0.5 + Math.sin(t * 2 + i) * 0.15; });
    /* máy quay đi theo bé */
    /* khung nhìn: màn hình hẹp (điện thoại dọc) thì lùi xa hơn để thấy đủ các nhà */
    const aspect = W.camera.aspect || 1, fit = aspect < 0.8 ? 1.5 : aspect < 1.1 ? 1.45 : aspect < 1.5 ? 1.32 : 1.15, far = fit * W.zoom;
    const span = Math.max(0, 1 - 1 / W.zoom) * 6 + (aspect < 0.8 ? 8 : aspect < 1.1 ? 4 : 1.5);
    const tx = Math.max(-span, Math.min(span, me.position.x * (aspect < 0.8 ? 0.8 : 0.5))), tz = Math.max(-1, Math.min(3, me.position.z * 0.25));
    W.camT.x += (tx - W.camT.x) * Math.min(1, dt * 3); W.camT.z += (tz - W.camT.z) * Math.min(1, dt * 3);
    const tall = aspect < 0.8;
    W.camera.position.set(W.camT.x, (tall ? 26 : 21) * far, W.camT.z + (tall ? 13 : 19) * far); W.camera.lookAt(W.camT.x, 0, W.camT.z - (tall ? 3.5 : 1.8));
    /* nhãn HTML bám theo vật */
    Object.entries(W.labels).forEach(([k, el]) => { const hh = W.houses[k]; if (hh) proj(hh.position, el, hh.userData.top + 3.1); });
    proj(me.position, W.tags.me, 2.15);
    proj(W.mit.position, W.tags.mit, 1.9);
    W.friendTags.forEach((el, i) => { const s = W.friendSprites[i]; if (s) { W.v3.setFromMatrixPosition(s.matrixWorld); const p = W.v3.clone(); proj(p, el, 1.75); } });
    W.renderer.render(W.scene, W.camera);
  }
  function resetAfterEnter(key) {
    const hh = W.houses[key]; if (hh.userData.hinge) hh.userData.hinge.rotation.y = 0;
    if (W.meSprite) W.meSprite.scale.set(1.7, 1.7, 1);
    W.me.position.copy(hh.userData.door); W.me.position.z += 0.6;
  }

  /* ---------- Gắn vào trang ---------- */
  function mount(host, opts) {
    if (!T() || !supported()) return false;
    try { if (!W) build(host); } catch (e) { console.warn('san truong 3D', e); W = null; return false; }
    W.opts = opts; W.host = host; layout(!!opts.buildings.ta);
    host.classList.add('has3d'); host.appendChild(W.wrap);
    /* hình bé, Mít, các bạn trên bục */
    if (W.meSrc !== opts.avatarSrc) { if (W.meSprite) W.me.remove(W.meSprite); W.meSprite = sprite(opts.avatarSrc, 1.7); W.me.add(W.meSprite); W.meSrc = opts.avatarSrc; }
    if (!W.mitSprite) { W.mitSprite = sprite(opts.mitSrc, 1.5); W.mit.add(W.mitSprite); }
    Object.values(W.icons).forEach((s) => s.parent && s.parent.remove(s)); W.icons = {};
    Object.entries(opts.buildings).forEach(([k, b]) => { if (!b.icon || !W.houses[k]) return; const s = sprite(b.icon, 1.5); s.position.set(W.houses[k].position.x, W.houses[k].userData.top + 0.5, W.houses[k].position.z); W.scene.add(s); W.icons[k] = s; });
    W.friendSprites.forEach((s) => s.parent && s.parent.remove(s)); W.friendSprites = [];
    const spots = W.houses.rank.userData.spots;
    (opts.friends || []).slice(0, 3).forEach((f, i) => { const s = sprite(f.avatarSrc, 1.2); s.position.set(spots[i][0], spots[i][1], 0); W.houses.rank.add(s); W.friendSprites.push(s); });
    if (!opts.friends || !opts.friends.length) { const s = sprite(opts.trophySrc, 1.1); s.position.set(0, 1.3, 0); W.houses.rank.add(s); W.friendSprites.push(s); }
    setUi(opts);
    if (opts.friends && opts.friends.length === 0) W.friendTags = [];
    applySky(); W.last = '';
    if (!W.running) { W.running = true; W.clock.getDelta(); requestAnimationFrame(frame); }
    return true;
  }
  function pause() { if (W) W.running = false; }
  document.addEventListener('visibilitychange', () => { if (!W || !W.host) return; if (document.hidden) W.running = false; else if (W.wrap.isConnected && !W.running) { W.running = true; W.clock.getDelta(); requestAnimationFrame(frame); } });

  g.SanTruong = { supported, mount, pause, hour: null, walkTo: (k) => W && walkTo(k), sky: () => W && applySky() };
})(window);
