/* Saarthi advisor window — concept prototype. Clients are fictional and all figures are illustrative. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const STILL = params.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap && !STILL ? window.gsap : null;
  const SE = window.SE, SBI = window.SBI || { list: [], byId: {}, needs: [] };
  const P = id => SBI.byId[id];

  /* ---------- icons ---------- */
  const IC = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.2.7 3.5 2.6 3.5 5.2"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    spark: '<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/><path d="M19 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    shield: '<path d="M12 3c2.8 2.2 5.4 2.9 8 3 0 7.2-2.7 12-8 15-5.3-3-8-7.800-8-15 2.6-.1 5.200-.800 8-3z"/><path d="M8.500 12.200l2.500 2.500 4.500-5"/>',
    swap: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',
    phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    alert: '<path d="M12 4 2.500 20h19z"/><path d="M12 10v4.500M12 17.500v.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    send: '<path d="M21 3 10.500 13.500M21 3l-6.500 18-4-8.500L2 8.500z"/>',
    volume: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>',
    file: '<path d="M6 3h8l4.500 4.500V21H6z"/><path d="M14 3v4.500h4.500M9 13h6M9 17h6"/>',
    rupee: '<path d="M7 4h10M7 8.500h10M7 4c5 0 7 1.800 7 4.500S12 13 7 13l7.500 7"/>',
    heart: '<path d="M12 20.500s-8-4.900-8-11a4.600 4.600 0 0 1 8-3 4.600 4.600 0 0 1 8 3c0 6.100-8 11-8 11z"/>',
    link: '<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3a4.500 4.500 0 0 0-6.400-6.400l-1.200 1.200"/><path d="M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1.200-1.200"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(IC[n] || '').replace(/(\d)\.(\d)00/g, '$1.$2')}</svg>`;
  const paintIcons = (root = document) => $$('i[data-ic]', root).forEach(el => { el.outerHTML = svg(el.dataset.ic); });
  paintIcons();

  /* ---------- helpers ---------- */
  const inr = n => Math.round(n).toLocaleString('en-IN');
  const lakh = l => l >= 100 ? `${(l / 100).toFixed(2).replace(/\.?0+$/, '')} Cr` : `${Math.round(l)} L`;
  const pc = v => Math.round(v * 100);
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 3400); };
  const fillRange = el => { el.style.setProperty('--p', (el.value - el.min) / (el.max - el.min) * 100 + '%'); };
  const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const tone = v => v >= SE.MC.target ? 'hi' : v >= .75 ? 'mid' : 'lo';

  /* ---------- sample book (fictional) ---------- */
  const CLIENTS = [
    { id: 'arjun', name: 'Arjun Mehta', age: 34, gender: 'm', city: 'Pune', lang: 'Marathi', job: 'Software engineer', income: 18, spend: 60, loans: 45, savings: 10, kids: 1, years: 22, goals: ['edu', 'home'],
      policies: [{ name: 'SBI Life eShield Next (older plan)', cover: 150, premium: 17400, since: 2021, dueIn: 41 }], behaviour: { missed: 0, autopay: true, tenure: 5, lastContact: 95 }, event: 'Took a ₹45 lakh home loan in March. Cover was bought before the loan.' },
    { id: 'sunita', name: 'Sunita Yadav', age: 41, gender: 'f', city: 'Lucknow', lang: 'Hindi', job: 'School teacher', income: 7, spend: 30, loans: 4, savings: 5, kids: 2, years: 14, goals: ['edu'],
      policies: [{ pid: 'bachat_plus', cover: 8, premium: 62000, since: 2025, dueIn: 19 }], behaviour: { missed: 1, autopay: false, tenure: 1, lastContact: 210, ignored: true }, event: 'Bought a savings plan at the branch last year. Has no term cover.' },
    { id: 'imran', name: 'Imran Shaikh', age: 29, gender: 'm', city: 'Hyderabad', lang: 'Telugu', job: 'Sales executive', income: 9, spend: 32, loans: 6, savings: 3, kids: 0, years: 25, goals: ['home'],
      policies: [{ pid: 'ewealth_plus', cover: 6, premium: 60000, since: 2024, dueIn: 12 }, { name: 'SBI Life eShield Next (older plan)', cover: 100, premium: 9100, since: 2023, dueIn: 96 }], behaviour: { missed: 2, autopay: false, tenure: 2, lastContact: 60, incomeShock: true }, event: 'Changed jobs in September. Two premiums on the investment plan were paid late.' },
    { id: 'kavita', name: 'Kavita Iyer', age: 37, gender: 'f', city: 'Chennai', lang: 'Tamil', job: 'Doctor', income: 32, spend: 90, loans: 60, savings: 40, kids: 2, years: 20, goals: ['edu', 'home'],
      policies: [{ name: 'SBI Life eShield Next (older plan)', cover: 290, premium: 41000, since: 2020, dueIn: 150, acc: true }, { name: 'Critical illness policy with a health insurer', cover: 0, premium: 14000, since: 2021, dueIn: 150, ci: true }, { pid: 'scholar_plus', cover: 10, premium: 100000, since: 2022, dueIn: 88, month: 56 }], behaviour: { missed: 0, autopay: true, tenure: 6, lastContact: 40 } },
    { id: 'debashis', name: 'Debashis Roy', age: 46, gender: 'm', smoker: true, city: 'Kolkata', lang: 'Bengali', job: 'Shop owner', income: 11, spend: 45, loans: 10, savings: 14, kids: 2, years: 12, goals: ['edu', 'wedding'],
      policies: [{ pid: 'swadhan_supreme', cover: 100, premium: 46000, since: 2019, dueIn: 64 }], behaviour: { missed: 0, autopay: false, tenure: 7, lastContact: 130 }, prefROP: true, event: 'Daughter starts college in two years.' },
    { id: 'harpreet', name: 'Harpreet Kaur', age: 31, gender: 'f', city: 'Ludhiana', lang: 'Punjabi', job: 'Bank clerk', income: 8, spend: 28, loans: 0, savings: 6, kids: 2, years: 20, goals: ['edu'],
      policies: [{ pid: 'saral_jeevan', cover: 25, premium: 5200, since: 2022, dueIn: 201 }, { pid: 'smart_shield_plus', cover: 100, premium: 8300, since: 2025, dueIn: 143 }], behaviour: { missed: 0, autopay: true, tenure: 3, lastContact: 75 }, event: 'Second child born in October. The need has grown since the cover was bought.' },
    { id: 'ramesh', name: 'Ramesh Patil', age: 52, gender: 'm', city: 'Nashik', lang: 'Marathi', job: 'Farmer and dairy owner', income: 6, spend: 22, loans: 8, savings: 9, kids: 1, years: 8, goals: ['wedding'],
      policies: [{ pid: 'platina_plus', cover: 6, premium: 50000, since: 2023, dueIn: 27 }, { pid: 'saral_jeevan', cover: 20, premium: 9800, since: 2021, dueIn: 118 }], behaviour: { missed: 1, autopay: false, tenure: 3, lastContact: 190 }, event: 'Income is seasonal. The premium falls due before the harvest payment.', stopSignal: 'Opened “Thinking of stopping?” in the app two days ago and looked at “Stop the policy”.' },
    { id: 'ananya', name: 'Ananya Sharma', age: 27, gender: 'f', city: 'Bengaluru', lang: 'Hindi', job: 'Product designer', income: 14, spend: 35, loans: 0, savings: 7, kids: 0, years: 10, goals: ['parents'],
      policies: [{ name: 'SBI Life eShield Next (older plan)', cover: 100, premium: 8900, since: 2024, dueIn: 233 }, { name: 'Critical illness policy with a health insurer', cover: 0, premium: 6500, since: 2024, dueIn: 233, ci: true }], behaviour: { missed: 0, autopay: true, tenure: 2, lastContact: 30 } },
    { id: 'joseph', name: 'Joseph Mathew', age: 39, gender: 'm', city: 'Kochi', lang: 'Malayalam', job: 'Runs a small business', income: 15, spend: 55, loans: 30, savings: 12, kids: 2, years: 18, goals: ['edu', 'home', 'retire'],
      policies: [{ name: 'SBI Life eShield Next (older plan)', cover: 175, premium: 24500, since: 2020, dueIn: 47 }, { pid: 'retire_smart_plus', cover: 6, premium: 60000, since: 2022, dueIn: 110, month: 58 }], behaviour: { missed: 0, autopay: true, tenure: 6, lastContact: 160 }, event: 'Expenses have risen since the second child started school.' },
    { id: 'lakshmi', name: 'Lakshmi Reddy', age: 36, gender: 'f', city: 'Vijayawada', lang: 'Telugu', job: 'Runs a tailoring shop', income: 6, spend: 24, loans: 3, savings: 4, kids: 2, years: 15, goals: ['edu'],
      policies: [{ pid: 'smart_shield_plus', cover: 150, premium: 14800, since: 2025, lapsedDays: 43 }], behaviour: { missed: 2, autopay: false, tenure: 1, lastContact: 120 }, event: 'Missed the second-year premium. The policy lapsed 43 days ago and can still be revived.' },
    { id: 'meenakshi', name: 'Meenakshi Gupta', age: 58, gender: 'f', city: 'Jaipur', lang: 'Hindi', job: 'Teacher, retires in 2028', income: 9, spend: 30, loans: 0, savings: 45, kids: 0, years: 6, goals: [],
      policies: [{ name: 'SBI Life Smart Platina Assure (older plan)', cover: 6, premium: 50000, since: 2021, dueIn: 72 }], behaviour: { missed: 0, autopay: true, tenure: 5, lastContact: 55 }, wantsIncome: true, event: 'Savings plan matures in 2028. She wants a monthly income after retiring.' }
  ];
  const LEADS = [
    { id: 'rohan', name: 'Rohan Das', age: 27, gender: 'm', city: 'Kolkata', lang: 'Bengali', job: 'Analyst', income: 9, spend: 40, loans: 12, savings: 6, kids: 1, years: 20, goals: ['edu', 'home'], policies: [],
      lead: { slot: 'Today, 7:30 pm', ask: 'Can I add critical illness cover later, or only when I buy?', plan: 'Balanced', mins: 'Booked 2 hours ago' } },
    { id: 'neha', name: 'Neha Verma', age: 33, gender: 'f', city: 'Indore', lang: 'Hindi', job: 'Chartered accountant', income: 16, spend: 50, loans: 20, savings: 9, kids: 1, years: 18, goals: ['edu', 'home'], policies: [],
      lead: { slot: 'Saturday, 11:00 am', ask: 'I want my premiums back if nothing happens. What does that cost me?', plan: 'Essential', mins: 'Booked yesterday' }, prefROP: true }
  ];
  // A visitor who booked a slot in the buyer window on this device appears here as a live lead.
  try {
    const h = JSON.parse(localStorage.getItem('saarthi_handoff') || 'null');
    if (h && h.S) LEADS.unshift({ id: 'live', name: 'Visitor from the buyer window', age: h.S.age, gender: h.S.gender, smoker: h.S.smoker === 'y', city: 'This device', lang: h.lang || 'English', job: 'Used the Saarthi app',
      income: h.S.income, spend: h.S.spend, loans: h.S.loans, savings: h.S.savings, kids: h.S.kids, years: h.S.years, goals: h.S.goals || [], policies: [],
      lead: { slot: h.slot || 'No call booked yet', noSlot: !h.slot, ask: 'Chose the ' + (h.plan || 'Balanced') + ' option at ₹' + lakh(h.cover || 0) + ' in the app.', plan: h.plan || 'Balanced', mins: 'Just now, from the buyer window', live: true } });
  } catch (e) { /* storage unavailable */ }
  const ALL = () => LEADS.concat(CLIENTS, WALK ? [WALK] : []);
  let WALK = null;

  /* ---------- analysis: one pass of the engine per person, cached ---------- */
  const cache = {};
  const polName = p => (P(p.pid) || {}).name || p.name || 'Existing policy';
  function analyse(c) {
    if (cache[c.id]) return cache[c.id];
    const E = c.policies.reduce((a, p) => a + (p.lapsedDays ? 0 : p.cover), 0), hasCI = c.policies.some(p => p.ci), hasAcc = c.policies.some(p => p.acc);
    const term = Math.max(10, Math.min(40, 60 - c.age));
    const now = { cover: E, ci: hasCI, acc: hasAcc, term };
    const confNow = SE.simulate(c, now).conf, confNone = SE.simulate(c, { cover: 0 }).conf;
    const need = SE.needCalc(c);
    const found = SE.findCover(c, { ci: true, acc: true, term }, E);
    const target = found || Math.max(E, need.cover);
    const rec = { cover: target, ci: true, acc: true, term };
    const confRec = SE.simulate(c, rec).conf;
    const premNow = E ? SE.premiumYear(c, E, term, now) : 0;
    const premAdd = Math.max(0, SE.premiumYear(c, target, term, rec) - premNow);
    const lapse = c.policies.length ? SE.lapseRisk(c) : { p: 0, factors: [], premium: 0, share: 0 };
    const gap = confNow < SE.MC.target && confRec - confNow > .02 && !c.policies.some(p => p.lapsedDays);
    const atRisk = lapse.p >= .45;
    const health = Math.round(100 * (.65 * confNow + .35 * (1 - lapse.p)));
    const dues = c.policies.map(p => p.dueIn).filter(x => x != null), due = dues.length ? Math.min(...dues) : null;
    const a = { E, hasCI, hasAcc, term, now, rec, confNow, confNone, confRec, need, target, topup: target - E, premAdd, lapse, gap, atRisk, health, due };
    a.lapsed = c.policies.find(p => p.lapsedDays); a.y5 = c.policies.find(p => p.month >= 54 && p.month <= 60);
    if (a.lapsed) { const full = { cover: E + a.lapsed.cover, ci: hasCI, acc: hasAcc, term }; a.confRevived = SE.simulate(c, full).conf; }
    a.recs = a.lapsed ? [] : recommend(c, a);
    a.actions = actions(c, a);
    a.priority = a.actions.reduce((m, x) => Math.max(m, x.score), 0);
    return (cache[c.id] = a);
  }

  /* ---------- product matching: which real plans fit this person, and why ---------- */
  function recommend(c, a) {
    const out = [], add = (id, why, prem) => { if (P(id) && !out.some(o => o.id === id)) out.push({ id, why, prem }); };
    if (a.gap || !c.policies.length) {
      const small = c.income < 5 || a.target <= 25;
      if (small) add('saral_jeevan', `A standard, simple term plan for a cover of ₹${lakh(a.target)}.`, a.premAdd);
      else if (a.topup > 0) add(a.topup >= 200 && c.income >= 25 ? 'smart_shield_premier' : 'smart_shield_plus', `${a.E ? 'Top up' : 'Start'} with ₹${lakh(a.topup)} of pure term cover. It is the cheapest way to reach ${pc(a.confRec)}% confidence.`, a.premAdd);
      if (!a.hasAcc && a.topup > 0) add('rider_acc', 'A low-cost add-on. About one in eight deaths in the simulation is an accident.', 0);
      if (!a.hasCI) add('gap_ci', 'One in five shocks in the simulation is a critical illness. SBI Life has no plan that pays for it today, so point them to a health insurer and record the gap.', 0);
      if (c.prefROP) add('swadhan_supreme', 'They asked for premiums back. Show this beside pure term so they can see what the refund costs.', a.premAdd * 2.1);
    }
    if (c.wantsIncome) add('annuity_plus', 'Turns the maturity money into an income for life, which is the job she described.', 0);
    if (!a.gap && c.kids > 0 && c.years >= 10 && c.income >= 10 && !c.policies.some(p => p.pid === 'scholar_plus')) add('scholar_plus', 'Protection is on track and the education goal is more than ten years away, so a child plan can now be discussed.', 60000);
    if (!a.gap && !c.wantsIncome && c.age < 50 && c.income >= 12 && !c.policies.some(p => (P(p.pid) || {}).type === 'pension')) add('retire_smart_plus', 'Protection is on track. Retirement is the next unfunded goal.', 60000);
    return out;
  }

  /* ---------- suitability: the check every recommendation passes before it can be sent ---------- */
  function suit(c, a, prod, prem) {
    const checks = [], held = c.policies.reduce((s, p) => s + p.premium, 0), inc = c.income * 100000;
    const protect = ['term', 'rop', 'rider', 'gap'].includes(prod.type), linked = prod.type === 'ulip' || prod.linked;
    if (!protect) checks.push(a.confNow >= SE.MC.target || !a.gap ? [true, 'Protection is already on track, so a savings or investment plan can be discussed.'] : [false, `The family is funded in only ${pc(a.confNow)}% of futures. Close the cover gap before offering a savings plan.`]);
    else checks.push([true, `Raises the family's confidence from ${pc(a.confNow)}% towards ${pc(a.confRec)}%.`]);
    const share = (held + (prem || 0)) / inc, cap = .15;
    checks.push(share <= cap ? [true, `All premiums together would be ${(share * 100).toFixed(1)}% of income, inside the ${cap * 100}% limit.`] : [false, `All premiums together would be ${(share * 100).toFixed(1)}% of income. That is above the ${cap * 100}% limit and a common reason policies lapse.`]);
    if (prod.minAge != null && (c.age < prod.minAge || c.age > prod.maxAge)) checks.push([false, `Entry age for this plan is ${prod.minAge} to ${prod.maxAge}. The client is ${c.age}.`]);
    if (linked || prod.horizon) {
      const h = prod.horizon || 10, yrs = Math.min(c.years, 65 - c.age);
      checks.push(yrs >= h ? [true, `They can stay invested for ${h} years or more, which this plan needs to work.`] : [false, `This plan needs about ${h} years to work. Their money is needed in roughly ${Math.max(yrs, 1)}.`]);
    }
    if (linked) checks.push(c.savings * 100 >= c.spend * 3 ? [true, 'They hold at least three months of expenses in savings, so market swings will not force an exit.'] : [false, 'Savings are under three months of expenses. A market-linked plan would be the first thing they stop paying.']);
    if (prod.type === 'annuity') checks.push(c.age >= 45 ? [true, 'Close enough to retirement for an income plan to make sense.'] : [false, 'An immediate income plan is meant for people at or near retirement.']);
    return { checks, ok: checks.every(x => x[0]) };
  }

  /* ---------- next best actions ---------- */
  function actions(c, a) {
    const out = [];
    if (c.lead) out.push({ type: 'lead', icon: 'phone', title: c.lead.noSlot ? 'Locked a plan. Wait for them to book a call' : `Call ${c.name.split(' ')[0]} at the time they chose`, why: c.lead.slot + '. ' + c.lead.ask, score: 300 });
    if (a.lapsed) out.push({ type: 'lapse', icon: 'alert', title: `Policy lapsed ${a.lapsed.lapsedDays} days ago. Send the revival link`, why: `₹${lakh(a.lapsed.cover)} of cover is switched off. Reviving lifts the family from ${pc(a.confNow)}% to ${pc(a.confRevived)}%.`, score: 150 });
    if (c.stopSignal) out.push({ type: 'lapse', icon: 'alert', title: 'Thinking of stopping. Show the alternatives first', why: c.stopSignal, score: 130 });
    if (a.y5) out.push({ type: 'goal', icon: 'clock', title: `Year-five review due (month ${a.y5.month} of 60)`, why: 'The lock-in ends soon. Walk through staying against exiting before they decide alone.', score: 66 });
    if (a.lapsed) return out;
    if (a.gap && c.policies.length && !a.topup) out.push({ type: 'gap', icon: 'shield', title: 'Cover is enough, but illness is not covered', why: `Funded in ${pc(a.confNow)}% of futures today, ${pc(a.confRec)}% with a critical illness payout. SBI Life does not sell one, so record the gap.`, score: 40 + (a.confRec - a.confNow) * 100 });
    if (a.gap && c.policies.length && a.topup) out.push({ type: 'gap', icon: 'shield', title: `Top up cover by ₹${lakh(a.topup)}`, why: `Funded in ${pc(a.confNow)}% of futures today, ${pc(a.confRec)}% with the top-up, for about ₹${inr(a.premAdd / 12)} a month.`, score: 60 + (a.confRec - a.confNow) * 140 });
    if (a.atRisk) out.push({ type: 'lapse', icon: 'alert', title: `Renewal due in ${a.due} days may slip`, why: a.lapse.factors[0] + '. Offer AutoPay or a monthly mode before the due date.', score: 50 + a.lapse.p * 90 + (a.due < 30 ? 25 : 0) });
    if (c.wantsIncome) out.push({ type: 'goal', icon: 'heart', title: 'Plan the retirement income', why: 'A savings plan matures soon. Show how an annuity turns it into a monthly amount.', score: 70 });
    if (!out.length) out.push({ type: 'ok', icon: 'check', title: 'On track. A yearly review is enough.', why: `Funded in ${pc(a.confNow)}% of futures with the cover held today.`, score: 5 });
    return out;
  }

  /* ---------- login ---------- */
  const AGENT = { name: 'Priya Nair', role: 'Life Mitra', city: 'Kolkata' };
  function openCockpit() { document.body.classList.remove('locked'); try { sessionStorage.setItem('saarthi_agent', AGENT.role); } catch (e) { /* ok */ } $('#whoRole').textContent = AGENT.role + ' · ' + AGENT.city; go(true); }
  $('#roleChips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('#roleChips .chip').forEach(x => x.setAttribute('aria-checked', String(x === b))); AGENT.role = b.dataset.v; });
  $('#loginForm').addEventListener('submit', e => { e.preventDefault(); openCockpit(); if (G) G.from('#main', { opacity: 0, y: 16, duration: .5, ease: 'power3.out' }); });
  let signedIn = false; try { signedIn = !!sessionStorage.getItem('saarthi_agent'); if (signedIn) AGENT.role = sessionStorage.getItem('saarthi_agent'); } catch (e) { /* ok */ }
  if (!(signedIn || params.has('demo') || params.has('still'))) document.body.classList.add('locked');

  /* ---------- router ---------- */
  const VIEWS = ['today', 'clients', 'simulate', 'shelf'];
  let current = null;
  function go(force) {
    let h = location.hash.replace(/^#\/?/, '') || 'today', v = h, id = null;
    if (h.startsWith('client-')) { v = 'client'; id = h.slice(7); } else if (!VIEWS.includes(h)) v = 'today';
    if (h === current && force !== true) return; current = h;
    $$('.view').forEach(el => el.classList.toggle('on', el.id === 'v-' + v));
    const nav = v === 'client' ? 'clients' : v;
    $$('[data-nav]').forEach(a => a.dataset.nav === nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    window.scrollTo(0, 0);
    if (v === 'today') renderToday(); if (v === 'clients') renderClients(); if (v === 'shelf') renderShelf();
    if (v === 'client') { const c = ALL().find(x => x.id === id); if (c) renderDetail(c); else { location.hash = '#clients'; return; } }
    if (G) G.fromTo('#v-' + v, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, ease: 'power3.out', clearProps: 'transform' });
  }
  window.addEventListener('hashchange', () => go());
  window.addEventListener('scroll', () => $('#top').classList.toggle('scrolled', scrollY > 8), { passive: true });

  /* ---------- TODAY ---------- */
  const row = (c, x) => `<a class="rowi" href="#client-${c.id}"><span class="av ${x.type}">${svg(x.icon)}</span><span class="rt"><b>${esc(x.title)}</b><span>${esc(c.name)} · ${c.age}, ${esc(c.city)}</span><small>${esc(x.why)}</small></span>${svg('arrow')}</a>`;
  function renderToday() {
    const d = new Date(); $('#todayDate').textContent = d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#helloName').textContent = AGENT.name.split(' ')[0];
    const An = CLIENTS.map(c => [c, analyse(c)]);
    const gaps = An.filter(x => x[1].gap), risks = An.filter(x => x[1].atRisk);
    const gapSum = gaps.reduce((s, x) => s + x[1].topup, 0), riskPrem = risks.reduce((s, x) => s + x[1].lapse.premium, 0);
    const avg = An.reduce((s, x) => s + x[1].confNow, 0) / An.length;
    const todo = new Set(gaps.concat(risks).map(x => x[0].id)).size + LEADS.length;
    $('#helloLine').textContent = `${todo} ${todo === 1 ? 'family needs' : 'families need'} you today.`;
    $('#kpis').innerHTML = [
      ['phone', LEADS.length, 'asked to talk', 'Each booked a time in the app. No cold calls.', 'good'],
      ['shield', `${gaps.length} of ${An.length}`, 'families under-covered', `₹${lakh(gapSum)} of cover is missing across them.`, 'berry'],
      ['alert', risks.length, 'renewals at risk', `₹${inr(riskPrem)} of yearly premium could lapse.`, 'warn'],
      ['spark', pc(avg) + '%', 'average confidence', 'Across your book, with the cover held today.', '']
    ].map(k => `<div class="card kpi ${k[4]}"><span class="ic">${svg(k[0])}</span><b class="num">${k[1]}</b><span class="l">${k[2]}</span><small>${k[3]}</small></div>`).join('');
    $('#leadCount').textContent = LEADS.length + ' waiting';
    $('#leads').innerHTML = LEADS.map(c => `<a class="rowi lead" href="#client-${c.id}"><span class="av lead">${initials(c.name)}</span><span class="rt"><b>${esc(c.name)}${c.lead.live ? ' <span class="pill berry">Live</span>' : ''}</b><span>${svg('clock')} ${esc(c.lead.slot)} · speaks ${esc(c.lang)}</span><small>“${esc(c.lead.ask)}”</small></span>${svg('arrow')}</a>`).join('') || '<p class="muted small">Nobody is waiting. New requests appear here the moment someone books a slot.</p>';
    const acts = []; An.forEach(([c, a]) => { const xs = a.actions.filter(x => x.type !== 'ok').sort((x, y) => y.score - x.score); if (xs.length) acts.push([c, xs.length > 1 ? { ...xs[0], why: xs[0].why + ' Also: ' + xs[1].title.charAt(0).toLowerCase() + xs[1].title.slice(1) + '.' } : xs[0]]); });
    $('#nba').innerHTML = acts.sort((x, y) => y[1].score - x[1].score).slice(0, 5).map(x => row(x[0], x[1])).join('');
    drawBook(An);
    if (G) { G.from('.kpi', { opacity: 0, y: 18, duration: .5, ease: 'power3.out', stagger: .07 }); G.from('.rowi', { opacity: 0, x: -10, duration: .4, ease: 'power3.out', stagger: .04, delay: .15 }); }
  }
  function drawBook(An) {
    const W = 1080, H = 250, L = 44, R = 10, T = 14, B = 46, n = An.length, bw = (W - L - R) / n;
    const y = v => T + (H - T - B) * (1 - v);
    let h = '';
    [0, .25, .5, .75, 1].forEach(t => { h += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="#e6e3dc"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${t * 100}%</text>`; });
    An.forEach(([c, a], i) => {
      const x = L + i * bw + bw * .2, w = bw * .6, col = a.confNow >= .9 ? '#0f8a5f' : a.confNow >= .75 ? '#b97a16' : '#c2185b';
      if (a.gap) h += `<rect x="${x}" y="${y(a.confRec)}" width="${w}" height="${y(0) - y(a.confRec)}" rx="6" fill="#292075" opacity=".12"/>`;
      h += `<a href="#client-${c.id}"><rect class="bb" x="${x}" y="${y(a.confNow)}" width="${w}" height="${Math.max(2, y(0) - y(a.confNow))}" rx="6" fill="${col}"/><text x="${x + w / 2}" y="${y(Math.max(a.confNow, a.gap ? a.confRec : 0)) - 7}" text-anchor="middle" style="fill:#1b1640;font-weight:600">${pc(a.confNow)}%</text><text x="${x + w / 2}" y="${H - 26}" text-anchor="middle" style="fill:#4b4770">${esc(c.name.split(' ')[0])}</text><text x="${x + w / 2}" y="${H - 10}" text-anchor="middle">${a.E ? '₹' + lakh(a.E) : 'no cover'}</text></a>`;
    });
    h += `<line x1="${L}" x2="${W - R}" y1="${y(.9)}" y2="${y(.9)}" stroke="#292075" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${W - R}" y="${y(.9) - 6}" text-anchor="end" style="fill:#292075;font-weight:600">90% target</text>`;
    $('#bookChart').innerHTML = h;
    if (G) G.from('#bookChart .bb', { scaleY: 0, transformOrigin: '50% 100%', duration: .7, ease: 'power3.out', stagger: .04, delay: .2 });
  }

  /* ---------- CLIENTS ---------- */
  let filt = 'all';
  function renderClients() {
    const q = $('#search').value.trim().toLowerCase();
    const list = CLIENTS.map(c => [c, analyse(c)]).filter(([c, a]) => (!q || (c.name + ' ' + c.city).toLowerCase().includes(q)) && (filt === 'all' || (filt === 'gap' && a.gap) || (filt === 'lapse' && a.atRisk) || (filt === 'ok' && !a.gap && !a.atRisk))).sort((x, y) => y[1].priority - x[1].priority);
    $('#cgrid').innerHTML = list.map(([c, a]) => `<a class="card ccard" href="#client-${c.id}">
      <div class="ctop"><span class="av">${initials(c.name)}</span><div><b>${esc(c.name)}</b><span>${c.age} · ${esc(c.city)} · ${esc(c.lang)}</span></div><span class="score ${tone(a.confNow)}" title="Health score">${a.health}</span></div>
      <div class="conf ${tone(a.confNow)}"><span class="conf-bar"><i style="width:${pc(a.confNow)}%"></i></span><span><b class="num">${pc(a.confNow)}%</b> of futures funded with ₹${lakh(a.E)} of cover</span></div>
      <div class="tags">${a.gap ? `<span class="pill berry">${svg('shield')}${a.topup ? 'Gap ₹' + lakh(a.topup) : 'Illness not covered'}</span>` : ''}${a.atRisk ? `<span class="pill warn">${svg('alert')}Renewal risk ${pc(a.lapse.p)}%</span>` : ''}${!a.gap && !a.atRisk ? `<span class="pill good">${svg('check')}On track</span>` : ''}</div>
      <p class="next">${esc(a.actions[0].title)}</p></a>`).join('') || '<p class="muted">No client matches that search.</p>';
    if (G) G.from('.ccard', { opacity: 0, y: 16, duration: .45, ease: 'power3.out', stagger: .04 });
  }
  $('#search').addEventListener('input', renderClients);
  $('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; filt = b.dataset.f; $$('#filters .chip').forEach(x => x.setAttribute('aria-checked', String(x === b))); renderClients(); });

  /* ---------- CLIENT DETAIL ---------- */
  const LOG = {};
  let D = null; // the what-if state for the open client
  function renderDetail(c) {
    const a = analyse(c), first = c.name.split(' ')[0];
    D = { c, a, cover: a.target, ci: true, acc: true, wop: false };
    const pols = c.policies.length ? c.policies.map(p => `<li><div><b>${esc(polName(p))}</b><span>${p.cover ? '₹' + lakh(p.cover) + ' cover' : ''}${p.premium ? ' · ₹' + inr(p.premium) + ' a year' : ''}${p.since ? ' · since ' + p.since : ''}</span></div>${p.lapsedDays ? `<span class="pill berry">Lapsed ${p.lapsedDays} days</span>` : p.dueIn != null ? `<span class="pill ${p.dueIn < 30 ? 'berry' : 'plain'}">Due in ${p.dueIn} days</span>` : ''}</li>`).join('') : `<li><div><b>No SBI Life policy yet</b><span>${c.lead ? 'Came in through the buyer app.' : 'Walk-in prospect.'}</span></div></li>`;
    $('#detail').innerHTML = `
      <a class="backl" href="${c.lead ? '#today' : c.walkin ? '#simulate' : '#clients'}">${svg('back')} ${c.lead ? 'Back to today' : c.walkin ? 'Change the answers' : 'All clients'}</a>
      <div class="card dhead">
        <span class="av big">${initials(c.name)}</span>
        <div class="dh-t"><h1 class="display">${esc(c.name)}</h1><p>${c.age} · ${esc(c.job)} · ${esc(c.city)} · prefers ${esc(c.lang)}</p>
          <div class="tags">${c.lead ? `<span class="pill good">${svg('phone')}${c.lead.noSlot ? 'Locked a plan in the app, no call booked' : 'Asked for a call: ' + esc(c.lead.slot)}</span>` : ''}${a.lapsed ? `<span class="pill berry">${svg('alert')}Policy lapsed</span>` : a.gap ? `<span class="pill berry">${svg('shield')}${a.topup ? 'Under-covered by ₹' + lakh(a.topup) : 'Illness is not covered'}</span>` : `<span class="pill good">${svg('check')}Protection on track</span>`}${a.atRisk ? `<span class="pill warn">${svg('alert')}Renewal risk ${pc(a.lapse.p)}%</span>` : ''}</div></div>
        <div class="dh-b"><button class="btn btn-primary btn-sm" id="prep">${svg('file')}Prepare the conversation</button><button class="btn btn-ghost btn-sm" id="sendPlan">${svg('send')}Send plan to ${esc(first)}'s app</button></div>
      </div>
      ${c.event || c.lead ? `<div class="card note ev">${svg(c.lead ? 'phone' : 'spark')}<span>${c.lead ? (c.lead.live ? `<b>From the buyer window:</b> ${esc(c.lead.ask)}` : `<b>What ${esc(first)} asked:</b> “${esc(c.lead.ask)}” They picked the ${esc(c.lead.plan)} option in the app.`) : `<b>What changed:</b> ${esc(c.event)}`}</span></div>` : ''}
      <div class="dgrid">
        <div class="dmain">
          <section class="card blk">
            <div class="blk-head"><div><h2>The simulation, in three numbers</h2><p class="muted small">Share of 5,000 random futures in which the family's money lasts the ${c.years} years they need it.</p></div><span class="pill">${svg('spark')}Monte Carlo</span></div>
            <div class="three">
              <div class="tn lo"><span>No cover at all</span><b class="num">${pc(a.confNone)}%</b></div>
              <div class="tn ${tone(a.confNow)}"><span>With what they hold today${a.E ? ' (₹' + lakh(a.E) + ')' : ''}</span><b class="num">${pc(a.confNow)}%</b></div>
              <div class="tn hi rec"><span>With Saarthi's plan (₹<span id="tCover">${lakh(a.target)}</span>)</span><b class="num" id="tConf">${pc(a.confRec)}%</b></div>
            </div>
            <div class="lab2">
              <div class="lab-ctl">
                <div class="field"><label for="dCover">Total cover <span class="val num">₹<span id="dCoverV">${lakh(a.target)}</span></span></label><input type="range" id="dCover" min="${Math.max(0, Math.floor(a.E / 25) * 25)}" max="500" step="25" value="${a.target}"></div>
                <button class="toggle-row" role="switch" aria-checked="true" data-r="ci"><span>Critical illness payout<small>Not an SBI Life plan today. Held with a health insurer</small></span><span class="switch"></span></button>
                <button class="toggle-row" role="switch" aria-checked="true" data-r="acc"><span>Accident cover<small>Extra payout for accidental death</small></span><span class="switch"></span></button>
                <button class="toggle-row" role="switch" aria-checked="false" data-r="wop"><span>Premium waiver<small>Policy continues if they cannot work</small></span><span class="switch"></span></button>
                <div class="addp"><span>Estimated extra premium</span><b class="num" id="dPrem">₹0 a month</b><small id="dShare"></small></div>
              </div>
              <div class="chart-box">
                <svg class="chart" id="dFan" viewBox="0 0 520 290" role="img" aria-label="Range of the family's money over time across simulated futures"></svg>
                <div class="chart-key"><span><i style="background:var(--navy)"></i>Middle outcome with this plan</span><span><i style="background:rgba(41,32,117,.25);height:10px"></i>8 in 10 futures</span><span><i style="background:var(--berry)"></i>${a.E ? 'Cover held today' : 'No cover'}</span></div>
                <div class="mc-hint" id="dHint"></div>
              </div>
            </div>
          </section>

          ${keepHTML(c, a)}
          <section class="card blk">
            <div class="blk-head"><div><h2>SBI Life plans that fit</h2><p class="muted small">Picked from the plan shelf for this person's numbers. Each one is checked before it can be sent.</p></div><a class="btn btn-ghost btn-sm" href="#shelf">Open the shelf</a></div>
            <div class="recs" id="recs"></div>
            <div class="tryp">
              <label for="tryProd"><b>Test a different plan.</b> Pick any plan and Saarthi checks whether it suits ${esc(first)}.</label>
              <select class="txt" id="tryProd"><option value="">Choose a plan to test</option>${SBI.list.filter(p => !['rider', 'gap'].includes(p.type)).map(p => `<option value="${p.id}">${esc(p.name)} (${esc(p.cat)})</option>`).join('')}</select>
              <div id="tryOut"></div>
            </div>
          </section>
        </div>

        <aside class="dside">
          <div class="card blk"><h2>Policies held</h2><ul class="pols">${pols}</ul></div>
          ${c.policies.length ? `<div class="card blk risk"><div class="blk-head"><h2>Renewal risk</h2><span class="pill ${a.atRisk ? 'warn' : 'good'}">${a.atRisk ? 'Act before due date' : 'Low'}</span></div>
            <div class="gauge"><b class="num">${pc(a.lapse.p)}%</b><span class="conf-bar"><i style="width:${pc(a.lapse.p)}%;background:${a.atRisk ? 'var(--berry)' : 'var(--good)'}"></i></span><small>chance the next premium is missed</small></div>
            ${a.lapse.factors.length ? `<ul class="factors">${a.lapse.factors.slice(0, 3).map(f => `<li>${svg('alert')}${esc(f)}</li>`).join('')}</ul>` : '<p class="small muted">Pays on time by AutoPay. Nothing to do.</p>'}
            ${a.atRisk ? `<div class="fixes"><button class="chip sm" data-fix="AutoPay request sent to ${esc(first)}'s app. They approve it in UPI.">Offer UPI AutoPay</button><button class="chip sm" data-fix="Monthly mode proposed: ₹${inr(a.lapse.premium / 12)} a month in place of one yearly payment.">Switch to monthly</button></div>` : ''}
            <p class="small muted">Demonstration score from payment behaviour. A real build would learn it from SBI Life's persistency data.</p></div>` : ''}
          ${c.policies.length ? remHTML(c, a) : ''}
          <div class="card blk"><h2>The numbers behind it</h2><dl class="facts">
            <div><dt>Yearly income</dt><dd class="num">₹${lakh(c.income)}</dd></div><div><dt>Monthly expenses</dt><dd class="num">₹${inr(c.spend * 1000)}</dd></div>
            <div><dt>Loans</dt><dd class="num">₹${lakh(c.loans)}</dd></div><div><dt>Savings</dt><dd class="num">₹${lakh(c.savings)}</dd></div>
            <div><dt>Children</dt><dd class="num">${c.kids}</dd></div><div><dt>Years of support</dt><dd class="num">${c.years}</dd></div>
            <div><dt>Rule-of-thumb need</dt><dd class="num">₹${lakh(a.need.cover)}</dd></div><div><dt>Simulated need</dt><dd class="num">₹${lakh(a.target)}</dd></div></dl></div>
          <div class="card blk"><h2>Activity</h2><ul class="log" id="actLog"></ul></div>
        </aside>
      </div>`;
    $('#prep').addEventListener('click', () => openPrep(c, a));
    $('#sendPlan').addEventListener('click', () => { addLog(c, `Plan sent to ${first}'s app: ₹${lakh(D.cover)} cover, ${pc(D.conf)}% confidence. No call made.`); toast(`Sent to ${first}'s Saarthi app. They can read it in ${c.lang} in their own time.`); });
    const cv = $('#dCover'); fillRange(cv);
    cv.addEventListener('input', () => { D.cover = +cv.value; fillRange(cv); updateWhatIf(); });
    $$('[data-r]').forEach(t => t.addEventListener('click', () => { const on = t.getAttribute('aria-checked') !== 'true'; t.setAttribute('aria-checked', String(on)); D[t.dataset.r] = on; updateWhatIf(); }));
    $$('[data-keep]').forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', 'true'); addLog(c, b.dataset.keep); toast(b.dataset.keep); }));
    $$('[data-fix]').forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', 'true'); addLog(c, b.dataset.fix); toast(b.dataset.fix); }));
    $('#tryProd').addEventListener('change', e => drawTry(c, a, e.target.value));
    drawRecs(c, a); updateWhatIf(true); drawLog(c);
    if (params.get('try') && P(params.get('try'))) { $('#tryProd').value = params.get('try'); drawTry(c, a, params.get('try')); }
    if (G) G.from('#detail .card', { opacity: 0, y: 18, duration: .45, ease: 'power3.out', stagger: .05 });
  }
  /* ---------- keeping customers: revival, alternatives to stopping, year-five review, reminders ---------- */
  const l1 = v => v >= 100 ? lakh(v) : v.toFixed(1) + ' L';
  function y5Calc(prem, month) {
    const yr = prem / 100000, t = month / 12, now = yr * (Math.pow(1.08, t) - 1) / .08, exit = now * Math.pow(1.065, 5) + yr * (Math.pow(1.065, 5) - 1) / .065;
    let seed = 77; const r = () => { seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    const g = () => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
    const out = []; for (let i = 0; i < 2000; i++) { let v = now; for (let k = 0; k < 5; k++) v = v * (1 + .09 - .0135 + .14 * g()) + yr; out.push(v); }
    return { now, exit, lo: SE.pctl(out, .1), mid: SE.pctl(out, .5), hi: SE.pctl(out, .9), ahead: out.filter(v => v > exit).length / out.length };
  }
  function keepHTML(c, a) {
    const first = c.name.split(' ')[0]; let h = '';
    if (a.lapsed) {
      const p = a.lapsed, linked = (P(p.pid) || {}).type === 'ulip', left = (linked ? 3 : 5) * 365 - p.lapsedDays;
      h += `<section class="card blk keep bad"><div class="blk-head"><div><h2>Revival: bring the cover back</h2><p class="muted small">A lapsed policy can be revived for ${linked ? 3 : 5} years from the first missed premium. ${left.toLocaleString('en-IN')} days are left.</p></div><span class="pill berry">${svg('alert')}Lapsed ${p.lapsedDays} days</span></div>
        <div class="three"><div class="tn lo"><span>Today, cover switched off</span><b class="num">${pc(a.confNow)}%</b></div><div class="tn ${tone(a.confRevived)} rec"><span>After revival (₹${lakh(p.cover)} back on)</span><b class="num">${pc(a.confRevived)}%</b></div><div class="tn"><span>To pay now</span><b class="num" style="font-size:36px">₹${inr(p.premium)}</b></div></div>
        <p class="small">What ${esc(first)} does: pays the missed premium and confirms that their health has not changed. No branch visit. The price stays the one locked in at purchase, which a new policy at ${c.age} would not match.</p>
        <div class="fixes"><button class="chip sm" data-keep="One-tap revival link sent to ${esc(first)}'s app in ${esc(c.lang)}.">Send one-tap revival link</button><button class="chip sm" data-keep="Offered to split the missed premium into three monthly parts.">Offer to split into 3 payments</button></div></section>`;
    }
    if (c.stopSignal) {
      const pol = c.policies[0], yrs = Math.max(1, 2026 - pol.since), paid = pol.premium * yrs, sv = paid * .55, loan = sv * .8;
      h += `<section class="card blk keep"><div class="blk-head"><div><h2>Before ${esc(first)} stops: the alternatives</h2><p class="muted small">${esc(c.stopSignal)} Nothing has been cancelled yet.</p></div><span class="pill warn">${svg('alert')}Signal from the app</span></div>
        <div class="alts">
          <div class="alt"><b>Stop and take the money</b><span class="num big lo">₹${inr(sv)}</span><p>back, against ₹${inr(paid)} paid in. That is ₹${inr(paid - sv)} lost, and the cover ends.</p></div>
          <div class="alt good"><b>Move the due date</b><span class="num big">₹${inr(pol.premium / 12)}</span><p>a month by AutoPay after the harvest payment, in place of one yearly amount.</p></div>
          <div class="alt good"><b>Borrow against it</b><span class="num big">₹${inr(loan)}</span><p>policy loan for the cash need. The plan and its guarantees stay in place.</p></div>
          <div class="alt good"><b>Stop paying, keep the plan</b><span class="num big">Paid-up</span><p>no more premiums; benefits continue at a reduced level for what has been paid.</p></div>
        </div>
        <p class="small muted">Surrender and loan amounts are illustrative. The real figures come from the policy's own table.</p>
        <div class="fixes"><button class="chip sm" data-keep="Alternatives sent to ${esc(first)}'s app in ${esc(c.lang)}. No call made.">Send these options to the app</button><button class="chip sm" data-keep="Asked ${esc(first)} to pick a time to talk. Waiting for a slot.">Ask for a time to talk</button></div></section>`;
    }
    if (a.y5) {
      const p = a.y5, y = y5Calc(p.premium, p.month);
      h += `<section class="card blk keep"><div class="blk-head"><div><h2>Year-five review: ${esc(polName(p))}</h2><p class="muted small">Month ${p.month} of 60. After the lock-in ${esc(first)} can exit without a charge, and this is when many people leave. Show both paths.</p></div><span class="pill">${svg('clock')}${60 - p.month} months to go</span></div>
        <div class="three"><div class="tn"><span>Fund value today</span><b class="num" style="font-size:36px">₹${l1(y.now)}</b></div><div class="tn"><span>Exit to a 6.5% deposit, in 5 years</span><b class="num" style="font-size:36px">₹${l1(y.exit)}</b></div><div class="tn rec hi"><span>Stay invested, middle outcome</span><b class="num" style="font-size:36px">₹${l1(y.mid)}</b></div></div>
        <p class="small">Staying ends ahead in <b>${pc(y.ahead)} of 100</b> simulated futures, with a range of ₹${l1(y.lo)} in poor markets to ₹${l1(y.hi)} in good ones. It also keeps the life cover attached to the plan. If ${esc(first)} needs the money for a goal that is due, exiting is the right answer and Saarthi says so.</p>
        <div class="fixes"><button class="chip sm" data-keep="Year-five review sent to ${esc(first)}'s app with both paths shown.">Send the review to the app</button></div></section>`;
    }
    return h;
  }
  function remHTML(c, a) {
    const due = a.due, auto = c.behaviour.autopay;
    if (a.lapsed) return `<div class="card blk"><h2>Reminder plan</h2><p class="small muted">All four reminders went out before the lapse. Two were opened. Reminders have stopped; only the revival message is active.</p></div>`;
    const steps = [['7 days before', 'WhatsApp'], ['1 day before', 'SMS'], ['Due date', auto ? 'AutoPay collects' : 'WhatsApp with pay link'], ['Grace day 10', 'Voice call by Sarvam (proposed)']];
    const at = [due - 7, due - 1, due, due + 10];
    return `<div class="card blk"><div class="blk-head"><h2>Reminder plan</h2><span class="pill plain">In ${esc(c.lang)}</span></div><ol class="rplan">${steps.map((x, i) => `<li class="${at[i] <= 0 ? 'done' : ''}"><b>${x[0]}</b><span>${x[1]}</span><small>${auto && i > 0 && i !== 2 ? 'Skipped: AutoPay is on' : at[i] <= 0 ? 'Sent' : 'In ' + at[i] + ' days'}</small></li>`).join('')}</ol><p class="small muted">Each message is worded differently and they stop on payment. No sales offer is ever attached to a reminder.</p></div>`;
  }
  function suitHTML(s) { return `<ul class="checks">${s.checks.map(x => `<li class="${x[0] ? 'ok' : 'no'}">${svg(x[0] ? 'check' : 'x')}<span>${esc(x[1])}</span></li>`).join('')}</ul>`; }
  function drawRecs(c, a) {
    $('#recs').innerHTML = a.recs.map(r => { const p = P(r.id), s = suit(c, a, p, r.prem); if (p.type === 'gap') return `<div class="rec blocked"><div class="rec-h"><div><span class="pill berry">${esc(p.cat)}</span><h3>${esc(p.name)}</h3></div><span class="pill warn">${svg('alert')}Product gap</span></div><p>${esc(r.why)}</p><p class="what">${esc(p.what)}</p></div>`; return `<div class="rec"><div class="rec-h"><div><span class="pill plain">${esc(p.cat)}</span><h3>${esc(p.name)}</h3></div><span class="pill ${s.ok ? 'good' : 'berry'}">${svg(s.ok ? 'check' : 'x')}${s.ok ? 'Suitable' : 'Not suitable'}</span></div><p>${esc(r.why)}</p><p class="what">${esc(p.what)}</p>${suitHTML(s)}${p.url ? `<a class="src" href="${p.url}" target="_blank" rel="noopener">${svg('link')}Brochure on sbilife.co.in</a>` : ''}</div>`; }).join('') || `<p class="muted">Nothing to sell here. ${esc(c.name.split(' ')[0])} is on track, so the right move is a short yearly review.</p>`;
  }
  function drawTry(c, a, id) {
    const p = P(id); if (!p) { $('#tryOut').innerHTML = ''; return; }
    const prem = ['term', 'rop'].includes(p.type) ? a.premAdd * (p.type === 'rop' ? 2.1 : 1) : (p.minPrem || 50000), s = suit(c, a, p, prem);
    $('#tryOut').innerHTML = `<div class="rec ${s.ok ? '' : 'blocked'}"><div class="rec-h"><div><span class="pill plain">${esc(p.cat)}</span><h3>${esc(p.name)}</h3></div><span class="pill ${s.ok ? 'good' : 'berry'}">${svg(s.ok ? 'check' : 'x')}${s.ok ? 'Suitable' : 'Blocked from sending'}</span></div><p class="what">${esc(p.what)} Assumed premium: about ₹${inr(prem)} a year.</p>${suitHTML(s)}${s.ok ? '' : `<p class="small"><b>What Saarthi does:</b> the send button stays off for this plan and the reason is saved to the record, so the sale cannot go through quietly.</p>`}</div>`;
    if (G) G.from('#tryOut .rec', { opacity: 0, y: 10, duration: .35, ease: 'power3.out' });
  }
  function updateWhatIf(first) {
    const { c, a } = D, cfg = { cover: D.cover, ci: D.ci, acc: D.acc, wop: D.wop, term: a.term };
    const conf = SE.simulate(c, cfg).conf; D.conf = conf;
    const premNow = a.E ? SE.premiumYear(c, a.E, a.term, a.now) : 0, add = Math.max(0, SE.premiumYear(c, Math.max(D.cover, 1), a.term, cfg) * (D.cover ? 1 : 0) - premNow);
    D.add = add;
    $('#dCoverV').textContent = lakh(D.cover); $('#tCover').textContent = lakh(D.cover); $('#tConf').textContent = pc(conf) + '%';
    $('#tConf').parentElement.className = 'tn rec ' + tone(conf);
    $('#dPrem').textContent = `₹${inr(add / 12)} a month`;
    const held = c.policies.reduce((s, p) => s + p.premium, 0);
    $('#dShare').textContent = `All premiums would be ${((held + add) / (c.income * 100000) * 100).toFixed(1)}% of income.`;
    const hint = $('#dHint');
    if (conf >= SE.MC.target) { hint.className = 'mc-hint ok'; hint.innerHTML = svg('check') + `<span>Clears the 90% target. ${D.cover > a.target ? 'A smaller cover of ₹' + lakh(a.target) + ' also clears it.' : 'This is the smallest cover that does.'}</span>`; }
    else { hint.className = 'mc-hint'; hint.innerHTML = svg('spark') + `<span>Below the 90% target. ${D.ci ? '₹' + lakh(a.target) + ' of cover reaches it.' : 'Switch critical illness cover back on: one in five shocks is an illness.'}</span>`; }
    drawFan($('#dFan'), SE.simulate(c, cfg, 1200, { today: true, paths: true }).paths, SE.simulate(c, a.now, 600, { today: true, paths: true }).paths, a.E ? 'Cover held today' : 'No cover', first);
  }
  function drawFan(el, paths, base, baseLabel, animate) {
    const W = 520, H = 290, L = 58, R = 14, T = 16, B = 34, n = paths.length - 1;
    const lo = paths.map(x => SE.pctl(x, .1)), mid = paths.map(x => SE.pctl(x, .5)), hi = paths.map(x => SE.pctl(x, .9)), nm = base.map(x => SE.pctl(x, .5));
    const max = Math.max(...hi, 10) * 1.06, x = i => L + (W - L - R) * i / n, y = v => T + (H - T - B) * (1 - v / max);
    const line = pts => pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    const band = line(hi) + ' ' + lo.map((v, i) => [x(i), y(v)]).reverse().map(p => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + 'Z';
    let h = '';
    [0, .25, .5, .75, 1].map(f => f * max / 1.06).forEach(t => { h += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="#e6e3dc"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">₹${lakh(t)}</text>`; });
    const stepX = n > 24 ? 10 : n > 10 ? 5 : 2; for (let t = 0; t <= n; t += stepX) h += `<text x="${x(t)}" y="${H - 10}" text-anchor="middle">${t ? 'Yr ' + t : 'Today'}</text>`;
    h += `<path class="band" d="${band}" fill="#292075" opacity=".14"/><path class="mid" d="${line(mid)}" fill="none" stroke="#292075" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const out = nm.findIndex(v => v <= 0), cut = out < 0 ? nm : nm.slice(0, out + 1);
    h += `<path d="${line(cut)}" fill="none" stroke="#c2185b" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="${x(cut.length - 1)}" cy="${y(cut[cut.length - 1])}" r="5" fill="#fff" stroke="#c2185b" stroke-width="2.5"/>`;
    if (out >= 0) h += `<text x="${Math.min(x(out) + 12, W - 210)}" y="${y(0) - 14}" style="fill:#8e1043;font-weight:600">${baseLabel}: money gone ${out <= 1 ? 'within a year' : 'by year ' + out}</text>`;
    el.innerHTML = h;
    if (G && animate) { const p = $('.mid', el), len = p.getTotalLength(); G.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out', delay: .3, clearProps: 'strokeDasharray,strokeDashoffset' }); }
  }
  function addLog(c, t) { (LOG[c.id] = LOG[c.id] || []).unshift([t, new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })]); drawLog(c); }
  function drawLog(c) {
    const el = $('#actLog'); if (!el) return;
    const base = c.lead ? [[`${c.lead.mins}. Simulation and chosen option attached.`, 'App']] : c.walkin ? [['Simulation run at the desk.', 'Now']] : [[`Simulation refreshed overnight for ${c.name.split(' ')[0]}.`, '6:00 am'], [`Last conversation ${c.behaviour.lastContact} days ago.`, '']];
    el.innerHTML = (LOG[c.id] || []).concat(base).map(x => `<li><span>${esc(x[0])}</span><small>${esc(x[1])}</small></li>`).join('');
  }

  /* ---------- conversation brief ---------- */
  const HI = { lead: n => `नमस्ते ${n} जी, आपने ऐप में जो समय चुना था, उसी पर कॉल कर रही हूँ। आपका सवाल मेरे सामने है।`, gap: n => `नमस्ते ${n} जी, आपकी पॉलिसी की सालाना समीक्षा में एक बात दिखी है जो आपके परिवार के लिए ज़रूरी है। दो मिनट लूँगी।`, lapse: n => `नमस्ते ${n} जी, आपका प्रीमियम जल्द देय है। मैं इसे आसान किस्तों में करने का तरीका बताना चाहती हूँ।`, ok: n => `नमस्ते ${n} जी, आपकी पॉलिसी ठीक चल रही है। बस सालाना समीक्षा के लिए दो मिनट चाहिए।` };
  function openPrep(c, a) {
    const live = c.lead && c.lead.live, first = live ? 'there' : c.name.split(' ')[0], kind = c.lead ? 'lead' : a.atRisk && (!a.gap || a.due < 30) ? 'lapse' : a.gap ? 'gap' : 'ok';
    const basis = { lead: c.lead && c.lead.noSlot ? 'This person locked a plan in the buyer app but has not booked a call. You may not call yet. Send a note to their app and wait.' : `${live ? 'This person' : first} booked this call in the buyer app (${c.lead && c.lead.slot}). Calling at any other time is not allowed.`, gap: `${first} is an existing policyholder. This is a service review, which is permitted contact.`, lapse: `${first} is an existing policyholder with a premium due in ${a.due} days. A renewal reminder is permitted contact.`, ok: `${first} is an existing policyholder. One yearly review call is permitted.` }[kind];
    const open = { lead: `Hello ${first}, this is ${AGENT.name} from SBI Life. You picked this time in the app, and I have your question in front of me.`, gap: `Hello ${first}, this is ${AGENT.name} from SBI Life. Your yearly review showed one thing that matters for your family. It will take two minutes.`, lapse: `Hello ${first}, this is ${AGENT.name} from SBI Life. Your premium is due soon and I can make it easier to pay.`, ok: `Hello ${first}, this is ${AGENT.name} from SBI Life. Your policy is in good shape. I only need two minutes for the yearly review.` }[kind];
    const pts = [];
    if (c.lead) pts.push(live ? `Start from their own choice. ${c.lead.ask}` : `Answer their question first: “${c.lead.ask}”`);
    if (a.gap || !c.policies.length) pts.push(`Today the family stays funded in ${pc(a.confNow)} of 100 simulated futures. With ₹${lakh(a.target)} of cover it is ${pc(a.confRec)}.`, `The extra cost is about ₹${inr(a.premAdd / 12)} a month. Say the monthly figure, not the yearly one.`);
    if (c.event && !c.lead) pts.push(`Start from what changed: ${c.event}`);
    if (a.atRisk) pts.push(`The risk here is the policy lapsing, not a new sale. Offer AutoPay or a monthly mode of about ₹${inr(a.lapse.premium / 12)}.`);
    if (!pts.length) pts.push(`Cover is on track at ${pc(a.confNow)}%. Confirm the nominee and contact details, and ask if anything has changed at home.`);
    const obj = [
      ['“It is too expensive.”', a.gap ? `Show the smaller step: even ₹${lakh(Math.max(25, Math.round(a.topup / 50) * 25))} more cover lifts the number. Let them move the slider themselves.` : 'Offer the monthly mode. Do not push a larger plan.'],
      [c.policies.length ? '“I already have a policy.”' : '“I will buy it later.”', c.policies.length ? `Agree, then show the one number: funded in ${pc(a.confNow)} of 100 futures with what they hold.` : `The premium is fixed on the day they buy. Show the cost-of-waiting lesson in their app. Do not press.`],
      ['“Let me think about it.”', `Send the plan to their app and end the call. Saarthi will not let you call again unless they book a time.`]
    ];
    $('#mBody').innerHTML = `<span class="eyebrow" id="mTitle"><i></i>Conversation brief</span>
      <h2 class="display" style="font-size:36px;margin-top:8px">${esc(c.name)}</h2>
      <div class="tags" style="margin-top:10px"><span class="pill">${svg('volume')}Spoken in ${esc(c.lang)} with Sarvam AI (proposed)</span><span class="pill plain">${svg('clock')}About 6 minutes</span></div>
      <div class="brief">
        <div class="bsec basis">${svg('shield')}<div><b>Why you may call</b><p>${esc(basis)}</p></div></div>
        <div class="bsec"><b>Open with</b><p class="say">“${esc(open)}”</p><p class="say hi" lang="hi">“${HI[kind](live ? '' : first).replace('नमस्ते  जी', 'नमस्ते')}”</p><button class="btn btn-ghost btn-sm" id="playOpen">${svg('volume')}Hear it</button></div>
        <div class="bsec"><b>Three things to say</b><ol>${pts.slice(0, 3).map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>
        <div class="bsec"><b>If they say</b><dl class="obj">${obj.map(o => `<div><dt>${o[0]}</dt><dd>${esc(o[1])}</dd></div>`).join('')}</dl></div>
        <div class="bsec dont">${svg('alert')}<div><b>Do not say</b><p>Do not promise returns on a market-linked plan. Do not call a savings plan a fixed deposit. Do not suggest a plan that failed the suitability check.</p></div></div>
      </div>
      <div class="brief-foot"><button class="btn btn-primary btn-sm" id="logSpoke">${svg('check')}Log: spoke, plan sent</button><button class="btn btn-ghost btn-sm" id="logNo">Log: no answer</button><span class="small muted">After the call, Sarvam's speech-to-text would fill in the summary for you (proposed).</span></div>`;
    $('#modal').classList.add('on'); $('#modalX').focus();
    if (G) G.fromTo('#sheet', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: 'power3.out' });
    $('#playOpen').addEventListener('click', () => { if (!('speechSynthesis' in window)) return toast('This browser has no voice. In production Sarvam AI would speak it.'); try { speechSynthesis.cancel(); const hi = /Hindi/.test(c.lang); const u = new SpeechSynthesisUtterance(hi ? HI[kind](first) : open); u.lang = hi ? 'hi-IN' : 'en-IN'; speechSynthesis.speak(u); } catch (e) { /* no voice */ } });
    $('#logSpoke').addEventListener('click', () => { addLog(c, 'Spoke at the booked time. Plan sent to the app. No follow-up call scheduled.'); closeModal(); toast('Logged. Saarthi will not prompt another call unless they ask.'); });
    $('#logNo').addEventListener('click', () => { addLog(c, 'No answer. A message was left in the app; no repeat call.'); closeModal(); toast('Logged. A note was left in their app, with no repeat call.'); });
  }
  function closeModal() { $('#modal').classList.remove('on'); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  $('#modalX').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---------- SIMULATE (walk-in) ---------- */
  const W = { gender: 'm', smoker: 'n' };
  [['pAge', v => v], ['pIncome', lakh], ['pSpend', v => inr(v * 1000)], ['pYears', v => v], ['pLoans', lakh], ['pSavings', lakh], ['pKids', v => v], ['pCover', lakh]].forEach(([id, f]) => {
    const el = $('#' + id), out = $('#' + id + 'V'), up = () => { out.textContent = f(+el.value); fillRange(el); }; el.addEventListener('input', up); up();
  });
  $$('[data-g]').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('.chip', g).forEach(x => x.setAttribute('aria-checked', String(x === b))); W[g.dataset.g] = b.dataset.v; }));
  $('#runSim').addEventListener('click', () => {
    const v = id => +$('#' + id).value, kids = v('pKids'), cover = v('pCover');
    WALK = { id: 'walkin', walkin: true, name: $('#pName').value.trim() || 'Walk-in customer', age: v('pAge'), gender: W.gender, smoker: W.smoker === 'y', city: 'At the branch', lang: 'Hindi', job: 'Walk-in',
      income: v('pIncome'), spend: v('pSpend'), loans: v('pLoans'), savings: v('pSavings'), kids, years: v('pYears'), goals: kids ? ['edu', 'home'] : ['home'],
      policies: cover ? [{ name: 'Cover held elsewhere (as declared)', cover, premium: 0 }] : [], behaviour: {} };
    delete cache.walkin; location.hash = '#client-walkin'; if (current === 'client-walkin') go(true);
  });

  /* ---------- SHELF ---------- */
  let need = 'all';
  const NEEDS = [['all', 'All plans'], ['protect', 'Protect the family'], ['health', 'Illness and accident'], ['grow', 'Grow with markets'], ['save', 'Save with guarantees'], ['child', 'Child goals'], ['retire', 'Retirement']];
  $('#needs').innerHTML = NEEDS.map((n, i) => `<button class="chip sm" role="radio" aria-checked="${!i}" data-n="${n[0]}">${n[1]}</button>`).join('');
  $('#needs').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; need = b.dataset.n; $$('#needs .chip').forEach(x => x.setAttribute('aria-checked', String(x === b))); renderShelf(); });
  $('#shelfSearch').addEventListener('input', renderShelf);
  function renderShelf() {
    const q = $('#shelfSearch').value.trim().toLowerCase();
    const list = SBI.list.filter(p => (need === 'all' || p.needs.includes(need)) && (!q || (p.name + ' ' + p.what + ' ' + p.facts.join(' ') + ' ' + p.cat).toLowerCase().includes(q)));
    $('#sgrid').innerHTML = list.map(p => `<article class="card scard"><div class="rec-h"><span class="pill plain">${esc(p.cat)}</span>${p.online ? '<span class="pill">Sold online</span>' : ''}</div><h3>${esc(p.name)}</h3><p>${esc(p.what)}</p><ul>${p.facts.map(f => `<li>${svg('check')}<span>${esc(f)}</span></li>`).join('')}</ul><p class="suits"><b>Suits:</b> ${esc(p.fit)}</p>${p.url ? `<a class="src" href="${p.url}" target="_blank" rel="noopener">${svg('link')}Official page</a>` : ''}</article>`).join('') || '<p class="muted">No plan matches that search.</p>';
    $('#shelfNote').textContent = SBI.note || '';
    if (G) G.from('.scard', { opacity: 0, y: 14, duration: .4, ease: 'power3.out', stagger: .03 });
  }

  /* ---------- boot ---------- */
  $('#whoAv').textContent = initials(AGENT.name); $('#whoName').textContent = AGENT.name; $('#whoRole').textContent = AGENT.role + ' · ' + AGENT.city;
  go(true);
})();
