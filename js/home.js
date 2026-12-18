/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — home
   the roar, the show, the fur, the posters, your own can
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, FINE, store, fears } = window.SY, SY = window.SY, G = window.gsap;
  const MOB = () => innerWidth <= 820;

  /* ═══════════ hero rows: the name, over and over. letters near the pointer make themselves small ═══════════ */
  const rows = $('.rows'), pat = [[108, 72, 126, 78, 112, 70, 124], [76, 120, 82, 124, 74, 116, 90], [124, 84, 108, 70, 120, 92, 78]];
  let grid = [];
  const buildRows = () => {
    const w = innerWidth, h = innerHeight, n = Math.max(4, Math.min(13, Math.round(h / (w * 0.125)))), fs = (h / n) * 1.28;
    rows.innerHTML = ''; grid = [];
    for (let r = 0; r < n; r++) {
      const p = pat[r % 3], el = document.createElement('div'); el.className = 'row'; el.style.fontSize = fs + 'px';
      const ls = [...'SCAREDY'].map((c, i) => { const s = document.createElement('span'); s.textContent = c; s.style.fontStretch = p[i] + '%'; el.append(s); return { s, w: p[i], cur: p[i], sh: 0 }; });
      rows.append(el);
      /* widths are tuned until the row fills the screen exactly */
      let k = 1; for (let i = 0; i < 5; i++) { const tot = ls.reduce((a, l) => a + l.s.offsetWidth, 0); k *= (w * 1.0) / tot; ls.forEach((l, j) => { l.w = Math.max(50, Math.min(150, p[j] * k)); l.s.style.fontStretch = l.w + '%'; }); }
      const tot = ls.reduce((a, l) => a + l.s.offsetWidth, 0); if (tot > w * 1.03) el.style.fontSize = (fs * w) / tot + 'px';
      ls.forEach((l) => (l.cur = l.w)); grid.push({ el, ls, live: false });
    }
  };
  let px = -1e4, py = -1e4, heroOn = true;
  if (FINE) addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; }, { passive: true });
  const flinch = () => {
    if (!heroOn || RM) return;
    const rh = innerHeight / grid.length;
    grid.forEach((g, r) => {
      const dy = Math.abs(py - (r + 0.5) * rh), near = dy < rh * 0.95; if (!near && !g.live) return; let moving = false;
      g.ls.forEach((l, i) => {
        const cx = ((i + 0.5) / 7) * innerWidth, d = Math.hypot((px - cx) / (innerWidth / 7), dy / rh), f = near ? Math.max(0, 1 - d / 1.25) : 0;
        const tw = l.w + (50 - l.w) * f + (near && f === 0 ? 12 : 0);
        l.cur += (Math.min(150, tw) - l.cur) * 0.2; l.sh += (f - l.sh) * 0.2;
        if (Math.abs(tw - l.cur) > 0.3 || l.sh > 0.01) moving = true;
        l.s.style.fontStretch = l.cur.toFixed(1) + '%';
        l.s.style.transform = l.sh > 0.01 ? `scaleY(${(1 - l.sh * 0.42).toFixed(3)}) rotate(${(l.sh * Math.sin(performance.now() / 22 + i) * 3).toFixed(2)}deg)` : '';
      });
      g.live = near || moving;
    });
  };

  /* ═══════════ the fears get written into the stage ═══════════ */
  const won = (n) => '₩' + n.toLocaleString('en-US');
  $('.fbgs').innerHTML = fears.map((f) => `<div class="fbg fbg--${f.id}" style="background:${f.bg};color:${f.word}">${f.rows.map((r) => `<p><span>${r}</span></p>`).join('')}</div>`).join('') + '<div class="fbg fbg--line"></div>';
  $('.ffgs').innerHTML = fears.map((f) => `<article class="ffg"><div class="ffg-a"><p class="ffg-ko" lang="ko">${f.ko}</p><p><span class="sr">${f.name || f.id}. </span>${f.say}</p></div><div class="ffg-b"><dl><dt>caffeine</dt><dd class="mg">${f.mg} mg</dd><dt>tastes like</dt><dd>${f.taste}</dd><dt class="when">best at</dt><dd class="when">${f.when}</dd></dl><button class="btn" type="button" data-id="${f.id}" data-cur="tsk">take one · ${won(SY.price)}</button></div></article>`).join('');
  const bgs = $$('.fbg'), fgs = $$('.ffg');
  $$('.ffg .btn').forEach((b) => b.addEventListener('click', () => { SY.add(b.dataset.id); b.textContent = 'good. now breathe'; setTimeout(() => (b.textContent = 'take one · ' + won(SY.price)), 1600); const i = fears.findIndex((f) => f.id === b.dataset.id); if (cans && !RM) G.fromTo(cans.items[i].st, { j: 9 }, { j: 0.5, duration: 1 }); }));
  $('.js-all').addEventListener('click', () => fears.forEach((f) => SY.add(f.id)));
  const fitWords = () => $$('.fbg p').forEach((p) => {
    const s = p.firstElementChild, h = p.clientHeight, w = innerWidth * 1.01; s.style.transform = ''; s.style.fontSize = '200px';
    const size = (200 * w) / s.offsetWidth; s.style.fontSize = size + 'px'; s.style.transform = `scaleY(${(Math.min(2.6, h / (size * 0.7))).toFixed(3)}) translateY(-1%)`;
  });

  /* claws: the next colour tears in from the right */
  const claw = (el, p) => {
    if (p <= 0) { el.style.clipPath = 'polygon(0 0,0 0,0 0)'; return; } if (p >= 1) { el.style.clipPath = 'none'; return; }
    const n = 5, pts = ['101% -1%'], e = p * 175;
    for (let i = 0; i < n; i++) { const y = (i / n) * 100; pts.push(`${(100 - (e - 75)).toFixed(1)}% ${y - 1}%`, `${(100 - e + [0, 14, -8, 10, 4][i]).toFixed(1)}% ${(y + 15).toFixed(1)}%`); }
    pts.push(`${(175 - e).toFixed(1)}% 101%`, '101% 101%'); el.style.clipPath = `polygon(${pts.join(',')})`;
  };

  /* ═══════════ the show ═══════════ */
  let cans = null, yours = null, ycan = null;
  const show = $('.show');
  const buildShow = () => {
    try {
      cans = new SY.Cans($('.cans'));
      const m = MOB();
      fears.forEach((f, i) => cans.add(f, i ? { x: 1.3, s: 0.8, j: 0.5 } : { x: 0, y: 0.02, s: m ? 0.6 : 0.88, rz: -0.14, rx: 0.12, ry: -0.18, j: 0.5 }));
      cans.on = true;
    } catch (e) { cans = null; $('.cans').remove(); }
    const c = cans ? cans.items.map((i) => i.st) : fears.map(() => ({})), m = MOB(), S = m ? 0.44 : 0.82, Y = m ? -0.1 : 0;
    const tl = G.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: show, start: 'top top', end: 'bottom bottom', scrub: 0.5, onUpdate: (s) => { heroOn = s.progress < 0.13; } } });
    grid.forEach((g, i) => tl.fromTo(g.el, { xPercent: 0 }, { xPercent: i % 2 ? 106 : -106, duration: 0.7, ease: 'power2.in' }, i * 0.05));
    tl.to('.hero-fg', { autoAlpha: 0, duration: 0.25 }, 0.05);
    tl.to(c[0], { ry: Math.PI * 2, rz: 0, rx: 0.04, s: m ? 0.34 : 0.84, y: m ? -0.01 : 0.01, duration: 1.15, ease: 'power1.inOut' }, 0);
    tl.fromTo('.label', { '--u': 0 }, { '--u': 1, duration: 0.6, ease: 'power2.inOut' }, 0.75);
    tl.to('.label', { '--u': 0, duration: 0.5, ease: 'power2.inOut' }, 2.2);

    const T0 = 2.5, STEP = 1.35, D = 0.6, wipe = (i, t) => { const o = { p: 0 }; tl.to(o, { p: 1, duration: D, ease: 'power1.inOut', onUpdate: () => claw(bgs[i], o.p) }, t); claw(bgs[i], 0); };
    const live = (i, on) => bgs[i].classList.toggle('is-live', on);
    fears.forEach((f, i) => {
      const t = T0 + i * STEP;
      wipe(i, t);
      if (i) tl.fromTo(c[i], { x: 0.85, y: 0.12, rz: 0.7, ry: -4, rx: 0.05, s: S }, { x: 0, y: Y, rz: 0.09 * (i % 2 ? 1 : -1), ry: 0, duration: D, ease: 'power2.out', immediateRender: false }, t);
      else tl.to(c[0], { s: S, y: Y, rz: -0.09, ry: Math.PI * 4, duration: D }, t);
      tl.fromTo(fgs[i], { autoAlpha: 0, yPercent: 8 }, { autoAlpha: 1, yPercent: 0, duration: 0.18 }, t + D - 0.1);
      tl.to(c[i], { ry: `+=${0.5}`, duration: STEP - D }, t + D);
      tl.to(fgs[i], { autoAlpha: 0, duration: 0.12 }, t + STEP);
      tl.to(c[i], { x: -0.85, y: 0.1, rz: -0.8, ry: '+=3', duration: D * 0.8, ease: 'power2.in' }, t + STEP);
      tl.to({}, { duration: 0.01, onStart: () => live(i, true), onReverseComplete: () => live(i, false) }, t + 0.1);
    });
    const L = T0 + STEP * 4; wipe(4, L);
    const xs = m ? [-0.27, -0.09, 0.09, 0.27] : [-0.255, -0.085, 0.085, 0.255], ls = m ? 0.22 : 0.56;
    c.forEach((s, i) => tl.fromTo(s, { x: xs[i] * 1.2, y: 1.2, rz: (i - 1.5) * 0.3, ry: -5, s: ls }, { x: xs[i], y: 0.07, rz: (i - 1.5) * 0.035, ry: 0, j: 1.6, duration: 0.7, ease: 'back.out(1.2)', immediateRender: false }, L + 0.5 + i * 0.07));
    tl.fromTo('.line-fg', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, L + 0.6);
    tl.to({}, { duration: 0.7 });
  };

  /* ═══════════ side effects: the words back off, the photo opens between them ═══════════ */
  const fx = () => $$('.fx-l li').forEach((li) => {
    const [a, b] = $$(':scope > span', li);
    /* each line is as big as it can be: words + a 24vw photo = the whole screen */
    if (!MOB()) { const em = (a.offsetWidth + b.offsetWidth) / parseFloat(getComputedStyle(li).fontSize); li.style.fontSize = Math.min(16, 69 / em).toFixed(2) + 'vw'; }
    if (RM) { li.style.setProperty('--w', 1); return; }
    G.timeline({ scrollTrigger: { trigger: li, start: 'top 96%', end: 'top 46%', scrub: 0.4 } })
      .fromTo(a, { xPercent: -130 }, { xPercent: 0, ease: 'steps(7)', duration: 1 }, 0).fromTo(b, { xPercent: 130 }, { xPercent: 0, ease: 'steps(7)', duration: 1 }, 0)
      .fromTo(li, { '--w': 0 }, { '--w': 1, ease: 'back.out(1.6)', duration: 0.7 }, 0.75);
  });

  /* ═══════════ fur: hundreds of small stripes. they stand up where you touch, all of them when you say boo ═══════════ */
  const fur = () => {
    const sec = $('.tg'), cv = $('.tg-fur'), c = cv.getContext('2d'); let hs = [], w, h, on = false, mx = -1e4, my = -1e4; const all = { v: 0 };
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 1.5); w = sec.clientWidth; h = sec.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); hs = [];
      const g = Math.max(34, Math.sqrt((w * h) / 1100)); let r = 0;
      for (let y = 0; y < h + g; y += g * 0.72, r++) for (let x = (r % 2) * g * 0.5; x < w + g; x += g) {
        const a = 0.35 * Math.sin(x / 210) + 0.3 * Math.cos(y / 160) + (x < w / 2 ? 0.5 : Math.PI - 0.5);
        hs.push({ x, y, a, l: g * (0.62 + 0.3 * Math.abs(Math.sin(x * 1.7 + y))), k: 0 });
      }
      paint(0);
    };
    const paint = (t) => {
      c.clearRect(0, 0, w, h);
      hs.forEach((q) => {
        const dx = q.x - mx, dy = q.y - my, d = Math.hypot(dx, dy), f = Math.max(all.v, Math.max(0, 1 - d / 230)); q.k += (f - q.k) * 0.14;
        const up = -Math.PI / 2 + Math.sin(q.x) * 0.25, a = q.a + (up - q.a) * q.k + (q.k > 0.05 ? Math.sin(t * 40 + q.x) * 0.1 * q.k : 0), l = q.l * (1 + q.k * 1.1), ex = q.x + Math.cos(a) * l, ey = q.y + Math.sin(a) * l, nx = -Math.sin(a) * l * 0.13, ny = Math.cos(a) * l * 0.13;
        c.fillStyle = q.k > 0.5 ? '#ff2e9a' : q.k > 0.2 ? '#8a2bff' : '#4311d6';
        c.beginPath(); c.moveTo(q.x - nx, q.y - ny); c.quadraticCurveTo((q.x + ex) / 2 - nx * 1.6, (q.y + ey) / 2 - ny * 1.6, ex, ey); c.quadraticCurveTo((q.x + ex) / 2 + nx * 1.6, (q.y + ey) / 2 + ny * 1.6, q.x + nx, q.y + ny); c.fill();
      });
    };
    size(); addEventListener('resize', size);
    sec.addEventListener('pointermove', (e) => { const r = sec.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
    sec.addEventListener('pointerleave', () => { mx = my = -1e4; });
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (on = s.isActive) });
    if (!RM) G.ticker.add((t) => on && paint(t));

    const who = $('.tg-who .slot'), roar = $('.tg-roar'), out = $('.js-boo'); let busy = false, n = store.get('boos', 0);
    const lines = ['he said that was the wind.', 'he is fine. he lives down there now.', 'he\'s calling his magpie.', 'he was going to do that anyway.', 'please. he has a can to sell.'];
    if (n) out.textContent = `you again. that's ${n} so far.`;
    if (!RM) G.fromTo('.tg-who', { yPercent: 85 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 60%', end: 'top 5%', scrub: 0.5 } });
    $('.boo').addEventListener('click', () => {
      if (busy) return; busy = true; store.set('boos', ++n); out.textContent = '어…!';
      if (RM) { out.textContent = lines[n % lines.length]; busy = false; return; }
      G.timeline({ onComplete: () => (busy = false) })
        .to(all, { v: 1, duration: 0.12 }, 0)
        .to(who, { yPercent: -7, scaleY: 1.12, transformOrigin: '50% 100%', duration: 0.1 }, 0).to(who, { yPercent: 86, scaleY: 1, duration: 0.2, ease: 'power3.in' }, 0.16)
        .set(roar, { visibility: 'visible' }, 0.14).fromTo(roar, { scale: 0.3 }, { scale: 1.15, duration: 0.14, ease: 'power4.out' }, 0.14)
        .to(roar, { x: 18, duration: 0.04, yoyo: true, repeat: 13 }, 0.28)
        .to(roar, { scale: 0.03, duration: 0.35, ease: 'power3.in' }, 0.9).set(roar, { visibility: 'hidden' })
        .to(all, { v: 0, duration: 1.1 }, 1.2).call(() => (out.textContent = lines[n % lines.length]), null, 1.3)
        .to(who, { yPercent: 62, duration: 0.6 }, 1.9).to(who, { yPercent: 62, duration: 0.6 }).to(who, { yPercent: 0, duration: 1, ease: 'elastic.out(1,.7)' });
    });
  };

  /* ═══════════ posters: slapped on, and you can move them ═══════════ */
  const wall = () => {
    let z = 10;
    $$('.po').forEach((p, i) => {
      const r0 = parseFloat(getComputedStyle(p).getPropertyValue('--r')) || 0;
      if (!RM) G.from(p, { scale: 1.5, autoAlpha: 0, rotation: (i % 2 ? 1 : -1) * 16, duration: 0.38, ease: 'power4.in', delay: (i % 3) * 0.12, scrollTrigger: { trigger: p, start: 'top 88%', once: true } });
      if (!FINE) return;
      let s = null;
      p.addEventListener('pointerdown', (e) => { e.preventDefault(); p.setPointerCapture(e.pointerId); p.style.zIndex = ++z; s = { x: e.clientX - (+G.getProperty(p, 'x')), y: e.clientY - (+G.getProperty(p, 'y')), l: e.clientX }; G.to(p, { scale: 1.05, duration: 0.2 }); });
      p.addEventListener('pointermove', (e) => { if (!s) return; G.set(p, { x: e.clientX - s.x, y: e.clientY - s.y }); G.to(p, { rotation: r0 + Math.max(-14, Math.min(14, (e.clientX - s.l) * 1.2)), duration: 0.3 }); s.l = e.clientX; });
      const up = () => { if (!s) return; s = null; G.to(p, { scale: 1, rotation: r0, duration: 0.5, ease: 'back.out(3)' }); };
      p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up);
    });
  };

  /* ═══════════ your own fear, printed while you type ═══════════ */
  const own = () => {
    const inp = $('#fear'), out = $('.yr-o'), box = $('.yr-can');
    const f = (t) => ({ logo: 'monday', name: t || 'small talk', taste: 'tastes like you', mg: 160, can: ['#5a1fff', '#6f2bff', '#b65cff', '#ff6408'], pop: '#d7ff1e' });
    const cv = document.createElement('canvas'); box.append(cv);
    try { yours = new SY.Cans(cv); ycan = yours.add(f(store.get('fear', '')), { x: 0, s: MOB() ? 0.8 : 0.78, rz: 0.1, rx: 0.06, j: 0.5 }); } catch (e) { cv.remove(); }
    inp.value = store.get('fear', '');
    let tm; const set = () => { store.set('fear', inp.value.trim()); clearTimeout(tm); tm = setTimeout(() => ycan && ycan.print(f(inp.value.trim())), 60); if (ycan && !RM) G.fromTo(ycan.st, { j: 7 }, { j: 0.5, duration: 0.7, overwrite: true }); };
    inp.addEventListener('input', set);
    $$('.chip').forEach((c) => c.addEventListener('click', () => { inp.value = c.textContent; set(); spin(); }));
    const spin = () => ycan && !RM && G.to(ycan.st, { ry: '+=' + Math.PI * 2, duration: 1.1, ease: 'power3.out', overwrite: 'auto' });
    $('.yr-f').addEventListener('submit', (e) => { e.preventDefault(); const t = inp.value.trim(); if (!t) { out.textContent = 'you have to say it first. that\'s how it works.'; inp.focus(); return; } SY.add('yours', t); spin(); out.textContent = `"${t}" is in your box. it looks smaller in there, doesn't it.`; });
    ScrollTrigger.create({ trigger: '.yr', start: 'top bottom', end: 'bottom top', onToggle: (s) => yours && (yours.on = s.isActive) });
    if (ycan && !RM) G.fromTo(ycan.st, { y: 0.5, ry: -4 }, { y: 0, ry: 0, ease: 'none', scrollTrigger: { trigger: '.yr', start: 'top bottom', end: 'top top', scrub: 0.5 } });
  };

  /* ═══════════ the fridge light stutters on ═══════════ */
  const fridge = () => !RM && G.fromTo('.fr-dark', { opacity: 0.94 }, { keyframes: [{ opacity: 0.3, duration: 0.05 }, { opacity: 0.94, duration: 0.14 }, { opacity: 0.4, duration: 0.05 }, { opacity: 0.9, duration: 0.3 }, { opacity: 0.15, duration: 0.08 }, { opacity: 0.25, duration: 0.5 }], scrollTrigger: { trigger: '.fr', start: 'top 45%', toggleActions: 'play none none reset' } });

  /* ═══════════ start ═══════════ */
  const start = () => {
    buildRows(); fitWords(); buildShow(); fx(); fur(); wall(); own(); fridge();
    ScrollTrigger.create({ trigger: show, start: 'top top', end: 'bottom top', onToggle: (s) => cans && (cans.on = s.isActive || scrollY < 10) });
    G.ticker.add((t) => { flinch(); cans && cans.draw(t); yours && yours.draw(t); });
    let iw = innerWidth; addEventListener('resize', () => { if (innerWidth === iw) return; if ((iw <= 820) !== MOB()) { location.reload(); return; } iw = innerWidth; fitWords(); ScrollTrigger.refresh(); });

    const done = () => { document.body.classList.remove('is-loading'); SY.lenis && SY.lenis.start(); ScrollTrigger.refresh(); const to = location.hash && $(location.hash); document.body.scrollTop = 0; if (to) { if (SY.lenis) SY.lenis.resize(); scrollTo(0, to.getBoundingClientRect().top + scrollY); } };
    const ld = $('.ld');
    if (RM) { ld.remove(); done(); return; }
    const [a, b] = $$('.ld-roar span'), c0 = cans && cans.items[0].st;
    const tl = G.timeline();
    tl.fromTo([a, b], { scaleY: 0.1, scaleX: 0.6 }, { scaleY: 1.9, scaleX: 1.05, duration: 0.5, ease: 'power4.in', stagger: 0.12 }, 0.1)
      .to('.ld-roar', { x: 14, duration: 0.035, yoyo: true, repeat: 15 }, 0.75)
      .to('.ld-roar', { scale: 0, duration: 0.28, ease: 'back.in(2)' }, 1.35).to('.ld-eep', { opacity: 1, duration: 0.01 }, 1.75)
      .call(done, null, 2.35).to(ld, { yPercent: -101, duration: 0.55, ease: 'power4.inOut' }, 2.35).set(ld, { display: 'none' });
    grid.forEach((g, i) => tl.from(g.ls.map((l) => l.s), { yPercent: 115, duration: 0.5, ease: 'back.out(1.5)', stagger: 0.025, clearProps: 'transform' }, 2.55 + i * 0.05));
    tl.from('.hero-fg > p', { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'back.out(2)', stagger: 0.07 }, 3.1);
    if (c0) tl.from($('.cans'), { yPercent: 105, duration: 0.9, ease: 'back.out(1.1)' }, 2.6);
  };
  if (!G || !window.ScrollTrigger) { document.body.classList.remove('is-loading'); $('.ld').remove(); return; }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0); document.body.scrollTop = 0; SY.lenis && SY.lenis.stop();
  const fonts = ['900 100px Anybody', '900 100px "Sofia Sans Extra Condensed"', '800 40px "Sofia Sans Extra Condensed"', '700 40px "Sofia Sans Extra Condensed"'].map((f) => document.fonts.load(f, 'SCAREDY')).concat(document.fonts.load('100px "Black Han Sans"', '어흥'));
  Promise.race([Promise.allSettled(fonts), new Promise((r) => setTimeout(r, 3500))]).then(start);
})();
