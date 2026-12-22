/* Joseph Bradd portfolio: header, menu, reveal, and the screening room player. */
/* bump THUMBS_V whenever a thumbnail image changes, so browsers fetch the new picture */
const THUMBS_V = '20261219';
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- the ads ---------- */
  const CATS = { drama: 'AI drama', anim: 'AI animation', ugc: 'UGC', vsl: 'VSL' };
  const v = (name, len, ver) => ({ src: `media/${name}.mp4${ver ? '?v=' + ver : ''}`, poster: `media/${name}.jpg${ver ? '?v=' + ver : ''}`, len });
  const ADS = [
    /* newest uploads first: add each new ad at the top, so it plays first and leads the grid */
    { id: 'velvaflow', cat: 'vsl', title: 'VelvaFlow', product: 'Lung spray', line: "A eucalyptus and licorice root spray, shown from inside a smoker's airways over three weeks.", ...v('vsl-velvaflow', '0:48') },
    { id: 'afterset', cat: 'ugc', title: 'Afterset', product: 'Face gel', line: 'A cold face gel for after reformer pilates, pressed on before the first meeting.', ...v('ugc-afterset', '0:37') },
    { id: 'hollow-vine', cat: 'ugc', title: 'Hollow Vine', product: 'Alcohol-free wine', line: 'A sparkling red with no alcohol, from a winemaker who quit drinking.', ...v('ugc-hollow-vine', '0:45') },
    { id: 'rain-call', cat: 'drama', title: 'Rain Call', product: 'Supplement', line: 'Gravel & Root aged black ginger and cocoa capsules, two every morning.', ...v('drama-rain-call', '1:29') },
    { id: 'torch-song', cat: 'anim', title: 'Torch Song', product: 'Digestive drops', line: 'TORCH digestive drops that ease bloating, sung by a 1950s nightclub singer.', ...v('anim-torch-song', '1:29') },
    { id: 'arms-length', cat: 'anim', title: "Arm's Length", product: 'Deodorant drops', line: 'CLEAN OPS internal deodorant drops, so a soldier home from duty can hug his daughter.', ...v('anim-arms-length', '1:33') },
    { id: 'detective-nana', cat: 'anim', title: 'Detective Nana', product: 'Energy capsules', line: 'SunSpark daily energy capsules that bring Sunday breakfast back.', ...v('anim-detective-nana', '0:47') },
    { id: 'belt-notch', cat: 'drama', title: 'The Belt Notch', product: 'Supplement', line: "SOLVÉRA daily metabolic capsules, for the hidden belly fat the scale doesn't show.", ...v('drama-belt-notch', '1:33') },
    { id: 'second-spring', cat: 'drama', title: 'Second Spring', product: 'Supplement', line: 'A daily supplement for women in their 40s, in an amber glass jar.', 
      hooks: [{ label: 'A', ...v('drama-second-spring', '1:43', 2) }, { label: 'B', ...v('drama-second-spring-B', '1:48', 2) }, { label: 'C', ...v('drama-second-spring-C', '1:49', 2) }] },
    { id: 'ember', thumb: 'ember-bloom', cat: 'ugc', also: ['vsl'], title: 'Ember Bloom', product: 'Gummies', line: 'Daily gummies, taken with morning coffee, that bring the spark back.',
      hooks: [{ label: 'A', ...v('ugc-ember-bloom', '0:17') }, { label: 'B', ...v('ugc-ember-bloom-B', '0:19') }, { label: 'C', ...v('ugc-ember-bloom-C', '0:18') }] },
    { id: 'sootless', cat: 'vsl', title: 'Sootless', product: 'Face wash', line: 'A foam face wash for firefighters that turns grey as it lifts the soot.',
      hooks: [{ label: 'A', ...v('vsl-sootless', '0:17') }, { label: 'B', ...v('vsl-sootless-B', '0:20') }, { label: 'C', ...v('vsl-sootless-C', '0:20') }] },
    { id: 'ironhorse', cat: 'drama', title: 'Ironhorse Daily', product: 'Supplement', line: 'Ironhorse Daily energy and vitality capsules, in an amber bottle.', 
      hooks: [{ label: 'A', ...v('drama-ironhorse', '1:30') }, { label: 'B', ...v('drama-ironhorse-B', '1:33') }, { label: 'C', ...v('drama-ironhorse-C', '1:31') }] },
    { id: 'glenmora', cat: 'anim', title: 'Glenmora', product: 'Debloat drops', line: 'Glenmora debloat drops that ease bloating, so the kilt pin fits again.', ...v('anim-glenmora', '1:26') },
    { id: 'gorilla', cat: 'anim', title: 'Gorilla Mode', product: 'Preworkout', line: 'A pre-workout powder. One tub, 40 servings, 40 training sessions.', ...v('anim-gorilla-mode', '2:01') },
    { id: 'lintlark', cat: 'vsl', title: 'Lintlark', product: 'Lint remover', line: 'A reusable lint and pet-hair remover. No sticky sheets, nothing to buy again.', 
      hooks: [{ label: 'A', ...v('vsl-lintlark', '1:28') }, { label: 'B', ...v('vsl-lintlark-B', '1:25') }, { label: 'C', ...v('vsl-lintlark-C', '1:25') }] },
    { id: 'repwell', cat: 'ugc', title: 'Repwell', product: 'Coaching app', line: 'An AI coaching app that builds every workout around your body.', ...v('ugc-car-yapper', '0:37') },
    { id: 'flatmates', cat: 'drama', title: 'Flatmates', product: 'Face cream', line: "A men's face cream for after shaving that doesn't leave skin shiny.", ...v('drama-skincare', '1:27') },
    { id: 'everly', cat: 'anim', title: 'Everly', product: 'Pumpkin seed oil', line: 'Pumpkin seed oil soft gels for sleeping through the night.', ...v('anim-everly', '1:09') },
    { id: 'sparewing', cat: 'vsl', title: 'SpareWing', product: 'Phone app', line: 'A phone app that looks out for you, so your guardian angel can take a day off.', ...v('vsl-sparewing', '1:00') },
    { id: 'recrown', cat: 'anim', title: 'Recrown', product: 'Hair drops', line: 'Hair drops for thinning hair, so it grows back thicker.', ...v('anim-recrown', '1:34') },
  ];

  /* ---------- header, menu, scrollspy ---------- */
  const top = $('[data-top]');
  const onScroll = () => top.classList.toggle('is-scrolled', scrollY > 30);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  const menuBtn = $('[data-menu-btn]'), menu = $('[data-menu]');
  const setMenu = open => { menu.hidden = !open; menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; top.classList.toggle('menu-open', open); };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  const navLinks = $$('.nav a');
  /* the section crossing the middle of the screen lights its link (Contact lights none) */
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.setAttribute('aria-current', a.hash === '#' + e.target.id ? 'true' : 'false'));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['home', 'work', 'services', 'process', 'mcp', 'contact'].forEach(id => spy.observe(document.getElementById(id)));

  /* back-to-top lights up at the bottom of the page */
  const totop = $('[data-totop]');
  const atBottom = () => totop.classList.toggle('lit', innerHeight + scrollY >= document.documentElement.scrollHeight - 40);
  atBottom(); addEventListener('scroll', atBottom, { passive: true });

  /* ---------- reveal on scroll ---------- */
  const rev = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; rev.observe(el); });

  /* ---------- the player and the work grid ---------- */
  const video = $('[data-video]'), screen = $('[data-screen]'), grid = $('[data-grid]');
  const playBtn = $('[data-play]'), bigPlay = $('[data-bigplay]'), muteBtn = $('[data-mute]');
  const ch = $('[data-ch]'), time = $('[data-time]'), prog = $('[data-progress]');
  const stat = $('[data-static]'), live = $('[data-live]'), hooksBox = $('[data-hooks]'), hookWrap = $('[data-hookwrap]'), screenHooks = $('[data-screen-hooks]');
  const info = $('[data-info]');
  let filter = 'all', list = ADS, idx = 0, hook = 0, shown = ADS;
  const PER_CAT = 8, ALL_TILES = 16;
  const inCat = (a, c) => a.cat === c || (a.also || []).includes(c);
  let tabCat = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const cur = () => list[idx];
  const media = ad => ad.hooks ? ad.hooks[hook] : ad;
  const lock = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';

  /* real ads first, then locked tiles (client ads under NDA) up to 8 per format, 16 in All */
  function renderGrid() {
    shown = filter === 'all' ? ADS : ADS.filter(a => inCat(a, filter));
    const real = shown.map(ad => { const i = ADS.indexOf(ad);
      const m = ad.hooks ? ad.hooks[0] : ad;
      const len = ad.hooks ? `${ad.hooks.length} hooks` : ad.len;
      const thumb = `media/thumbs/${ad.thumb || ad.id}.jpg?v=${THUMBS_V}`;
      return `<button type="button" class="card" data-i="${i}" aria-label="Play ${ad.title}, ${CATS[ad.cat]}, ${len}">
        <span class="card__img"><img src="${thumb}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${m.poster}'">
        <span class="card__len">${len}</span><span class="card__now">Now playing</span></span>
        <span class="card__t">${ad.title}</span><span class="card__s">${CATS[ad.cat]} · ${ad.product}</span></button>`;
    });
    const want = filter === 'all' ? Math.max(ALL_TILES, Math.ceil(real.length / 8) * 8) : Math.max(PER_CAT, Math.ceil(real.length / 8) * 8);
    const pool = filter === 'all' ? ADS : ADS.filter(a => inCat(a, filter));
    const locked = [];
    for (let k = 0; real.length + locked.length < want; k++) {
      const src = pool[(k + 1) % pool.length], m = src.hooks ? src.hooks[0] : src;
      const cat = CATS[src.cat];
      locked.push(`<div class="card is-locked" role="img" aria-label="Client ad under NDA">
        <span class="card__img"><img src="${m.poster}" alt="" loading="lazy"><span class="card__lock">${lock}<b>Under NDA</b></span></span>
        <span class="card__t">Client ad</span><span class="card__s">${cat} · private</span></div>`);
    }
    grid.innerHTML = real.join('') + locked.join('');
    $('[data-lib-title]').textContent = filter === 'all' ? 'All work' : CATS[filter];
  }

  function markGrid() { $$('.card[data-i]', grid).forEach(t => t.setAttribute('aria-current', +t.dataset.i === idx ? 'true' : 'false')); }

  function fillInfo(ad) {
    const m = media(ad);
    $('[data-n-title]').textContent = ad.title;
    $('[data-n-product]').textContent = ad.product;
    $('[data-n-len]').textContent = m.len;
    $('[data-n-line]').textContent = ad.line;
    $('[data-n-cat]').textContent = CATS[ad.cat];
    if (ad.hooks) {
      hookWrap.hidden = false;
      hooksBox.innerHTML = ad.hooks.map((h, i) => `<button type="button" data-hook="${i}" aria-pressed="${i === hook}" aria-label="Play hook ${h.label}">Hook ${h.label}</button>`).join('');
      screenHooks.hidden = false;
      screenHooks.innerHTML = '<span class="screen__hooks-k">Hooks</span>' + ad.hooks.map((h, i) => `<button type="button" data-hook="${i}" aria-pressed="${i === hook}" aria-label="Play hook ${h.label}">${h.label}</button>`).join('');
    } else { hookWrap.hidden = true; hooksBox.innerHTML = ''; screenHooks.hidden = true; screenHooks.innerHTML = ''; }
  }

  const queue = $('[data-queue]');
  function renderQueue() {
    const n = Math.min(3, list.length - 1), out = [];
    for (let k = 1; k <= n; k++) {
      const j = (idx + k) % list.length, ad = list[j], m = ad.hooks ? ad.hooks[0] : ad;
      const len = ad.hooks ? `${ad.hooks.length} hooks` : ad.len;
      out.push(`<button type="button" class="q" data-q="${j}" aria-label="Play ${ad.title}">
        <span class="q__img"><img src="media/thumbs/${ad.thumb || ad.id}.jpg?v=${THUMBS_V}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${m.poster}'"></span>
        <span class="q__txt"><b>${ad.title}</b><span>${CATS[ad.cat]} · ${len}</span></span></button>`);
    }
    queue.innerHTML = out.join('');
  }

  /* lightbox: the phone floats over a blurred page */
  const lb = $('[data-lb]'), lbSlot = $('[data-lb-slot]'), stageEl = $('[data-stage]'), device = $('.device');
  let lbOpen = false, lastFocus = null;
  function lbCap() {
    const ad = cur(), m = media(ad);
    $('[data-lb-title]').textContent = ad.title;
    $('[data-lb-meta]').textContent = `${CATS[ad.cat]} · ${ad.product} · ${ad.hooks ? `Hook ${m.label} of ${ad.hooks.length}` : m.len}`;
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    device.style.height = device.offsetHeight + 'px';
    lbSlot.appendChild(stageEl);
    lb.hidden = false; lbOpen = true;
    document.documentElement.classList.add('lb-open');
    requestAnimationFrame(() => lb.classList.add('is-in'));
    load(i, { play: true });
    $('.lb__x', lb).focus({ preventScroll: true });
  }
  function closeLb() {
    if (!lbOpen) return;
    lbOpen = false; video.pause();
    lb.classList.remove('is-in');
    document.documentElement.classList.remove('lb-open');
    const done = () => { lb.hidden = true; device.appendChild(stageEl); device.style.height = ''; };
    if (reduce) done(); else setTimeout(done, 260);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-lb-close]', lb).forEach(b => b.addEventListener('click', closeLb));
  const lbStep = d => { const k = shown.indexOf(cur()); const n = shown[(Math.max(k, 0) + d + shown.length) % shown.length]; load(ADS.indexOf(n), { play: true }); };
  $('[data-lb-prev]').addEventListener('click', () => lbStep(-1));
  $('[data-lb-next]').addEventListener('click', () => lbStep(1));
  document.addEventListener('keydown', e => {
    if (!lbOpen) return;
    if (e.target === bar && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') lbStep(1);
    else if (e.key === 'ArrowLeft') lbStep(-1);
    else if (e.key === 'Tab') {
      const f = $$('button:not([hidden])', lb).filter(b => b.offsetParent !== null);
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  function markTabs() { $$('[data-tab]').forEach(t => { const on = t.dataset.tab === tabCat; t.classList.toggle('is-on', on); t.setAttribute('aria-pressed', on); }); }

  function load(i, { play = false, h = 0, flash = true } = {}) {
    idx = (i + list.length) % list.length; hook = h;
    const ad = cur(), m = media(ad);
    video.src = m.src; video.poster = m.poster;
    prog.style.width = '0'; time.textContent = '0:00';
    ch.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    fillInfo(ad);
    markGrid();
    if (!tabCat || !inCat(ad, tabCat)) tabCat = ad.cat;
    markTabs();
    renderQueue();
    if (lbOpen) lbCap();
    if (flash) {
      stat.classList.remove('go'); void stat.offsetWidth; stat.classList.add('go');
      info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
    }
    live.textContent = `Loaded ${ad.title}, ${CATS[ad.cat]}, ${m.len}.`;
    if (play) video.play().catch(() => {});
  }

  function setFilter(f) {
    filter = f;
    $$('.chip').forEach(c => { const on = c.dataset.filter === f; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
    renderGrid();
    markGrid();
  }


  const toggle = () => video.paused ? video.play().catch(() => {}) : video.pause();
  playBtn.addEventListener('click', toggle);
  bigPlay.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  $('[data-prev]').addEventListener('click', () => load(idx - 1, { play: !video.paused }));
  $('[data-next]').addEventListener('click', () => load(idx + 1, { play: !video.paused }));
  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteBtn.classList.toggle('is-on', video.muted); muteBtn.setAttribute('aria-pressed', video.muted);
    muteBtn.setAttribute('aria-label', video.muted ? 'Unmute' : 'Mute');
  });
  const bar = $('[data-bar]');
  bar.setAttribute('role', 'slider'); bar.setAttribute('tabindex', '0');
  bar.setAttribute('aria-label', 'Seek'); bar.setAttribute('aria-valuemin', '0');
  const seekTo = x => {
    if (!video.duration) return;
    const r = bar.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (x - r.left) / r.width));
    video.currentTime = f * video.duration;
    prog.style.width = (f * 100) + '%';
  };
  let dragging = false;
  bar.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); dragging = true; bar.classList.add('is-drag'); bar.setPointerCapture(e.pointerId); seekTo(e.clientX); });
  bar.addEventListener('pointermove', e => { if (dragging) seekTo(e.clientX); });
  const stopDrag = () => { dragging = false; bar.classList.remove('is-drag'); };
  bar.addEventListener('pointerup', stopDrag); bar.addEventListener('pointercancel', stopDrag);
  bar.addEventListener('click', e => e.stopPropagation());
  bar.addEventListener('keydown', e => {
    if (!video.duration) return;
    if (e.key === 'ArrowRight') { video.currentTime = Math.min(video.duration, video.currentTime + 5); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { video.currentTime = Math.max(0, video.currentTime - 5); e.preventDefault(); }
  });

  const sync = () => {
    const on = !video.paused;
    screen.classList.toggle('is-playing', on);
    playBtn.classList.toggle('is-on', on);
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
  };
  video.addEventListener('play', sync); video.addEventListener('pause', sync);
  video.addEventListener('timeupdate', () => {
    time.textContent = fmt(video.currentTime);
    if (video.duration && !dragging) prog.style.width = (video.currentTime / video.duration * 100) + '%';
    if (video.duration) { bar.setAttribute('aria-valuemax', Math.round(video.duration)); bar.setAttribute('aria-valuenow', Math.round(video.currentTime)); bar.setAttribute('aria-valuetext', `${fmt(video.currentTime)} of ${fmt(video.duration)}`); }
  });
  video.addEventListener('ended', () => lbOpen ? lbStep(1) : load(idx + 1, { play: true }));

  /* a card in the grid plays in the phone */
  grid.addEventListener('click', e => {
    const t = e.target.closest('.card[data-i]'); if (!t) return;
    openLb(+t.dataset.i);
  });
  /* TikTok-style tabs on the phone: jump to the first ad of that format */
  $('[data-tabs]').addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (!t) return;
    e.stopPropagation();
    tabCat = t.dataset.tab;
    if (inCat(cur(), tabCat)) { markTabs(); return; }
    const n = ADS.findIndex(a => inCat(a, tabCat));
    if (n >= 0) load(n, { play: !video.paused || lbOpen });
  });
  queue.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) load(+b.dataset.q, { play: true }); });
  [hooksBox, screenHooks].forEach(box => box.addEventListener('click', e => { const b = e.target.closest('[data-hook]'); if (b) { e.stopPropagation(); load(idx, { play: true, h: +b.dataset.hook }); } }));
  $$('.chip').forEach(c => c.addEventListener('click', () => setFilter(c.dataset.filter)));

  /* service cards: filter the grid to that format and play its first (featured) ad in the lightbox */
  $$('[data-goto]').forEach(b => b.addEventListener('click', () => {
    setFilter(b.dataset.goto);
    tabCat = b.dataset.goto;
    openLb(ADS.indexOf(shown[0]));
  }));

  /* pause when the player scrolls out of view */
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !lbOpen && !video.paused) video.pause(); }), { threshold: .15 }).observe(screen);


  // tools strip: close the platforms dropdown on an outside click or Esc
  document.querySelectorAll('[data-kit-dd]').forEach(dd => {
    document.addEventListener('click', e => { if (dd.open && !dd.contains(e.target)) dd.open = false; });
    dd.addEventListener('keydown', e => { if (e.key === 'Escape') { dd.open = false; dd.querySelector('summary').focus(); } });
  });

  // email: open a Gmail message in a new tab and copy the address (mailto needs a mail app, most visitors have none)
  const toast = document.querySelector('[data-toast]');
  let toastT;
  const say = msg => { if (!toast) return; toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 3200); };
  document.querySelectorAll('[data-mail]').forEach(a => a.addEventListener('click', e => {
    const to = a.getAttribute('href').replace(/^mailto:/, '');
    e.preventDefault();
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '&su=' + encodeURIComponent('Ad project'), '_blank', 'noopener');
    say('Opening Gmail · ' + to);
    if (navigator.clipboard) navigator.clipboard.writeText(to).then(() => say('Opening Gmail · address copied: ' + to), () => {});
  }));

  // hero: the portrait fades through other styles, then back to the real photo, and loops
  (() => {
    const box = document.querySelector('[data-styles]'), cuts = document.querySelector('[data-style-cuts]'), hero = document.querySelector('.hero');
    if (!box || !hero) return;
    const STYLES = ['pixar', 'renaissance', 'viking', 'samurai', 'victorian', 'seventies'];
    const REAL_MS = 6500, STYLE_MS = 4500, FIRST_MS = 2500;   // the first change comes sooner after the page opens
    const layers = STYLES.map(n => {
      const pic = document.createElement('picture');
      pic.innerHTML = `<source media="(max-width: 700px)" srcset="media/hero-styles/${n}-tall.webp" type="image/webp"><img src="media/hero-styles/${n}-wide.jpg" alt="" loading="lazy" decoding="async">`;
      box.appendChild(pic);
      let cut = null;
      if (cuts) { cut = new Image(); cut.alt = ''; cut.loading = 'lazy'; cut.decoding = 'async'; cut.src = `media/hero-styles/${n}.webp`; cuts.appendChild(cut); }
      return { pic, img: pic.querySelector('img'), cut };
    });
    const ready = l => l.img.decode().then(() => l.cut && getComputedStyle(cuts).display !== 'none' ? l.cut.decode() : null).then(() => true, () => false);
    let i = -1, timer = null, busy = false, visible = true, first = true;
    const show = k => {
      layers.forEach((l, n) => { l.pic.classList.toggle('is-on', n === k); if (l.cut) l.cut.classList.toggle('is-on', n === k); });
      hero.classList.toggle('is-styled', k >= 0);
    };
    const schedule = () => { clearTimeout(timer); timer = setTimeout(step, i >= 0 ? STYLE_MS : first ? FIRST_MS : REAL_MS); };
    const resume = () => { if (visible && !document.hidden && !timer && !busy) schedule(); };
    async function step() {
      timer = null;
      if (!visible || document.hidden) return;          // paused; resume() restarts it
      busy = true;
      let next = i + 1 < layers.length ? i + 1 : -1;
      if (next >= 0) {
        const l = layers[next];
        l.img.loading = 'eager'; if (l.cut) l.cut.loading = 'eager';
        if (!(await ready(l))) next = -1;               // not loaded: show the real photo instead
      }
      busy = false;
      i = next; show(i); if (i >= 0) first = false;
      if (!timer) schedule();
    }
    new IntersectionObserver(es => { visible = es[0].isIntersecting; resume(); }, { threshold: .2 }).observe(hero);
    document.addEventListener('visibilitychange', resume);
    // load the first style straight away, so it is ready when its turn comes
    layers[0].img.loading = 'eager'; if (layers[0].cut) layers[0].cut.loading = 'eager';
    schedule();
  })();
  // light protection: no right-click menu or dragging on photos and videos (the rest of the page is untouched)
  const isMedia = el => el && el.closest && el.closest('img, video, picture, .hero__styles, .hero__cuts');
  document.addEventListener('contextmenu', e => { if (isMedia(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (isMedia(e.target)) e.preventDefault(); });
  renderGrid();
  load(0, { flash: false });
})();
