/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — the cans
   real 3d cans: the label is drawn on a canvas and wrapped round.
   the drawings on them come from img/CANS, packed by tools/logos.py
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const SY = window.SY, T = window.THREE;
  const W = 2048, H = 1450, K = '#0a0809';

  /* ═══════════ the label ═══════════ */
  const fit = (c, txt, max, size, font) => { c.font = font(size); const w = c.measureText(txt).width; if (w > max) c.font = font(size * max / w); };
  const stripe = (c, x, y, len, th, bend, dir) => {
    c.beginPath(); c.moveTo(x, y - th / 2);
    c.quadraticCurveTo(x + dir * len * 0.55, y - th * 0.75 + bend * 0.2, x + dir * len, y + bend);
    c.quadraticCurveTo(x + dir * len * 0.5, y + th * 0.75 + bend * 0.45, x, y + th / 2);
    c.closePath(); c.fill();
  };
  const drawLabel = (cv, f, art) => {
    const c = cv.getContext('2d'), cx = W / 2;
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, f.can[0]); g.addColorStop(0.42, f.can[1]); g.addColorStop(0.72, f.can[2]); g.addColorStop(1, f.can[3]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = K; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';

    /* the name, every letter a different width, like it's shaking */
    const ws = [1.02, 0.74, 1.22, 0.8, 1.1, 0.72, 1.16], hs = [1, 1.16, 0.94, 1.12, 0.96, 1.14, 1];
    c.font = '900 210px Anybody, "Arial Black", sans-serif';
    const nat = [...'SCAREDY'].map((l, i) => c.measureText(l).width * ws[i]), tot = nat.reduce((a, b) => a + b, 0), k = 800 / tot;
    let x = cx - 400;
    [...'SCAREDY'].forEach((l, i) => {
      c.save(); c.translate(x, 385 + (i % 2 ? 14 : 0)); c.rotate((i % 2 ? 1 : -1) * 0.02); c.scale(ws[i] * k, hs[i] * k * 1.28); c.fillText(l, 0, 0); c.restore();
      x += nat[i] * k;
    });

    const tag = (t, tx, ty, s, bg, fg, rot) => {
      c.save(); c.translate(tx, ty); c.rotate(rot || 0); c.font = `800 ${s}px "Sofia Sans Extra Condensed", sans-serif`;
      const w = c.measureText(t).width; c.fillStyle = bg; c.beginPath(); c.rect(-12, -s * 0.8, w + 24, s * 1.06); c.fill(); c.fillStyle = fg; c.fillText(t, 0, 0); c.restore();
    };
    tag('Energy Drink', cx - 235, 462, 54, f.pop, K, -0.03);
    c.font = '800 38px "Sofia Sans Extra Condensed", sans-serif'; c.textAlign = 'right'; c.fillText('FEAR IS FREE ENERGY.', cx + 385, 462); c.textAlign = 'left';

    /* the stripes come round from the back */
    [[560, 300, 92, 46], [690, 372, 104, 30], [826, 330, 96, -8], [958, 384, 100, -38], [1084, 270, 78, -44]].forEach(([y, l, th, b], i) => {
      stripe(c, cx - 660, y, l - (i % 2) * 24, th, b, 1); stripe(c, cx + 660, y + 22, l - 14 + (i % 2) * 20, th, b, -1);
    });

    /* the roar, or the drawing */
    if (art) {
      const s = Math.min(640 / art.width, 625 / art.height), w = art.width * s, h = art.height * s, x0 = cx - w / 2, y0 = 806 - h / 2;
      /* a fat outline in the pop colour, like a sticker */
      const o = document.createElement('canvas'); o.width = w; o.height = h; const q = o.getContext('2d');
      q.drawImage(art, 0, 0, w, h); q.globalCompositeOperation = 'source-in'; q.fillStyle = f.pop; q.fillRect(0, 0, w, h);
      for (let i = 0; i < 28; i++) c.drawImage(o, x0 + Math.cos((i / 28) * 6.2832) * 15, y0 + Math.sin((i / 28) * 6.2832) * 15);
      c.drawImage(art, x0, y0, w, h);
    } else {
      c.save(); c.translate(cx, 925); c.rotate(-0.05); c.textAlign = 'center'; c.font = '400 400px "Black Han Sans", sans-serif'; c.scale(0.84, 1.14);
      c.strokeStyle = f.pop; c.lineWidth = 62; c.strokeText('어흥', 0, 0); c.fillText('어흥', 0, 0); c.restore();
    }

    /* what it's afraid of */
    c.textAlign = 'center'; c.fillStyle = K;
    const hf = (s) => `900 ${s}px "Sofia Sans Extra Condensed", sans-serif`;
    fit(c, (f.name || f.id).toUpperCase(), 620, 190, hf); c.fillText((f.name || f.id).toUpperCase(), cx, 1262);
    c.font = '700 46px "Sofia Sans Extra Condensed", sans-serif'; c.fillText(`${f.taste}  ·  330 ml`, cx, 1324);

    /* the back, for people who turn things round */
    c.textAlign = 'left'; const bx = 1740;
    tag('FEAR FACTS', bx, 620, 64, K, f.can[0], -0.02);
    c.fillStyle = K; c.font = '700 42px "Sofia Sans Extra Condensed", sans-serif';
    ['energy  54 kcal', `caffeine  ${f.mg} mg`, 'courage  0 g', 'doing it anyway  100%'].forEach((t, i) => c.fillText(t, bx, 700 + i * 52));
    for (let i = 0, p = 60; p < 320; i++) { const w = 3 + ((i * 7) % 5) * 2; c.fillRect(p, 620, w, 150); p += w + 4 + ((i * 3) % 4) * 2; }
    c.font = '800 46px "Sofia Sans Extra Condensed", sans-serif'; ['SUPYO-RO, EULJIRO', 'SEOUL', 'KEEP COLD.', 'KEEP THE LIGHT ON.'].forEach((t, i) => c.fillText(t, 60, 840 + i * 50));
  };
  SY.drawLabel = drawLabel;
  if (!T) return;

  /* ═══════════ the can, turned on a lathe ═══════════ */
  const curve = (pts) => new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], 0)), false, 'catmullrom', 0.35).getPoints(70).map((v) => new T.Vector2(Math.max(0, v.x), v.y));
  const lathe = (pts) => new T.LatheGeometry(pts, 96);
  const body = [[0.86, -2.08], [0.95, -1.99], [0.995, -1.86], [1, -1.7], [1, -0.6], [1, 0.6], [1, 1.5], [0.985, 1.68], [0.93, 1.84], [0.85, 1.98]];
  let geo;
  const build = () => {
    const bp = curve(body), g = lathe(bp), uv = g.attributes.uv;
    const arc = [0]; for (let i = 1; i < bp.length; i++) arc.push(arc[i - 1] + bp[i].distanceTo(bp[i - 1]));
    for (let s = 0; s <= 96; s++) for (let i = 0; i < bp.length; i++) uv.setXY(s * bp.length + i, s / 96, arc[i] / arc[arc.length - 1]);
    const v = (a) => a.map((p) => new T.Vector2(p[0], p[1]));
    return {
      body: g,
      rim: lathe(v([[0.85, 1.98], [0.87, 2.0], [0.885, 2.035], [0.87, 2.075], [0.84, 2.08], [0.815, 2.06], [0.8, 1.97], [0.77, 1.955], [0.74, 1.985], [0.0001, 1.985]])),
      foot: lathe(v([[0.0001, -2.0], [0.6, -2.04], [0.72, -2.17], [0.765, -2.18], [0.8, -2.15], [0.86, -2.08]])),
      tab: (() => {
        const s = new T.Shape(); s.absellipse(0, 0, 0.2, 0.34, 0, Math.PI * 2); const h = new T.Path(); h.absellipse(0, -0.13, 0.115, 0.12, 0, Math.PI * 2); s.holes.push(h);
        const e = new T.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 28 }); e.rotateX(-Math.PI / 2); e.translate(0, 2.0, 0.12); return e;
      })(),
      hole: (() => { const e = new T.TorusGeometry(0.27, 0.012, 8, 40); e.rotateX(Math.PI / 2); e.scale(1, 1, 0.82); e.translate(0, 1.99, 0.4); return e; })(),
    };
  };

  /* a small photo studio: two long softboxes, one hard strip, a dark room */
  const studio = (r) => {
    const s = new T.Scene(); s.background = new T.Color(0x2a2830);
    const box = (w, h, x, y, z, i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    box(2.2, 10, -6, 0.5, 3.4, 5); box(0.7, 10, 6.4, 0, 2.6, 9); box(7, 4, 0, 8, 1, 3.4); box(3, 8, 5, 0, -6, 2); box(6, 2, 0, -8, 2, 0.8);
    const p = new T.PMREMGenerator(r), t = p.fromScene(s, 0.015).texture; p.dispose(); return t;
  };

  SY.Cans = class {
    constructor(canvas) {
      this.canvas = canvas; this.items = []; this.on = false;
      const r = (this.r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }));
      r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.outputEncoding = T.sRGBEncoding;
      this.scene = new T.Scene(); this.scene.environment = studio(r);
      this.cam = new T.PerspectiveCamera(18, 1, 0.1, 100); this.cam.position.z = 30;
      const l = new T.DirectionalLight(0xffffff, 0.5); l.position.set(-3, 5, 9); this.scene.add(l, new T.AmbientLight(0xffffff, 0.5));
      geo = geo || build();
      this.metal = new T.MeshStandardMaterial({ color: 0xd9dce2, metalness: 1, roughness: 0.2 });
      this.mx = this.my = this.tx = this.ty = 0;
      if (SY.FINE) addEventListener('pointermove', (e) => { this.tx = e.clientX / innerWidth - 0.5; this.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
      this.size(); addEventListener('resize', () => this.size());
      /* leaving the page: give the graphics memory back */
      addEventListener('pagehide', (e) => { if (!e.persisted) { this.on = false; r.dispose(); r.forceContextLoss(); } });
    }
    size() {
      const p = this.canvas.parentElement, w = p.clientWidth, h = p.clientHeight; if (!w || !h) return;
      this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.vh = 2 * 30 * Math.tan((9 * Math.PI) / 180); this.vw = this.vh * this.cam.aspect;
      this.dirty = true;
    }
    /* st: x, y = fraction of the screen from the centre · s = height of the can as a fraction of the screen · j = how scared */
    add(f, st, like) {
      if (like) { const g = new T.Group(), spin = new T.Group(), b = new T.Mesh(geo.body, like.skin); g.add(spin); b.rotation.y = Math.PI; spin.add(b); ['rim', 'foot', 'tab', 'hole'].forEach((k) => spin.add(new T.Mesh(geo[k], this.metal))); const it = Object.assign({}, like, { g, spin, st: Object.assign({ x: 0, y: 0, s: 0.8, rx: 0, ry: 0, rz: 0, j: 0.3, o: 1 }, st) }); this.scene.add(g); this.items.push(it); return it; }
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const tex = new T.CanvasTexture(cv); tex.encoding = T.sRGBEncoding; tex.anisotropy = this.r.capabilities.getMaxAnisotropy(); tex.wrapS = T.RepeatWrapping;
      const g = new T.Group(), spin = new T.Group(); g.add(spin);
      const skin = new T.MeshPhysicalMaterial({ map: tex, metalness: 0.05, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.42 });
      const b = new T.Mesh(geo.body, skin); b.rotation.y = Math.PI; spin.add(b);
      ['rim', 'foot', 'tab', 'hole'].forEach((k) => spin.add(new T.Mesh(geo[k], this.metal)));
      this.metal.side = T.DoubleSide;
      const it = { g, spin, cv, tex, skin, f, st: Object.assign({ x: 0, y: 0, s: 0.8, rx: 0, ry: 0, rz: 0, j: 0.3, o: 1 }, st) };
      it.print = (ff, art) => { it.f = ff || it.f; drawLabel(cv, it.f, art === undefined ? it.art : art); tex.needsUpdate = true; };
      this.scene.add(g); this.items.push(it); it.print();
      const src = (window.SY_LOGOS || {})[f.id || f.logo];
      if (src) { const img = new Image(); img.onload = () => { it.art = img; it.print(); }; img.src = src; }
      return it;
    }
    draw(t) {
      if (!this.on) return;
      this.mx += (this.tx - this.mx) * 0.07; this.my += (this.ty - this.my) * 0.07;
      this.items.forEach(({ g, spin, st }) => {
        g.visible = st.o > 0 && Math.abs(st.x) < 1.2 && Math.abs(st.y) < 1.4; if (!g.visible) return;
        const j = SY.RM ? 0 : st.j, n = (k) => Math.sin(t * 61 * k + k * 9) * Math.sin(t * 2.3 + k);
        g.position.set(st.x * this.vw + n(1) * 0.016 * j, -st.y * this.vh + n(1.3) * 0.014 * j + (SY.RM ? 0 : Math.sin(t * 1.1 + st.x * 3) * 0.06), 0);
        g.scale.setScalar((st.s * this.vh) / 4.26);
        g.rotation.set(st.rx + this.my * 0.35, 0, st.rz + n(0.8) * 0.012 * j); spin.rotation.y = st.ry + this.mx * 0.9;
      });
      this.r.render(this.scene, this.cam);
    }
  };
})();
