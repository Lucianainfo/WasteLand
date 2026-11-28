# Research plan — WasteLand

**Author:** Luciana POSTURUSU, Grade 12 · **Institution:** Liceul Teoretic „Orizont”, filiala Durlești · **Supervisor:** Azamat Jauysh · **Category:** III. Information Technology

> Written on 2026-11-28 for the competition folder. The binding plan is `research/PREREGISTRATION.md`, written on 2026-11-12 before the simulator was run (its SHA-256 is stored in the results; it was not committed to Git before the run). Nothing here changes it.

## 1. Problem and research question

A venue has unsold food shortly before closing. Does a price that falls toward closing time rescue more food and recover more money than the simple rules a venue would otherwise use?

## 2. Hypotheses

- **H1a, H1b.** The WasteLand rule raises the share of portions sold by at least 25% against a fixed 50% discount (a) and a linear 30%→70% markdown (b).
- **H2a, H2b.** It raises revenue per evening by at least 18% against the same two rules.

A hypothesis is supported if the estimate reaches the target and the 95% interval is above zero; partially supported if only the interval is above zero; otherwise not supported. The targets were the supervisor's examples.

## 3. Variables

| Type | Variables |
|---|---|
| Independent | Pricing rule: fixed 50%, linear, WasteLand, and fixed 67% as context |
| Dependent | Portions sold, revenue, customer surplus, food rescued |
| Controlled | The same simulated customers and stock for every rule |
| Changed one at a time | Share of patient customers, arrival time pattern, spread of willingness to pay |

## 4. Materials

A venue-evening simulator in TypeScript that imports the pricing functions of the server. Demand is assumed: 3 arrival levels × 3 willingness-to-pay levels. No real sales data and no hardware.

## 5. Procedure

1. Write the pre-registration.
2. Write and test the simulator; debug with another seed and discard those numbers.
3. Run once: 2,000 evenings in each of 9 scenarios.
4. Run the planned exponent sweep, ablation and sensitivity checks.
5. Report the verdicts as computed.

## 6. Data analysis

Paired bootstrap with 2,000 resamples within each scenario; 95% percentile intervals.

## 7. Risks, ethics and limitations

The results describe the model, not real customers. No personal data is used in the research.

## 8. Timeline

| Date | Step |
|---|---|
| 2026-10-18 to 2026-10-21 | Web application and marketplace |
| 2026-11-12 | Pre-registration, simulator, benchmark, cost model, documents |
| 2026-11-28 | Documents adapted to the track templates |
| Next | A pilot with one real bakery |

## 9. Bibliography

1. Gallego G., van Ryzin G. Management Science 1994;40(8):999–1020.
2. Su X. Management Science 2007;53(5):726–741.
3. Efron B., Tibshirani R.J. An Introduction to the Bootstrap. Chapman & Hall; 1993.
4. UNEP. Food Waste Index Report 2024.
