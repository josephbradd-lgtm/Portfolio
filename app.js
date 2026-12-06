/* Joseph Bradd portfolio: header, menu, reveal, and the screening room player. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- the ads ---------- */
  const CATS = { drama: 'AI drama', anim: 'AI animation', ugc: 'UGC', vsl: 'VSL' };
  const v = (name, len) => ({ src: `media/${name}.mp4`, poster: `media/${name}.jpg`, len });
  const ADS = [
    { id: 'second-spring', cat: 'drama', title: 'Second Spring', product: 'Skincare', line: 'A wife in an old stone cottage finds the jar her husband hides.', ...v('drama-second-spring', '1:43') },
    { id: 'gorilla', cat: 'anim', title: 'Gorilla Mode', product: 'Preworkout', line: 'A firefighter recruit, told as a song.', ...v('anim-gorilla-mode', '2:01') },
    { id: 'ember', cat: 'ugc', title: 'Ember Bloom', product: 'Gummies', line: 'A testimonial with B-roll. One body, three opening hooks.',
      hooks: [{ label: 'A', ...v('ugc-ember-bloom', '0:17') }, { label: 'B', ...v('ugc-ember-bloom-B', '0:19') }, { label: 'C', ...v('ugc-ember-bloom-C', '0:18') }] },
    { id: 'lintlark', cat: 'vsl', title: 'Lintlark', product: 'Lint remover', line: 'A renter, a cream velvet sofa and a long-haired black cat.', ...v('vsl-lintlark', '1:28') },
    { id: 'ironhorse', cat: 'drama', title: 'Ironhorse Daily', product: 'Supplement', line: "A farmer's wife catches him in the barn at five in the morning.", ...v('drama-ironhorse', '1:30') },
    { id: 'everly', cat: 'anim', title: 'Everly', product: 'Pumpkin seed oil', line: "A grandmother who can't sleep, told at night.", ...v('anim-everly', '1:09') },
    { id: 'repwell', cat: 'ugc', title: 'Repwell', product: 'Coaching app', line: 'A lifter in Manila talks from his car.', ...v('ugc-car-yapper', '0:37') },
    { id: 'sparewing', cat: 'vsl', title: 'SpareWing', product: 'Story ad', line: 'An old man with wings walks a young woman through a city street.', ...v('vsl-sparewing', '1:00') },
    { id: 'flatmates', cat: 'drama', title: 'Flatmates', product: 'Face cream', line: 'Two flatmates fight over one tube of face cream after a shave.', ...v('drama-skincare', '1:27') },
    { id: 'glenmora', cat: 'anim', title: 'Glenmora', product: 'Debloat drops', line: 'A Highland games strongman, sung over a folk tune.', ...v('anim-glenmora', '1:26') },
    { id: 'recrown', cat: 'anim', title: 'Recrown', product: 'Hair drops', line: "A grandmother's hair grows back, week by week.", ...v('anim-recrown', '1:34') },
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
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.setAttribute('aria-current', a.hash === '#' + e.target.id ? 'true' : 'false'));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'services', 'process', 'faq', 'contact'].forEach(id => spy.observe(document.getElementById(id)));

  /* ---------- reveal on scroll ---------- */
  const rev = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; rev.observe(el); });

  /* ---------- the screening room ---------- */
  const video = $('[data-video]'), screen = $('[data-screen]'), rail = $('[data-rail]');
  const playBtn = $('[data-play]'), bigPlay = $('[data-bigplay]'), muteBtn = $('[data-mute]');
  const led = $('[data-led]'), ch = $('[data-ch]'), time = $('[data-time]'), prog = $('[data-progress]');
  const stat = $('[data-static]'), live = $('[data-live]'), hooksBox = $('[data-hooks]');
  const notes = $$('[data-note]');
  let filter = 'all', list = ADS, idx = 0, hook = 0;

  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const cur = () => list[idx];
  const media = ad => ad.hooks ? ad.hooks[hook] : ad;

  function renderRail() {
    rail.innerHTML = list.map((ad, i) => {
      const m = ad.hooks ? ad.hooks[0] : ad;
      const len = ad.hooks ? `${ad.hooks.length} hooks` : ad.len;
      return `<button type="button" class="tile" data-i="${i}">
        <span class="tile__img"><img src="${m.poster}" alt="" loading="lazy"><span class="tile__len">${len}</span></span>
        <span class="tile__name">${ad.title}</span><span class="tile__cat">${CATS[ad.cat]}</span></button>`;
    }).join('');
  }

  function markRail() {
    $$('.tile', rail).forEach((t, i) => t.setAttribute('aria-current', i === idx ? 'true' : 'false'));
    const t = $$('.tile', rail)[idx];
    if (t) { const r = rail.getBoundingClientRect(), b = t.getBoundingClientRect();
      if (b.left < r.left || b.right > r.right) rail.scrollBy({ left: b.left - r.left - 8, behavior: 'smooth' }); }
  }

  function fillNotes(ad) {
    const m = media(ad);
    $('[data-n-title]').textContent = ad.title;
    $('[data-n-product]').textContent = ad.product;
    $('[data-n-len]').textContent = m.len;
    $('[data-n-line]').textContent = ad.line;
    $('[data-n-cat]').textContent = CATS[ad.cat];
    $('[data-n-dk]').textContent = ad.hooks ? 'Format · pick a hook' : 'Format';
    if (ad.hooks) {
      hooksBox.hidden = false;
      hooksBox.innerHTML = ad.hooks.map((h, i) => `<button type="button" data-hook="${i}" aria-pressed="${i === hook}" aria-label="Play hook ${h.label}">${h.label}</button>`).join('');
    } else { hooksBox.hidden = true; hooksBox.innerHTML = ''; }
  }

  function load(i, { play = false, h = 0, flash = true } = {}) {
    idx = (i + list.length) % list.length; hook = h;
    const ad = cur(), m = media(ad);
    video.src = m.src; video.poster = m.poster;
    prog.style.width = '0'; time.textContent = '0:00';
    ch.textContent = `CH ${String(ADS.indexOf(ad) + 1).padStart(2, '0')} / ${ADS.length}`;
    fillNotes(ad);
    markRail();
    if (flash) {
      stat.classList.remove('go'); void stat.offsetWidth; stat.classList.add('go');
      notes.forEach(n => { n.classList.remove('swap'); void n.offsetWidth; n.classList.add('swap'); });
    }
    live.textContent = `Loaded ${ad.title}, ${CATS[ad.cat]}, ${m.len}.`;
    if (play) video.play().catch(() => {});
  }

  function setFilter(f, { play = false } = {}) {
    filter = f;
    list = f === 'all' ? ADS : ADS.filter(a => a.cat === f);
    $$('.chip').forEach(c => { const on = c.dataset.filter === f; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
    renderRail(); rail.scrollLeft = 0;
    load(0, { play });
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
  $('[data-full]').addEventListener('click', () => {
    if (video.requestFullscreen) video.requestFullscreen(); else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  });
  $('[data-bar]').addEventListener('click', e => {
    if (!video.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    video.currentTime = ((e.clientX - r.left) / r.width) * video.duration;
  });

  const sync = () => {
    const on = !video.paused;
    screen.classList.toggle('is-playing', on);
    playBtn.classList.toggle('is-on', on);
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    led.classList.toggle('on', on);
  };
  video.addEventListener('play', sync); video.addEventListener('pause', sync);
  video.addEventListener('timeupdate', () => {
    time.textContent = fmt(video.currentTime);
    if (video.duration) prog.style.width = (video.currentTime / video.duration * 100) + '%';
  });
  video.addEventListener('ended', () => load(idx + 1, { play: true }));

  rail.addEventListener('click', e => { const t = e.target.closest('.tile'); if (t) load(+t.dataset.i, { play: true }); });
  hooksBox.addEventListener('click', e => { const b = e.target.closest('[data-hook]'); if (b) load(idx, { play: true, h: +b.dataset.hook }); });
  $$('.chip').forEach(c => c.addEventListener('click', () => setFilter(c.dataset.filter)));
  $('[data-rail-prev]').addEventListener('click', () => rail.scrollBy({ left: -rail.clientWidth * .8, behavior: 'smooth' }));
  $('[data-rail-next]').addEventListener('click', () => rail.scrollBy({ left: rail.clientWidth * .8, behavior: 'smooth' }));

  /* service cards jump to the player with that format */
  $$('[data-goto]').forEach(b => b.addEventListener('click', () => {
    setFilter(b.dataset.goto);
    document.getElementById('work').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  /* pause when the player scrolls out of view */
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !video.paused) video.pause(); }), { threshold: .15 }).observe(screen);

  renderRail();
  load(0, { flash: false });
})();
