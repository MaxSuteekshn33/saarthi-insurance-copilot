# Saarthi — a no-call insurance co-pilot

Student concept prototype for SBI Life's IdeationX 3.0 case competition. It is not an SBI Life product and is not affiliated with or endorsed by any company named in it. All prices and simulation results are illustrative.

## What is here

- `saarthi-app/` — the static web app (plain HTML, CSS and JavaScript; GSAP, Lenis and three.js load from CDNs)
  - **Plan**: four question screens, then a Monte Carlo simulation (5,000 random futures per plan) and an agent that picks the cheapest plan clearing 90% confidence and lists the steps it took
  - **Learn**: six short lessons with quizzes, a cost-of-waiting chart, jargon cards
  - **Ask**: scripted voice and chat assistant (English and Hindi answers)
  - **Track**: KYC, home health check, payment and doorstep delivery timeline
- `deliverables/` — the 4-page idea note and the 2-slide deck (PDF, with their HTML sources)

## Run locally

```bash
python3 -m http.server 4173 --directory saarthi-app
```

Then open http://localhost:4173.

## How the simulation works

Each run draws the year a shock hits, whether it is a death (80%) or a critical illness (20%), and a new market return (7% average, 10-point swing) and inflation rate (6% average) for every year. A run counts as funded if the family's money never runs out during the years they need support. Confidence is the share of funded runs. The model is a teaching illustration, not actuarial advice.

Photos are free-licence images from Unsplash; the people shown have no connection to this concept.

## Version 2 (21 Dec 2026)
- `saarthi-app/index.html` is the buyer window; `saarthi-app/agent.html` is the advisor window (demo sign-in, no real account).
- `saarthi-app/products.js` holds SBI Life's current plans, summarised from sbilife.co.in; `engine.js` is the shared simulation for the advisor window.
- `deliverables/Saarthi_Research_Note.pdf` is the 8-page research note (source: `research-note.html`).
- Voice partner is Sarvam AI throughout. To preview locally: `python3 -m http.server 4173 --directory saarthi-app`.
