/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — the wall
   paper you can rip, posters you can turn round, a press that's yours
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, FINE, store } = window.SY, SY = window.SY, G = window.gsap;
  const MOB = () => innerWidth <= 820;
  if (!G || !window.ScrollTrigger) return;

  /* ═══════════ 1 · seven sheets, three layers of paper, and what was under it ═══════════ */
  (() => {
    const sec = $('.rp'), box = $('.rp-s'), out = $('.rp-n');
    const LAYERS = [['NOTHING', ['#0a0809', '#d7ff1e'], ['#d7ff1e', '#0a0809']], ['RUNAWAY', ['#ff6408', '#0a0809'], ['#fff6fd', '#ff2e9a']], ['THEWALL', ['#ff2e9a', '#0a0809'], ['#d7ff1e', '#5a1fff']]];
    let cols = [], pulls = 0, down = false, was = -1;
    const total = 21, lines = { 1: 'see. it wanted to come off.', 4: 'he heard that.', 7: 'somebody put those up last night.', 11: 'you\'re quite good at this.', 15: 'there\'s something behind it.', 18: 'it\'s breathing.' };
    const letter = (b) => { const w = b.parentElement.clientWidth, h = b.parentElement.clientHeight; b.style.transform = ''; b.style.fontSize = h / 0.76 + 'px'; b.style.transform = `scaleX(${Math.min(1.5, (w * 0.9) / b.offsetWidth).toFixed(3)})`; };
    const build = () => {
      box.innerHTML = ''; pulls = 0; sec.classList.remove('is-bare');
      cols = [...'THEWALL'].map((_, i) => {
        const c = document.createElement('button'); c.type = 'button'; c.className = 'col'; c.dataset.cur = 'pull'; c.setAttribute('aria-label', `rip sheet ${i + 1}`);
        c.innerHTML = LAYERS.map(([w, a, b]) => { const [bg, fg] = i % 2 ? b : a; return `<span class="sh"><i style="background:${bg};color:${fg}"><b>${w[i]}</b></i></span>`; }).join('');
        box.append(c); c.addEventListener('pointerdown', (e) => { down = true; was = i; if (e.pointerType === 'touch') return; rip(c, e.clientY); });
        c.addEventListener('click', (e) => { if (e.detail === 0) rip(c, innerHeight * 0.5); else if (!FINE) rip(c, e.clientY); });
        /* keep the button down and sweep across: they all go */
        return c;
      });
      $$('b', box).forEach(letter);
    };
    const tooth = (y) => { const p = []; for (let i = 0; i <= 9; i++) p.push([(i / 9) * 100, y + (Math.random() - 0.5) * 9 + (i - 4.5) * 1.1]); return p; };
    const rip = (c, cy) => {
      const sh = [...c.querySelectorAll('.sh:not(.sh--rip)')].pop(); if (!sh) return;
      const r = c.getBoundingClientRect(), y = Math.max(18, Math.min(82, ((cy - r.top) / r.height) * 100)), t = tooth(y), s = (p) => p.map(([a, b]) => `${a.toFixed(1)}% ${b.toFixed(1)}%`).join(',');
      pulls++; if (lines[pulls]) out.textContent = lines[pulls]; sound();
      if (pulls === total) { out.textContent = 'he was behind it the whole time. he thought it was a wall too.'; sec.classList.add('is-bare'); if (!RM) G.fromTo('.rp-b img', { scale: 1.12 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,.4)' }); }
      if (RM) { sh.remove(); return; }
      /* two pieces, each with a white torn edge */
      [1, 0].forEach((low) => {
        const p = document.createElement('span'); p.className = 'sh sh--rip'; p.style.zIndex = 3; p.append(document.createElement('u'), sh.firstElementChild.cloneNode(true));
        const edge = (d) => t.map(([a, b], i) => [a, b + d * (1 + (i % 3) * 0.5)]);
        p.children[0].style.clipPath = low ? `polygon(${s(edge(-1.6))},100% 100%,0 100%)` : `polygon(0 0,100% 0,${s(edge(1.6).reverse())})`;
        p.children[1].style.clipPath = low ? `polygon(${s(t)},100% 100%,0 100%)` : `polygon(0 0,100% 0,${s([...t].reverse())})`;
        c.append(p); const dir = Math.random() < 0.5 ? -1 : 1;
        if (low) G.timeline({ onComplete: () => p.remove() }).to(p, { rotation: dir * 5, transformOrigin: dir > 0 ? '0% 40%' : '100% 40%', duration: 0.16 }).to(p, { y: r.height * 1.25, x: dir * 60, rotation: dir * 34, duration: 0.75, ease: 'power2.in' });
        else G.timeline({ onComplete: () => p.remove() }).to(p, { rotation: -dir * 3, transformOrigin: dir > 0 ? '100% 0%' : '0% 0%', duration: 0.3, delay: 0.12, ease: 'elastic.out(1,.4)' }).to(p, { y: r.height * 1.2, rotation: -dir * 26, duration: 0.8, ease: 'power2.in' }, 0.5);
      });
      c.style.zIndex = 3; setTimeout(() => (c.style.zIndex = ''), 1300); sh.remove();
    };
    box.addEventListener('pointermove', (e) => {
      const k = Math.max(0, Math.min(6, Math.floor((e.clientX / innerWidth) * 7)));
      if (!down || !e.buttons || e.pointerType === 'touch') { was = k; return; }
      while (was !== k) { was += was < k ? 1 : -1; rip(cols[was], e.clientY); }
    });
    addEventListener('pointerup', () => (down = false)); addEventListener('pointercancel', () => (down = false));
    $('.rp-r').addEventListener('click', () => { build(); out.textContent = 'good as new. nobody will notice.'; if (!RM) G.from(cols, { yPercent: -102, duration: 0.3, stagger: 0.05, ease: 'power3.out' }); });
    document.fonts.load('900 100px "Sofia Sans Extra Condensed"', 'THE WALL').then(build, build);
    let iw = innerWidth; addEventListener('resize', () => { if (iw !== innerWidth || !MOB()) { iw = innerWidth; $$('b', box).forEach(letter); } });
  })();

  /* paper. only when you pull it */
  let ac;
  function noise(len, shape, freq, vol) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const n = ac.sampleRate * len, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * shape(i / n);
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.6; g.gain.value = vol; s.connect(f).connect(g).connect(ac.destination); s.start();
    } catch (e) {}
  }
  function sound() { noise(0.32, (u) => (1 - u) * (Math.random() < 0.35 + u * 0.3 ? 1 : 0.15), 2600 + Math.random() * 900, 0.35); }

  /* ═══════════ 2 · the street ═══════════ */
  (() => {
    const sec = $('.st'), t = $('.st-t'), w = $('.st-w'), pps = $$('.pp', t), sw = pps.map(() => ({ v: 0 })); let vel = 0, on = false, lastX = 0, x = 0;
    const dist = () => Math.max(0, t.offsetWidth - innerWidth);
    G.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } }).to(t, { x: () => -dist(), ease: 'none' }, 0).fromTo(w, { x: () => innerWidth * 0.2 }, { x: () => -Math.max(0, w.offsetWidth - innerWidth * 1.02), ease: 'none' }, 0);
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (on = s.isActive) });
    pps.forEach((p) => {
      const i = $('.pp-i', p); if (!i) return; let back = false;
      p.setAttribute('aria-pressed', 'false');
      p.addEventListener('click', () => { back = !back; p.classList.toggle('is-back', back); p.setAttribute('aria-pressed', back); G.to(i, { rotationY: back ? 180 : 0, duration: RM ? 0 : 0.7, ease: 'back.out(1.5)' }); if (!RM) noise(0.14, (u) => Math.sin(u * 3.14) * 0.6, 1500, 0.2); });
    });
    /* they hang from the tape, so they swing when you walk past fast */
    if (!RM) G.ticker.add((time) => {
      if (!on) return; x = +G.getProperty(t, 'x'); vel += ((x - lastX) * 0.16 - vel) * 0.12; lastX = x;
      pps.forEach((p, k) => { const i = $('.pp-i', p); if (i) i.style.transformOrigin = '50% 0'; if (i) G.set(i, { rotation: Math.max(-7, Math.min(7, -vel * (0.7 + (k % 3) * 0.3))) + Math.sin(time * 1.3 + k) * 0.35 }); });
    });
    /* tab through them and the street follows */
    pps.forEach((p) => p.addEventListener('focusin', (e) => { if (!e.target.matches(':focus-visible')) return; $('.st-s').scrollLeft = 0; const st = ScrollTrigger.getAll().find((s) => s.trigger === sec && s.animation); const q = Math.max(0, Math.min(1, (p.offsetLeft - innerWidth * 0.3) / dist())); st && scrollTo(0, st.start + q * (st.end - st.start)); }));
  })();

  /* ═══════════ 3 · the press ═══════════ */
  (() => {
    const sec = $('.pr'), f = $('.pr-f'), cv = $('.pr-o canvas'), c = cv.getContext('2d'), W = cv.width, H = cv.height, out = $('.pr-n');
    const inks = [['#ff2e9a', '#0a0809'], ['#d7ff1e', '#5a1fff'], ['#5a1fff', '#d7ff1e'], ['#ff6408', '#0a0809'], ['#0a0809', '#ff2e9a'], ['#fff6fd', '#0a0809']];
    const src = Object.assign({}, window.SY_LOGOS, window.SY_INK), keys = ['tiger', 'monday', 'unknown-caller', 'we-need-to-talk', 'seen-23-41', 'lost', 'nails', 'magpie'].filter((k) => src[k]), names = { tiger: 'the big one', lost: 'the roar', nails: 'the worried one', magpie: 'the magpie' }, art = {};
    const line = ['lost', 'nails', 'magpie'];
    let st = Object.assign({ a: 'don\'t look', b: 'behind you', k: 'tiger', i: 0 }, store.get('poster', null)), busy = false;
    const tint = (im, col) => { const o = document.createElement('canvas'); o.width = im.width; o.height = im.height; const q = o.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = col; q.fillRect(0, 0, o.width, o.height); return o; };
    /* n = how many inks are on the paper: 1 colour, 2 drawing, 3 words */
    const draw = (g, n = 3, off = 0) => {
      const [bg, fg] = inks[st.i] || inks[0]; g.fillStyle = bg; g.fillRect(0, 0, W, H); if (n < 2) return;
      const im = art[st.k], P = 84, HT = 430;
      if (im && im.width) { const d = line.includes(st.k) ? tint(im, fg) : im, bw = W - P * 1.2, bh = H - HT * 2 + 10, s = Math.min(bw / im.width, bh / im.height), w = im.width * s, h = im.height * s; g.drawImage(d, (W - w) / 2 + off, HT + 10 + (bh - h) / 2 - off, w, h); }
      if (n < 3) return;
      const word = (t, y) => { if (!t) return; g.save(); g.font = '900 400px "Sofia Sans Extra Condensed", sans-serif'; const m = g.measureText(t), sx = Math.min(1.7, (W - P * 2) / m.width), asc = m.actualBoundingBoxAscent, sy = (HT - P - 20) / asc; g.translate(W / 2, y); g.scale(sx, Math.min(sy, sx * 2.6)); g.textAlign = 'center'; g.fillStyle = fg; g.fillText(t, 0, 0); g.restore(); };
      word(st.a.toUpperCase(), P + HT - P - 20); word(st.b.toUpperCase(), H - P - 46);
      g.fillStyle = fg; g.font = '800 34px "Sofia Sans Extra Condensed", sans-serif'; g.textAlign = 'left'; g.fillText('SCAREDY 겁쟁이', P, H - 46); g.textAlign = 'right'; g.fillText('PRINTED DOWNSTAIRS, EULJIRO, SEOUL', W - P, H - 46);
    };
    const you = $('.pp--you'); let copy;
    const hang = (slap) => { if (!copy) { copy = document.createElement('canvas'); copy.width = W; copy.height = H; $('a', you).append(copy); you.classList.add('is-up'); $('a', you).dataset.cur = 'yours'; } draw(copy.getContext('2d')); if (slap && !RM) G.fromTo(copy, { scale: 1.3 }, { scale: 1, duration: 0.3 }); };
    const ui = () => { $$('.pr-w button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === st.k)); $$('.pr-c button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === st.i)); };
    const set = () => { ui(); if (!busy) draw(c); };
    $('.pr-w').innerHTML = keys.map((k) => `<button type="button" data-k="${k}" aria-label="${names[k] || k.replace(/-/g, ' ')}"><img src="${src[k]}" alt=""></button>`).join('');
    $('.pr-c').innerHTML = inks.map(([a, b], i) => `<button type="button" data-i="${i}" aria-label="ink ${i + 1}" style="--a:${a};--b:${b}"></button>`).join('');
    $$('.pr-w button').forEach((b) => b.addEventListener('click', () => { st.k = b.dataset.k; set(); })); $$('.pr-c button').forEach((b) => b.addEventListener('click', () => { st.i = +b.dataset.i; set(); }));
    f.a.value = st.a; f.b.value = st.b; ['a', 'b'].forEach((k) => f[k].addEventListener('input', () => { st[k] = f[k].value; set(); }));
    const loud = ['he jumped.', 'he jumped again. it\'s the same machine.', 'he\'s in the paper store now.', 'he says it looks very good from in there.']; let n = 0;
    f.addEventListener('submit', (e) => {
      e.preventDefault(); if (busy) return; store.set('poster', st); hang(); const say = loud[Math.min(3, n++)];
      const end = () => { busy = false; sec.classList.remove('is-on'); draw(c); out.innerHTML = `${say} <a class="lnk" href="#your-poster">it's on the wall</a>`; $('a', out).addEventListener('click', (ev) => { ev.preventDefault(); toWall(); }); };
      if (RM) { end(); return; }
      busy = true; sec.classList.add('is-on'); out.textContent = 'ka-chunk. ka-chunk. ka-chunk.'; draw(c, 1);
      const thump = () => noise(0.22, (u) => Math.exp(-u * 9), 160, 1.4);
      G.timeline({ onComplete: end }).set(cv, { yPercent: -101 }).to(cv, { yPercent: -66, duration: 0.45, ease: 'steps(5)', onStart: thump }).call(() => { draw(c, 2, 14); thump(); }, null, 0.6).to(cv, { yPercent: -33, duration: 0.45, ease: 'steps(5)' }, 0.6).call(() => { draw(c, 3, 7); thump(); }, null, 1.2).to(cv, { yPercent: 0, duration: 0.45, ease: 'steps(5)' }, 1.2);
    });
    const toWall = () => { const s = ScrollTrigger.getAll().find((x) => x.trigger === $('.st') && x.animation); if (!s) return; hang(true); SY.lenis ? SY.lenis.scrollTo(s.end, { duration: 1.4 }) : scrollTo(0, s.end); };
    $$('a[href="#press"]').forEach((a) => a.addEventListener('click', (e) => { if (!SY.lenis) return; e.preventDefault(); SY.lenis.scrollTo('#press', { duration: 1.2 }); }));
    $('.js-save').addEventListener('click', () => cv.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'scaredy-poster.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); out.textContent = 'it\'s yours. put it somewhere it feels safe.'; }, 'image/png'));
    const load = keys.map((k) => new Promise((r) => { const im = new Image(); im.onload = im.onerror = () => { art[k] = im; r(); }; im.src = src[k]; }));
    Promise.allSettled([...load, document.fonts.load('900 100px "Sofia Sans Extra Condensed"', 'A'), document.fonts.load('800 34px "Sofia Sans Extra Condensed"', 'A'), document.fonts.load('34px "Black Han Sans"', '겁쟁이')]).then(() => { set(); if (store.get('poster', null)) hang(); ScrollTrigger.refresh(); });
  })();
})();
