/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — the fears
   snooze it, answer it, reply to it, send another one
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, FINE, fears } = window.SY, SY = window.SY, G = window.gsap;
  const MOB = () => innerWidth <= 820;
  const wait = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 600) : ms));
  if (!G || !window.ScrollTrigger) return;

  /* ═══════════ one canvas for the whole page: every can sits where its .spot is ═══════════ */
  const spots = {}; let cans = null;
  try {
    cans = new SY.Cans($('.cv canvas')); cans.on = true;
    $$('.spot').forEach((el) => {
      const f = fears.find((x) => x.id === el.dataset.id), it = cans.add(f, { o: 0, s: 0.8, j: 0.5 });
      const s = (spots[f.id] = { el, st: it.st, turn: 0, v: 0, rz: parseFloat(el.dataset.rz), drag: null });
      el.addEventListener('pointerdown', (e) => { s.drag = e.clientX; el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', (e) => { if (s.drag === null) return; s.v = (e.clientX - s.drag) * 0.011; s.turn += s.v; s.drag = e.clientX; });
      const up = () => { if (s.drag === null) return; s.drag = null; if (Math.abs(s.v) < 0.01) jump(f.id); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', () => (s.drag = null));
    });
  } catch (e) { cans = null; $('.cv').remove(); }
  /* give him a fright */
  const jump = (id) => { const s = spots[id]; if (s && !RM) G.fromTo(s.st, { j: 9 }, { j: 0.5, duration: 0.9, overwrite: true }); };
  const place = () => {
    const h = $('.cv').clientHeight, w = innerWidth;
    Object.values(spots).forEach((s) => {
      const r = s.el.getBoundingClientRect(), st = s.st; st.o = r.bottom > -h * 0.15 && r.top < h * 1.15 ? 1 : 0; if (!st.o) return;
      const p = (r.top + r.height / 2) / h - 0.5, q = MOB() ? p : s.el.parentElement.getBoundingClientRect().top / h;
      if (s.drag === null) { s.turn += s.v; s.v *= 0.94; }
      st.x = (r.left + r.width / 2) / w - 0.5; st.y = p; st.s = (r.height / h) * 0.96;
      st.ry = s.turn + (RM ? 0 : q * 3.4); st.rz = s.rz + (RM ? 0 : q * 0.5); st.rx = 0.05;
    });
  };
  if (cans) G.ticker.add((t) => { place(); cans.draw(t); });

  $$('.js-take').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.id, t = b.textContent; SY.add(id); jump(id); b.disabled = true; b.textContent = 'good. now breathe'; setTimeout(() => { b.textContent = t; b.disabled = false; }, 1500); }));
  $('.js-all').addEventListener('click', () => fears.forEach((f) => SY.add(f.id)));

  /* which fear is on screen, and the claw marks between them */
  $$('.ch').forEach((c) => ScrollTrigger.create({ trigger: c, start: 'top 60%', end: 'bottom 40%', onToggle: (s) => c.classList.toggle('is-on', s.isActive) }));
  if (!RM) $$('.ch, .hb').forEach((c) => G.fromTo(c, { '--tear': 0 }, { '--tear': 1, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 45%', scrub: 0.3 } }));

  /* ═══════════ pick one ═══════════ */
  const pics = $$('.pk-i img');
  if (!RM) {
    G.from('.pk h1 span', { yPercent: -130, duration: 0.5, stagger: 0.1, ease: 'back.out(1.4)' });
    G.from(pics, { yPercent: 130, rotation: (i) => (i % 2 ? 12 : -12), duration: 0.7, stagger: 0.09, delay: 0.25, ease: 'back.out(1.5)' });
  }
  $$('.pk-i').forEach((a, i) => {
    if (FINE && !RM) {
      a.addEventListener('pointerenter', () => G.timeline().to(pics[i], { y: -34, scaleY: 1.1, duration: 0.09, overwrite: 'auto' }).to(pics[i], { scaleX: -1, duration: 0.12 }).to(pics[i], { y: 0, scaleY: 1, duration: 0.45, ease: 'bounce.out' }));
      a.addEventListener('pointerleave', () => G.to(pics[i], { scaleX: 1, scaleY: 1, y: 0, duration: 0.3, overwrite: 'auto', ease: 'back.out(2)' }));
    }
    a.addEventListener('click', (e) => { const to = $(a.getAttribute('href')); if (!SY.lenis) return; e.preventDefault(); SY.lenis.scrollTo(to, { duration: 1.2 + i * 0.35 }); history.replaceState(null, '', a.getAttribute('href')); });
  });

  /* ═══════════ 1 · monday ═══════════ */
  (() => {
    const w = $('.mon-w'), clk = $('.js-clk'), out = $('.js-mon'), btn = $('.sn'); let n = 0, ls = [], word = 'MONDAY', busy = false;
    const lines = ['nine minutes. that\'s basically a holiday.', 'it got bigger, or you got smaller.', 'your boss is already in the shower.', 'the meeting started. they said your name.', 'okay. this is now a lifestyle.', 'he\'s hiding under the blanket with you.'];
    const letters = (t) => { word = t; $$('i', w).forEach((i) => i.remove()); ls = [...t].map((c, i) => { const s = document.createElement('i'); s.setAttribute('aria-hidden', 'true'); s.textContent = c; s.style.fontStretch = [118, 70, 104, 78, 122, 74, 110][i] + '%'; w.append(s); return s; }); fit(); };
    const fit = () => { w.style.fontSize = '100px'; const tot = ls.reduce((a, l) => a + l.offsetWidth, 0), fs = (100 * innerWidth * 0.99) / tot; w.style.fontSize = fs + 'px'; tall(0); };
    /* every snooze pulls the word further down the screen */
    const tall = (d = 0.4) => { const fs = parseFloat(w.style.fontSize), k = Math.min(n, 6); ls.forEach((l, i) => G.to(l, { scaleY: ((innerHeight * (MOB() ? 0.2 : 0.4) + k * innerHeight * 0.075) / (fs * 0.74)) * (1 + (i % 2) * 0.05), duration: d, ease: 'back.out(3)', delay: d && i * 0.03 })); };
    document.fonts.load('900 100px Anybody', 'MONDAY').then(() => letters('MONDAY'), () => letters('MONDAY'));
    let iw = innerWidth; addEventListener('resize', () => { if (iw !== innerWidth) { iw = innerWidth; fit(); } });
    /* 07:00 comes back every few seconds, and the whole word jumps with it */
    if (!RM) setInterval(() => { if (!busy && $('.ch--mon').classList.contains('is-on')) { G.fromTo(ls, { y: 0 }, { y: (i) => (i % 2 ? 18 : -18), duration: 0.06, repeat: 9, yoyo: true, clearProps: 'y' }); clk.classList.add('is-ring'); setTimeout(() => clk.classList.remove('is-ring'), 600); jump('monday'); } }, 3600);
    btn.addEventListener('click', async () => {
      if (busy) return; n++;
      const m = 420 + n * 9; clk.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
      jump('monday');
      if (n < 7) { out.textContent = lines[n - 1]; tall(); return; }
      busy = true; clk.textContent = '--:--'; out.textContent = 'you slept through it. it\'s tuesday!'; n = 0; letters('TUESDAY'); await wait(2600);
      out.textContent = 'no it isn\'t.'; clk.textContent = '07:00'; letters('MONDAY'); jump('monday'); busy = false;
    });
  })();

  /* ═══════════ 2 · unknown caller ═══════════ */
  (() => {
    const yes = $('.yes'), no = $('.no'), out = $('.js-unk'), num = $('.js-num'); let dodge = 0, x = 0, y = 0, call = 0, busy = false, miss = 0;
    const said = ['it ran away. it\'s trying to protect you.', 'are you sure? nobody calls with good news.', 'fine. it\'s tired. press it.'];
    const who = [['dr. kim, dentist', 'it was the dentist. he says hi. he also says tuesday at nine.'], ['mum (other phone)', 'it was your mum, from her other phone. she has another phone.'], ['the tiger', 'it was him. he wanted to know if you were home too.'], ['pigeon supplies', 'wrong number. somebody out there ordered forty pigeons.']];
    const run = (e) => {
      if (dodge >= 3 || busy) return; if (e) e.preventDefault(); dodge++;
      out.textContent = said[dodge - 1];
      const w = yes.parentElement.offsetWidth; x = dodge === 3 ? 0 : -(w - yes.offsetWidth) * (dodge === 1 ? 0.75 : 0.2); y = dodge === 3 ? 0 : dodge === 1 ? -innerHeight * 0.3 : -innerHeight * 0.42;
      G.to(yes, { x, y, rotation: dodge === 3 ? 0 : dodge * 9, duration: 0.28, ease: 'back.out(1.8)' });
    };
    if (FINE && !RM) yes.addEventListener('pointerenter', run);
    yes.addEventListener('click', async (e) => {
      if (busy) return; if (!RM && dodge < 3 && e.detail) { run(e); return; }
      busy = true; $('.ch--unk').classList.remove('is-on'); const [n, t] = who[call++ % who.length];
      num.textContent = '…'; out.textContent = 'hello?'; await wait(1100); num.textContent = n; out.textContent = t; jump('unknown-caller'); await wait(4200);
      num.textContent = '+82 2-2265-??' + (10 + Math.floor(Math.random() * 89)); out.textContent = 'oh no. again.'; dodge = 0; busy = false; jump('unknown-caller');
    });
    no.addEventListener('click', () => { if (busy) return; miss++; out.textContent = ['it stopped. …it started.', 'it left a voicemail. nobody has ever listened to one.', 'it\'s calling your other phone.', `${miss} missed calls. you're very good at this.`][Math.min(3, miss - 1)]; jump('unknown-caller'); });
  })();

  /* ═══════════ 3 · we need to talk ═══════════ */
  (() => {
    const box = $('.chat'), rep = $('.rep'); let started = false, r = 0;
    const say = (t, c = '') => { const p = document.createElement('p'); p.className = c; if (c === 'is-dots') { p.innerHTML = '<i></i><i></i><i></i><span class="sr">typing</span>'; } else p.textContent = t; box.append(p); while (box.children.length > 9) box.firstChild.remove(); if (!RM) G.from(p, { scale: 0.2, duration: 0.35, ease: 'back.out(2)' }); return p; };
    const typing = async (ms) => { const d = say('', 'is-dots'); await wait(ms); d.remove(); };
    const opts = (a) => { rep.innerHTML = ''; a.forEach((t) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => answer(t)); rep.append(b); }); };
    const turns = [
      { o: ['about what?', 'am i in trouble?', 'who is this?'], a: ['not here'] },
      { o: ['okay. when?', 'is it bad?', 'i have a thing'], a: ['it\'s not bad', 'it\'s not good either'] },
      { o: ['tell me now', 'i\'m on the floor', 'i\'m moving abroad'], a: ['what do you want for dinner'] },
      { o: ['…dinner?', 'noodles', 'i need a minute'], a: ['lol did i scare you', 'ok.'] },
    ];
    const answer = async (t) => {
      const k = turns[r++]; rep.innerHTML = ''; say(t, 'is-me'); jump('we-need-to-talk'); await wait(700);
      /* they type. they stop. they type */
      await typing(1600); if (r < 4) { await wait(900); await typing(1900); }
      for (const [i, l] of k.a.entries()) { if (i) await typing(800); say(l); jump('we-need-to-talk'); }
      if (r < turns.length) opts(turns[r].o); else { await wait(1800); r = 0; opts(['start again. i liked it']); rep.firstChild.addEventListener('click', (e) => { e.stopImmediatePropagation(); box.innerHTML = ''; started = false; go(); }, true); }
    };
    const go = async () => { if (started) return; started = true; rep.innerHTML = ''; say('hey'); await typing(1300); say('we need to talk', 'is-big'); jump('we-need-to-talk'); opts(turns[0].o); };
    ScrollTrigger.create({ trigger: '.ch--tlk', start: 'top 45%', onEnter: go });
  })();

  /* ═══════════ 4 · seen 23:41 ═══════════ */
  (() => {
    const list = $('.msg'), btn = $('.ch--sen .btn--k'), ago = $('.js-ago'), out = $('.js-sen'), top = $('.sen-t'); let t0 = 0, k = 0, busy = false;
    const more = ['?', 'that was my cat', 'sorry', 'no worries!!', 'are you ok', 'i\'m ok', 'hello'];
    /* the more you write, the smaller it all gets */
    const size = () => { const ls = $$('li', list), n = ls.length, h = list.clientHeight, w = list.clientWidth; ls.forEach((l, i) => { l.style.setProperty('--fs', '100px'); l.style.transition = 'none'; const ww = l.offsetWidth / 100; const fs = Math.min((w * 0.98) / ww, (h / n) / 1.16); l.style.setProperty('--fs', fs + 'px'); void l.offsetWidth; l.style.transition = ''; }); };
    document.fonts.ready.then(size); addEventListener('resize', size);
    ScrollTrigger.create({ trigger: '.ch--sen', start: 'top 60%', once: true, onEnter: () => (t0 = Date.now()) });
    setInterval(() => { if (!t0) return; const s = Math.floor((Date.now() - t0) / 1000), m = Math.floor(s / 60); const a = $('.js-ago'); if (a) a.textContent = m ? `${m} min ${s % 60} s` : `${s} second${s === 1 ? '' : 's'}`; }, 1000);
    btn.addEventListener('click', async () => {
      if (busy) return;
      if (k >= more.length) { busy = true; top.innerHTML = 'typing…'; btn.textContent = 'breathe'; jump('seen-23-41'); await wait(2600); top.innerHTML = 'seen <b>23:59</b>'; await wait(1400); list.innerHTML = '<li>haha</li>'; k = 0; size(); t0 = Date.now(); top.innerHTML = 'seen <b>23:41</b>'; btn.textContent = 'send another one'; busy = false; return; }
      const li = document.createElement('li'); li.textContent = more[k++]; list.append(li); size(); jump('seen-23-41');
      if (!RM) G.from(li, { scale: 0, duration: 0.35, ease: 'back.out(2)' });
      btn.textContent = ['send another one', 'explain yourself', 'fix it', 'one more', 'you can stop', 'no really', 'he\'s reading them all', 'last one'][k] || 'send another one';
    });
  })();

  /* ═══════════ the four hearts: each line runs at its own speed. touch one and it panics ═══════════ */
  (() => {
    const ul = $('.hb ul'); ul.innerHTML = fears.map((f) => `<li style="--c:${{ monday: '#ff6408', 'unknown-caller': '#d7ff1e', 'we-need-to-talk': '#b65cff', 'seen-23-41': '#19d3ff' }[f.id]}"><button type="button" data-id="${f.id}" data-cur="take it"><canvas aria-hidden="true"></canvas><span>${f.name || f.id}</span><span>${f.mg} mg</span></button></li>`).join('');
    const rows = $$('.hb li').map((li, i) => ({ li, b: $('button', li), cv: $('canvas', li), mg: fears[i].mg, ph: i * 0.3, k: 0, hot: false }));
    const size = () => rows.forEach((r) => { const d = Math.min(devicePixelRatio || 1, 2); r.w = r.cv.clientWidth; r.h = r.cv.clientHeight; r.cv.width = r.w * d; r.cv.height = r.h * d; r.c = r.cv.getContext('2d'); r.c.setTransform(d, 0, 0, d, 0, 0); });
    const beat = (u) => { u = u - Math.floor(u); const g = (m, s, a) => a * Math.exp(-((u - m) ** 2) / s); return g(0.28, 0.0012, 0.14) - g(0.385, 0.00012, 0.2) + g(0.41, 0.00016, 1) - g(0.44, 0.00018, 0.42) + g(0.62, 0.0026, 0.22); };
    const paint = (dt) => rows.forEach((r) => {
      r.k += ((r.hot ? 1 : 0) - r.k) * 0.08; r.ph += dt * (r.mg / 60) * (1 + r.k * 1.4);
      const { c, w, h } = r, step = (w / (MOB() ? 2.5 : 6)) * (90 / r.mg); c.clearRect(0, 0, w, h); c.lineWidth = MOB() ? 3 : 5; c.lineJoin = 'round'; c.strokeStyle = getComputedStyle(r.b).color; c.beginPath();
      for (let x = 0; x <= w; x += 2) { const v = beat(x / step - r.ph * 0.5), yy = h * 0.62 - v * h * (0.3 + r.mg / 600 + r.k * 0.1); x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke();
      /* the line goes behind the words */
      $$('span', r.b).forEach((s) => c.clearRect(s.offsetLeft - 8, 0, s.offsetWidth + 16, h));
    });
    size(); addEventListener('resize', size); paint(0); let on = false;
    ScrollTrigger.create({ trigger: ul, start: 'top bottom', end: 'bottom top', onToggle: (s) => (on = s.isActive) });
    if (!RM) G.ticker.add((t, d) => on && paint(Math.min(50, d) / 1000));
    rows.forEach((r) => { r.b.addEventListener('pointerenter', () => (r.hot = true)); r.b.addEventListener('pointerleave', () => (r.hot = false)); r.b.addEventListener('click', () => { SY.add(r.b.dataset.id); const s = $$('span', r.b)[1], t = r.mg + ' mg'; s.textContent = 'in the box'; setTimeout(() => (s.textContent = t), 1200); }); });
  })();

  /* the label needs the fonts: print again once they're here */
  const fonts = ['900 100px Anybody', '900 100px "Sofia Sans Extra Condensed"', '800 40px "Sofia Sans Extra Condensed"', '700 40px "Sofia Sans Extra Condensed"'].map((f) => document.fonts.load(f, 'SCAREDY'));
  Promise.allSettled(fonts).then(() => { cans && cans.items.forEach((i) => i.print()); ScrollTrigger.refresh(); });
})();
