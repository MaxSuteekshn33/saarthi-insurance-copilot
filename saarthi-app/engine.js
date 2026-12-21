/* Saarthi engine — shared maths for the advisor window. All figures are illustrative. */
(function () {
  'use strict';
  // Illustrative yearly rate per Rs 1 lakh of term cover, by age at entry.
  const RATE = [[18, 70], [20, 72], [25, 80], [30, 100], [35, 135], [40, 195], [45, 290], [50, 440], [55, 680], [60, 1050]];
  const ratePerLakh = age => {
    if (age <= RATE[0][0]) return RATE[0][1];
    for (let i = 1; i < RATE.length; i++) if (age <= RATE[i][0]) {
      const [a0, r0] = RATE[i - 1], [a1, r1] = RATE[i];
      return r0 + (r1 - r0) * (age - a0) / (a1 - a0);
    }
    return RATE[RATE.length - 1][1];
  };
  const premiumYear = (p, cover, term, r = {}) => {
    const base = ratePerLakh(p.age) * cover * (p.gender === 'f' ? .86 : 1) * (p.smoker ? 1.55 : 1) * (1 + (term - 30) * .012);
    let m = 1; if (r.ci) m += .18; if (r.acc) m += .06; if (r.wop) m += .04;
    return base * m;
  };
  const GOALS = {
    edu: ["Children's education", k => 20 * Math.max(k, 1)], home: ['Home stays theirs', () => 0], parents: ["Parents' care", () => 15],
    wedding: ['A family wedding', () => 10], retire: ["Spouse's retirement", () => 25]
  };
  const goalSum = p => (p.goals || []).reduce((g, k) => g + (k === 'edu' && !p.kids ? 0 : GOALS[k][1](p.kids)), 0);
  // Rule-of-thumb need in lakh: living costs for the support years, plus loans and goals, less savings.
  const needCalc = p => {
    const annual = p.spend * 12 / 100, pv = annual * (1 - Math.pow(1.01, -p.years)) / .01, goals = goalSum(p);
    const raw = pv + p.loans + goals - p.savings;
    return { annual, pv, goals, raw, cover: Math.min(500, Math.max(25, Math.ceil(raw / 25) * 25)) };
  };

  const MC = { N: 5000, mu: .07, sd: .10, inf: .06, infSd: .015, illShare: .2, accShare: .12, target: .9, treat: 12 };
  const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  // One run is one possible future: the year the shock hits, whether it is a death or a critical illness,
  // and a fresh market return and inflation figure for every year. Returns the share of futures that stay funded.
  function simulate(p, cfg, N = MC.N, opt = {}) {
    const r = rng(opt.seed || 20261210), annual = p.spend * 12 / 100, Y = p.years, goals = goalSum(p);
    const goalYear = Math.min(Y - 1, 12), investY = (cfg.invest || 0) * 12 / 100000;
    const premL = cfg.cover ? premiumYear(p, cfg.cover, cfg.term || 30, cfg) / 100000 : 0;
    const ciSum = cfg.ci ? Math.min(50, Math.max(10, cfg.cover * .25)) : 0;
    const paths = opt.paths ? Array.from({ length: Y + 1 }, () => []) : null;
    let ok = 0;
    for (let s = 0; s < N; s++) {
      const d = opt.today ? 0 : Math.floor(r() * Y), ill = !opt.today && r() < MC.illShare, accident = r() < MC.accShare;
      let c = p.savings, f = 1;
      for (let t = 0; t < d; t++) { c = c * (1 + MC.mu + MC.sd * gauss(r)) + investY; f *= 1 + Math.max(0, MC.inf + MC.infSd * gauss(r)); }
      if (ill) { if (c + ciSum >= (MC.treat + annual) * f + (cfg.wop ? 0 : premL)) ok++; continue; }
      c += cfg.cover + (cfg.acc && accident ? Math.min(50, cfg.cover * .5) : 0) - p.loans * Math.max(0, 1 - d / 15);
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
  const pctl = (arr, q) => { const a = arr.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(q * a.length))]; };
  // Search step: smallest total cover (steps of Rs 25 lakh, starting from what the client already holds) that reaches the target.
  function findCover(p, riders, from = 25, invest = 0) {
    for (let cv = Math.max(25, Math.ceil(from / 25) * 25); cv <= 500; cv += 25) if (simulate(p, { ...riders, cover: cv, invest }, 1500).conf >= MC.target) return cv;
    return null;
  }

  // Renewal-risk score. A transparent logistic model with hand-set weights, standing in for a model
  // that would be trained on the insurer's own persistency data. Returns a probability and the factors behind it.
  function lapseRisk(c) {
    const b = c.behaviour || {}, prem = (c.policies || []).reduce((a, x) => a + x.premium, 0), share = prem / (c.income * 100000);
    const f = [
      ['Missed or late premiums in the last two years', 0.95 * Math.min(3, b.missed || 0)],
      ['Pays by hand each time, no AutoPay', b.autopay ? -0.7 : 0.75],
      ['Premiums are a large share of income', share > .1 ? 1.1 : share > .07 ? .5 : 0],
      ['Policy is in its first two years', (b.tenure || 0) < 2 ? .8 : (b.tenure || 0) > 5 ? -.5 : 0],
      ['No contact for over six months', (b.lastContact || 0) > 180 ? .55 : 0],
      ['Income dipped or job changed recently', b.incomeShock ? .9 : 0],
      ['Did not open the last two reminders', b.ignored ? .6 : 0]
    ];
    const z = -2.3 + f.reduce((a, x) => a + x[1], 0);
    return { p: 1 / (1 + Math.exp(-z)), factors: f.filter(x => x[1] > 0).sort((a, b2) => b2[1] - a[1]).map(x => x[0]), premium: prem, share };
  }

  window.SE = { MC, ratePerLakh, premiumYear, GOALS, goalSum, needCalc, simulate, findCover, pctl, lapseRisk };
})();
