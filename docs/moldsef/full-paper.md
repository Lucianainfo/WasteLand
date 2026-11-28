# WasteLand: last-call pricing of surplus food before closing time

**Luciana POSTURUSU**, Grade 12, Liceul Teoretic „Orizont”, filiala Durlești · Supervisor: Azamat Jauysh · III. Information Technology

## Summary

In a pre-registered simulation of 18,000 venue-evenings, WasteLand's falling price sold 19.0% more portions and recovered 11.1% more revenue than a fixed 50% discount, below the 25% and 18% targets. Against a linear markdown the gain was 0.6% and 0.4%. All four hypotheses are partially supported. Demand is assumed; there are no real sales data.

## 1. Introduction

About 1.05 billion tonnes of food were wasted in 2022, and 19% of the food available to consumers was thrown away [1].

## 2. Background

Pricing a limited stock over a short horizon is a known problem [3]. Customers who wait for lower prices change which price rule works best [4].

## 3. Question and hypotheses

- **H1a, H1b.** At least 25% more portions sold than a fixed 50% discount and than a linear markdown.
- **H2a, H2b.** At least 18% more revenue than the same two rules.

## 4. Materials and methods

### 4.1 Simulator

One trial is one venue-evening with 2–8 portions. Customers arrive at random during the 180-minute window (D = 0.75, 1.5 or 3 per portion); each has a willingness to pay with mean 0.35, 0.45 or 0.55 of the full price and a spread of 0.20. 30% of customers wait for the price to fall.

### 4.2 Rules

A: fixed 50% off. B: linear 30%→70%. C: WasteLand, 30%→70% along p^1.3, plus up to 5 points when much stock is left. A2: fixed 67% off, for context only.

### 4.3 Design and statistics

2,000 trials in each of 9 scenarios; all rules sell to the same customers; paired bootstrap with 2,000 resamples [5].

### 4.4 Software architecture

A React app and serverless functions on Vercel with an Upstash Redis database. The simulator imports the server's pricing functions. The documents and the poster are built from `benchmark.json`.

## 5. Results

### 5.1 Main experiment (mean of 9 scenarios)

| Rule | Portions sold | Revenue per evening | Customer surplus | Food rescued |
|---|---|---|---|---|
| A: fixed 50% | 56.9% | €14.63 | €4.27 | 2.38 kg |
| B: linear | 67.3% | €16.19 | €4.41 | 2.81 kg |
| C: WasteLand | 67.7% | €16.25 | €4.30 | 2.82 kg |
| A2: fixed 67% | 78.1% | €13.19 | €8.65 | 3.25 kg |

| Comparison | Gain (95% interval) | Target | Verdict | Scenarios won |
|---|---|---|---|---|
| H1a: portions, C vs A | 19.0% (18.4–19.7%) | 25% | Partial | 9 of 9 |
| H1b: portions, C vs B | 0.6% (0.5–0.8%) | 25% | Partial | 5 of 9 |
| H2a: revenue, C vs A | 11.1% (10.6–11.6%) | 18% | Partial | 9 of 9 |
| H2b: revenue, C vs B | 0.4% (0.2–0.5%) | 18% | Partial | 6 of 9 |

Against A2, WasteLand sells 13.3% fewer portions and recovers 23.2% more revenue.

### 5.2 Exponent sweep (exploratory)

| Exponent | 0.5 | 0.75 | 1.0 | 1.3 | 1.6 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|---|---|---|
| Revenue, € | 15.77 | 16.12 | 16.24 | 16.25 | 16.25 | 16.18 | 16.07 | 15.97 |
| Portions sold | 74.2% | 71.8% | 69.8% | 67.7% | 66.2% | 64.6% | 62.8% | 61.5% |

Revenue is flat between 1.0 and 1.6. 1.3 is not proven optimal.

### 5.3 Ablation

The 1.3 curve without the boost sells 3.1% fewer portions than the straight line. The boost on a straight line sells 3.7% more.

### 5.4 Sensitivity (WasteLand against fixed 50%)

| Assumption | Portions | Revenue |
|---|---|---|
| Nobody waits | +2.0% | −5.2% |
| 60% wait | +31.1% | +24.0% |
| Arrivals late | +28.1% | +9.1% |
| Arrivals early | +6.7% | +10.7% |
| Narrow willingness to pay | +48.8% | +28.9% |
| Wide willingness to pay | +11.6% | +8.5% |

### 5.5 Confusion matrices

Not used: the rules set prices and do not sort cases into classes. The measures are portions sold, revenue and the paired gains above.

## 6. Economic analysis

### 6.0 Cost to build the prototype

| Item | Cost |
|---|---|
| AI assistant: Claude Pro, paid by the author (as reported) | US$24 |
| Hosting (Vercel) and code storage (GitHub): nothing paid | US$0 |
| Database (Upstash free tier) | US$0 |
| Working hours (not priced) | About 13 hours (estimate) |

The working hours are an estimate reported on 28 November 2026; they were not timed.

### 6.1 Return for a bakery (model)

15 unsold items a day at 60 MDL, €1 = 20.1 MDL [6]. WasteLand recovers about 9,012 MDL a month (about €448), 108,148 MDL (about €5,380) a year. A fixed 67% discount sold through an app keeps 5,499 or 5,133 MDL a month after a 25% or 30% commission. The commission rates are the supervisor's figures and were not confirmed on the app's own pages [2].

### 6.2 Cost of running it

The demo costs nothing. Vercel's Hobby plan is for non-commercial use, so a paying pilot needs Vercel Pro, USD 20 a month without VAT [7]. Steady traffic also passes the free database limit [8].

## 7. The platform

Venues list unsold food, visitors reserve portions and get a pickup code. Prices are computed on the server. The app is in English, Romanian and Russian and has a Research page with the results.

## 8. Limitations

Simulated customers only; no real sales data; one-portion purchases; no venue labour or packaging cost. No formal user test or field test has been done.

**Informal peer check.** As reported by the team on 28 November 2026, the site was opened, tried and analysed by four other students of Liceul Teoretic „Orizont”, filiala Durlești, who are authors of the other projects in the group. The date, tasks, notes and measurements were not recorded, so no results are claimed. This is not a formal usability test. A protocol with blank record sheets for such a test is prepared in docs/USABILITY_TEST.md; it has not been run.

## 9. Responsible AI and privacy

Claude Code (Anthropic) wrote code, tests and document drafts, including the research code, in sessions where a classmate helping the author typed the prompts of the research part. Prompts and checks are in `docs/AI_USAGE.md`.

## 10. Conclusions

- The falling price beats a fixed 50% discount in this model, but misses both targets.
- It is practically equal to a linear markdown.
- A pilot with one bakery is needed to replace the assumed demand.

## References

1. UNEP. Food Waste Index Report 2024. United Nations Environment Programme; 2024.
2. Too Good To Go. Business pages. toogoodtogo.com.
3. Gallego G., van Ryzin G. Optimal dynamic pricing of inventories with stochastic demand over finite horizons. Management Science 1994;40(8):999–1020. doi:10.1287/mnsc.40.8.999
4. Su X. Intertemporal pricing with strategic customer behavior. Management Science 2007;53(5):726–741. doi:10.1287/mnsc.1060.0667
5. Efron B., Tibshirani R.J. An Introduction to the Bootstrap. Chapman & Hall; 1993. doi:10.1201/9780429246593 (record of the CRC edition, dated 1994)
6. National Bank of Moldova. Official exchange rate pages, 5–6 November 2026. bnm.md.
7. Vercel. Pricing and fair-use guidelines, checked 12 November 2026. vercel.com.
8. Upstash. Redis pricing. upstash.com/pricing/redis.

The bibliographic details of references 3, 4 and 5 were checked against the Crossref records of these DOIs on 28 November 2026; the full texts were not read in that check.
