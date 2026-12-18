/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — box
   a box you shouldn't shake, a receipt, and the cold second
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, fears, store } = window.SY, SY = window.SY, G = window.gsap;
  const MOB = () => innerWidth <= 820, won = (n) => (n < 0 ? '−' : '') + '₩' + Math.abs(n).toLocaleString('en-US');
  if (!G || !window.ScrollTrigger) return;
  const fill = (i, top = 3) => { const b = i.parentElement, w = b.clientWidth * 0.99, h = b.clientHeight; if (!w || !h) return; i.style.transform = ''; i.style.fontSize = '200px'; const fs = (200 * w) / i.offsetWidth, k = h / (fs * 0.72); if (k < 0.8) { i.style.fontSize = (fs * k) / 0.8 + 'px'; i.style.transform = `scale(${(0.8 / k).toFixed(3)},.8)`; } else { i.style.fontSize = fs + 'px'; i.style.transform = `scaleY(${Math.min(top, k).toFixed(3)})`; } };
  let ac; const ctx = () => (ac = ac || new (window.AudioContext || window.webkitAudioContext)());
  const thud = (f, len, vol) => { try { const a = ctx(), t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.4, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g).connect(a.destination); o.start(t); o.stop(t + len); } catch (e) {} };
  const fizz = () => { try { const a = ctx(), n = a.sampleRate * 1.6, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp((-i / n) * 4.5); const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = 2400; g.gain.value = 0.3; s.connect(f).connect(g).connect(a.destination); s.start(); } catch (e) {} };

  const same = (i, id, l) => i.id === id && (i.label || '') === (l || ''), count = () => SY.box().reduce((n, i) => n + i.n, 0);
  const face = (i) => fears.find((f) => f.id === i.id) || { logo: 'monday', name: i.label || 'small talk', taste: 'tastes like you', mg: 160, can: ['#5a1fff', '#6f2bff', '#b65cff', '#ff6408'], pop: '#d7ff1e' };
  const put = (b) => { store.set('box', b.filter((i) => i.n > 0)); $$('.js-box').forEach((e) => (e.textContent = count())); changed(); };
  const take = (id, l) => { const b = SY.box(), k = b.find((i) => same(i, id, l)); if (k) k.n--; put(b); };
  const more = (id, l) => { SY.add(id, l); changed(); };
  const changed = () => { room.sync(); bill(); };

  /* ═══════════ 1 · the box. each can is a small pill with real weight, and the box is a moving wall ═══════════ */
  const room = (() => {
    const sec = $('.bx'), grip = $('.bx-g'), back = $('.bx-b'), out = $('.bx-n'), num = $('.bx-p b'), MAX = 14; let cans, list = [], on = true, W, H, L, R, F, hc = 100, r = 24, ox = 0, oy = 0, tx = 0, ty = 0, pvx = 0, p = 0, held = null, bursts = 0, wet = false;
    try { cans = new SY.Cans($('.bx-c')); cans.on = true; cans.cam && (cans.tx = 0); } catch (e) { cans = null; }
    /* one line on a computer, two on a phone */
    const shout = (a, b) => { const [x, y] = $$('.bx-t i'), m = MOB(); x.textContent = m ? a : `${a} ${b}`; y.textContent = b; y.parentElement.hidden = !m; fill(x); m && fill(y); };
    const measure = () => { W = sec.clientWidth; H = sec.clientHeight; const bw = back.offsetWidth, bh = back.offsetHeight; L = (W - bw) / 2 + 10; R = (W + bw) / 2 - 10; F = back.offsetTop + bh - $('.bx-l').offsetHeight * 0.45; const base = Math.min(bh * 0.66, bw * 0.46); hc = base * Math.min(1, Math.sqrt((MOB() ? 5 : 7) / Math.max(1, list.length))); r = (hc / 4.26) * 1.02; };
    const proto = {};
    const drop = (i, k) => {
      const key = i.id + '|' + (i.label || ''), y = -hc * (0.6 + k * 1.15), x = L + r + Math.random() * (R - L - 2 * r) + ox, a = (Math.random() - 0.5) * 1.2, d = hc / 2 - r;
      const it = { key, id: i.id, label: i.label, ax: x + Math.sin(a) * d, ay: y - Math.cos(a) * d, bx: x - Math.sin(a) * d, by: y + Math.cos(a) * d, hit: 0 }; it.pax = it.ax; it.pay = it.ay; it.pbx = it.bx; it.pby = it.by;
      if (cans) { it.c = cans.add(face(i), { ry: (Math.random() - 0.5) * 0.5, j: 0.3 }, proto[key]); proto[key] = proto[key] || it.c; }
      list.push(it);
    };
    const gone = (it) => { list.splice(list.indexOf(it), 1); if (!cans || !it.c) return; const st = it.c.st; const end = () => { cans.scene.remove(it.c.g); cans.items.splice(cans.items.indexOf(it.c), 1); }; RM ? end() : G.to(st, { y: -1.2, rz: st.rz + 2, duration: 0.5, ease: 'power2.in', onComplete: end }); };
    const sync = () => {
      const want = []; SY.box().forEach((i) => { for (let k = 0; k < i.n; k++) want.push(i); }); const cut = want.slice(-MAX), left = [...list]; let fresh = 0;
      cut.forEach((i) => { const k = left.findIndex((x) => x.key === i.id + '|' + (i.label || '')); if (k >= 0) left.splice(k, 1); else i._ = 1; });
      left.forEach(gone); const need = {}; cut.forEach((i) => { const k = i.id + '|' + (i.label || ''); (need[k] = need[k] || { i, n: 0 }).n++; });
      Object.entries(need).forEach(([k, v]) => { for (let h = list.filter((x) => x.key === k).length; h < v.n; h++) drop(v.i, fresh++); });
      measure(); const n = want.length; say(!n ? 'empty. he checked twice.' : n > MAX ? `${n} cans. ${n - MAX} of them are hiding at the bottom.` : n === 1 ? 'one can. it thinks it\'s alone.' : `${n} cans. they were fine until you got here.`);
    };
    const say = (t) => (out.textContent = t);
    const step = (dx, dy) => {
      const g = 2600 / 14400, d = hc - 2 * r;
      for (const c of list) { for (const k of ['a', 'b']) { const x = c[k + 'x'], y = c[k + 'y'], vx = Math.max(-40, Math.min(40, x - c['p' + k + 'x'])), vy = Math.max(-40, Math.min(40, y - c['p' + k + 'y'])); c['p' + k + 'x'] = x; c['p' + k + 'y'] = y; c[k + 'x'] = x + vx * 0.992; c[k + 'y'] = y + vy * 0.992 + g; } }
      for (let q = 0; q < 5; q++) {
        for (const c of list) { const x = c.bx - c.ax, y = c.by - c.ay, l = Math.hypot(x, y) || 1, s = ((l - d) / l) * 0.5; c.ax += x * s; c.ay += y * s; c.bx -= x * s; c.by -= y * s; }
        for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
          const a = list[i], b = list[j]; if (Math.abs((a.ax + a.bx - b.ax - b.bx) / 2) > hc || Math.abs((a.ay + a.by - b.ay - b.by) / 2) > hc) continue;
          for (const u of [0, 0.5, 1]) for (const v of [0, 0.5, 1]) {
            const x = b.ax + (b.bx - b.ax) * v - a.ax - (a.bx - a.ax) * u, y = b.ay + (b.by - b.ay) * v - a.ay - (a.by - a.ay) * u, l = Math.hypot(x, y) || 1; if (l >= 2 * r) continue;
            const m = ((2 * r - l) / l) * 0.5, wu = 1 / ((1 - u) ** 2 + u * u), wv = 1 / ((1 - v) ** 2 + v * v), s = 0.5;
            a.ax -= x * m * (1 - u) * wu * s; a.ay -= y * m * (1 - u) * wu * s; a.bx -= x * m * u * wu * s; a.by -= y * m * u * wu * s; b.ax += x * m * (1 - v) * wv * s; b.ay += y * m * (1 - v) * wv * s; b.bx += x * m * v * wv * s; b.by += y * m * v * wv * s;
          }
        }
        for (const c of list) for (const k of ['a', 'b']) {
          const X = k + 'x', Y = k + 'y', PX = 'p' + X, PY = 'p' + Y, lo = L + ox + r, hi = R + ox - r, fl = F + oy - r;
          if (c[X] < lo) c[X] = lo; else if (c[X] > hi) c[X] = hi;
          if (c[Y] > fl) { const v = c[Y] - c[PY]; if (v > 9 && c.hit < 1) { c.hit = 30; thud(210 + Math.random() * 120, 0.07, Math.min(0.25, v * 0.012)); } c[Y] = fl; c[PY] = fl + Math.min(6, Math.max(0, v) * 0.22) + (dy < 0 ? -dy * 0.5 : 0); c[PX] = c[X] - ((c[X] - c[PX]) * 0.86 + dx * 0.14); }
        }
      }
    };
    const draw = () => list.forEach((c) => { c.hit--; if (!c.c) return; const st = c.c.st; st.x = ((c.ax + c.bx) / 2 - W / 2) / W; st.y = ((c.ay + c.by) / 2 - H / 2) / H; st.rz = Math.atan2(c.bx - c.ax, c.by - c.ay); st.s = hc / H; st.j = 0.3 + (p / 100) * 5; });
    /* the spray */
    const zc = $('.bx-z'), z = zc.getContext('2d'); let drops = [];
    const burst = () => {
      p = 0; bursts++; wet = true; sec.classList.add('is-wet'); fizz(); say(['it was going to happen.', 'we said it in very big letters.', 'he\'s under the desk again.', 'there\'s some on the ceiling.'][Math.min(3, bursts - 1)]);
      shout('we', 'told you');
      setTimeout(() => { shout('don\'t', 'shake it'); wet = false; sec.classList.remove('is-wet'); }, 2600);
      list.forEach((c) => { c.pay += 16 + Math.random() * 14; c.pby += 16 + Math.random() * 14; c.pax += (Math.random() - 0.5) * 16; });
      if (RM) return; zc.width = W; zc.height = H; const cols = ['#ff2e9a', '#5a1fff', '#fff6fd', '#b65cff'];
      for (let i = 0; i < 420; i++) { const a = -1.57 + (Math.random() - 0.5) * 1.5, v = 700 + Math.random() * 1500; drops.push({ x: W / 2 + ox + (Math.random() - 0.5) * (R - L) * 0.7, y: F - (MOB() ? H * 0.3 : H * 0.36), vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 4 + Math.random() ** 3 * (MOB() ? 22 : 46), c: cols[i % 4], d: Math.random() * 0.5 }); }
    };
    const spray = (dt) => { if (!drops.length) return; z.clearRect(0, 0, W, H); drops = drops.filter((q) => q.y < H + 60); drops.forEach((q) => { if ((q.d -= dt) > 0) return; q.vy += 2400 * dt; q.x += q.vx * dt; q.y += q.vy * dt; const s = Math.min(2.4, 1 + Math.hypot(q.vx, q.vy) / 1400); z.save(); z.translate(q.x, q.y); z.rotate(Math.atan2(q.vy, q.vx)); z.scale(s, 1 / Math.sqrt(s)); z.fillStyle = q.c; z.beginPath(); z.arc(0, 0, q.r, 0, 6.3); z.fill(); z.restore(); }); if (!drops.length) z.clearRect(0, 0, W, H); };
    let acc = 0, shown = -1;
    G.ticker.add((t, ms) => {
      if (!on || !W) return; const dt = Math.min(0.04, ms / 1000); acc += dt;
      const nx = ox + (tx - ox) * 0.34, ny = oy + (ty - oy) * 0.34, vx = nx - ox, dv = Math.abs(vx - pvx); pvx = vx; const n = Math.min(5, Math.floor(acc * 120)); acc -= n / 120; const sx = (nx - ox) / (n || 1), sy = (ny - oy) / (n || 1);
      if (n) { for (let i = 0; i < n; i++) { ox += sx; oy += sy; step(sx, sy); } } else pvx = 0;
      if (!wet && list.length) p = Math.max(0, p + (dv > 2 ? Math.min(3.4, (dv / W) * 230) : 0) - dt * 7); sec.style.setProperty('--x', ox.toFixed(1) + 'px'); sec.style.setProperty('--y', oy.toFixed(1) + 'px');
      const s = Math.round(p); if (s !== shown) { shown = s; num.textContent = s + '%'; sec.classList.toggle('is-hot', s > 55); if (s === 40 && held) say('stop.'); if (s === 70 && held) say('no, really. stop.'); } if (p >= 100) burst();
      draw(); cans && cans.draw(t); spray(dt);
    });
    grip.addEventListener('pointerdown', (e) => { held = { x: e.clientX - tx, y: e.clientY - ty, m: 0, sx: e.clientX, sy: e.clientY }; grip.setPointerCapture(e.pointerId); });
    grip.addEventListener('pointermove', (e) => { if (!held) return; held.m = Math.max(held.m, Math.hypot(e.clientX - held.sx, e.clientY - held.sy)); const m = W * 0.3; tx = Math.max(-m, Math.min(m, e.clientX - held.x)); ty = Math.max(-H * 0.2, Math.min(H * 0.04, e.clientY - held.y)); });
    const up = (e) => {
      if (!held) return; const tap = held.m < 7 && e.type === 'pointerup'; held = null; tx = ty = 0; if (!tap) return;
      const b = sec.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best, bd = hc * 0.5; list.forEach((c) => { const d = Math.hypot((c.ax + c.bx) / 2 - x, (c.ay + c.by) / 2 - y); if (d < bd) { bd = d; best = c; } }); if (best) { take(best.id, best.label); say('it\'s out. it looks relieved.'); }
    };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => grip.addEventListener(n, up));
    $('.bx-p button').addEventListener('click', () => { if (!list.length) { say('you\'re shaking an empty box.'); } if (RM) { burst(); return; } const o = { v: 0 }; G.to(o, { v: 1, duration: 2.6, ease: 'none', onUpdate: () => { tx = Math.sin(o.v * 62) * W * 0.075; }, onComplete: () => (tx = 0) }); });
    $('.bx-a div').innerHTML = fears.map((f) => `<button type="button" data-id="${f.id}" data-cur="drop it" aria-label="drop in ${f.name || f.id}, ${won(SY.price)}"><img src="${(window.SY_LOGOS || {})[f.id] || `img/CANS/${f.id}.png`}" alt=""></button>`).join('');
    $$('.bx-a button').forEach((b) => b.addEventListener('click', () => more(b.dataset.id)));
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (on = s.isActive) });
    const fit = () => { wet ? shout('we', 'told you') : shout('don\'t', 'shake it'); measure(); }; let iw = innerWidth; addEventListener('resize', () => { if (iw !== innerWidth || !MOB()) { iw = innerWidth; fit(); } });
    measure(); document.fonts.load('900 100px "Sofia Sans Extra Condensed"', 'A').then(fit, fit);
    Promise.allSettled(['900 100px Anybody', '900 100px "Sofia Sans Extra Condensed"', '800 40px "Sofia Sans Extra Condensed"', '700 40px "Sofia Sans Extra Condensed"'].map((f) => document.fonts.load(f, 'SCAREDY'))).then(() => Object.values(proto).forEach((i) => i.print()));
    return { sync };
  })();

  /* ═══════════ 2 · the receipt ═══════════ */
  const HOW = { run: ['you\'ll hear a bell, then feet. the rider is scared too.', 'leaving it and running'], knock: ['one knock. nobody at this table is going to get up.', 'knocking softly'], plant: ['under the station roof. she\'ll act like she doesn\'t know you.', 'hiding it'] };
  let how = store.get('how', 'run'); if (!HOW[how]) how = 'run';
  function bill() {
    const b = SY.box(), ul = $('.rc-i'), n = count(), sets = Math.min(...fears.map((f) => (b.find((i) => i.id === f.id) || { n: 0 }).n)), act = document.activeElement, was = act && ul.contains(act) ? [act.dataset.k, act.dataset.d] : null;
    ul.textContent = '';
    b.forEach((i) => {
      const li = document.createElement('li'), q = document.createElement('span'), s = document.createElement('strong'), v = document.createElement('span'), c = document.createElement('b'), name = face(i).name || i.id; q.className = 'rc-q'; c.textContent = i.n; s.textContent = name; v.textContent = won(i.n * SY.price);
      const bt = (t, d, f) => { const e = document.createElement('button'); e.type = 'button'; e.textContent = t; e.dataset.k = i.id + '|' + (i.label || ''); e.dataset.d = d; e.setAttribute('aria-label', `${d} ${name}`); e.addEventListener('click', f); return e; };
      q.append(bt('−', 'one less', () => take(i.id, i.label)), c, bt('+', 'one more', () => more(i.id, i.label))); li.append(q, s, v); ul.append(li);
    });
    if (was) { const e = $$('button', ul).find((x) => x.dataset.k === was[0] && x.dataset.d === was[1]); e && e.focus({ preventScroll: true }); }
    if (!n) { const li = document.createElement('li'), s = document.createElement('strong'), v = document.createElement('span'); s.textContent = 'nothing. you looked, though'; v.textContent = won(0); li.append(document.createElement('span'), s, v); ul.append(li); }
    const rows = [[HOW[how][1], won(0)]]; if (sets) rows.unshift([sets > 1 ? `all four fears, ${sets} times` : 'all four fears together', won(-sets * 2000)]); if (n) rows.push(['changing your mind twice', won(0)]);
    $('.rc-d').innerHTML = rows.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join(''); $('.rc-t b').textContent = won(n * SY.price - sets * 2000);
    const mg = b.reduce((t, i) => t + i.n * face(i).mg, 0); $('.rc-e').textContent = !n ? 'he kept the receipt anyway' : mg > 400 ? `${mg} mg of caffeine. please share.` : `${mg} mg of caffeine, 0 g of courage`;
  }
  if (!RM) G.fromTo('.rc-p', { yPercent: -101 }, { yPercent: 0, duration: 2.4, ease: 'steps(26)', scrollTrigger: { trigger: '.rc', start: 'top 45%', once: true } });

  /* ═══════════ 3 · how it arrives ═══════════ */
  (() => { const set = (v) => { how = v; store.set('how', v); $$('.dl-p').forEach((p) => p.classList.toggle('is-on', p.dataset.how === v)); $('.dl-n').textContent = HOW[v][0]; bill(); }; $$('.dl input').forEach((i) => { i.checked = i.value === how; i.addEventListener('change', () => set(i.value)); }); set(how); })();

  /* ═══════════ 4 · send. you have to hold it ═══════════ */
  (() => {
    const sec = $('.sd'), b = $('.sd-b'), out = $('.sd-n'), done = $('.sd-d'), T = 3400; let p = 0, held = false, sent = false, beat = 0, tries = 0, on = false, said = '';
    const fit = () => { $$('.sd-w i, .sd-x i').forEach((i) => fill(i, 4)); }; document.fonts.load('900 100px "Sofia Sans Extra Condensed"', 'SEND').then(fit, fit); addEventListener('resize', fit);
    const tell = (t) => { if (t !== said) { said = t; out.textContent = t; } };
    const down = () => { if (sent || held) return; if (!count()) { tell('there\'s nothing in the box. brave, though.'); return; } held = true; beat = 0; sec.classList.add('is-held'); };
    const up = () => { if (!held) return; held = false; sec.classList.remove('is-held'); if (sent) return; tries++; tell(['that\'s okay. it\'s still here.', 'almost. he\'s proud of you, from under the desk.', 'it\'s only a button. it\'s more scared of you.'][Math.min(2, tries - 1)]); };
    b.addEventListener('pointerdown', (e) => { if (e.button) return; down(); }); ['pointerup', 'pointercancel', 'blur'].forEach((n) => addEventListener(n, up)); b.addEventListener('pointerleave', up); b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down(); } else if (e.key === ' ' || e.key === 'Enter') e.preventDefault(); }); b.addEventListener('keyup', up);
    const finish = () => {
      sent = true; held = false; sec.classList.remove('is-held'); const n = count(); $('.sd-o').textContent = `${n} ${n === 1 ? 'can' : 'cans'}, ${$('.rc-t b').textContent}, ${HOW[how][1]}`;
      done.hidden = false; fit(); b.hidden = out.hidden = true; b.blur(); SY.roar(); thud(70, 0.8, 0.9); store.set('box', []); $$('.js-box').forEach((e) => (e.textContent = 0)); room.sync();
      if (!RM) G.from('.sd-d .slot', { yPercent: 105, duration: 0.8, delay: 1.9, ease: 'back.out(1.4)' });
    };
    G.ticker.add((t, ms) => {
      if (!on || sent) return; const q = p; p = Math.max(0, Math.min(1, p + (held ? ms / T : (-ms / T) * 2.4))); if (p !== q) sec.style.setProperty('--p', p.toFixed(4)); if (!held) return;
      beat -= ms; if (beat <= 0) { beat = 620 - p * 430; thud(62, 0.14, 0.7); setTimeout(() => thud(52, 0.12, 0.45), 110); }
      tell(p < 0.22 ? 'okay. it\'s happening.' : p < 0.45 ? 'is it cold in here?' : p < 0.68 ? 'you could still let go.' : p < 0.88 ? 'don\'t read it again.' : 'now now now now'); if (p >= 1) finish();
    });
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (on = s.isActive) });
  })();
  room.sync();
  addEventListener('load', () => ScrollTrigger.refresh());
})();
