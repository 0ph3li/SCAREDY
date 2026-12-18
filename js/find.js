/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — find us
   a fridge, a walk in the dark, a slider, a door
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, FINE, fears } = window.SY, SY = window.SY, G = window.gsap;
  const MOB = () => innerWidth <= 820;
  if (!G || !window.ScrollTrigger) return;
  let ac;
  const thud = (f, len, vol) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.4, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); } catch (e) {} };
  /* a word as big as its box */
  const fill = (i, top = 3) => { const b = i.parentElement, w = b.clientWidth * 0.98, h = b.clientHeight; i.style.transform = ''; i.style.fontSize = '200px'; const fs = (200 * w) / i.offsetWidth, k = h / (fs * 0.72); if (k < 0.8) { i.style.fontSize = (fs * k) / 0.8 + 'px'; i.style.transform = `scale(${(0.8 / k).toFixed(3)},.8)`; } else { i.style.fontSize = fs + 'px'; i.style.transform = `scaleY(${Math.min(top, k).toFixed(3)})`; } };

  /* ═══════════ 1 · the fridge ═══════════ */
  (() => {
    const sec = $('.fg'), d = $('.fg-d'), off = $('.fg-off'), out = $('.fg-n'); let open = false, busy = false, n = 0, cans = null, act = true;
    const fit = () => $$('.fg-t i, .fg-w i').forEach((i) => fill(i, 4));
    document.fonts.load('900 100px "Sofia Sans Extra Condensed"', 'FIND US').then(fit, fit); let iw = innerWidth, ih = innerHeight; addEventListener('resize', () => { if (iw !== innerWidth || (!MOB() && ih !== innerHeight)) { iw = innerWidth; ih = innerHeight; fit(); } });
    try {
      cans = new SY.Cans($('.fg-c')); cans.on = true; const m = MOB(), s = m ? 0.26 : 0.6;
      fears.forEach((f, i) => cans.add(f, { x: (i - 1.5) * (m ? 0.235 : 0.2), y: 0.36 - s / 2 + 0.005, s, rz: 0, ry: (1.5 - i) * 0.2, rx: 0, j: 0.4 }));
      G.ticker.add((t) => act && open && cans.draw(t));
      Promise.allSettled(['900 100px Anybody', '900 100px "Sofia Sans Extra Condensed"', '800 40px "Sofia Sans Extra Condensed"', '700 40px "Sofia Sans Extra Condensed"'].map((f) => document.fonts.load(f, 'SCAREDY'))).then(() => cans.items.forEach((i) => i.print()));
    } catch (e) { $('.fg-c').remove(); }
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (act = s.isActive) });
    const shut = ['the light is still on. he checks.', 'he opened it again to make sure.', 'it goes off when you close it. don\'t tell him.'];
    const set = (o) => {
      if (busy) return; busy = true; open = o; d.setAttribute('aria-expanded', o); d.setAttribute('aria-label', o ? 'close the fridge' : 'open the fridge');
      if (o) { sec.classList.add('is-open'); out.textContent = 'four cans, pretending to be a shelf.'; } else thud(90, 0.25, 0.5);
      if (RM) { G.set(d, { rotationY: o ? -112 : 0 }); G.set(off, { opacity: o ? 0 : 1 }); busy = false; if (!o) { sec.classList.remove('is-open'); out.textContent = shut[n++ % 3]; } return; }
      const tl = G.timeline({ onComplete: () => { busy = false; if (!o) { sec.classList.remove('is-open'); out.textContent = shut[n++ % 3]; } } });
      if (o) {
        tl.to(d, { rotationY: -7, duration: 0.14, ease: 'power3.out' }).to(d, { rotationY: -112, duration: 1.1, ease: 'power2.inOut' }, 0.2)
          .to(off, { keyframes: [{ opacity: 0.2, duration: 0.04 }, { opacity: 0.95, duration: 0.12 }, { opacity: 0.3, duration: 0.04 }, { opacity: 0.8, duration: 0.2 }, { opacity: 0, duration: 0.06 }] }, 0.35);
        cans && cans.items.forEach(({ st }, i) => tl.fromTo(st, { ry: Math.PI + i * 0.3 }, { ry: (1.5 - i) * 0.2, duration: 0.9, ease: 'back.out(1.6)' }, 0.75 + i * 0.09).fromTo(st, { j: 8 }, { j: 0.4, duration: 1 }, 0.75));
      } else tl.to(d, { rotationY: 0, duration: 0.5, ease: 'power3.in' }).set(off, { opacity: 1 }).to(d, { rotationY: -1.2, duration: 0.07, yoyo: true, repeat: 1 });
    };
    d.addEventListener('click', () => set(!open)); $('.fg-in').addEventListener('click', () => open && set(false)); $('.fg-in').dataset.cur = 'close it';
    if (FINE && !RM) d.addEventListener('pointerenter', () => !open && !busy && G.fromTo(d, { rotationY: 0 }, { rotationY: -3.5, duration: 0.16, yoyo: true, repeat: 1 }));
  })();

  /* ═══════════ 2 · the walk ═══════════ */
  (() => {
    const sec = $('.wk'), v = $('.wk-v'), floor = $('.wk-fl'), END = 10400, sc = { z: 0 }; let on = false, mx = 0, cx = 0, t0 = 0;
    const here = $('.wk-end b'), els = $$('[data-z]', v).map((el) => ({ el, z: +el.dataset.z, x: parseFloat(el.dataset.x || 0), y: parseFloat(el.dataset.y || 0), c: el.className }));
    const place = (t) => {
      const W = innerWidth, H = innerHeight, side = Math.max(300, Math.min(760, W * 0.48)), k = MOB() ? 0.62 : 1;
      cx += (mx - cx) * 0.06; const bob = RM ? 0 : Math.sin(sc.z / 95) * 9;
      v.style.transform = `translate3d(0,${bob.toFixed(1)}px,0) rotateY(${(cx * 5).toFixed(2)}deg) rotateZ(${(RM ? 0 : Math.sin(sc.z / 190) * 0.5).toFixed(2)}deg)`;
      floor.style.transform = `translate3d(0,${H * 0.44}px,700px) rotateX(-90deg)`; floor.style.backgroundPosition = `0 0, 0 ${-(sc.z % 400).toFixed(0)}px`;
      els.forEach((e) => {
        const d = e.z - sc.z, vis = d > -780 && d < 4200; e.el.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return;
        const far = Math.min(1, (4200 - d) / 1700), near = e.c === 'wk-end' ? 1 : e.c === 'wp' ? Math.min(1, Math.max(0, (d + 300) / 320)) : Math.min(1, Math.max(0, (d + 780) / 260));
        const fade = e.c === 'wp' ? Math.min(far, Math.max(0, (960 - d) / 260)) : far; e.el.style.opacity = Math.max(0, Math.min(fade, near)).toFixed(2);
        if (e.c === 'wp') e.el.style.transform = `translate3d(0,-50%,${-d}px) scale(${k})`;
        else if (e.c === 'cat') e.el.style.transform = `translate3d(${e.x * W}px,${H * 0.34}px,${-d}px)`;
        else if (e.c === 'wk-end') { here.style.opacity = d < 60 ? 1 : 0; here.style.top = 1300 - (H * 0.44) / k + 'px'; e.el.style.transform = `translate3d(0,${H * 0.44 - 500}px,${-d}px) scale(${k})`; }
        else e.el.style.transform = `translate3d(${e.x * side}px,${e.y * H - 160}px,${-d}px) rotateY(${e.x * -24}deg) scale(${k * 1.1})`;
        if (e.c.startsWith('sg') && !RM) e.el.style.filter = Math.sin(t * 3.1 + e.z) > 0.985 || (e.z % 700 === 0 && Math.sin(t * 17) > 0.8) ? 'brightness(.35)' : '';
      });
    };
    G.to(sc, { z: END, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: (s) => {
      /* going back? he'd rather you didn't */
      if (s.direction < 0 && s.progress > 0.08 && s.progress < 0.95 && Math.abs(s.getVelocity()) > 250) { sec.classList.add('is-back'); clearTimeout(t0); t0 = setTimeout(() => sec.classList.remove('is-back'), 700); }
    } } });
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (on = s.isActive) });
    if (FINE) addEventListener('pointermove', (e) => (mx = e.clientX / innerWidth - 0.5), { passive: true });
    place(0); G.ticker.add((t) => on && place(t));
  })();

  /* ═══════════ 3 · six fridges. h = opening hours in seoul, null = always ═══════════ */
  (() => {
    const P = [
      { n: 'euljiro', img: 'TIGER/shop.jpg', k: 'PHOTO', a: '2nd floor landing, the print shop, supyo-ro. eleven stairs.', d: 'the light is on, the press is on, somebody is always there. this is the easy one.', h: null, c: ['#d7ff1e', '#0a0809'] },
      { n: 'seongsu', img: 'FIND/seongsu.jpg', k: 'PHOTO', note: 'a small shoe repair shop or workshop from the street, lit counter', a: 'the shoe repair shop, behind the counter, next to the laces.', d: 'you have to ask a person. his name is mr. oh and he is nicer than he looks.', h: [10, 22], c: ['#ff6408', '#0a0809'] },
      { n: 'mangwon', img: 'FIND/mangwon.jpg', k: 'PHOTO', note: 'an empty laundrette at night, machines in a row', a: 'the laundrette by the market, next to dryer six.', d: 'dryer six turns on by itself. dryer six has always done that.', h: [6, 26], c: ['#b65cff', '#0a0809'] },
      { n: 'ikseon', img: 'FIND/ikseon.jpg', k: 'PHOTO', note: 'a narrow alley with old wooden doors, one half open', a: 'the second door. not the first door.', d: 'people have opened the first door. they\'re fine. they just don\'t want to talk about it.', h: [11, 23], c: ['#ff2e9a', '#0a0809'] },
      { n: 'haebangchon', img: 'FIND/haebangchon.jpg', k: 'PHOTO', note: 'a small lit doorway at night, air conditioners on the wall', a: 'the small door with the lamp, up the steps, on the left.', d: 'there are nine air conditioners outside. one of them is breathing.', h: null, c: ['#5a1fff', '#d7ff1e'] },
      { n: 'his desk', img: 'WALL/nails.png', k: 'DRAWING', a: 'under it. he\'s under there too.', d: 'by appointment. he\'ll say yes, then move to another desk.', h: 'never', c: ['#0a0809', '#ff2e9a'] },
    ];
    const sec = $('.sc'), inp = $('.sc input'), name = $('.sc-n span'), box = $('.sc-p'); let cur = -1;
    box.innerHTML = P.map((p) => `<div class="slot${p.k === 'DRAWING' ? ' slot--cut' : ''}" data-kind="${p.k}" data-img="${p.img}" data-note="${p.note || ''}"></div>`).join('');
    const pics = $$('.slot', box); pics.forEach((s, i) => SY.find(P[i].img, (im) => { im.alt = ''; s.prepend(im); s.classList.add('has-img'); }));
    const size = () => { name.style.transform = ''; name.style.fontSize = '200px'; const w = innerWidth * (MOB() ? 0.92 : 0.95), h = name.parentElement.clientHeight, long = name.textContent.length > 8, fs = (200 * (MOB() ? w : long ? w * 0.92 : Math.min(w, w * 0.64))) / name.offsetWidth; name.style.fontSize = fs + 'px'; name.style.transform = `scaleY(${Math.min(2.4, h / (fs * 0.72)).toFixed(3)})`; };
    const state = (h) => {
      if (h === null) return ['open', 'all night, every night.']; if (h === 'never') return ['hiding', 'don\'t tell him you know.'];
      const now = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', hour12: false }).format(new Date()) % 24, o = (now >= h[0] && now < h[1]) || now + 24 < h[1], z = (x) => String(x % 24).padStart(2, '0') + ':00'; return [o ? 'open now' : 'closed now', `${z(h[0])} to ${z(h[1])}, seoul time.`];
    };
    const go = () => {
      const i = +inp.value; if (i === cur) return; const first = cur < 0; cur = i; const p = P[i], [a, b] = state(p.h);
      sec.dataset.i = i; sec.style.setProperty('--bg', p.c[0]); sec.style.setProperty('--fg', p.c[1]); name.textContent = p.n; size(); $('.sc-a').textContent = p.a; $('.sc-o').innerHTML = `<b>${a}</b><br>${b}`; $('.sc-d').textContent = p.d;
      pics.forEach((s, k) => s.classList.toggle('is-on', k === i)); inp.setAttribute('aria-valuetext', p.n);
      if (!first && !RM) { G.fromTo('.sc-n', { x: -14 }, { x: 0, duration: 0.05 + i * 0.02, repeat: 2 + i * 2, yoyo: true, clearProps: 'x' }); thud(70 + i * 8, 0.14, 0.25); setTimeout(() => thud(60 + i * 8, 0.14, 0.2), 210 - i * 22); }
    };
    inp.value = 0; inp.addEventListener('input', go); document.fonts.load('900 100px "Sofia Sans Extra Condensed"', 'A').then(go, go); addEventListener('resize', size);
  })();

  /* ═══════════ 4 · knock softly and say who you are, and then say it again ═══════════ */
  (() => {
    const sec = $('.kn'), d = $('.kn-d'), k = $('.kn-k'), f = $('.kn-f'), inp = $('#who'), lab = $('label', f), say = $('.kn-s'), h = $('h2', d); let n = 0, first = '', done = false;
    const s = ['not that softly.', 'somebody dropped a cup in there.', 'footsteps. they stopped on the other side.'];
    k.addEventListener('click', () => {
      if (done) return; if (n >= 3) { inp.focus({ preventScroll: true }); return; }
      n++; thud(140, 0.12, 0.7); if (!RM) G.fromTo(d, { x: 0 }, { x: 5, duration: 0.04, yoyo: true, repeat: 3 }); say.textContent = s[n - 1];
      if (n === 3) setTimeout(() => { f.classList.add('is-on'); h.innerHTML = '…<br>'; inp.focus({ preventScroll: true }); }, RM ? 0 : 900);
    });
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const v = inp.value.trim(); if (!v) { say.textContent = 'you have to say something. silence is worse.'; return; }
      if (!first) { first = v; inp.value = ''; lab.textContent = 'say it again.'; $('.btn', f).textContent = 'it\'s still me'; say.textContent = 'they\'re talking about you in there.'; inp.focus({ preventScroll: true }); return; }
      if (v.toLowerCase() !== first.toLowerCase()) { say.textContent = `you said ${first} before. who's this?`; inp.value = ''; return; }
      done = true; inp.blur(); $('.kn-hi').textContent = `oh. hi, ${first}`; $('.kn-t').textContent = 'nobody has ever said it twice. come in, sit under any table. scaredy, 2nd floor, supyo-ro, euljiro 3-ga, seoul. monday to saturday we\'re hiding. sunday is fine.';
      thud(60, 0.5, 0.5); G.to(d, { rotationY: 104, duration: RM ? 0 : 1.5, ease: 'steps(14)' }); if (!RM) G.from('.kn-in img', { yPercent: 60, duration: 0.7, delay: 1, ease: 'back.out(1.5)' });
    });
  })();
  addEventListener('load', () => ScrollTrigger.refresh());
})();
