/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — the tiger
   hide and seek, a closer look, the magpie, his day, the torch
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, FINE } = window.SY, SY = window.SY, G = window.gsap;
  const MOB = () => innerWidth <= 820;
  if (!G || !window.ScrollTrigger) return;

  /* ═══════════ 1 · nobody here ═══════════ */
  (() => {
    const sec = $('.hi'), t = $('.hi-t'), words = $$('.hi-w i'), out = $('.hi-n'); let n = 0, at = -1, busy = true, shown = false, since = 0;
    const fit = () => words.forEach((i) => {
      const box = i.parentElement, w = box.clientWidth * 0.985, h = box.clientHeight; i.style.transform = ''; i.style.fontSize = '200px';
      const fs = (200 * w) / i.offsetWidth; i.style.fontSize = fs + 'px'; i.style.transform = `scaleY(${(h / (fs * 0.7)).toFixed(3)}) translateY(-.5%)`;
    });
    const write = (a, b) => { words[0].textContent = a; words[1].textContent = b; fit(); };
    /* five places to hide: where his middle goes, how he's turned, which way is out */
    const holes = () => (MOB()
      ? [[0.5, 0.86, 0, 0, 1], [1, 0.42, -78, 1, 0], [0.42, 0.02, 176, 0, -1], [0, 0.55, 76, -1, 0], [0.62, 0.98, 8, 0, 1]]
      : [[0.72, 0.94, 0, 0, 1], [0.02, 0.52, 72, -1, 0], [0.34, 0.04, 178, 0, -1], [0.99, 0.4, -74, 1, 0], [0.25, 0.97, -8, 0, 1]]);
    const put = (k) => { const [x, y, r, dx, dy] = holes()[k], s = t.offsetWidth; return { x: x * innerWidth - s / 2, y: y * sec.clientHeight - s / 2, rotation: r, ox: dx * s * 0.75, oy: dy * s * 0.75 }; };
    const hide = (k) => { at = k; const p = put(k); G.set(t, { visibility: 'visible', x: p.x + p.ox, y: p.y + p.oy, rotation: p.rotation, scale: 1 }); G.to(t, { x: p.x, y: p.y, duration: RM ? 0 : 0.9, ease: 'steps(6)', delay: RM ? 0 : 0.35, onComplete: () => { busy = false; since = performance.now(); } }); };
    const lines = ['you\'ve seen him <b>1</b> time. he says you haven\'t.', 'you\'ve seen him <b>2</b> times. that was a cushion.', 'you\'ve seen him <b>3</b> times. a very stripy cushion.', 'you\'ve seen him <b>4</b> times. please stop.'];
    const found = () => {
      if (busy) return; busy = true;
      if (shown) { shown = false; n = 0; sec.classList.remove('is-out'); write('nobody', 'here'); out.innerHTML = 'that didn\'t happen.'; G.to(t, { y: sec.clientHeight * 1.2, duration: 0.3, ease: 'power3.in', onComplete: () => hide(0) }); return; }
      n++; const p = put(at);
      if (n < 5) { out.innerHTML = lines[n - 1]; G.timeline().to(t, { scale: 1.12, duration: 0.07 }).to(t, { x: p.x + p.ox * 1.3, y: p.y + p.oy * 1.3, duration: 0.2, ease: 'power3.in' }).call(() => hide((at + 1 + (n % 2)) % 5)); return; }
      /* fine. he comes out */
      shown = true; out.innerHTML = 'okay. five times. he\'ll sit here for a second.';
      G.to(t, { x: p.x + p.ox * 1.3, y: p.y + p.oy * 1.3, duration: 0.2, ease: 'power3.in', onComplete: () => {
        sec.classList.add('is-out'); write('okay', 'hi.'); const s = t.offsetWidth;
        G.fromTo(t, { x: innerWidth / 2 - s / 2, y: sec.clientHeight * 1.1, rotation: 0, scale: 1 }, { y: sec.clientHeight / 2 - s * 0.45, duration: RM ? 0 : 0.8, ease: 'back.out(1.4)', onComplete: () => (busy = false) });
      } });
    };
    t.addEventListener('click', () => { if (!FINE || shown || performance.now() - since > 250) found(); });
    if (FINE) sec.addEventListener('pointermove', (e) => { if (busy || shown) return; const r = t.getBoundingClientRect(); if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < r.width * 0.33 && performance.now() - since > 350) found(); });
    document.fonts.load('900 100px "Sofia Sans Extra Condensed"', 'NOBODY').then(fit, fit);
    let iw = innerWidth; addEventListener('resize', () => { if (iw === innerWidth) return; iw = innerWidth; fit(); if (shown) G.set(t, { x: innerWidth / 2 - t.offsetWidth / 2 }); else if (at >= 0) { const p = put(at); G.set(t, { x: p.x, y: p.y }); } });
    if (!RM) G.from('.hi-w > span', { yPercent: (i) => (i ? 110 : -110), duration: 0.6, ease: 'back.out(1.2)' });
    setTimeout(() => hide(0), RM ? 0 : 500);
    /* when you scroll away he follows with his eyes shut */
    if (!RM) G.to('.hi-w', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
  })();

  /* ═══════════ 2 · a closer look: a camera over the drawing. fx fy = the point of the drawing, tx ty = where it goes on screen ═══════════ */
  (() => {
    const s = $('.bd-s'), c = $('.bd-c'), li = $$('.bd li'); let on = -1, v = null, act = false;
    const stops = () => (MOB()
      ? [[0.5, 0.5, 0.5, 0.36, 1, '#5a1fff'], [0.5, 0.45, 0.5, 0.36, 2.1, '#ff2e9a'], [0.5, 0.7, 0.5, 0.36, 2.5, '#d7ff1e'], [0.2, 0.9, 0.5, 0.36, 2.3, '#b65cff'], [0.28, 0.12, 0.5, 0.36, 2, '#ff6408']]
      : [[0.5, 0.5, 0.66, 0.5, 1, '#5a1fff'], [0.5, 0.45, 0.62, 0.36, 2.5, '#ff2e9a'], [0.5, 0.7, 0.66, 0.42, 3, '#d7ff1e'], [0.2, 0.9, 0.68, 0.42, 2.7, '#b65cff'], [0.28, 0.14, 0.66, 0.42, 2.3, '#ff6408']]);
    const show = (k) => { if (k === on) return; on = k; s.style.backgroundColor = stops()[k][5]; li.forEach((l, i) => l.classList.toggle('is-on', i === k)); if (!RM) G.fromTo($('h2', li[k]), { scale: 1.5 }, { scale: 1, duration: 0.3, ease: 'back.out(2.5)' }); };
    const upd = (p) => {
      const st = stops(), q = p * (st.length - 1) * 1.04, i = Math.min(st.length - 2, Math.floor(q)), f = Math.max(0, Math.min(1, (q - i - 0.36) / 0.5)), e = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2;
      v = st[i].slice(0, 5).map((a, k) => a + (st[i + 1][k] - a) * e); show(e > 0.5 ? i + 1 : i);
    };
    const draw = (t) => { if (!v) return; const w = c.offsetWidth, [fx, fy, tx, ty, z] = v, j = RM ? 0 : on === 2 ? 5 : 1.4; c.style.transform = `translate(${(tx * s.clientWidth - fx * w * z + Math.sin(t * 57) * j).toFixed(1)}px,${(ty * s.clientHeight - fy * w * z + Math.sin(t * 71) * j).toFixed(1)}px) scale(${z.toFixed(4)})`; };
    ScrollTrigger.create({ trigger: '.bd', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (x) => upd(x.progress) });
    ScrollTrigger.create({ trigger: '.bd', start: 'top bottom', end: 'bottom top', onToggle: (x) => (act = x.isActive) });
    upd(0); draw(0); G.ticker.add((t) => act && draw(t));
  })();

  /* ═══════════ 3 · the magpie ═══════════ */
  (() => {
    const sec = $('.mg'), b = $('.mg-b'), img = $('.mg-t img'), out = $('.mg-o'); let n = 0, busy = false;
    const lines = ['"nice teeth. ever used them?"', '"your tail is behind you, by the way."', '"i\'m eleven centimetres tall and i live outside."', '"boo." she said boo. very quietly.', 'he\'s not crying. tigers sweat from the eyes.'];
    b.addEventListener('click', () => {
      if (busy) return; busy = true; n++; out.textContent = lines[n - 1];
      const r0 = sec.getBoundingClientRect(), r1 = b.getBoundingClientRect(), r2 = img.getBoundingClientRect();
      if (RM) { G.set(img, { scale: n < 5 ? 1 - n * 0.16 : 1 }); if (n === 5) n = 0; busy = false; return; }
      G.fromTo(b, { rotation: 0 }, { rotation: -9, transformOrigin: '40% 100%', duration: 0.08, yoyo: true, repeat: 7 });
      for (let i = 0; i < 7; i++) {
        const k = document.createElement('span'); k.className = 'kk'; k.lang = 'ko'; k.setAttribute('aria-hidden', 'true'); k.textContent = '깍'; sec.append(k);
        G.fromTo(k, { x: r1.right - r0.left - r1.width * 0.25, y: r1.top - r0.top + r1.height * 0.2, scale: 0.2, rotation: -30 }, { x: r2.left - r0.left + r2.width * (0.1 + Math.random() * 0.5), y: r2.top - r0.top + r2.height * (0.05 + Math.random() * 0.6), scale: 1 + Math.random() * 0.5, rotation: (Math.random() - 0.5) * 70, duration: 0.42, delay: i * 0.075, ease: 'power2.in', onComplete: () => G.to(k, { scale: 0, duration: 0.15, onComplete: () => k.remove() }) });
      }
      G.to(img, { scale: 1 - n * 0.17, rotation: n * 4, duration: 0.5, delay: 0.4, ease: 'steps(5)', onComplete: () => {
        if (n < 5) { busy = false; return; }
        G.timeline({ delay: 1.4, onComplete: () => { n = 0; busy = false; } }).call(() => (out.textContent = '어흥? …was that too much?')).to(img, { scale: 1.12, rotation: 0, duration: 0.18, ease: 'power4.in' }).to(img, { x: 12, duration: 0.04, yoyo: true, repeat: 11 }).to(img, { scale: 1, x: 0, duration: 0.4, ease: 'back.out(2)' });
      } });
    });
    if (!RM) G.from(img, { xPercent: 70, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 70%', end: 'top 5%', scrub: 0.4 } });
  })();

  /* ═══════════ 4 · his day: the right line is open, whatever time it is in seoul ═══════════ */
  (() => {
    const li = $$('.dy li'), now = $('.js-now'); let was = null;
    const open = (l) => li.forEach((x) => { const o = x === l; x.classList.toggle('is-open', o); $('button', x).setAttribute('aria-expanded', o); });
    const tick = () => {
      const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', hour12: false }).format(new Date()) % 24;
      const l = h < 5 ? li[li.length - 1] : li.filter((x) => +x.dataset.h <= h).pop(); if (l === was) return; was = l;
      li.forEach((x) => x.classList.toggle('is-now', x === l)); open(l); now.textContent = h < 5 ? 'he should be asleep. he should.' : 'this is what he\'s doing about it.';
    };
    tick(); setInterval(tick, 20000);
    li.forEach((l) => $('button', l).addEventListener('click', () => { open(l.classList.contains('is-open') ? null : l); setTimeout(() => ScrollTrigger.refresh(), 400); }));
  })();

  /* ═══════════ 5 · the torch ═══════════ */
  (() => {
    const sec = $('.dk'), l = $('.dk-l'), b = $('.js-sw'), out = $('.js-dk'), st = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.6, r: 1 }; let lit = false, act = false, held = 0, seen = false;
    const R = () => (MOB() ? 130 : Math.min(240, innerWidth * 0.14));
    sec.addEventListener('pointermove', (e) => { const r = sec.getBoundingClientRect(); st.tx = (e.clientX - r.left) / r.width; st.ty = (e.clientY - r.top) / r.height; held = performance.now(); }, { passive: true });
    const draw = (t) => {
      /* nobody holding it? it wanders by itself */
      if (performance.now() - held > 3500 && !RM) { st.tx = 0.5 + Math.sin(t * 0.7) * 0.32; st.ty = 0.5 + Math.sin(t * 1.1) * 0.24; }
      st.x += (st.tx - st.x) * 0.12; st.y += (st.ty - st.y) * 0.12;
      const fl = lit || RM ? 1 : 1 + Math.sin(t * 43) * 0.012 + (Math.sin(t * 2.7) > 0.985 ? -0.5 : 0);
      l.style.setProperty('--x', (st.x * 100).toFixed(2) + '%'); l.style.setProperty('--y', (st.y * 100).toFixed(2) + '%'); l.style.setProperty('--r', (R() * st.r * fl).toFixed(1) + 'px');
      if (!lit && !seen && held && Math.abs(st.x - 0.5) < 0.12 && st.y > 0.45) { seen = true; out.textContent = 'he\'s seen the light. he thinks it\'s the end.'; }
    };
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (act = s.isActive) });
    G.ticker.add((t) => act && draw(t)); draw(0);
    b.addEventListener('click', () => {
      lit = !lit; b.setAttribute('aria-pressed', lit); sec.classList.toggle('is-lit', lit); b.textContent = lit ? 'turn it off again' : 'turn the light on';
      out.textContent = lit ? 'he was coming to say hello. obviously.' : 'why would you do that.';
      const big = (Math.hypot(sec.clientWidth, sec.clientHeight) / R()) * 1.6; G.to(st, { r: lit ? big : 1, duration: RM ? 0 : lit ? 0.7 : 0.3, ease: lit ? 'power3.in' : 'power3.out', overwrite: true });
      if (lit && !RM) G.fromTo('.dk-l img', { y: 0 }, { y: -46, duration: 0.09, yoyo: true, repeat: 3, delay: 0.55, clearProps: 'y' });
    });
  })();
  addEventListener('load', () => ScrollTrigger.refresh());
})();
