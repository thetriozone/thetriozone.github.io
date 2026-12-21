/* The Trio Zone · site v20. Gentle motion only; everything stays still for "reduce motion". */
(() => {
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---- intro: once per visit, a click skips it ---- */
const intro = $('#intro'), showIntro = intro && getComputedStyle(intro).display !== 'none';
if (intro) {
  try { sessionStorage.setItem('tz_intro', '1'); } catch (e) {}
  const end = () => intro.remove();
  intro.addEventListener('click', () => { intro.classList.add('skip'); setTimeout(end, 320); });
  intro.addEventListener('animationend', e => { if (e.animationName === 'introOut') end(); });
  setTimeout(end, 2400);
}
const afterIntro = f => setTimeout(f, showIntro ? 1150 : 120);

/* ---- navigation bar ---- */
const nav = $('.nav');
const onScrollNav = () => nav && nav.classList.toggle('solid', scrollY > 40);
/* ---- phone and tablet menu ---- */
const menub = $('.menub');
if (menub && nav) {
  const shut = () => { nav.classList.remove('open'); menub.setAttribute('aria-expanded', 'false'); };
  menub.addEventListener('click', () => { const o = nav.classList.toggle('open'); menub.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  nav.querySelectorAll('ul a').forEach(a => a.addEventListener('click', shut));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) shut(); });
}
addEventListener('scroll', onScrollNav, { passive: true }); onScrollNav();

/* ---- videos load only when asked (YouTube) ---- */
$$('.lite').forEach(b => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.id + '?autoplay=1&rel=0';
  f.title = b.getAttribute('aria-label') || 'Video'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
  const d = document.createElement('div'); d.className = 'video'; d.appendChild(f); b.replaceWith(d);
}));

/* ---- soft reveal while scrolling ---- */
const REVEAL = '.sec-head,.card,.gallery figure,.about>*,.strip .wrap>div,.video,.feat,.clip,.beast,.rev,.ncard,.sbhero,.phones figure,.s4,.tl li,.story>div:first-child,.wx,.creators figure,.facts,.final .wrap>*,.seen';
const done = el => { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); };
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; io.unobserve(el);
  if (el.classList.contains('endpop')) { el.classList.add('in'); return; }
  el.classList.add('in'); setTimeout(() => done(el), 1500);
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
if (!RM) {
  $$(REVEAL).forEach(el => {
    if (el.closest('.hero')) return;
    const sibs = [...el.parentElement.children].filter(x => x.matches(REVEAL));
    const i = sibs.indexOf(el); if (i > 0) el.style.setProperty('--d', Math.min(i, 5) * .08 + 's');
    el.classList.add('rv'); io.observe(el);
  });
  $$('.endpop').forEach(el => io.observe(el));
}

/* ---- soft light that follows the mouse on cards (mouse only) ---- */
if (FINE) $$('.card,.ncard,.rev,.sbhero,.feat,.facts').forEach(el => {
  el.classList.add('glow');
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

/* ---- depth: header pictures move a little slower than the page ---- */
const par = $$('[data-par]');
if (par.length && !RM) {
  let tick = false;
  const run = () => {
    tick = false; const small = innerWidth <= 700;
    par.forEach(el => {
      const host = el.closest('.hero') || el.parentElement, r = host.getBoundingClientRect();
      if (small || r.bottom < 0 || r.top > innerHeight) { if (small) el.style.transform = ''; return; }
      el.style.transform = 'translate3d(0,' + (-r.top * parseFloat(el.dataset.par)).toFixed(1) + 'px,0)';
    });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
}

/* ---- background videos: none for "reduce motion", paused when not seen ---- */
$$('.bgvid').forEach(v => {
  if (RM) { v.remove(); return; }
  new IntersectionObserver(es => es.forEach(e => {
    if (v.dataset.hold) return;
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  })).observe(v);
});

/* ---- Behind the Wall: small films play while they are seen, and the giant's eye follows you ---- */
$$('.bgvid2').forEach(v => {
  if (RM) { v.controls = true; return; }
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .3 }).observe(v);
});
const eye = $('.eye');
if (eye && !RM) {
  const look = (x, y) => {
    const r = eye.parentElement.getBoundingClientRect(), dx = x - (r.left + r.width * .694), dy = y - (r.top + r.height * .228), d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / (r.width * .4));
    eye.style.setProperty('--ex', (dx / d * m * 30).toFixed(1) + '%'); eye.style.setProperty('--ey', (dy / d * m * 33).toFixed(1) + '%');
  };
  if (FINE) addEventListener('pointermove', e => { if (scrollY < innerHeight) look(e.clientX, e.clientY); }, { passive: true });
  else {
    addEventListener('touchstart', e => look(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    let n = 0; setInterval(() => { if (scrollY < innerHeight && !document.hidden) { const r = eye.parentElement.getBoundingClientRect(); n++; look(r.left + r.width * [.3, .3, .9, .5][n % 4], r.top + r.height * [.8, .8, .5, .9][n % 4]); } }, 2600);
  }
  const r0 = eye.parentElement.getBoundingClientRect(); look(r0.left + r0.width * .3, r0.top + r0.height * .8);      // first he looks at the boy
}

/* ---- Behind the Wall: the stage (run, glide, kite, dive) and the lantern at the end ---- */
const stage = $('.stage');
if (stage) {
  const tabs = $$('.st-tabs button'), panes = $$('.dg'), ren = $('.a-run');
  const pick = i => { tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i)); panes.forEach((p, k) => p.classList.toggle('on', k === i)); $('.st-tip').textContent = panes[i].dataset.tip; };
  tabs.forEach((t, i) => {
    t.addEventListener('click', e => { e.stopPropagation(); pick(i); });
    t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = (i + d + tabs.length) % tabs.length; tabs[n].focus(); pick(n); } });
  });
  const steer = e => { const r = stage.getBoundingClientRect(); stage.style.setProperty('--py', Math.max(0, Math.min(1, (e.clientY - r.top) / (r.height * .72))).toFixed(3)); };
  stage.addEventListener('pointermove', steer, { passive: true });
  stage.addEventListener('pointerdown', e => { steer(e); if (!RM && !e.target.closest('.st-ui') && !ren.classList.contains('jump')) ren.classList.add('jump'); });
  ren.addEventListener('animationend', () => ren.classList.remove('jump'));
  new IntersectionObserver(es => es.forEach(e => stage.classList.toggle('off', !e.isIntersecting))).observe(stage);
}
const lampEnd = $('.bwend');
if (lampEnd && FINE && !RM) lampEnd.addEventListener('pointermove', e => { const r = lampEnd.getBoundingClientRect(); lampEnd.style.setProperty('--lx', e.clientX - r.left + 'px'); lampEnd.style.setProperty('--ly', e.clientY - r.top + 'px'); }, { passive: true });

/* ---- characters step in ---- */
afterIntro(() => $$('.pop[data-solo]').forEach(p => p.classList.add('on')));

/* ---- home: the two games take turns in the header ---- */
$$('.show').forEach(h => {
  const scenes = $$('.scene', h), groups = $$('.ng', h), pops = $$('.pop', h), tabs = $$('.stabs button', h), vid = $('.bgvid', h);
  let cur = 0, timer = null, auto = !RM, seen = true;
  const go = n => {
    cur = (n + scenes.length) % scenes.length;
    [scenes, groups, tabs].forEach(list => list.forEach((x, k) => x.classList.toggle('on', k === cur)));
    pops.forEach((x, k) => x.classList.toggle('on', k === cur));
    tabs.forEach((x, k) => x.setAttribute('aria-selected', k === cur));
    groups.forEach((x, k) => x.toggleAttribute('inert', k !== cur));
    if (vid && !RM && vid.isConnected) { if (cur === 0) { delete vid.dataset.hold; vid.play().catch(() => {}); } else { vid.dataset.hold = 1; vid.pause(); } }
  };
  const stop = () => { clearInterval(timer); timer = null; h.classList.remove('ticking'); };
  const start = () => { stop(); if (!auto || !seen || document.hidden) return; void h.offsetWidth; h.classList.add('ticking'); timer = setInterval(() => go(cur + 1), 9000); };
  tabs.forEach((b, k) => {
    b.addEventListener('click', () => { auto = false; stop(); go(k); });
    b.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; tabs[n].focus(); tabs[n].click(); } });
  });
  new IntersectionObserver(es => { seen = es[0].isIntersecting; seen ? start() : stop(); }, { threshold: .35 }).observe(h);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  groups.forEach((x, k) => x.toggleAttribute('inert', k !== 0));
  afterIntro(() => { pops[0] && pops[0].classList.add('on'); start(); });
});

/* ---- Last Light: explore the worlds ---- */
$$('.wx').forEach(w => {
  const tabs = $$('.wt', w), panes = $$('.wp', w);
  const go = (n, focus) => {
    tabs.forEach((t, k) => { t.classList.toggle('on', k === n); t.setAttribute('aria-selected', k === n); t.tabIndex = k === n ? 0 : -1; });
    panes.forEach((p, k) => { p.classList.toggle('on', k === n); p.hidden = false; p.toggleAttribute('inert', k !== n); });
    if (focus) tabs[n].focus();
    const nx = panes[(n + 1) % panes.length]; const im = nx && $('img', nx); if (im) im.loading = 'eager';
  };
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => go(k));
    t.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); go((k + d + tabs.length) % tabs.length, true); }
    });
  });
  go(0);
});

/* ---- Season Burst: see every look of a hero ---- */
const dlg = $('#looks');
if (dlg && dlg.showModal) {
  const cards = $$('.sbhero[data-hero]'), fig = $('.lk-fig', dlg), row = $('.lk-row', dlg);
  let hi = 0, li = 0, x0 = null, seq = 0;
  const H = cards.map(c => ({ key: c.dataset.hero, name: c.dataset.name, season: c.dataset.season, col: c.style.getPropertyValue('--c'), looks: c.dataset.looks.split(','), faces: c.dataset.faces.split(',') }));
  const src = (h, l) => 'img/sb/look_' + h.key + '_' + h.looks[l].toLowerCase() + '.webp';
  const showLook = l => {
    const h = H[hi]; li = (l + 4) % 4;
    $('.lk-look', dlg).textContent = h.looks[li] + ' look';
    $$('button', row).forEach((b, k) => { b.classList.toggle('on', k === li); b.setAttribute('aria-pressed', k === li); });
    fig.classList.remove('in');
    const s = src(h, li), im = new Image(), t0 = performance.now(), my = ++seq;
    im.onload = () => setTimeout(() => {
      if (my !== seq) return;
      fig.src = s; fig.alt = h.name + ' in the ' + h.looks[li] + ' look'; requestAnimationFrame(() => fig.classList.add('in'));
    }, Math.max(0, 220 - (performance.now() - t0)));
    im.src = s;
  };
  const showHero = (n, l = 0) => {
    hi = (n + H.length) % H.length; const h = H[hi];
    dlg.style.setProperty('--c', h.col);
    $('.lk-season', dlg).textContent = h.season + ' hero'; $('h3', dlg).textContent = h.name;
    row.innerHTML = h.looks.map((n2, k) => '<button type="button"><img src="img/sb/f_' + h.faces[k] + '.png" alt="" width="52" height="52">' + n2 + '</button>').join('');
    $$('button', row).forEach((b, k) => b.addEventListener('click', () => showLook(k)));
    h.looks.forEach((_, k) => { new Image().src = src(h, k); });
    showLook(l);
  };
  cards.forEach((c, k) => $$('.sbpic,.lkbtn', c).forEach(b => b.addEventListener('click', () => { showHero(k); dlg.showModal(); })));
  $('.lk-x', dlg).addEventListener('click', () => dlg.close());
  $('.lk-prev', dlg).addEventListener('click', () => showHero(hi - 1));
  $('.lk-next', dlg).addEventListener('click', () => showHero(hi + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') showHero(hi + 1); if (e.key === 'ArrowLeft') showHero(hi - 1); });
  const st = $('.lk-stage', dlg);
  st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  st.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) showLook(li + (dx < 0 ? 1 : -1)); }, { passive: true });
}

/* ---- picture viewer for the gallery ---- */
const lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = '<img alt="">'; document.body.appendChild(lb);
lb.addEventListener('click', () => lb.classList.remove('on'));
addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('on'); });
$$('.gallery a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const i = $('img', a); lb.firstChild.src = a.href; lb.firstChild.alt = i.alt; lb.classList.add('on'); }));

/* ---- guardians ---- */
$$('.guards').forEach(g => {
  const sl = $$('.gs', g), th = $$('.gt', g); let i = 0, t, x0 = null;
  const go = n => { i = (n + sl.length) % sl.length; sl.forEach((x, k) => x.classList.toggle('on', k === i)); th.forEach((x, k) => x.classList.toggle('on', k === i)); };
  const auto = () => { clearInterval(t); if (!RM) t = setInterval(() => { if (!document.hidden) go(i + 1); }, 6500); };
  $('.prev', g).onclick = () => { go(i - 1); auto(); }; $('.next', g).onclick = () => { go(i + 1); auto(); };
  th.forEach((b, k) => b.onclick = () => { go(k); auto(); });
  g.addEventListener('pointerenter', () => clearInterval(t)); g.addEventListener('pointerleave', auto);
  const s = $('.gslides', g);
  s.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  s.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); auto(); } }, { passive: true });
  auto();
});

/* ---- countdowns ---- */
$$('.cd').forEach(c => {
  const to = new Date(c.dataset.to).getTime(), b = $$('b', c);
  const tick = () => {
    const d = Math.max(0, to - Date.now()) / 1000;
    [d / 86400, d % 86400 / 3600, d % 3600 / 60, d % 60].forEach((x, k) => { if (b[k]) b[k].textContent = String(Math.floor(x)).padStart(2, '0'); });
    if (d <= 0) { clearInterval(iv); c.outerHTML = '<span class="out">OUT NOW!</span>'; }
  };
  const iv = setInterval(tick, 1000); tick();
});

/* ---- music: off until you turn it on ---- */
$$('.music').forEach(btn => {
  let a = null, on = false, fade = null;
  const ramp = (to, then) => {
    clearInterval(fade);
    fade = setInterval(() => { const v = a.volume + (to > a.volume ? .02 : -.03); if ((to > a.volume && v >= to) || (to <= a.volume && v <= to)) { a.volume = Math.max(0, to); clearInterval(fade); then && then(); } else a.volume = Math.min(1, Math.max(0, v)); }, 40);
  };
  const set = v => { on = v; btn.classList.toggle('on', v); btn.setAttribute('aria-pressed', v); btn.setAttribute('aria-label', v ? 'Turn music off' : 'Play music'); $('.ml', btn).textContent = v ? 'Music on' : 'Music'; };
  btn.addEventListener('click', () => {
    if (!a) { a = new Audio(btn.dataset.src); a.loop = true; a.preload = 'auto'; a.volume = 0; }
    if (!on) { a.play().then(() => { set(true); ramp(.32); }).catch(() => {}); }
    else { set(false); ramp(0, () => a.pause()); }
  });
  document.addEventListener('visibilitychange', () => { if (!a || !on) return; document.hidden ? a.pause() : a.play().catch(() => {}); });
});
})();
