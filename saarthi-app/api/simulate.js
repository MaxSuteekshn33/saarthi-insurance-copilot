// Saarthi simulate endpoint: runs the same Monte Carlo engine as the app and returns the result as JSON.
// Student concept prototype. All figures are illustrative and nothing here is financial advice.
global.window = global.window || {};
require('../engine.js');
const SE = global.window.SE;

const num = (v, d, lo, hi) => { const n = Number(v); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const pct = v => Math.round(v * 100);

module.exports = (req, res) => {
  const q = req.query || {};
  const p = {
    age: num(q.age, 27, 18, 60), gender: q.gender === 'm' ? 'm' : 'f', smoker: q.smoker === 'y' || q.smoker === 'true',
    income: num(q.income, 9, 1, 500), spend: num(q.spend, 40, 5, 1000), loans: num(q.loans, 12, 0, 1000), savings: num(q.savings, 6, 0, 1000),
    kids: num(q.kids, 1, 0, 6), years: Math.round(num(q.years, 20, 5, 35)), goals: []
  };
  p.goals = p.kids > 0 ? ['edu', 'home'] : ['home'];
  const term = Math.max(10, Math.min(40, 60 - p.age));
  const rule = SE.needCalc(p).cover;
  const found = SE.findCover(p, { ci: true, acc: true, term }, 25);
  const cover = Math.max(rule, found || 0);
  const plan = (name, what, r) => ({
    name, what, cover_lakh: cover,
    monthly_premium_inr_illustrative: Math.round(SE.premiumYear(p, cover, term, r) / 12),
    confidence_percent: pct(SE.simulate(p, { ...r, cover, term }, SE.MC.N).conf)
  });
  const plans = [
    plan('Essential', 'Pure term cover', {}),
    plan('Balanced', 'Term cover with critical illness and accident cover', { ci: true, acc: true }),
    plan('Protect + Grow', 'Balanced plus premium waiver', { ci: true, acc: true, wop: true })
  ];
  const ok = plans.filter(x => x.confidence_percent >= 90 && x.monthly_premium_inr_illustrative * 12 <= p.income * 100000 * 0.05);
  const pick = ok.length ? ok.sort((a, b) => a.monthly_premium_inr_illustrative - b.monthly_premium_inr_illustrative)[0] : plans.slice().sort((a, b) => b.confidence_percent - a.confidence_percent)[0];
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).json({
    tool: 'Saarthi life cover simulation (student concept prototype, not an SBI Life product)',
    inputs: { age: p.age, gender: p.gender, smoker: p.smoker, yearly_income_lakh: p.income, monthly_expenses_thousand: p.spend, loans_lakh: p.loans, savings_lakh: p.savings, children: p.kids, years_of_support: p.years },
    result: {
      cover_needed_lakh: cover, rule_of_thumb_cover_lakh: rule, policy_term_years: term,
      confidence_with_no_cover_percent: pct(SE.simulate(p, { cover: 0 }, SE.MC.N).conf),
      recommended: pick.name, plans,
      summary: `About Rs ${cover >= 100 ? (cover / 100) + ' crore' : cover + ' lakh'} of cover. The ${pick.name} option keeps the family funded in ${pick.confidence_percent} of 100 simulated futures for about Rs ${pick.monthly_premium_inr_illustrative.toLocaleString('en-IN')} a month (illustrative).`
    },
    method: {
      what_confidence_means: 'Share of simulated futures in which the family\'s money lasts the years they need support.',
      futures_per_plan: SE.MC.N, yearly_return: '7% average, 10 point swing', yearly_inflation: '6% average, 1.5 point swing',
      critical_illness_share_of_shocks: SE.MC.illShare, accident_share_of_deaths: SE.MC.accShare, confidence_target: SE.MC.target, seed: 'fixed, so the same inputs give the same result',
      details: 'https://saarthi-insurance-copilot.vercel.app/how-it-works.html'
    },
    caveats: ['Premiums are an illustrative model, not SBI Life\'s rate table.', 'SBI Life does not sell a critical illness lump-sum plan or rider on its main term plan as of December 2026; that part would need a separate health policy.', 'Not financial advice.']
  });
};
