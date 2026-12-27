/* Iraada — concept prototype. All figures are illustrative. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const STILL = params.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEMO = params.get('demo') || '';
  const G = window.gsap && !STILL ? window.gsap : null;
  if (G && window.ScrollTrigger) G.registerPlugin(window.ScrollTrigger);
  window.IRAADA = { STILL };

  /* ---------- icons (Lucide-style, 24px grid, 1.8 stroke) ---------- */
  const IC = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20"/>',
    mic: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.2.7 3.5 2.6 3.5 5.2"/>',
    spark: '<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/><path d="M19 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
    heart: '<path d="M12 20.5s-8-4.9-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 6.1-8 11-8 11z"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c1.6 1.6 3.6 2.4 6 2.4s4.4-.8 6-2.4v-4.5M22 9v6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.2 5.2 7 7M17 17l1.8 1.8M18.8 5.2 17 7M7 17l-1.8 1.8"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8.5L2 8.5z"/>',
    volume: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.5-1.5 1.6-2.2 3-2.2s2.500.7 3 2.2M14.500 10h4M14.500 14h3"/>',
    pulse: '<path d="M3 12h4l2.500-6 4 12 2.500-6H21"/>',
    rupee: '<path d="M7 4h10M7 8.500h10M7 4c5 0 7 1.800 7 4.500S12 13 7 13l7.500 7"/>',
    file: '<path d="M6 3h8l4.500 4.500V21H6z"/><path d="M14 3v4.500h4.500M9 13h6M9 17h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(IC[n] || '').replace(/(\d)\.(\d)00/g, '$1.$2')}</svg>`;
  const paintIcons = (root = document) => $$('i[data-ic]', root).forEach(el => { el.outerHTML = svg(el.dataset.ic); });
  paintIcons();

  /* ---------- helpers ---------- */
  const inr = n => Math.round(n).toLocaleString('en-IN');
  const lakh = l => l >= 100 ? `${(l / 100).toFixed(l % 100 === 0 ? 0 : 2).replace(/0$/, '').replace(/\.$/, '')} Cr` : `${Math.round(l)} L`;
  const toast = (t) => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 3200); };
  const fillRange = el => { const p = (el.value - el.min) / (el.max - el.min) * 100; el.style.setProperty('--p', p + '%'); };
  $$('input[type=range]').forEach(el => { fillRange(el); el.addEventListener('input', () => fillRange(el)); });
  const countTo = (el, to, fmt = v => inr(v), dur = 1) => {
    if (!G) { el.textContent = fmt(to); return; }
    const o = { v: 0 }; G.to(o, { v: to, duration: dur, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v); } });
  };

  /* ---------- do-not-call switch ---------- */
  const callsBtn = $('#callsToggle');
  callsBtn.addEventListener('click', () => {
    const off = callsBtn.getAttribute('aria-checked') === 'true';
    callsBtn.setAttribute('aria-checked', String(!off));
    $('#callsState').textContent = off ? 'Allowed' : 'Off';
    toast(off ? 'Calls allowed. An adviser may ring you once, in a slot you choose.' : 'Sales calls are off. Nobody will ring you.');
  });

  /* ---------- pricing model (illustrative) ---------- */
  const RATE = [[18, 70], [20, 72], [25, 80], [30, 100], [35, 135], [40, 195], [45, 290], [50, 440], [55, 680]];
  const ratePerLakh = age => {
    for (let i = 1; i < RATE.length; i++) if (age <= RATE[i][0]) {
      const [a0, r0] = RATE[i - 1], [a1, r1] = RATE[i];
      return r0 + (r1 - r0) * (age - a0) / (a1 - a0);
    }
    return 680;
  };
  const S = { age: 27, gender: 'f', smoker: 'n', income: 9, spend: 40, loans: 12, savings: 6, deps: ['spouse'], kids: 1, years: 20, goals: ['edu', 'home'] };
  const C = { plan: 'balanced', cover: 150, term: 33, ci: true, acc: true, wop: false, invest: 0, locked: false, custom: false };
  const premiumYear = (cover, term, r) => {
    let p = ratePerLakh(S.age) * cover * (S.gender === 'f' ? .86 : 1) * (S.smoker === 'y' ? 1.55 : 1) * (1 + (term - 30) * .012);
    let m = 1; if (r.ci) m += .18; if (r.acc) m += .06; if (r.wop) m += .04;
    return p * m;
  };
  const GOALS = { edu: ["Children's education", k => 20 * Math.max(k, 1)], home: ['Home stays yours', () => 0], parents: ["Parents' care", () => 15], wedding: ['A family wedding', () => 10], retire: ["Spouse's retirement", () => 25] };
  const needCalc = () => {
    const annual = S.spend * 12 / 100; // lakh
    const pv = annual * (1 - Math.pow(1.01, -S.years)) / .01;
    let goals = 0; S.goals.forEach(g => { goals += GOALS[g][1](S.kids); });
    if (S.kids === 0 && S.goals.includes('edu')) goals -= 20;
    const raw = pv + S.loans + goals - S.savings;
    const cover = Math.min(500, Math.max(25, Math.ceil(raw / 25) * 25));
    return { annual, pv, goals, raw, cover };
  };
  const runway = cover => {
    const annual = S.spend * 12 / 100; let c = S.savings + cover - (cover > 0 ? S.loans : 0); const pts = [Math.max(c, 0)]; let yrs = 0;
    for (let t = 0; t < 40; t++) { c = c * 1.07 - annual * Math.pow(1.06, t); if (c <= 0) { pts.push(0); break; } pts.push(c); yrs = t + 1; }
    return { pts, yrs };
  };


  /* ---------- Monte Carlo engine: every plan is tested against thousands of random futures ---------- */
  const MC = { N: 5000, mu: .07, sd: .10, inf: .06, infSd: .015, illShare: .2, accShare: .12, target: .9, treat: 12 };
  const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  const goalSum = () => { let g = 0; S.goals.forEach(k => { g += GOALS[k][1](S.kids); }); if (S.kids === 0 && S.goals.includes('edu')) g -= 20; return g; };
  // One run = one possible future: the year the shock hits, whether it is a death or a critical illness,
  // and a fresh market return and inflation figure for every year. Returns the share of futures that stay funded.
  function simulate(cfg, N, opt = {}) {
    const r = rng(opt.seed || 20261210), annual = S.spend * 12 / 100, Y = S.years, goals = goalSum();
    const goalYear = Math.min(Y - 1, 12), investY = (cfg.invest || 0) * 12 / 100000;
    const premL = cfg.cover ? premiumYear(cfg.cover, C.term, cfg) / 100000 : 0;
    const ciSum = cfg.ci ? Math.min(50, Math.max(10, cfg.cover * .25)) : 0;
    const paths = opt.paths ? Array.from({ length: Y + 1 }, () => []) : null;
    let ok = 0;
    for (let s = 0; s < N; s++) {
      const d = opt.today ? 0 : Math.floor(r() * Y), ill = !opt.today && r() < MC.illShare, accident = r() < MC.accShare;
      let c = S.savings, f = 1;
      for (let t = 0; t < d; t++) { c = c * (1 + MC.mu + MC.sd * gauss(r)) + investY; f *= 1 + Math.max(0, MC.inf + MC.infSd * gauss(r)); }
      if (ill) { if (c + ciSum >= (MC.treat + annual) * f + (cfg.wop ? 0 : premL)) ok++; continue; }
      c += cfg.cover + (cfg.acc && accident ? Math.min(50, cfg.cover * .5) : 0) - S.loans * Math.max(0, 1 - d / 15);
      let alive = c >= 0; if (!alive) c = 0;
      if (paths) paths[0].push(c);
      for (let t = d; t < Y; t++) {
        const g1 = gauss(r), g2 = gauss(r);
        if (alive) { c = c * (1 + MC.mu + MC.sd * g1) - annual * f; if (t === Math.max(goalYear, d)) c -= goals * f; if (c < 0) { alive = false; c = 0; } }
        f *= 1 + Math.max(0, MC.inf + MC.infSd * g2);
        if (paths) paths[t - d + 1].push(c);
      }
      if (alive) ok++;
    }
    return { conf: ok / N, paths };
  }
  const pctl = (arr, p) => { const a = arr.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(p * a.length))]; };
  // The agent's search step: smallest cover (in steps of Rs 25 lakh) that reaches the confidence target.
  function findCover(riders, invest) {
    for (let cv = 25; cv <= 500; cv += 25) if (simulate({ ...riders, cover: cv, invest }, 2000).conf >= MC.target) return cv;
    return null;
  }
  const pc = v => Math.round(v * 100);

  /* ---------- router ---------- */
  const VIEWS = ['home', 'plan', 'learn', 'ask', 'track', 'care'];
  let current = null;
  function go() {
    let v = (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
    if (!VIEWS.includes(v)) v = 'home';
    if (v === current) return;
    current = v;
    $$('.view').forEach(el => el.classList.toggle('on', el.id === 'v-' + v));
    $$('[data-nav]').forEach(a => a.dataset.nav === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    window.scrollTo(0, 0); if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    document.dispatchEvent(new CustomEvent('view', { detail: v }));
    if (G) {
      G.fromTo('#v-' + v, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out', clearProps: 'transform' });
      if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 60);
    }
    enter[v] && enter[v]();
  }
  const enter = {};
  window.addEventListener('hashchange', go);
  window.addEventListener('scroll', () => $('#top').classList.toggle('scrolled', scrollY > 8), { passive: true });

  /* ---------- HOME animations ---------- */
  let homeDone = false;
  enter.home = () => {
    if (!G || homeDone) return; homeDone = true;
    G.from('#v-home .rv', { opacity: 0, y: 26, duration: .8, ease: 'power3.out', stagger: .08, delay: .05 });
    G.from('.float', { opacity: 0, scale: .9, y: 20, duration: .7, ease: 'back.out(1.6)', stagger: .15, delay: .6 });
    $$('.float').forEach((f, i) => G.to(f, { y: i % 2 ? 8 : -8, duration: 3 + i * .6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 }));
    const c = $('[data-count]'); countTo(c, +c.dataset.count, inr, 1.6);
    if (window.ScrollTrigger) {
      window.ScrollTrigger.batch('#v-home .rv2', { start: 'top 88%', once: true, onEnter: els => G.from(els, { opacity: 0, y: 30, duration: .7, ease: 'power3.out', stagger: .08 }) });
      G.to('#steps .prog', { width: '100%', ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 75%', end: 'top 30%', scrub: .6 } });
      G.from('#steps .step', { opacity: 0, y: 20, stagger: .12, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '#steps', start: 'top 80%', once: true } });
      G.to('.hero-photo img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
  };

  /* ---------- PLAN wizard ---------- */
  let step = 0;
  const bind = (id, key, fmt) => { const el = $('#' + id), out = $('#' + id + 'V'); const f = () => { S[key] = +el.value; out.textContent = fmt(+el.value); }; el.addEventListener('input', f); f(); };
  bind('age', 'age', v => v); bind('income', 'income', lakh); bind('spend', 'spend', v => inr(v * 1000));
  bind('loans', 'loans', lakh); bind('savings', 'savings', lakh); bind('kids', 'kids', v => v); bind('years', 'years', v => v);
  $$('[data-group]').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', g).forEach(c => c.setAttribute('aria-checked', String(c === b))); S[g.dataset.group] = b.dataset.v;
  }));
  $$('[data-multi]').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on));
    S[g.dataset.multi] = $$('.chip[aria-pressed=true]', g).map(c => c.dataset.v);
  }));
  function showStep(n, dir = 1) {
    step = n;
    $$('.q').forEach(q => q.classList.toggle('on', +q.dataset.q === n));
    $$('#progress li').forEach(li => { const s = +li.dataset.s; li.classList.toggle('on', s === n); li.classList.toggle('done', s < n); $('.k', li).innerHTML = s < n ? svg('check') : s + 1; });
    $('#back').style.visibility = n === 0 ? 'hidden' : 'visible';
    $('#next').innerHTML = (n === 3 ? 'Run my scenarios ' : 'Continue ') + svg('arrow');
    if (G) G.fromTo(`.q[data-q="${n}"] > *`, { opacity: 0, x: 24 * dir }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out', stagger: .06, clearProps: 'transform' });
  }
  $('#next').addEventListener('click', () => step < 3 ? showStep(step + 1) : run());
  $('#back').addEventListener('click', () => step > 0 && showStep(step - 1, -1));

  function run() {
    $$('.q').forEach(q => q.classList.remove('on')); $('#qnav').style.display = 'none';
    $('#running').classList.add('on');
    $$('#progress li').forEach(li => { const s = +li.dataset.s; li.classList.toggle('on', s === 4); li.classList.toggle('done', s < 4); if (s < 4) $('.k', li).innerHTML = svg('check'); });
    const items = $$('#runList li'); items.forEach(i => i.classList.remove('ok'));
    const total = MC.N * 3, n = $('#runN'), fg = $('#ringFg');
    if (!G) { showResults(); return; }
    const o = { v: 0 };
    G.to(o, { v: total, duration: 2.6, ease: 'power1.inOut', onUpdate: () => { n.textContent = inr(o.v); fg.style.strokeDashoffset = 427 * (1 - o.v / total); const k = Math.floor(o.v / total * 4.2); items.forEach((it, i) => it.classList.toggle('ok', i < k)); }, onComplete: () => setTimeout(showResults, 350) });
  }

  const PLANS = {
    essential: { name: 'Essential', sub: 'Pure term cover', riders: { ci: false, acc: false, wop: false }, pts: ['Full cover for your family', 'Lowest cost for the amount', 'Add riders later if life changes'], eg: 'SBI Life plan of this type: Smart Shield Plus', prods: ['smart_shield_plus'] },
    balanced: { name: 'Balanced', sub: 'Term cover with health riders', riders: { ci: true, acc: true, wop: false }, pts: ['Full cover for your family', 'Lump sum on a critical illness', 'Extra payout for an accident'], eg: 'SBI Life Smart Shield Plus with the Accident Benefit Rider', prods: ['smart_shield_plus', 'rider_acc', 'gap_ci'] },
    grow: { name: 'Protect + Grow', sub: 'Cover plus a goal fund', riders: { ci: true, acc: true, wop: true }, pts: ['Everything in Balanced', 'Premium waiver if you cannot work', 'Monthly goal fund for education'], eg: 'SBI Life Smart Shield Plus with a goal plan alongside', prods: ['smart_shield_plus', 'rider_acc', 'gap_ci'] }
  };
  let NEED = null, REC = 'balanced', CONF = {};
  const planPrice = k => { const p = PLANS[k]; const inv = k === 'grow' ? Math.round(S.income * 100000 * .05 / 12 / 100) * 100 : 0; return { prem: premiumYear(NEED.cover, C.term, p.riders) / 12, inv }; };

  function showResults() {
    const t0 = performance.now();
    NEED = needCalc(); C.term = Math.max(10, Math.min(40, 60 - S.age)); C.custom = false;
    const noDeps = S.deps.length === 0 && S.kids === 0;
    // agent step: search for the smallest cover that keeps the family funded in 90% of simulated futures
    NEED.rule = NEED.cover; NEED.mc = findCover(PLANS[noDeps ? 'essential' : 'balanced'].riders, 0);
    NEED.cover = Math.max(NEED.rule, NEED.mc || 0); C.cover = NEED.cover;
    CONF = {}; Object.keys(PLANS).forEach(k => { CONF[k] = simulate({ cover: NEED.cover, ...PLANS[k].riders, invest: planPrice(k).inv }, MC.N).conf; });
    CONF.none = simulate({ cover: 0 }, MC.N).conf;
    const outlay = k => { const p = planPrice(k); return (p.prem + p.inv) * 12 / (S.income * 100000); };
    const afford = Object.keys(PLANS).filter(k => outlay(k) <= (k === 'grow' ? .09 : .05));
    const hit = afford.filter(k => CONF[k] >= MC.target).sort((a, b) => outlay(a) - outlay(b));
    REC = noDeps || !afford.length ? 'essential' : hit.length ? hit[0] : afford.slice().sort((a, b) => CONF[b] - CONF[a])[0];
    NEED.ms = Math.max(1, Math.round(performance.now() - t0));
    $('#running').classList.remove('on'); $('#stage').style.display = 'none'; $$('#progress li').forEach(li => { const s = +li.dataset.s; li.classList.toggle('on', s === 4); li.classList.toggle('done', s < 4); if (s < 4) $('.k', li).innerHTML = svg('check'); }); $('#results').classList.add('on');
    // need figure
    const fig = $('#needFig'); const cr = NEED.cover >= 100;
    const fmt = v => cr ? `₹${(v / 100).toFixed(2)}<small>Cr</small>` : `₹${Math.round(v)}<small>lakh</small>`;
    if (G) { const o = { v: 0 }; G.to(o, { v: NEED.cover, duration: 1.2, ease: 'power2.out', onUpdate: () => { fig.innerHTML = fmt(o.v); } }); } else fig.innerHTML = fmt(NEED.cover);
    $('#needLine').textContent = `Enough to replace ₹${inr(S.spend * 1000)} a month for ${S.years} years, clear what you owe and fund your goals in ${pc(CONF[REC])} out of 100 simulated futures.`;
    const buffer = NEED.cover - NEED.raw;
    const parts = [['Living costs for ' + S.years + ' years', NEED.pv, '#292075'], ['Loans cleared', S.loans, '#00b5ef'], ['Goals funded', NEED.goals, '#c2185b'], ['Buffer for bad markets and rising prices', buffer, '#8f88d6']].filter(p => p[1] >= 1);
    const tot = parts.reduce((a, p) => a + p[1], 0);
    $('#stackBar').innerHTML = parts.map(p => `<span style="width:${p[1] / tot * 100}%;background:${p[2]}"></span>`).join('');
    $('#stackLegend').innerHTML = parts.map(p => `<li><i style="background:${p[2]}"></i>${p[0]}<b class="num">₹${lakh(p[1])}</b></li>`).join('') + `<li class="minus"><i style="background:var(--line)"></i>Less savings and cover you already have<b class="num">− ₹${lakh(S.savings)}</b></li>`;
    renderPlans(); renderTrace(); selectPlan(REC, true);
    if (G) {
      G.from('#stackBar span', { scaleX: 0, duration: .8, ease: 'power3.out', stagger: .12, delay: .2 });
      G.from('#results > *', { opacity: 0, y: 26, duration: .6, ease: 'power3.out', stagger: .09 });
    }
    window.scrollTo(0, 0); if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
  }
  function renderPlans() {
    $('#plans').innerHTML = Object.keys(PLANS).map(k => {
      const p = PLANS[k], pr = planPrice(k);
      return `<button class="card plan" role="radio" aria-checked="false" data-plan="${k}">
        ${k === REC ? '<span class="pill berry tag">' + svg('spark') + 'Best fit for you</span>' : ''}
        <span class="radio">${svg('check')}</span>
        <div><h3>${p.name}</h3><span class="sub">${p.sub}</span></div>
        <div class="price num">₹${inr(pr.prem)}<small>a month${pr.inv ? ', plus ₹' + inr(pr.inv) + ' invested' : ''}</small></div>
        <div class="conf ${CONF[k] >= MC.target ? 'hi' : CONF[k] >= .75 ? 'mid' : 'lo'}"><span class="conf-bar"><i style="width:${pc(CONF[k])}%"></i></span><span><b class="num">${pc(CONF[k])}%</b> of futures stay funded</span></div>
        <ul>${p.pts.map(t => `<li>${svg('check')}<span>${t}</span></li>`).join('')}</ul>
        <span class="eg">${p.eg}</span></button>`;
    }).join('');
    $$('.plan').forEach(b => b.addEventListener('click', () => selectPlan(b.dataset.plan)));
  }
  function selectPlan(k, first) {
    C.plan = k; Object.assign(C, PLANS[k].riders); C.cover = NEED.cover; C.custom = false; C.invest = planPrice(k).inv;
    $$('.plan').forEach(b => b.setAttribute('aria-checked', String(b.dataset.plan === k)));
    $$('[data-rider]').forEach(t => t.setAttribute('aria-checked', String(C[t.dataset.rider])));
    const cv = $('#cover'), tm = $('#term'); cv.value = C.cover; tm.value = C.term; fillRange(cv); fillRange(tm);
    const share = (planPrice(k).prem * 12 / (S.income * 100000) * 100).toFixed(1);
    const why = {
      essential: S.deps.length === 0 && S.kids === 0 ? `Nobody relies on your income yet, so a simple term plan is enough for now. Lock in today's low rate and add riders when your life changes.` : `The cheapest way to give your family the full ₹${lakh(NEED.cover)}. It holds up in ${pc(CONF.essential)}% of simulated futures. The misses are mostly critical illnesses, which this plan does not pay for.`,
      balanced: `At ${S.age}, this plan keeps your family funded in ${pc(CONF.balanced)}% of ${inr(MC.N)} simulated futures for about ${share}% of your income. Essential is cheaper but drops to ${pc(CONF.essential)}%, because a critical illness would not be covered.`,
      grow: `This holds up in ${pc(CONF.grow)}% of simulated futures. The cover handles the worst case and the goal fund builds a cushion in the years nothing goes wrong.`
    }[k];
    $('#whyMain').textContent = (k === REC ? 'Why this one: ' : 'About this option: ') + why;
    $('#whySub').textContent = k === REC ? 'Iraada picks the lowest-cost plan that clears its 90% confidence target and stays within a safe share of your income. It earns nothing extra on a costlier plan.' : `Iraada's pick for your numbers is still ${PLANS[REC].name}.`;
    updateLab(first); renderFit(k);
  }
  // The real SBI Life plans behind the chosen option, matched to this person's goals and budget.
  function renderFit(k) {
    const SBI = window.SBI; if (!SBI) return;
    const ids = PLANS[k].prods.slice(), small = NEED.cover <= 25;
    if (small) ids[0] = 'saral_jeevan';
    if (k === 'grow') { ids.push(S.goals.includes('edu') && S.kids > 0 ? (S.income >= 12 ? 'scholar_plus' : 'platina_young') : S.goals.includes('retire') ? 'retire_smart_plus' : 'ewealth_plus'); }
    const why = { smart_shield_plus: `Pure term cover of ₹${lakh(NEED.cover)}. This is what pays your family the full amount.`, saral_jeevan: `A simple standard term plan for a cover of ₹${lakh(NEED.cover)}.`, rider_acc: 'Adds an extra payout if death is caused by an accident.', gap_ci: 'The simulation counts on a lump sum for a critical illness. SBI Life does not sell that add-on today, so Iraada flags it instead of hiding it.', scholar_plus: `Your ₹${inr(planPrice('grow').inv)} a month goal fund, invested for your child's education. Premiums are waived if you are not around.`, platina_young: 'A guaranteed amount for your child, with premiums waived if you are not around.', retire_smart_plus: 'Builds a retirement fund for your spouse from the monthly goal amount.', ewealth_plus: `Your ₹${inr(planPrice('grow').inv)} a month goal fund, invested in market-linked funds with no entry charge.` };
    const items = ids.map(id => SBI.byId[id]).filter(Boolean);
    $('#fit').innerHTML = `<div class="fit-head"><div><span class="eyebrow"><i></i>Real plans behind this option</span><h3 class="display" style="margin-top:8px">What ${PLANS[k].name} is made of at SBI Life.</h3></div><span class="pill plain">${svg('layers')}From SBI Life's public brochures, ${SBI.asOf}</span></div>
      <div class="fit-list">${items.map(p => `<div class="fit-item${p.type === 'gap' ? ' gapi' : ''}"><span class="pill ${p.type === 'gap' ? 'berry' : 'plain'}" style="justify-self:start">${p.cat}</span><h4>${p.name}</h4><p class="fwhy">${why[p.id] || ''}</p><ul>${p.facts.slice(0, 3).map(f => `<li>${svg('check')}<span>${f}</span></li>`).join('')}</ul>${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${svg('link')}Official page</a>` : ''}</div>`).join('')}</div>
      <p class="small muted">${SBI.note}</p>`;
  }
  function renderTrace() {
    const steps = [
      ['Read your answers', `Age ${S.age}, ₹${lakh(S.income)} income, ₹${inr(S.spend * 1000)} monthly expenses, ${S.years} years of support needed.`],
      ['Worked out the basic need', `₹${lakh(NEED.rule)} from living costs, loans and goals, less what you already have.`],
      ['Simulated the future', `${inr(MC.N * 3)} runs: ${inr(MC.N)} random futures for each of three plans. Each run draws the year a shock hits, whether it is a death or a critical illness, and a new market return and inflation rate every year.`],
      ['Searched for the right cover', NEED.mc ? `Tested cover from ₹25 lakh to ₹5 crore. ₹${lakh(NEED.mc)} is the smallest amount that clears 90% confidence${NEED.mc > NEED.rule ? ', so the basic need was raised.' : ', so the basic need already has a margin.'}` : 'Tested cover from ₹25 lakh to ₹5 crore. No amount reaches 90% without illness cover, so the basic need is used.'],
      ['Checked your budget', `${PLANS[REC].name} costs ${(planPrice(REC).prem * 12 / (S.income * 100000) * 100).toFixed(1)}% of your income, inside the 5% safe limit.`],
      ['Picked and explained', `${PLANS[REC].name} at ₹${lakh(NEED.cover)}: ${pc(CONF[REC])}% confidence, against ${pc(CONF.none)}% with no cover at all.`]
    ];
    $('#trace').innerHTML = `<div class="trace-head"><div><span class="eyebrow"><i></i>How Iraada decided</span><h3 class="display" style="margin-top:8px">Six steps, shown in full.</h3></div><span class="pill plain">${svg('clock')}Ran on your device in ${NEED.ms} ms</span></div><ol class="trace-list">${steps.map((s, i) => `<li><span class="k">${i + 1}</span><div><b>${s[0]}</b><p>${s[1]}</p></div></li>`).join('')}</ol>`;
  }
  function updateLab(first) {
    const cfg = { cover: C.cover, ci: C.ci, acc: C.acc, wop: C.wop, invest: C.invest };
    const prem = premiumYear(C.cover, C.term, cfg) / 12;
    C.prem = prem;
    $('#coverV').textContent = lakh(C.cover); $('#termV').textContent = C.term;
    const conf = simulate(cfg, MC.N).conf; C.conf = conf;
    $('#kWith').textContent = pc(conf) + '%'; $('#kWithout').textContent = pc(CONF.none) + '%';
    $('#chartTitle').textContent = `If your income stopped today: where the family's money could go over ${S.years} years`;
    const hint = $('#mcHint');
    if (conf >= MC.target) { hint.className = 'mc-hint ok'; hint.innerHTML = svg('check') + `<span>This clears Iraada's 90% confidence target.</span>`; }
    else {
      const fix = findCover(cfg, cfg.invest);
      hint.className = 'mc-hint';
      hint.innerHTML = svg('spark') + (fix && fix !== C.cover ? `<span>Below the 90% target. ₹${lakh(fix)} of cover would reach it.</span><button class="btn btn-ghost btn-sm" id="applyFix">Apply ₹${lakh(fix)}</button>` : `<span>Below the 90% target. ${C.ci ? 'A longer support period or higher savings would help.' : 'Switch on critical illness cover: no cover amount reaches 90% without it.'}</span>`);
      const b = $('#applyFix'); if (b) b.addEventListener('click', () => { C.cover = fix; C.custom = true; const cv = $('#cover'); cv.value = fix; fillRange(cv); updateLab(); toast(`Cover set to ₹${lakh(fix)}. Confidence is now above 90%.`); });
    }
    drawFan(simulate(cfg, 1200, { today: true, paths: true }).paths, simulate({ cover: 0 }, 600, { today: true, paths: true }).paths, first);
    $('#actName').textContent = PLANS[C.plan].name + ' plan' + (C.custom ? ', customised' : '') + ` · ₹${lakh(C.cover)} for ${C.term} years · ${pc(conf)}% confidence`;
    $('#actPrice').textContent = `₹${inr(prem)} a month` + (C.invest ? ` + ₹${inr(C.invest)} invested` : '');
    syncPolicy();
  }
  ['cover', 'term'].forEach(id => $('#' + id).addEventListener('input', e => { C[id] = +e.target.value; C.custom = true; updateLab(); }));
  $$('[data-rider]').forEach(t => t.addEventListener('click', () => { const on = t.getAttribute('aria-checked') !== 'true'; t.setAttribute('aria-checked', String(on)); C[t.dataset.rider] = on; C.custom = true; updateLab(); }));

  // Fan chart: the shaded band holds 8 in 10 simulated futures, the solid line is the middle one.
  function drawFan(paths, none, animate) {
    const W = 520, H = 300, L = 58, R = 14, T = 16, B = 34, n = paths.length - 1;
    const lo = paths.map(a => pctl(a, .1)), mid = paths.map(a => pctl(a, .5)), hi = paths.map(a => pctl(a, .9)), nm = none.map(a => pctl(a, .5));
    const max = Math.max(...hi, 10) * 1.06;
    const x = i => L + (W - L - R) * i / n, y = v => T + (H - T - B) * (1 - v / max);
    const line = pts => pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    const band = line(hi) + ' ' + lo.map((v, i) => [x(i), y(v)]).reverse().map(p => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + 'Z';
    let h = '';
    [0, .25, .5, .75, 1].map(f => f * max / 1.06).forEach(t => { h += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="#e6e3dc" stroke-width="1"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">₹${lakh(t)}</text>`; });
    const stepX = n > 24 ? 10 : 5; for (let t = 0; t <= n; t += stepX) h += `<text x="${x(t)}" y="${H - 10}" text-anchor="middle">${t ? 'Yr ' + t : 'Today'}</text>`;
    h += `<path id="pBand" d="${band}" fill="#292075" opacity=".14"/><path id="pW" d="${line(mid)}" fill="none" stroke="#292075" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const out = nm.findIndex(v => v <= 0), cut = out < 0 ? nm : nm.slice(0, out + 1);
    h += `<path d="${line(cut)}" fill="none" stroke="#c2185b" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="${x(cut.length - 1)}" cy="${y(cut[cut.length - 1])}" r="5" fill="#fff" stroke="#c2185b" stroke-width="2.5"/>`;
    if (out >= 0) h += `<text x="${Math.min(x(out) + 12, W - 190)}" y="${y(0) - 14}" style="fill:#8e1043;font-weight:600">No cover: money gone ${out <= 1 ? 'within a year' : 'by year ' + out}</text>`;
    h += `<text x="${x(n) - 4}" y="${Math.max(T + 10, y(hi[n]) - 6)}" text-anchor="end" style="fill:#4b4770">Good markets</text><text x="${x(n) - 4}" y="${Math.min(y(0) - 6, y(lo[n]) + 14)}" text-anchor="end" style="fill:#4b4770">Poor markets</text>`;
    $('#runway').innerHTML = h;
    if (G && animate) { const p = $('#pW'), len = p.getTotalLength(); G.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out', delay: .5 }); G.from('#pBand', { opacity: 0, duration: 1, delay: 1.1 }); }
  }
  $('#redo').addEventListener('click', () => { $('#results').classList.remove('on'); $('#stage').style.display = ''; $('#qnav').style.display = ''; showStep(0, -1); });
  $('#lock').addEventListener('click', () => { C.locked = true; handoff(); trackStep = 1; syncPolicy(); renderTL(); toast('Plan locked. Nothing is charged until you finish KYC.'); location.hash = '#track'; });
  enter.plan = () => { if (!$('#results').classList.contains('on') && !$('#running').classList.contains('on')) showStep(step); };

  /* ---------- LEARN ---------- */
  const MODS = [
    { t: 'Term insurance in three minutes', d: 'The simplest cover there is, and why it is so cheap.', m: 3, s: [
      ['What you are buying', 'A promise. If you die during the policy term, the insurer pays your family a fixed amount. If you outlive the term, nothing is paid and that is the plan working as intended.', 'Think of it as renting a safety net, not buying an investment.'],
      ['Why it costs so little', 'Most people outlive their term, so the insurer pays few claims and can charge a small premium for a large cover.', 'A healthy 25-year-old can get ₹1 crore of cover for roughly the price of a monthly phone bill.'],
      { q: 'A term plan pays out when…', o: ['The policy term ends', 'The insured person dies during the term', 'The market goes up'], a: 1, why: 'It is pure protection. No payout at the end is the reason the premium stays low.' }] },
    { t: 'Why 25 is cheaper than 35', d: 'Your premium is fixed on the day you buy.', m: 2, s: [
      ['Price is set once', 'A term premium is fixed for the whole term on the day you buy. Buy younger and healthier, and you keep that lower price for decades.', 'Two friends, same cover. The one who waited ten years pays more every single year afterwards.'],
      ['Health changes the answer', 'A diagnosis in your thirties can raise the premium or make cover hard to get at all. Buying early locks in your good health.', 'Try the "cost of waiting" slider below.'],
      { q: 'When is a term premium decided?', o: ['It changes every year', 'On the day you buy, for the full term', 'When you turn 40'], a: 1, why: 'Level premium: what you sign for is what you pay.' }] },
    { t: 'ULIP, endowment or term + invest?', d: 'Three ways to mix cover with savings.', m: 4, s: [
      ['Three shapes', 'Term: cover only. Endowment: cover plus a guaranteed sum, lower returns. ULIP: cover plus market-linked funds, with a five-year lock-in.', 'None is wrong. Each fits a different person.'],
      ['How to choose', 'First fix the cover your family needs with term. Then decide where the leftover savings go. A ULIP suits long goals if you will stay invested ten years or more.', 'The planner shows both routes side by side under "Protect + Grow".'],
      { q: 'What should you fix first?', o: ['Expected returns', 'The cover your family needs', 'The tax saving'], a: 1, why: 'Protection is the job. Returns and tax are extras.' }] },
    { t: 'Riders, decoded', d: 'Small add-ons that change what is covered.', m: 3, s: [
      ['What a rider is', 'An optional add-on to your base plan. Critical illness pays on diagnosis. Accident cover pays extra. Premium waiver keeps the policy alive if you cannot work.', 'Each costs a few percent more. Take the ones that match a real risk in your life.'],
      { q: 'A premium waiver rider…', o: ['Returns all premiums at the end', 'Keeps the policy running if you are disabled', 'Doubles the cover'], a: 1, why: 'The insurer pays the remaining premiums for you.' }] },
    { t: 'What happens in a claim', d: 'The moment the policy exists for.', m: 3, s: [
      ['The steps', 'The nominee tells the insurer, submits the death certificate, ID and bank details, and the insurer pays into the nominee\'s account. Death claims without investigation must be settled within 15 days.', 'Keep your nominee updated and tell them the policy exists. Most delays come from missing papers.'],
      ['Honesty at purchase', 'Claims are most often disputed when health or habits were hidden on the form. Declare everything. After three years a policy cannot be questioned on those grounds.', 'Iraada asks plainly and never fills the form for you.'],
      { q: 'The best way to protect a future claim is…', o: ['Buy the costliest plan', 'Declare health and habits truthfully', 'Buy from two insurers'], a: 1, why: 'Full disclosure is what makes a claim smooth.' }] },
    { t: 'Tax, briefly', d: 'What you save, and what stays tax-free.', m: 2, s: [
      ['Two sections to know', 'Under the old tax regime, premiums count towards the Section 80C deduction of up to ₹1.5 lakh. The death benefit your family receives is tax-free under Section 10(10D).', 'The new tax regime does not give the 80C deduction. Tax rules change, so check the current year.'],
      { q: 'The payout your family receives on a death claim is…', o: ['Taxed as income', 'Tax-free', 'Taxed at 30%'], a: 1, why: 'Section 10(10D) keeps the death benefit tax-free.' }] }
  ];
  const doneMods = new Set();
  function renderMods() {
    $('#mods').innerHTML = MODS.map((m, i) => `<button class="card mod ${doneMods.has(i) ? 'done' : ''}" data-m="${i}">
      <div class="top-r"><span class="no num">${String(i + 1).padStart(2, '0')}</span>${doneMods.has(i) ? '<span class="pill good">' + svg('check') + 'Done</span>' : '<span class="pill plain">' + svg('clock') + m.m + ' min</span>'}</div>
      <h3>${m.t}</h3><p>${m.d}</p><div class="meta"><span>${m.s.length - 1} card${m.s.length - 1 === 1 ? '' : 's'}</span><span>1 quick check</span><span>+50 XP</span></div></button>`).join('');
    $$('.mod').forEach(b => b.addEventListener('click', () => openLesson(+b.dataset.m)));
    $('#xpN').textContent = doneMods.size; $('#xpBar').style.width = doneMods.size / MODS.length * 100 + '%'; $('#xpPts').textContent = doneMods.size * 50 + ' XP';
  }
  let L = { m: 0, i: 0, ok: false };
  function openLesson(m) { L = { m, i: 0, ok: false }; $('#modal').classList.add('on'); $('#lessonTitle').innerHTML = '<i></i>Lesson ' + (m + 1) + ' · ' + MODS[m].t; drawSlide(); if (G) G.fromTo('.sheet', { y: 40, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: .4, ease: 'power3.out' }); $('#modalX').focus(); }
  function closeLesson() { $('#modal').classList.remove('on'); }
  function drawSlide() {
    const mod = MODS[L.m], s = mod.s[L.i], last = L.i === mod.s.length - 1;
    $('#dots').innerHTML = mod.s.map((_, i) => `<i class="${i <= L.i ? 'on' : ''}"></i>`).join('');
    if (Array.isArray(s)) $('#slide').innerHTML = `<h3>${s[0]}</h3><p>${s[1]}</p><div class="egbox">${s[2]}</div>`;
    else {
      $('#slide').innerHTML = `<h3>Quick check</h3><p>${s.q}</p><div class="opts">${s.o.map((o, i) => `<button class="opt" data-o="${i}">${o}</button>`).join('')}</div><div class="fb" id="fb" role="status"></div>`;
      $$('.opt').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.o; $$('.opt').forEach(x => x.classList.remove('wrong'));
        if (i === s.a) { b.classList.add('right'); $('#fb').textContent = 'Correct. ' + s.why; L.ok = true; $('#lNext').disabled = false; if (G) G.fromTo(b, { scale: .97 }, { scale: 1, duration: .4, ease: 'elastic.out(1,.5)' }); }
        else { b.classList.add('wrong'); $('#fb').textContent = 'Not quite. Have another look.'; }
      }));
    }
    $('#lPrev').style.visibility = L.i ? 'visible' : 'hidden';
    $('#lNext').innerHTML = (last ? 'Finish ' : 'Next ') + svg(last ? 'check' : 'arrow');
    $('#lNext').disabled = last && !L.ok;
    if (G) G.fromTo('#slide', { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: .35, ease: 'power3.out' });
  }
  $('#lNext').addEventListener('click', () => { const mod = MODS[L.m]; if (L.i < mod.s.length - 1) { L.i++; drawSlide(); } else { doneMods.add(L.m); closeLesson(); renderMods(); toast('Lesson complete. +50 XP'); } });
  $('#lPrev').addEventListener('click', () => { if (L.i) { L.i--; drawSlide(); } });
  $('#modalX').addEventListener('click', closeLesson);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeLesson(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLesson(); });

  const JARGON = [['Premium', 'What you pay the insurer, monthly or yearly, to keep the cover running.'], ['Sum assured', 'The amount your family receives if a claim is made. Also called the cover.'], ['Nominee', 'The person you name to receive the money. Keep this up to date.'], ['Rider', 'An optional add-on, such as critical illness cover, for a little extra premium.'], ['Free-look period', '30 days after you receive the policy to cancel and get a refund.'], ['Claim settlement ratio', 'Out of every 100 claims received in a year, how many the insurer paid.']];
  $('#flips').innerHTML = JARGON.map(j => `<button class="flip" aria-pressed="false"><span class="flip-in"><span class="flip-f"><b>${j[0]}</b><span>Tap to flip</span></span><span class="flip-b">${j[1]}</span></span></button>`).join('');
  $$('.flip').forEach(f => f.addEventListener('click', () => f.setAttribute('aria-pressed', String(f.getAttribute('aria-pressed') !== 'true'))));

  function drawWait() {
    const sel = +$('#waitAge').value; $('#waitV').textContent = sel;
    const W = 640, H = 280, Lm = 50, R = 10, T = 14, B = 34; const ages = []; for (let a = 22; a <= 45; a++) ages.push(a);
    const val = a => ratePerLakh(a) * 100; const max = val(45) * 1.05; const bw = (W - Lm - R) / ages.length;
    const y = v => T + (H - T - B) * (1 - v / max);
    let h = ''; [0, 10000, 20000, 30000].forEach(t => { h += `<line x1="${Lm}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="#e6e3dc"/><text x="${Lm - 8}" y="${y(t) + 4}" text-anchor="end">₹${t / 1000}k</text>`; });
    ages.forEach((a, i) => { const on = a === sel; h += `<rect class="wb" x="${Lm + i * bw + 3}" y="${y(val(a))}" width="${bw - 6}" height="${y(0) - y(val(a))}" rx="4" fill="${on ? '#292075' : a < sel ? '#cfe9f5' : '#e6e3dc'}"/>`; if (a % 3 === 1 || on) h += `<text x="${Lm + i * bw + bw / 2}" y="${H - 10}" text-anchor="middle" ${on ? 'style="fill:#292075;font-weight:700"' : ''}>${a}</text>`; if (on) h += `<text x="${Lm + i * bw + bw / 2}" y="${y(val(a)) - 8}" text-anchor="middle" style="fill:#292075;font-weight:700;font-size:12.5px">₹${inr(val(a))}</text>`; });
    $('#waitChart').innerHTML = h;
    const base = val(22), now = val(sel), extra = now - base;
    $('#waitLine').innerHTML = sel === 22 ? `At 22 you pay about <b>₹${inr(now)} a year</b>, the lowest it will ever be.` : `At ${sel} you pay about <b>₹${inr(now)} a year</b>. That is ₹${inr(extra)} more each year than at 22, or <b>₹${inr(extra * 30)}</b> extra over a 30-year policy.`;
  }
  $('#waitAge').addEventListener('input', drawWait);
  let learnDone = false;
  enter.learn = () => { renderMods(); drawWait(); if (G && !learnDone) { learnDone = true; G.from('#v-learn .mod', { opacity: 0, y: 24, duration: .55, ease: 'power3.out', stagger: .06, delay: .15 }); G.from('#waitChart .wb', { scaleY: 0, transformOrigin: '50% 100%', duration: .6, ease: 'power3.out', stagger: .02, scrollTrigger: { trigger: '#waitChart', start: 'top 85%', once: true } }); } };

  /* ---------- ASK ---------- */
  let lang = 'en', speakOn = true, listening = false, orbLevel = 0;
  const HELLO = { en: 'Hello, I am Iraada. Ask me anything about life cover. I will not try to sell you anything.', hi: 'नमस्ते, मैं इरादा हूँ। जीवन बीमा के बारे में कुछ भी पूछिए। मैं आपको कुछ बेचने की कोशिश नहीं करूँगा।', bn: 'নমস্কার, আমি ইরাদা। জীবন বিমা নিয়ে যা খুশি জিজ্ঞাসা করুন।', ta: 'வணக்கம், நான் இராதா. ஆயுள் காப்பீடு பற்றி எதையும் கேளுங்கள்.', te: 'నమస్కారం, నేను ఇరాదా. జీవిత బీమా గురించి ఏదైనా అడగండి.', mr: 'नमस्कार, मी इरादा. जीवन विम्याबद्दल काहीही विचारा.' };
  const SUGG = { en: ['How much cover do I need?', 'How sure are you?', 'Term plan or ULIP?', 'Will anyone call me?', 'What happens in a claim?', 'Why buy at my age?'], hi: ['मुझे कितना कवर चाहिए?', 'टर्म प्लान या यूलिप?', 'क्या कोई मुझे कॉल करेगा?', 'क्लेम में क्या होता है?'] };
  const INTENTS = [
    { k: ['how much', 'cover do i', 'kitna', 'कितना', 'need'], en: () => NEED ? `From your answers, about ₹${lakh(NEED.cover)}. That replaces ₹${inr(S.spend * 1000)} a month for ${S.years} years, clears ₹${lakh(S.loans)} of loans and funds your goals, after counting your ₹${lakh(S.savings)} of savings.` : 'A common starting point is 10 to 15 times your yearly income, plus your loans. The planner works out an exact figure from your expenses and goals in about 90 seconds.', hi: () => NEED ? `आपके जवाबों के हिसाब से लगभग ₹${lakh(NEED.cover)}। इससे ${S.years} साल तक हर महीने ₹${inr(S.spend * 1000)} का खर्च, आपका कर्ज़ और आपके लक्ष्य पूरे हो जाते हैं।` : 'आम तौर पर सालाना आय का 10 से 15 गुना और साथ में आपका कर्ज़। प्लानर 90 सेकंड में सही रकम निकाल देता है।', link: ['#plan', 'Open the planner'] },
    { k: ['ulip', 'endowment', 'difference', 'यूलिप', 'vs', 'invest'], en: () => 'A term plan is pure protection: low premium, large cover, nothing back if you outlive it. A ULIP adds market-linked investing with a five-year lock-in. Fix the cover with term first, then decide where your savings should go.', hi: () => 'टर्म प्लान सिर्फ़ सुरक्षा है: कम प्रीमियम, बड़ा कवर। यूलिप में सुरक्षा के साथ निवेश भी होता है और पाँच साल का लॉक-इन रहता है। पहले टर्म से कवर तय कीजिए, फिर बचत का फ़ैसला कीजिए।', link: ['#learn', 'Read the 4-minute lesson'] },
    { k: ['call', 'agent', 'human', 'कॉल', 'phone', 'spam'], en: () => 'No. Sales calls are off by default and your number is never shared with tele-callers. If you want to speak to a licensed adviser, you pick a time and get exactly one call.', hi: () => 'नहीं। सेल्स कॉल बंद हैं और आपका नंबर किसी टेली-कॉलर को नहीं दिया जाता। सलाहकार से बात करनी हो तो समय आप चुनेंगे और सिर्फ़ एक कॉल आएगी।', link: ['#track', 'Book a slot'] },
    { k: ['claim', 'क्लेम', 'reject', 'nominee'], en: () => 'Your nominee informs the insurer and shares the death certificate, ID and bank details. In Iraada the papers are collected from home, and the status is read out in their language. Honest health disclosure at purchase is what keeps a claim smooth.', hi: () => 'नॉमिनी बीमा कंपनी को सूचना देता है और मृत्यु प्रमाण पत्र, पहचान पत्र और बैंक विवरण देता है। इरादा में काग़ज़ घर से लिए जाते हैं और स्थिति आपकी भाषा में बताई जाती है।', link: ['#learn', 'See the claim lesson'] },
    { k: ['age', 'young', 'early', 'wait', 'later', 'उम्र', 'why buy'], en: () => `Because the premium is fixed on the day you buy. At ${S.age}, ₹1 crore of cover costs roughly ₹${inr(ratePerLakh(S.age) * 100)} a year. Ten years later the same cover is about ₹${inr(ratePerLakh(S.age + 10) * 100)} a year, for the rest of the term.`, hi: () => `क्योंकि प्रीमियम ख़रीद के दिन तय हो जाता है। ${S.age} की उम्र में ₹1 करोड़ का कवर लगभग ₹${inr(ratePerLakh(S.age) * 100)} सालाना है। दस साल बाद यही कवर लगभग ₹${inr(ratePerLakh(S.age + 10) * 100)} सालाना पड़ेगा।`, link: ['#learn', 'Try the cost-of-waiting slider'] },
    { k: ['rider', 'critical', 'accident', 'राइडर'], en: () => 'Riders are optional add-ons. Critical illness pays a lump sum on diagnosis, accident cover pays extra, and premium waiver keeps the policy alive if you cannot work. Switch each on and off in the what-if lab to see the price change.', hi: () => 'राइडर वैकल्पिक जोड़ हैं। गंभीर बीमारी पर एकमुश्त रकम, दुर्घटना पर अतिरिक्त भुगतान और काम न कर पाने पर प्रीमियम माफ़ी। प्लानर में इन्हें चालू-बंद करके कीमत देखिए।', link: ['#plan', 'Open the what-if lab'] },
    { k: ['tax', '80c', 'टैक्स'], en: () => 'Under the old tax regime, premiums count towards the Section 80C limit of ₹1.5 lakh. The death benefit is tax-free under Section 10(10D). The new regime has no 80C deduction, so check which one you file under.', hi: () => 'पुरानी कर व्यवस्था में प्रीमियम धारा 80C की ₹1.5 लाख की सीमा में गिना जाता है। मृत्यु लाभ धारा 10(10D) के तहत कर-मुक्त है।' },
    { k: ['premium', 'price', 'cost', 'my plan', 'कीमत', 'प्रीमियम'], en: () => NEED ? `Your ${PLANS[C.plan].name} plan is about ₹${inr(C.prem)} a month for ₹${lakh(C.cover)} of cover over ${C.term} years. That is an estimate. The final price comes after underwriting.` : 'I can price it once I know your age, income and who depends on you. It takes about 90 seconds in the planner.', hi: () => NEED ? `आपका ${PLANS[C.plan].name} प्लान ₹${lakh(C.cover)} के कवर के लिए लगभग ₹${inr(C.prem)} महीना है। यह अनुमान है।` : 'आपकी उम्र, आय और परिवार की जानकारी मिलते ही मैं कीमत बता दूँगा। प्लानर में 90 सेकंड लगते हैं।', link: ['#plan', 'Open the planner'] },
    { k: ['what is term', 'term insurance', 'टर्म'], en: () => 'Term insurance is the simplest cover. You pay a small premium each year, and if you die during the term your family receives the full cover amount. If you outlive it, nothing is paid, which is why it is affordable.', hi: () => 'टर्म बीमा सबसे सरल कवर है। आप हर साल थोड़ा प्रीमियम देते हैं और अवधि के दौरान मृत्यु होने पर परिवार को पूरी रकम मिलती है।', link: ['#learn', 'Take the 3-minute lesson'] }
  ];
  INTENTS.unshift({ k: ['sure', 'confiden', 'monte', 'simulat', 'how do you decide', 'how did you', 'भरोसा'], en: () => NEED ? `I ran ${inr(MC.N)} random futures for each plan. In each one the year of the shock, the market returns and inflation are different. Your ${PLANS[C.plan].name} plan kept the family funded in ${pc(C.conf || CONF[C.plan])}% of them, against ${pc(CONF.none)}% with no cover. I aim for at least 90%.` : `I test every plan against ${inr(MC.N)} random futures, each with a different shock year, market return and inflation, and recommend the cheapest plan that keeps your family funded in at least 90% of them. Run the planner to see your number.`, hi: () => NEED ? `मैंने हर प्लान के लिए ${inr(MC.N)} अलग-अलग भविष्य चलाकर देखे। आपके ${PLANS[C.plan].name} प्लान में ${pc(C.conf || CONF[C.plan])}% मामलों में परिवार का खर्च पूरा हुआ, बिना कवर के सिर्फ़ ${pc(CONF.none)}%।` : `मैं हर प्लान को ${inr(MC.N)} अलग-अलग भविष्य पर परखता हूँ और वही सुझाता हूँ जो कम से कम 90% में परिवार को सुरक्षित रखे।`, link: ['#plan', 'See the simulation'] });
  const FALLBACK = { en: 'I can help with how much cover you need, term versus ULIP, riders, claims, tax and what your plan would cost. Which one would you like?', hi: 'मैं कवर की रकम, टर्म बनाम यूलिप, राइडर, क्लेम, टैक्स और आपके प्लान की कीमत में मदद कर सकता हूँ। क्या जानना चाहेंगे?' };
  const log = $('#log'); log.setAttribute('data-lenis-prevent', '');
  function addMsg(t, who, link) {
    const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = t;
    if (link) { const a = document.createElement('a'); a.className = 'act-link'; a.href = link[0]; a.innerHTML = link[1] + ' ' + svg('arrow'); d.appendChild(document.createElement('br')); d.appendChild(a); }
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    if (G) G.from(d, { opacity: 0, y: 12, scale: .97, duration: .35, ease: 'power3.out' });
    return d;
  }
  function speak(t) {
    if (!speakOn || STILL || !('speechSynthesis' in window)) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = { en: 'en-IN', hi: 'hi-IN', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN' }[lang]; u.rate = 1; u.onstart = () => { orbLevel = 1; }; u.onend = () => { orbLevel = 0; }; speechSynthesis.speak(u); } catch (e) { /* no voice available */ }
  }
  function answer(q, instant) {
    addMsg(q, 'me');
    const lc = q.toLowerCase(); const hit = INTENTS.find(i => i.k.some(k => lc.includes(k)));
    const l = lang === 'hi' ? 'hi' : 'en';
    let text = hit ? hit[l]() : FALLBACK[l];
    if (!['en', 'hi'].includes(lang)) text += ' (Full answers in this language come with the production voice layer.)';
    if (instant) { addMsg(text, 'bot', hit && hit.link); return; }
    const t = addMsg('', 'bot'); t.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; orbLevel = .5;
    setTimeout(() => { t.remove(); addMsg(text, 'bot', hit && hit.link); orbLevel = 0; speak(text); }, 900);
  }
  function drawSugg() { $('#sugg').innerHTML = (SUGG[lang] || SUGG.en).map(s => `<button class="chip">${s}</button>`).join(''); $$('#sugg .chip').forEach(b => b.addEventListener('click', () => answer(b.textContent))); }
  $('#composer').addEventListener('submit', e => { e.preventDefault(); const i = $('#askInput'); const v = i.value.trim(); if (!v) return; i.value = ''; answer(v); });
  $('#langs').addEventListener('click', e => { const b = e.target.closest('.lang'); if (!b) return; lang = b.dataset.l; $$('.lang').forEach(x => x.setAttribute('aria-checked', String(x === b))); drawSugg(); addMsg(HELLO[lang], 'bot'); speak(HELLO[lang]); $('#orbTitle').textContent = lang === 'hi' ? 'जीवन बीमा के बारे में कुछ भी पूछिए' : 'Ask me anything about life cover'; });
  $('#speakToggle').addEventListener('click', e => { speakOn = !speakOn; const b = e.currentTarget; b.setAttribute('aria-pressed', String(speakOn)); $('span', b).textContent = 'Read answers aloud: ' + (speakOn ? 'On' : 'Off'); if (!speakOn && 'speechSynthesis' in window) speechSynthesis.cancel(); });
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null;
  $('#mic').addEventListener('click', () => {
    const mic = $('#mic');
    if (listening) { rec && rec.stop(); return; }
    if (!SR) { toast('Voice input needs Chrome or Edge. Playing a sample question instead.'); listening = true; mic.classList.add('live'); orbLevel = 1; $('#orbSub').textContent = 'Listening…'; setTimeout(() => { listening = false; mic.classList.remove('live'); orbLevel = 0; $('#orbSub').textContent = 'Tap the mic and speak, or type on the right.'; answer((SUGG[lang] || SUGG.en)[0]); }, 1800); return; }
    rec = new SR(); rec.lang = { en: 'en-IN', hi: 'hi-IN', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN' }[lang]; rec.interimResults = false;
    rec.onstart = () => { listening = true; mic.classList.add('live'); orbLevel = 1; $('#orbSub').textContent = 'Listening…'; };
    rec.onresult = e => answer(e.results[0][0].transcript);
    rec.onerror = () => { toast('The microphone is not available here. Playing a sample question instead.'); setTimeout(() => answer((SUGG[lang] || SUGG.en)[0]), 500); };
    rec.onend = () => { listening = false; mic.classList.remove('live'); orbLevel = 0; $('#orbSub').textContent = 'Tap the mic and speak, or type on the right.'; };
    try { rec.start(); } catch (e) { toast('Microphone is not available here. Type your question instead.'); }
  });
  // orb
  const orb = $('#orb'), ox = orb.getContext('2d'); let orbT = 0, orbA = 0, orbRun = false;
  function orbFrame() {
    if (!orbRun) return; orbT += .012; orbA += (orbLevel - orbA) * .08;
    drawOrb(); requestAnimationFrame(orbFrame);
  }
  function drawOrb() {
    const W = 480, c = W / 2; ox.clearRect(0, 0, W, W);
    const layers = [['rgba(0,181,239,.20)', 150, 1.9], ['rgba(0,181,239,.38)', 122, 1.3], ['rgba(255,255,255,.92)', 92, .8]];
    layers.forEach(([col, r, sp], li) => {
      ox.beginPath();
      for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2; const amp = (6 + li * 2) + orbA * (22 - li * 4); const rr = r + Math.sin(a * 3 + orbT * sp * 2 + li) * amp * .6 + Math.sin(a * 5 - orbT * sp * 3) * amp * .4; const x = c + Math.cos(a) * rr, y = c + Math.sin(a) * rr; i ? ox.lineTo(x, y) : ox.moveTo(x, y); }
      ox.closePath(); ox.fillStyle = col; ox.fill();
    });
    ox.strokeStyle = '#292075'; ox.lineWidth = 7; ox.lineCap = 'round';
    for (let i = -3; i <= 3; i++) { const h = 10 + (Math.abs(Math.sin(orbT * 6 + i * .9)) * 46 * (orbA * .9 + .12)); ox.beginPath(); ox.moveTo(c + i * 18, c - h); ox.lineTo(c + i * 18, c + h); ox.stroke(); }
  }
  let askInit = false;
  enter.ask = () => { if (!askInit) { askInit = true; drawSugg(); addMsg(HELLO.en, 'bot'); if (DEMO === 'chat') { answer('How sure are you?', true); answer('Will anyone call me?', true); } } if (STILL) { orbA = .6; orbT = 1.3; drawOrb(); } else if (!orbRun) { orbRun = true; orbFrame(); } };
  document.addEventListener('view', e => { if (e.detail !== 'ask') { orbRun = false; if ('speechSynthesis' in window) speechSynthesis.cancel(); } });

  /* ---------- TRACK ---------- */
  const TL = [
    ['check', 'Plan locked', 'Your choice and price are held for 15 days. Nothing is charged yet.', ''],
    ['id', 'Paperless KYC', 'Aadhaar and PAN are fetched from DigiLocker with your consent. About two minutes, no photocopies.', '<button class="btn btn-primary btn-sm" data-adv>Verify with DigiLocker</button>'],
    ['pulse', 'Health check at home', 'A technician visits in a slot you choose. For lower covers a short video call is enough.', '<div class="slots"><button class="chip" data-adv>Tomorrow 8:00 am</button><button class="chip" data-adv>Sat 9:30 am</button></div>'],
    ['rupee', 'First premium', 'Paid by UPI AutoPay straight to SBI Life. Iraada never holds your money.', '<button class="btn btn-primary btn-sm" data-adv>Approve UPI AutoPay</button>'],
    ['file', 'Policy issued', 'Your e-policy is saved to DigiLocker and your e-Insurance Account. The 30-day free-look period starts now.', '<button class="btn btn-ghost btn-sm" data-adv>View e-policy</button>'],
    ['box', 'Welcome kit at your door', 'A printed policy copy and a nominee card are delivered by the doorstep partner. Your nominee gets a short voice note explaining what to do if they ever need to claim.', '<div class="door"><img src="assets/rider.jpg" alt="A delivery rider on a motorbike in city traffic"><div><b>Arriving today, 5:10 to 5:40 pm</b>Rider is 2.4 km away. Hand over the signed proposal copy at the door.<div class="eta"><i id="etaBar"></i></div></div></div>']
  ];
  let trackStep = 1;
  function renderTL() {
    $('#tlList').innerHTML = TL.map((t, i) => `<div class="tl-item ${i < trackStep ? 'done' : i === trackStep ? 'now' : ''}"><span class="tl-b">${svg(i < trackStep ? 'check' : t[0])}</span><div class="tl-c"><h3>${t[1]}${i < trackStep ? '<span class="pill good">Done</span>' : i === trackStep ? '<span class="pill">Your move</span>' : ''}</h3><p>${t[2]}</p><div class="tl-x">${t[3]}</div></div></div>`).join('');
    $$('[data-adv]').forEach(b => b.addEventListener('click', advance));
    $('#pStatus').textContent = trackStep >= TL.length ? 'Active' : TL[Math.min(trackStep, TL.length - 1)][1] + (trackStep < TL.length ? ' pending' : '');
    $('#advance').style.visibility = trackStep >= TL.length ? 'hidden' : 'visible';
    const bar = $('#etaBar'); if (bar) { if (G) G.fromTo(bar, { width: '0%' }, { width: '72%', duration: 2.4, ease: 'power2.out' }); else bar.style.width = '72%'; }
  }
  function advance() {
    if (trackStep >= TL.length) return; trackStep++; renderTL();
    if (G) { const it = $$('.tl-item')[trackStep - 1]; G.fromTo($('.tl-b', it), { scale: .6 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' }); const nx = $$('.tl-item')[trackStep]; if (nx) G.from($('.tl-c', nx), { opacity: 0, x: 16, duration: .45, ease: 'power3.out' }); }
    if (trackStep >= TL.length) toast('All done. Your cover is active.');
  }
  $('#advance').addEventListener('click', advance);
  $('#slots').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('#slots .chip').forEach(c => c.setAttribute('aria-pressed', String(c === b))); handoff(b.textContent); toast(`Booked: one call, ${b.textContent}. Your adviser sees your simulation first.`); });
  function syncPolicy() {
    $('#pCover').textContent = '₹' + lakh(C.cover); $('#pName').textContent = PLANS[C.plan].name + (C.custom ? ' (custom)' : '');
    $('#pPrem').textContent = `₹${inr(C.prem || 0)} / mo`; $('#pTerm').textContent = C.term + ' years';
  }
  // Share the locked plan with the advisor window (same device only, nothing is sent to a server).
  function handoff(slot) {
    if (!NEED) return;
    try {
      const prev = JSON.parse(localStorage.getItem('iraada_handoff') || 'null') || {};
      localStorage.setItem('iraada_handoff', JSON.stringify({ S, plan: PLANS[C.plan].name, cover: C.cover, term: C.term, prem: C.prem, conf: C.conf, slot: slot || prev.slot || '', lang: { en: 'English', hi: 'Hindi', bn: 'Bengali', ta: 'Tamil', te: 'Telugu', mr: 'Marathi' }[lang], at: Date.now() }));
    } catch (e) { /* storage unavailable */ }
  }
  let trackDone = false;
  enter.track = () => { if (!NEED) { C.prem = premiumYear(C.cover, C.term, C) / 12; } syncPolicy(); renderTL(); if (G && !trackDone) { trackDone = true; G.from('.tl-item', { opacity: 0, x: -18, duration: .5, ease: 'power3.out', stagger: .08, delay: .1 }); G.from('.rail > *', { opacity: 0, y: 22, duration: .55, ease: 'power3.out', stagger: .1, delay: .2 }); } };

  /* ---------- CARE: keeping the cover ---------- */
  const CARE = { ch: 'WhatsApp', opt: DEMO === 'stop' ? 'stop' : 'keep', lapsed: false };
  const REMS = {
    en: [['7 days before', p => `Your SBI Life premium of ₹${p} is due next week. Nothing to do if AutoPay is on.`], ['1 day before', p => `Tomorrow: ₹${p} keeps your family's cover running for another month.`], ['On the due date', p => `Today is the due date. Pay ₹${p} in one tap. Your cover is still active.`], ['Day 10 of the grace period', p => `Your cover is safe for 20 more days. If money is tight this month, see your options before it stops.`]],
    hi: [['7 दिन पहले', p => `आपका SBI Life प्रीमियम ₹${p} अगले हफ़्ते देय है। AutoPay चालू है तो कुछ नहीं करना।`], ['1 दिन पहले', p => `कल: ₹${p} से आपके परिवार का कवर एक और महीने चलता रहेगा।`], ['देय तिथि पर', p => `आज देय तिथि है। एक टैप में ₹${p} भरें। आपका कवर अभी चालू है।`], ['ग्रेस अवधि का 10वाँ दिन', p => `आपका कवर 20 दिन और सुरक्षित है। इस महीने पैसे की तंगी हो तो कवर रुकने से पहले विकल्प देखें।`]]
  };
  const careNums = () => {
    const r = { ci: C.ci, acc: C.acc, wop: C.wop }, prem = premiumYear(C.cover, C.term, r) / 12;
    const small = Math.max(25, Math.round(C.cover * .6 / 25) * 25);
    return { prem, small, premSmall: premiumYear(small, C.term, r) / 12, conf: simulate({ ...r, cover: C.cover }, 2000).conf, confSmall: simulate({ ...r, cover: small }, 2000).conf, confNone: simulate({ cover: 0 }, 2000).conf, later: prem * ratePerLakh(S.age + 3) / ratePerLakh(S.age) };
  };
  function renderCare() {
    const n = careNums();
    $('#cCover').textContent = '₹' + lakh(C.cover); $('#cLine').textContent = `${PLANS[C.plan].name} · ₹${inr(n.prem)} a month`;
    $('#cState').className = 'pill ' + (CARE.lapsed ? 'berry' : 'good'); $('#cState').innerHTML = svg(CARE.lapsed ? 'x' : 'check') + (CARE.lapsed ? 'Lapsed' : 'Active');
    // reminders
    const msgs = REMS[lang === 'hi' ? 'hi' : 'en'];
    $('#remList').innerHTML = msgs.map((m, i) => `<li><span class="k">${i + 1}</span><div><b>${m[0]}</b><span class="via">${i === 3 && CARE.ch !== 'Voice call' ? CARE.ch + ', then one voice call' : CARE.ch}</span><p>${m[1](inr(n.prem))}</p></div></li>`).join('');
    // options
    const OPTS = {
      keep: ['Keep it as it is', n.prem, n.conf, 'Nothing changes. Your family stays protected at today\'s price for the full term.'],
      auto: ['Pay monthly by AutoPay', n.prem, n.conf, `₹${inr(n.prem)} leaves your account each month, in place of ₹${inr(n.prem * 12)} once a year. Nothing to remember, and missed payments are the most common way cover is lost.`],
      small: [`Reduce cover to ₹${lakh(n.small)}`, n.premSmall, n.confSmall, `You save ₹${inr(n.prem - n.premSmall)} a month, and your family's safety goes from ${pc(n.conf)}% to ${pc(n.confSmall)}%. Less than full cover, far better than none. You can raise it again later, at the price for your age then.`],
      grace: ['Take a breather', 0, n.conf, 'You have a 30-day grace period after the due date (15 days if you pay monthly). Cover continues in that time and nothing is charged for using it.'],
      stop: ['Stop the policy', 0, n.confNone, `A term plan pays nothing back when you stop. If you buy the same cover again in three years it would cost about ₹${inr(n.later)} a month, and only if your health allows.`]
    };
    $('#stopOpts').innerHTML = Object.keys(OPTS).map(k => `<button class="chip" role="radio" aria-checked="${k === CARE.opt}" data-v="${k}">${OPTS[k][0]}</button>`).join('');
    const o = OPTS[CARE.opt], bad = CARE.opt === 'stop';
    $('#stopOut').className = 'stop-out' + (bad ? ' bad' : '');
    $('#stopOut').innerHTML = `<div class="so"><span>You pay${CARE.opt === 'grace' ? ' this month' : ''}</span><b class="num">₹${inr(o[1])}</b><small>${CARE.opt === 'grace' ? 'then ₹' + inr(n.prem) + ' a month' : 'a month'}</small></div>
      <div class="so"><span>Family stays funded in</span><b class="num ${o[2] >= MC.target ? 'hi' : o[2] >= .75 ? 'mid' : 'lo'}">${pc(o[2])}%</b><small>of simulated futures</small></div>
      <p>${o[3]}${bad ? ' <b>Before you stop, try one of the other options.</b>' : ''}</p>`;
    // revival
    $('#reviveCard').innerHTML = CARE.lapsed
      ? `<div><span class="eyebrow" style="color:#8e1043"><i style="background:var(--berry)"></i>Your cover has stopped</span><h2>It lapsed 43 days ago. You can bring it back in one tap.</h2><p class="muted">Right now your family would be funded in ${pc(n.confNone)}% of simulated futures. Reviving returns that to ${pc(n.conf)}% at the price you locked in.</p></div>
         <ul class="rv-list"><li>${svg('rupee')}<span>Pay the two missed premiums: <b>₹${inr(n.prem * 2)}</b>. No penalty in the first 90 days in this concept.</span></li><li>${svg('pulse')}<span>Confirm that your health has not changed. No new medical test.</span></li><li>${svg('clock')}<span>You can revive for <b>5 years</b> from the first missed premium (3 years for a market-linked plan). 1,782 days are left.</span></li></ul>
         <button class="btn btn-primary" id="reviveBtn">Revive my cover ${svg('arrow')}</button>`
      : `<div><span class="eyebrow"><i></i>If a payment is missed</span><h2>A lapse is not the end. Revival takes one tap.</h2><p class="muted">Cover stops when a premium is still unpaid after the grace period, but the policy can be revived for years afterwards. Most people are never told this.</p></div>
         <button class="btn btn-ghost btn-sm" id="lapseBtn">${svg('play')}Show me what a lapse looks like</button>`;
    const lb = $('#lapseBtn'), rb = $('#reviveBtn');
    if (lb) lb.addEventListener('click', () => { CARE.lapsed = true; renderCare(); toast('Demo: the policy is now shown as lapsed.'); });
    if (rb) rb.addEventListener('click', () => { CARE.lapsed = false; renderCare(); toast('Cover revived. Your family is protected again from today.'); });
    drawY5();
  }
  $('#remCh').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; CARE.ch = b.dataset.v; $$('#remCh .chip').forEach(x => x.setAttribute('aria-checked', String(x === b))); renderCare(); });
  $('#stopOpts').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; CARE.opt = b.dataset.v; renderCare(); });
  // Year-five review: staying invested for five more years against exiting to a deposit, across 2,000 futures.
  function drawY5() {
    const inv = C.invest || 3800, yr = inv * 12 / 100000; $('#y5Inv').textContent = inr(inv);
    const now = yr * (Math.pow(1.08, 5) - 1) / .08, exit = now * Math.pow(1.065, 5) + yr * (Math.pow(1.065, 5) - 1) / .065;
    const r = rng(77), out = [];
    for (let s = 0; s < 2000; s++) { let v = now; for (let t = 0; t < 5; t++) v = v * (1 + .09 - .0135 + .14 * gauss(r)) + yr; out.push(v); }
    const lo = pctl(out, .1), mid = pctl(out, .5), hi = pctl(out, .9), ahead = out.filter(v => v > exit).length / out.length;
    const l1 = v => v >= 100 ? lakh(v) : v.toFixed(1) + ' L';
    const W = 520, L = 120, R = 60, max = Math.max(hi, exit) * 1.08, x = v => L + (W - L - R) * v / max;
    let h = '';
    [0, .25, .5, .75, 1].forEach(f => { const v = f * max / 1.08; h += `<line x1="${x(v)}" x2="${x(v)}" y1="22" y2="186" stroke="#e6e3dc"/><text x="${x(v)}" y="206" text-anchor="middle">₹${lakh(v)}</text>`; });
    h += `<text x="${L - 12}" y="66" text-anchor="end" style="fill:#1b1640;font-weight:600">Stay invested</text><rect x="${x(lo)}" y="46" width="${x(hi) - x(lo)}" height="34" rx="8" fill="#292075" opacity=".16"/><rect class="y5b" x="${L}" y="54" width="${x(mid) - L}" height="18" rx="6" fill="#292075"/><text x="${x(hi) + 8}" y="68" style="fill:#292075;font-weight:700">₹${l1(mid)}</text>`;
    h += `<text x="${L - 12}" y="140" text-anchor="end" style="fill:#1b1640;font-weight:600">Exit to a deposit</text><rect class="y5b" x="${L}" y="128" width="${x(exit) - L}" height="18" rx="6" fill="#00b5ef"/><text x="${x(exit) + 8}" y="142" style="fill:#075f80;font-weight:700">₹${l1(exit)}</text>`;
    h += `<text x="${x(lo)}" y="98" text-anchor="middle">poor markets ₹${l1(lo)}</text><text x="${x(hi)}" y="38" text-anchor="middle">good markets ₹${l1(hi)}</text>`;
    $('#y5Chart').innerHTML = h;
    $('#y5Line').innerHTML = `Your fund is worth about <b>₹${l1(now)}</b> today. Staying ends ahead of exiting in <b>${pc(ahead)} of 100</b> simulated futures, and behind in ${100 - pc(ahead)}. Staying also keeps the life cover and premium waiver attached to the plan. Either choice is yours, and Iraada will not call to change your mind.`;
  }
  enter.care = () => { renderCare(); if (G) { G.from('#v-care .card', { opacity: 0, y: 22, duration: .55, ease: 'power3.out', stagger: .08, clearProps: 'transform' }); G.from('#y5Chart .y5b', { scaleX: 0, transformOrigin: '0 50%', duration: .8, ease: 'power3.out', stagger: .15, delay: .3 }); } };

  /* ---------- smooth scroll ---------- */
  if (window.Lenis && !STILL) {
    const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true }); window.__lenis = lenis;
    if (G) { lenis.on('scroll', () => window.ScrollTrigger && window.ScrollTrigger.update()); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  $('.sheet').setAttribute('data-lenis-prevent', '');

  /* ---------- boot ---------- */
  go();
  if (DEMO === 'results') { NEED = needCalc(); showResults(); }
  if (DEMO.startsWith('track')) { trackStep = +DEMO.replace('track', '') || 5; renderTL(); }
  if (DEMO === 'lesson') { enter.learn(); openLesson(0); }
})();
