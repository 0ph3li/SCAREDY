/* ═══════════════════════════════════════════════════════════════
   SCAREDY 겁쟁이 — shared
   the fears, the box, the pulse, the image slots,
   the star with the shakes, the letters that duck
   concept, design & code by ghostly.grl ♥
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const G = window.gsap;
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem('sy-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem('sy-' + k, JSON.stringify(v)); } catch (e) {} },
  };
  const SY = (window.SY = { $, $$, RM, FINE, store });
  if (G && window.ScrollTrigger) G.registerPlugin(ScrollTrigger);

  /* ═══════════ the four fears. can = gradient top → bottom, pop = the colour of the roar on it ═══════════ */
  SY.fears = [
    { id: 'monday', rows: ['monday', 'monday'], ko: '월요일', taste: 'blood orange · chilli', mg: 80, when: '07:00, sunday night at the latest',
      say: 'it comes every week and every week you act surprised. tastes like the alarm, but nice about it.',
      can: ['#ff6408', '#ff6408', '#ff2e9a', '#5a1fff'], pop: '#5a1fff', bg: '#d7ff1e', word: '#ff2e9a', ink: '#0a0809' },
    { id: 'unknown-caller', name: 'unknown caller', rows: ['unknown', 'caller'], ko: '모르는 번호', taste: 'yuzu · green tea', mg: 100, when: 'whenever you are holding the phone',
      say: 'nobody has ever called with something good. very sour, then suddenly quiet, then it rings again.',
      can: ['#d7ff1e', '#d7ff1e', '#ffc400', '#ff6408'], pop: '#ff6408', bg: '#5a1fff', word: '#b65cff', ink: '#fff6fd' },
    { id: 'we-need-to-talk', name: 'we need to talk', rows: ['we need', 'to talk'], ko: '우리 얘기 좀 해', taste: 'green plum · ginger', mg: 120, when: 'twenty minutes after "hey"',
      say: 'four words, no full stop. starts sweet. the ginger is waiting for you at the end of the sentence.',
      can: ['#5a1fff', '#5a1fff', '#b65cff', '#ff2e9a'], pop: '#ff2e9a', bg: '#ff6408', word: '#0a0809', ink: '#0a0809' },
    { id: 'seen-23-41', name: 'seen 23:41', rows: ['seen', '23:41'], ko: '읽씹', taste: 'black grape · sea salt', mg: 140, when: '23:42, 23:43, 23:44',
      say: 'two small ticks and then nothing. our strongest can. the salt is not from the sea.',
      can: ['#19d3ff', '#19d3ff', '#5a8dff', '#5a1fff'], pop: '#d7ff1e', bg: '#ff2e9a', word: '#d7ff1e', ink: '#0a0809' },
  ];
  SY.price = 3500;

  /* ═══════════ smooth scroll ═══════════ */
  if (window.Lenis && G && !RM) {
    const lenis = (SY.lenis = new Lenis({ duration: 1.05, smoothWheel: true }));
    lenis.on('scroll', ScrollTrigger.update);
    G.ticker.add((t) => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
  }

  /* ═══════════ image slots: her file goes in when it's there. webp / png / jpg all work ═══════════ */
  SY.find = (path, ok, no) => {
    const base = path.replace(/\.\w+$/, ''), ext = path.match(/\.(\w+)$/)[1];
    const tries = [ext, ...['webp', 'png', 'jpg'].filter((e) => e !== ext)];
    const img = new Image(); img.decoding = 'async';
    img.onload = () => ok(img);
    img.onerror = () => { tries.shift(); if (tries.length) img.src = `img/${base}.${tries[0]}`; else if (no) no(); };
    img.src = `img/${base}.${tries[0]}`;
  };
  $$('.slot[data-img]').forEach((s) => SY.find(s.dataset.img, (img) => { img.alt = s.dataset.alt || ''; s.prepend(img); s.classList.add('has-img'); }));

  /* ═══════════ header ═══════════ */
  const hd = $('.hd'), page = document.body.dataset.page;
  $$('.hd-nav a').forEach((a) => { if (a.getAttribute('href') === page + '.html') a.setAttribute('aria-current', 'page'); });
  let last = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - last) > 6) { hd.classList.toggle('is-hidden', y > 200 && y > last && !document.body.classList.contains('is-menu')); last = y; }
    const p = y / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    $$('.js-bpm').forEach((b) => (b.textContent = Math.round(72 + p * 96)));
  }, { passive: true });
  const mb = $('.hd-menu');
  const menu = (on) => { document.body.classList.toggle('is-menu', on); mb.setAttribute('aria-expanded', on); mb.textContent = on ? 'close' : 'menu'; SY.lenis && (on ? SY.lenis.stop() : SY.lenis.start()); };
  mb.addEventListener('click', () => menu(!document.body.classList.contains('is-menu')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('is-menu')) menu(false); });

  /* ═══════════ the box ═══════════ */
  SY.box = () => store.get('box', []);
  const paint = () => $$('.js-box').forEach((b) => (b.textContent = SY.box().reduce((n, i) => n + i.n, 0)));
  SY.add = (id, label) => {
    const b = SY.box(), k = b.find((i) => i.id === id && i.label === label);
    k ? k.n++ : b.push({ id, label, n: 1 });
    store.set('box', b); paint(); tsk();
    const h = $('.hd-box'); hd.classList.remove('is-hidden'); h.classList.remove('is-bump'); void h.offsetWidth; h.classList.add('is-bump');
  };
  paint();

  /* ═══════════ tsk: the sound of a can opening, only when you take one ═══════════ */
  let ac;
  const tsk = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime, len = ac.sampleRate * 0.6, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) { const s = i / ac.sampleRate; d[i] = (Math.random() * 2 - 1) * (s < 0.018 ? 1 : 0.28 * Math.exp(-s * 7)); }
      const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = buf; f.type = 'highpass'; f.frequency.value = 3200; g.gain.value = 0.22;
      src.connect(f).connect(g).connect(ac.destination); src.start(t);
    } catch (e) {}
  };

  /* ═══════════ seoul ═══════════ */
  const clock = () => {
    const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()), h = +t.slice(0, 2) % 24;
    $$('.js-clock').forEach((e) => (e.textContent = t));
    $$('.js-awake').forEach((e) => (e.textContent = h < 5 ? 'the tiger is awake. he heard a noise.' : h < 9 ? 'the presses just started. he jumped.' : h < 18 ? 'the tiger is working, under the desk.' : 'he is checking that the door is locked.'));
  };
  clock(); setInterval(clock, 15000);
  $$('.js-year').forEach((e) => (e.textContent = new Date().getFullYear()));

  /* ═══════════ cursor ═══════════ */
  const cur = $('.cur');
  if (cur && FINE && G) {
    document.documentElement.classList.add('has-cur');
    const x = G.quickTo(cur, 'x', { duration: 0.12, ease: 'power3' }), y = G.quickTo(cur, 'y', { duration: 0.12, ease: 'power3' });
    addEventListener('pointermove', (e) => {
      x(e.clientX); y(e.clientY);
      const t = e.target.closest && e.target.closest('a, button, input, [data-cur]'), l = t && t.closest('[data-cur]');
      if (l) $('b', cur).textContent = l.dataset.cur;
      cur.classList.toggle('is-hot', !!l); cur.classList.remove('is-off');
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => cur.classList.add('is-off'));
  }

  /* ═══════════ footer letters duck when you come close ═══════════ */
  const big = $('.ft-big'), say = $('.js-ft');
  if (big) {
    const ws = [105, 62, 118, 70, 96, 60, 112];
    big.innerHTML = [...'SCAREDY'].map((c, i) => `<span aria-hidden="true" style="font-stretch:${ws[i]}%">${c}</span>`).join('');
    const ls = $$('span', big), down = new Set();
    const fitBig = () => { big.style.fontSize = '100px'; const t = ls.reduce((n, l) => n + l.offsetWidth, 0); big.style.fontSize = (100 * innerWidth * 0.985) / t + 'px'; };
    document.fonts.load('900 100px Anybody', 'SCAREDY').then(fitBig, fitBig); addEventListener('resize', fitBig);
    const duck = (l, i) => {
      if (RM || !G || down.has(i)) return; down.add(i);
      G.to(l, { yPercent: 96, duration: 0.16, ease: 'power3.in', overwrite: true });
      if (say) say.textContent = down.size === 7 ? 'nobody here.' : down.size > 3 ? 'stop it.' : 'they can hear you.';
      setTimeout(() => {
        G.timeline().to(l, { yPercent: 68, duration: 0.5, ease: 'power1.out' }).to(l, { yPercent: 68, duration: 0.5 })
          .to(l, { yPercent: 0, duration: 0.7, ease: 'elastic.out(1,.6)', onStart: () => { down.delete(i); if (say && !down.size) say.textContent = 'okay. hi.'; } });
      }, 1500 + Math.random() * 1400);
    };
    big.addEventListener('pointermove', (e) => ls.forEach((l, i) => { const r = l.getBoundingClientRect(); if (e.clientX > r.left - 20 && e.clientX < r.right + 20) duck(l, i); }));
    big.addEventListener('pointerdown', () => ls.forEach(duck));
  }

  /* ═══════════ when you leave, and the code for a real roar ═══════════ */
  const title = document.title;
  document.addEventListener('visibilitychange', () => (document.title = document.hidden ? 'hello? …hello?' : title));
  const code = 'ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a'; let keys = [];
  SY.roar = () => { const r = document.createElement('div'); r.className = 'roar'; r.lang = 'ko'; r.textContent = '어흥'; document.body.append(r); setTimeout(() => (r.textContent = '…'), 900); setTimeout(() => r.remove(), 1700); };
  addEventListener('keydown', (e) => { keys = [...keys, e.key].slice(-10); if (keys.join() === code) SY.roar(); });

  console.log('%cSCAREDY 겁쟁이', 'font: 900 28px Anybody, Impact; color: #ff2e9a');
  console.log(`
        /\\_/\\
       ( O.O )   you opened the console. he screamed.
        > ^ <    (try SY.roar(), he's practising)
       /  ♥  \\
      (_|   |_)  ghostly.grl ♥`);
})();
