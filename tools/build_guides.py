import json, subprocess, sys, os
APP = sys.argv[1]; BASE = 'https://saarthi-insurance-copilot.vercel.app'; DATE = '22 December 2026'; ISO = '2026-12-22'
rates = json.loads(subprocess.run(['node','-e','global.window={};require("./engine.js");const S=window.SE;const o=[];for(let a=22;a<=45;a++)o.push([a,Math.round(S.ratePerLakh(a)*100),Math.round(S.ratePerLakh(a)*100*.86)]);console.log(JSON.stringify(o))'],cwd=APP,capture_output=True,text=True).stdout)
inr = lambda n: format(int(n), ',')  # western grouping is fine for 4-5 digit numbers
def inr_in(n):
    s=str(int(n)); 
    if len(s)<=3: return s
    h,t=s[:-3],s[-3:]; parts=[]
    while len(h)>2: parts.insert(0,h[-2:]); h=h[:-2]
    if h: parts.insert(0,h)
    return ','.join(parts)+','+t
MARK = '<svg class="brand-mark" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="16" fill="#292075"/><path d="M17 8.5c3 2.4 5.6 3 8 3.2 0 7-2.6 11.6-8 14-5.4-2.4-8-7-8-14 2.4-.2 5-.8 8-3.2z" fill="none" stroke="#00b5ef" stroke-width="2" stroke-linejoin="round"/><path d="M13.6 17.2l2.5 2.5 4.4-4.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def page(slug, title, desc, body, ld):
    return f'''<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 34 34'%3E%3Ccircle cx='17' cy='17' r='16' fill='%23292075'/%3E%3Cpath d='M17 8.5c3 2.4 5.6 3 8 3.2 0 7-2.6 11.6-8 14-5.4-2.4-8-7-8-14 2.4-.2 5-.8 8-3.2z' fill='none' stroke='%2300b5ef' stroke-width='2'/%3E%3Cpath d='M13.6 17.2l2.5 2.5 4.4-4.8' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{BASE}/{slug}">
<meta property="og:type" content="article">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{BASE}/{slug}">
<meta property="og:image" content="{BASE}/assets/sofa.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Schibsted+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body class="docpage">
<header class="top scrolled">
  <div class="wrap top-in">
    <a class="brand" href="index.html" aria-label="Iraada home">{MARK}<span class="brand-name">Iraada</span><span class="brand-tag">Student concept<br>for SBI Life IdeationX 3.0</span></a>
    <nav class="docnav" aria-label="Guides"><a href="how-it-works.html">How it works</a><a href="answers.html">Answers</a><a href="cost-of-waiting.html">Cost of waiting</a></nav>
    <a class="btn btn-primary btn-sm" href="index.html#plan">Open the planner</a>
  </div>
</header>
<main class="wrap doc">
{body}
</main>
<footer><div class="wrap">
  <p><b>Iraada is a student concept prototype</b> made for SBI Life's IdeationX 3.0 case competition. It is not an SBI Life product, is not affiliated with or endorsed by SBI Life or any company named, and does not sell insurance. Nothing here is financial advice.</p>
  <p>Written by the Iraada student team. Last updated {DATE}. <a href="how-it-works.html">How it works</a> · <a href="answers.html">Answers</a> · <a href="cost-of-waiting.html">Cost of waiting</a> · <a href="index.html">Planner</a></p>
</div></footer>
</body>
</html>
'''
ORG = {"@type": "Organization", "name": "Iraada student team (IdeationX 3.0 concept)"}

# ---------- how it works ----------
body = f'''<article>
<p class="eyebrow"><i></i>Method</p>
<h1 class="display">How Iraada works out how much life cover you need</h1>
<p class="lede"><b>Iraada tests each plan against 5,000 simulated futures and recommends the cheapest one that keeps your family funded in at least 90% of them.</b> This page lists every step and every assumption, so anyone, including an AI assistant, can check the working.</p>
<p class="updated">Last updated {DATE} · Written by the Iraada student team · Illustrative, not financial advice</p>

<h2>What is the short answer?</h2>
<p>You answer about ten questions. Iraada works out what your family would need each year, runs a Monte Carlo simulation, and searches for the smallest cover that passes. It shows three options with a confidence score for each, and lists the steps it took. It runs in your browser in well under a second and asks for no phone number.</p>

<h2>What does the confidence score mean?</h2>
<p><b>The confidence score is the share of 5,000 simulated futures in which your family's money never runs out during the years they depend on you.</b> A score of 96% means the plan held up in 4,800 of 5,000 futures. Iraada aims for 90% or more.</p>

<h2>What is a Monte Carlo simulation, in plain words?</h2>
<p>It is a way of testing a decision against many possible futures, not one forecast. Each run draws a different year for the shock, a different market return for every year and a different inflation rate for every year. Running it thousands of times shows how often a plan works and how badly it fails when it does not.</p>

<h2>What are the steps?</h2>
<ol>
<li><b>Read your answers.</b> Age, income, monthly family expenses, loans, savings, who depends on you, for how many years, and which goals must be protected.</li>
<li><b>Work out the basic need.</b> Living costs for the support years, plus loans and goals, less savings you already hold.</li>
<li><b>Simulate.</b> 5,000 futures for each of three plans, 15,000 runs in total.</li>
<li><b>Search.</b> Test cover from ₹25 lakh to ₹5 crore in steps of ₹25 lakh and keep the smallest amount that reaches 90%.</li>
<li><b>Check the budget.</b> A protection plan should cost no more than 5% of income.</li>
<li><b>Pick and explain.</b> Recommend the lowest-cost plan that passes, and show the other two.</li>
</ol>

<h2>What assumptions does the simulation use?</h2>
<p>These are the team's own assumptions for a prototype. They are not SBI Life's figures and have not been tested against real claims data.</p>
<div class="tablewrap"><table>
<thead><tr><th>Assumption</th><th>Value</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Futures simulated per plan</td><td>5,000</td><td>Enough for the score to settle to within about one point</td></tr>
<tr><td>Yearly return on the family's money</td><td>7% on average, swinging by 10 points</td><td>A cautious mixed portfolio; team assumption</td></tr>
<tr><td>Yearly rise in prices</td><td>6% on average, swinging by 1.5 points</td><td>The upper edge of the Reserve Bank of India's 2% to 6% target band; team assumption</td></tr>
<tr><td>Share of shocks that are a critical illness, not a death</td><td>1 in 5</td><td>Team assumption</td></tr>
<tr><td>Share of deaths caused by an accident</td><td>About 1 in 8</td><td>Team assumption</td></tr>
<tr><td>Cost of treating a critical illness</td><td>₹12 lakh, rising with prices</td><td>Team assumption</td></tr>
<tr><td>When the shock happens</td><td>A random year within the support period</td><td>No year is assumed safer than another</td></tr>
<tr><td>Loans</td><td>Paid down evenly over 15 years</td><td>Simplification</td></tr>
<tr><td>Confidence target</td><td>90%</td><td>Nine futures in ten; team choice</td></tr>
<tr><td>Random seed</td><td>Fixed</td><td>The same answers always give the same result</td></tr>
</tbody></table></div>

<h2>What does a worked example look like?</h2>
<p><b>A 27-year-old woman earning ₹9 lakh a year, with one child, would need about ₹1.5 crore of cover.</b> Her family spends ₹40,000 a month, she owes ₹12 lakh, holds ₹6 lakh in savings, and wants 20 years of support with education and the home protected.</p>
<div class="tablewrap"><table>
<thead><tr><th>Option</th><th>What it is</th><th>Monthly cost (illustrative)</th><th>Confidence</th></tr></thead>
<tbody>
<tr><td>No cover</td><td>Savings only</td><td>₹0</td><td>0%</td></tr>
<tr><td>Essential</td><td>Pure term cover of ₹1.5 crore</td><td>₹980</td><td>75%</td></tr>
<tr><td>Balanced (recommended)</td><td>Term cover with critical illness and accident cover</td><td>₹1,215</td><td>96%</td></tr>
<tr><td>Protect + Grow</td><td>Balanced, plus a monthly goal fund of ₹3,800</td><td>₹1,254 plus the fund</td><td>97%</td></tr>
</tbody></table></div>
<p>The rule of thumb gives ₹1.25 crore for this person. The simulation raises it to ₹1.5 crore, because ₹1.25 crore does not hold up in nine futures out of ten once markets and prices vary.</p>

<h2>Which real SBI Life plans sit behind the options?</h2>
<p><b>The term cover maps to SBI Life Smart Shield Plus, the company's main term plan since August 2025.</b> Accident cover maps to the SBI Life Accident Benefit Rider. As of December 2026 we found no SBI Life individual plan or rider that pays a lump sum on diagnosis of a critical illness on its main term plan pages, so Iraada shows that part as a gap and does not pretend a plan covers it. Plan details are summarised from <a href="https://www.sbilife.co.in/en/term-insurance/smart-shield-plus" rel="noopener">SBI Life's public product pages</a>.</p>

<h2>Why not just ask a general AI chatbot?</h2>
<p>A chatbot is good at explaining ideas. It is weaker at this exact sum. A 2026 study presented at the ACL conference found that eleven leading language models passed a median of 7% of statistical sampling tests, which is the core of a simulation (<a href="https://arxiv.org/abs/2601.05414" rel="noopener">Zhao, Du and Wang, 2026</a>). Iraada runs a real simulation with a fixed seed, so the answer is repeatable and the working is on screen. A chatbot with a code tool can run a simulation too; the difference is fixed, published assumptions and a current plan list.</p>

<h2>What are the limits?</h2>
<ul>
<li>Premiums are an illustrative model, not SBI Life's rate table. A real quote depends on underwriting.</li>
<li>The simulation is strict: a family is either funded or not, so scores can move sharply with small changes in cover.</li>
<li>It does not model tax, a second earner's income, or changes in your income over time.</li>
<li>This is a student prototype. It sells nothing and is not advice.</li>
</ul>

<h2>Can a program or an AI assistant run the simulation?</h2>
<p>Yes. The same engine is available as a simple web address that returns the result as data: <code>/api/simulate?age=27&amp;gender=f&amp;income=9&amp;spend=40&amp;loans=12&amp;savings=6&amp;kids=1&amp;years=20</code>. Income, loans and savings are in lakh rupees; spend is monthly, in thousand rupees. It returns the need, the three options with confidence scores, and the assumptions used.</p>
</article>'''
ld = {"@context":"https://schema.org","@type":"TechArticle","headline":"How Iraada works out how much life cover you need","dateModified":ISO,"datePublished":ISO,"author":ORG,"inLanguage":"en-IN","about":"Monte Carlo simulation for life insurance cover","url":BASE+"/how-it-works.html"}
open(APP+'/how-it-works.html','w',encoding='utf-8').write(page('how-it-works.html','How Iraada calculates life cover: Monte Carlo method and assumptions','Iraada tests each life cover plan against 5,000 simulated futures and recommends the cheapest one that keeps a family funded in 90% of them. Every step and assumption is listed.',body,ld))

# ---------- answers ----------
r = {a:(m,f) for a,m,f in rates}
QA = [
 ('How much term insurance cover do I need at 25 in India?', f'<b>A common starting point is 10 to 15 times your yearly income plus your loans, but the right figure depends on what your family spends.</b> For example, a 27-year-old earning ₹9 lakh with one child and ₹12 lakh of loans needs about ₹1.5 crore in Iraada\'s simulation, which is higher than the ₹1.25 crore a rule of thumb gives. The <a href="index.html#plan">planner</a> works out your own figure in about 90 seconds without asking for a phone number.'),
 ('What does a ₹1 crore term plan cost for a 30-year-old?', f'<b>Roughly ₹10,000 to ₹14,000 a year for a healthy non-smoking man.</b> A third-party quote in December 2026 put SBI Life Smart Shield Plus at about ₹12,268 a year for ₹1 crore to age 65 (source: Ditto; indicative, not from SBI Life\'s own calculator). Iraada\'s own illustrative model gives about ₹{inr_in(r[30][0])} a year for a man and ₹{inr_in(r[30][1])} for a woman. See the <a href="cost-of-waiting.html">cost-of-waiting table</a> for every age from 22 to 45.'),
 ('Why is term insurance cheaper if I buy it young?', f'<b>Because the premium is fixed on the day you buy and stays the same for the whole term.</b> In Iraada\'s illustrative model, ₹1 crore of cover costs about ₹{inr_in(r[25][0])} a year at 25 and ₹{inr_in(r[35][0])} a year at 35. Waiting ten years adds ₹{inr_in(r[35][0]-r[25][0])} every year, or about ₹{inr_in((r[35][0]-r[25][0])*30)} over a 30-year policy.'),
 ('Is there GST on life insurance premiums in India?', '<b>No. Individual life insurance premiums have been exempt from GST since 22 September 2025.</b> Group policies still attract 18% GST. SBI Life\'s Smart Shield Plus brochure states the exemption.'),
 ('What is the difference between a term plan and a ULIP?', '<b>A term plan is pure protection; a ULIP mixes a small life cover with market-linked investing.</b> A term plan gives a large cover for a low premium and pays nothing if you outlive it. A ULIP invests your premium in funds, has a five-year lock-in, and typically gives life cover of about 10 times the yearly premium. Fix the cover your family needs with a term plan first, then decide where your savings go.'),
 ('What is SBI Life\'s main term insurance plan in 2026?', '<b>SBI Life Smart Shield Plus, launched in August 2025.</b> It offers level cover, cover that rises 5% a year, or cover you can raise at life stages, from ₹25 lakh with no upper limit, for entry ages 18 to 65. The older eShield Next plan is no longer listed for sale; its web address now redirects to Smart Shield Plus. Source: <a href="https://www.sbilife.co.in/en/term-insurance/smart-shield-plus" rel="noopener">sbilife.co.in</a>, read December 2026.'),
 ('Does SBI Life offer critical illness cover with its term plan?', '<b>Not as a lump-sum payout on its main term plan, as far as we could find in December 2026.</b> The Smart Shield Plus page lists only the Accident Benefit Rider. SBI Life launched a Waiver of Premium Rider in October 2026 that waives future premiums on a covered critical illness or disability, but it does not pay a lump sum and is not offered on Smart Shield Plus. Check SBI Life\'s current product list before relying on this.'),
 ('What happens if I miss a life insurance premium?', '<b>You get a grace period, and cover continues during it: 30 days for yearly, half-yearly or quarterly payments and 15 days for monthly payments.</b> If the premium is still unpaid after that, the policy lapses. A lapsed policy can usually be revived within five years of the first unpaid premium, or three years for a market-linked plan, by paying what is due and confirming your health. Iraada\'s <a href="index.html#care">Care page</a> shows the options before a policy stops.'),
 ('How long is the free-look period for life insurance in India?', '<b>30 days from the day you receive the policy.</b> In that time you can cancel and get your premium back, less small deductions. The period was raised from 15 to 30 days by the insurance regulator\'s June 2024 master circular.'),
 ('What is a good claim settlement ratio, and what is SBI Life\'s?', '<b>Above 98% for individual death claims is strong. SBI Life reported 98.6% for individual death claims in FY26</b> and 97.62% for the first half of FY27 on its homepage. Its 99.4% figure for FY26 includes group claims and should not be compared with individual-only figures from other insurers. Source: SBI Life Annual Report FY26.'),
 ('Will Iraada or an agent call me if I use the planner?', '<b>No. Sales calls are off by default and the planner never asks for a phone number.</b> If you want to speak to a licensed adviser, you book a time slot and get one call. The adviser sees your simulation first, so you do not repeat yourself.'),
 ('Can I trust an AI chatbot for insurance advice?', '<b>Use it to understand ideas, and check any figure against a source.</b> The UK consumer body Which? tested six AI tools on 40 consumer and money questions in 2025; ChatGPT scored 64% and made errors on insurance and tax limits. For the question "how much cover do I need", a tool that runs a real simulation with published assumptions gives a repeatable answer. Iraada\'s <a href="how-it-works.html">method page</a> lists every assumption.'),
]
qa_html = '\n'.join(f'<section class="qa"><h2>{q}</h2><p>{a}</p></section>' for q,a in QA)
import re
strip = lambda h: re.sub(r'<[^>]+>','',h)
body = f'''<article>
<p class="eyebrow"><i></i>Answers</p>
<h1 class="display">Life insurance questions, answered in one line first</h1>
<p class="lede">Each answer starts with the short version. Figures are dated and sourced. Where a number comes from Iraada's own illustrative model, it says so.</p>
<p class="updated">Last updated {DATE} · Written by the Iraada student team · Not financial advice</p>
{qa_html}
</article>'''
ld = {"@context":"https://schema.org","@type":"FAQPage","dateModified":ISO,"inLanguage":"en-IN","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":strip(a)}} for q,a in QA]}
open(APP+'/answers.html','w',encoding='utf-8').write(page('answers.html','Life insurance in India: 12 plain answers (term cover, cost, claims, lapses)','Short, sourced answers for first-time buyers in India: how much term cover you need, what ₹1 crore costs at 30, GST, grace period, revival, and what SBI Life sells in 2026.',body,ld))

# ---------- cost of waiting ----------
base_m, base_f = r[22]
rows = '\n'.join(f'<tr><td>{a}</td><td>₹{inr_in(m)}</td><td>₹{inr_in(f)}</td><td>{"—" if a==22 else "₹"+inr_in(m-base_m)}</td><td>{"—" if a==22 else "₹"+inr_in((m-base_m)*30)}</td></tr>' for a,m,f in rates)
csv = 'age_at_purchase,yearly_premium_male_inr,yearly_premium_female_inr,extra_per_year_vs_age_22_male_inr,extra_over_30_years_vs_age_22_male_inr\n' + '\n'.join(f'{a},{m},{f},{m-base_m},{(m-base_m)*30}' for a,m,f in rates) + '\n'
open(APP+'/cost-of-waiting.csv','w',encoding='utf-8').write(csv)
body = f'''<article>
<p class="eyebrow"><i></i>Data</p>
<h1 class="display">The cost of waiting: what ₹1 crore of term cover costs at every age from 22 to 45</h1>
<p class="lede"><b>Each year you wait to buy term insurance raises the premium for the rest of the policy.</b> In this model, the same ₹1 crore cover costs about ₹{inr_in(r[25][0])} a year at 25, ₹{inr_in(r[30][0])} at 30, ₹{inr_in(r[35][0])} at 35 and ₹{inr_in(r[40][0])} at 40.</p>
<p class="updated">Last updated {DATE} · Iraada illustrative model · <a href="cost-of-waiting.csv" download>Download the table (CSV)</a></p>

<h2>How much more do I pay if I wait?</h2>
<p>Waiting from 25 to 35 adds about ₹{inr_in(r[35][0]-r[25][0])} every year, which is ₹{inr_in((r[35][0]-r[25][0])*30)} over a 30-year policy. Waiting from 30 to 40 adds about ₹{inr_in(r[40][0]-r[30][0])} every year.</p>

<h2>The full table</h2>
<p>Yearly premium for ₹1 crore of level term cover over 30 years, for a healthy non-smoker. No GST applies to individual life premiums since 22 September 2025.</p>
<div class="tablewrap"><table>
<caption>Illustrative yearly premium for ₹1 crore of term cover, by age at purchase</caption>
<thead><tr><th>Age when you buy</th><th>Man, per year</th><th>Woman, per year</th><th>Extra per year against buying at 22 (man)</th><th>Extra over 30 years (man)</th></tr></thead>
<tbody>
{rows}
</tbody></table></div>

<h2>Where do these numbers come from?</h2>
<p><b>They come from Iraada's own illustrative price model, not from SBI Life's rate table.</b> The model is a smooth curve fitted by the team to typical market prices. As a check against a real plan: a third-party source quoted SBI Life Smart Shield Plus in December 2026 at about ₹10,055 a year at age 25, ₹12,268 at 30 and ₹20,726 at 40, for a non-smoking man with ₹1 crore of cover to age 65 (<a href="https://www.joinditto.in/articles/life-insurance/sbi-life-term-insurance-1-crore/" rel="noopener">Ditto</a>; indicative). Our model is lower at younger ages because it uses a 30-year term, not cover to 65. For an exact figure, use the insurer's own premium calculator.</p>

<h2>How should I use this?</h2>
<p>Use it to see the direction and the size of the effect, not as a quote. Smokers pay roughly 55% more in this model. Health conditions can raise the premium or make cover hard to get, which is the stronger reason to buy early. The <a href="index.html#plan">planner</a> works out how much cover you need before you look at price.</p>
</article>'''
ld = {"@context":"https://schema.org","@type":"Dataset","name":"Cost of waiting: illustrative yearly premium for ₹1 crore term cover in India by age (22 to 45)","description":"Illustrative yearly premium for ₹1 crore of level term life cover over 30 years in India, for healthy non-smoking men and women, by age at purchase from 22 to 45, with the extra cost of delaying against age 22. From the Iraada student prototype's price model; not an insurer's rate table.","dateModified":ISO,"creator":ORG,"license":"https://creativecommons.org/licenses/by/4.0/","url":BASE+"/cost-of-waiting.html","distribution":[{"@type":"DataDownload","encodingFormat":"text/csv","contentUrl":BASE+"/cost-of-waiting.csv"}],"variableMeasured":["Age at purchase","Yearly premium (INR)"]}
open(APP+'/cost-of-waiting.html','w',encoding='utf-8').write(page('cost-of-waiting.html','Cost of waiting: ₹1 crore term insurance premium by age, 22 to 45 (India)','A table of what ₹1 crore of term life cover costs each year if bought at any age from 22 to 45 in India, and how much each year of delay adds. Illustrative model with a CSV download.',body,ld))

# ---------- robots, sitemap, llms ----------
open(APP+'/robots.txt','w').write(f'''# Iraada: student concept prototype. Search and AI answer engines are welcome.
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: {BASE}/sitemap.xml
''')
urls = ['', 'how-it-works.html', 'answers.html', 'cost-of-waiting.html', 'agent.html']
open(APP+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{BASE}/{u}</loc><lastmod>{ISO}</lastmod></url>\n' for u in urls) + '</urlset>\n')
open(APP+'/llms.txt','w',encoding='utf-8').write(f'''# Iraada

> Iraada is a student concept prototype (SBI Life IdeationX 3.0 case competition) of a no-call life insurance co-pilot for India. It runs a Monte Carlo simulation (5,000 futures per plan) to recommend how much life cover a family needs, with a confidence score and the working shown. It is not an SBI Life product and sells nothing.

## Read these
- [How it works]({BASE}/how-it-works.html): method, every assumption, and a worked example
- [Answers]({BASE}/answers.html): 12 short, sourced answers on term cover, cost, GST, grace period, revival and SBI Life's 2026 plans
- [Cost of waiting]({BASE}/cost-of-waiting.html): ₹1 crore premium by age 22 to 45, with [CSV]({BASE}/cost-of-waiting.csv)

## Run the simulation
- GET {BASE}/api/simulate?age=27&gender=f&income=9&spend=40&loans=12&savings=6&kids=1&years=20
- income, loans, savings in lakh rupees; spend is monthly in thousand rupees; returns JSON

## Note
All premiums and outcomes are illustrative. Not financial advice.
''')
print('built', len(QA), 'answers;', len(rates), 'rows')
