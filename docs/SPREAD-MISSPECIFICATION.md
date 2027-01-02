# T32 · What does a mistaken 40% assumption cost?

Measure the expected net points per opportunity that a dealer gives up by assuming 40% of customers in the mixed market are informed. The **benchmark minus adaptive 40%** gap isolates the cost of that assumption. The fixed baseline also gives up the option to buy evidence.

## Grid and round

Cross true shares `t = 0%, 5%, …, 100%` with fees `f = 0, 0.50, 1.00, 1.09, 1.10, 1.11, 1.50, 2.00` points per round. Keep all 168 cells, including ties. Use exact fractions from integer percentages and hundredths of a point. Round only for display.

One hidden assignment lasts the round. A is random (R) with probability 2/3 and mixed (M) otherwise. B is the opposite. Each contract independently settles at 90 or 110 with equal probability. In R everyone chooses a side at random. In M an informed customer knows settlement and always buys high or sells low. Others choose sides at random.

Commit to one action for 30 opportunities, or first pay for one historical tight trade’s dealer outcome in A. Its side gives no information and its profit never scores. The benchmark knows the share but faces the same hidden assignment and clue price as everyone else.

## Choose a plan

| Policy | Share used to choose | Rule | Share used to score |
|---|---|---|---|
| Fixed baseline | 40% | Optimize immediate commitment once. Keep A wide in every cell. | True t |
| Adaptive 40% | 40% | Optimize purchase and both subsequent actions at the posted fee. | True t |
| Correctly specified benchmark | True t | Optimize the same decisions at the posted fee. | True t |

For any model share `s` between 0 and 1, a historical dealer win (W) has likelihood 1/2 in R and (1−s)/2 in M. A loss (L) has the complementary likelihood. Bayes’ rule gives the following weights and beliefs.

| Evidence h | Probability q(s,h) | Probability p(s,h) that A is R |
|---|---:|---:|
| None | 1 | 2/3 |
| W | (3−s)/6 | 2/(3−s) |
| L | (3+s)/6 | 2/(3+s) |

For each row set `x = s(1−p)` in A and `x = sp` in B. This is the chance of facing an informed customer. Define gross round points `G(s,h,a)` for all five commitments.

| Action a | Bid / ask | Gross expectation over 30 opportunities |
|---|---|---:|
| A or B tight | 98 / 102 | 30 × [2(1−x) − 8x] |
| A or B wide | 94 / 106 | 30 × [6(1−x)/4 − 4x] |
| Sit out | — | 0 |

Informed customers always fill. Random customers always fill tight and fill wide with probability 1/4. Missed fills earn zero and consume an opportunity.

Using the policy’s **choice share**, select the highest gross action for each row. Break commitment ties in order of sit out, A tight, A wide, B tight, B wide. Call the selected actions a₀, aW and aL. An adaptive policy buys only if

```
q(s,W) × G(s,W,aW) + q(s,L) × G(s,L,aL) − f > G(s,None,a₀).
```

Commit immediately on equality. Use exact comparisons throughout. Freeze the resulting plan before scoring.

## Score each frozen plan

Recompute both probabilities and payoffs with **s = t**, retaining the chosen actions even when another would earn more under the true model.

- Immediate commitment earns `N = G(t,None,a₀)`.
- Purchase earns `N = q(t,W) × G(t,W,aW) + q(t,L) × G(t,L,aL) − f`. The fee applies once even if the chosen action sits out or nothing fills.

For every cell and policy report the purchase decision, actions on reachable paths, expected net points per round N, **net per opportunity N/30** and **gap (N_benchmark − N)/30**. Divide by all opportunities regardless of fills. Gaps must be nonnegative and the benchmark gap must be zero.

## T33 acceptance checks

At 40%, W and L have weights 13/30 and 17/30. Choosing A tight after W and A wide after L gives gross expectation `(13/30)(420/13) + (17/30)(303/17) = 24.10`.

| Fee | Fixed net per round | Both adaptive policies | Fixed gap per opportunity |
|---|---:|---|---:|
| 1.00 | 23.00 | Buy. Net 23.10 per round, or 0.77 per opportunity. | 1/300 |
| 1.10 | 23.00 | Buying ties at 23.00. Both commit to A wide and pay zero. | 0 |

The fixed policy earns 23/30 per opportunity in both checks. The adaptive 40% gap is zero in both. Assert the purchase flags as well as the scores to catch incorrect tie handling.

## T33 · Reproduce and interpret the sweep

Run `python3 reference/spread_sweep.py` from the repository root with Python 3.10+ and its standard library. The [script](../reference/spread_sweep.py) regenerates the [CSV](spread-sweep.csv) and [chart](spread-sweep.svg). Each row represents one share and fee. Purchase flags use 1 for buy and 0 for commit. Blank action fields denote unreachable paths. Read scores and costs as integers or exact fractions.

![Adaptive 40% gap per opportunity by true informed share and fee, with letters identifying the decisions responsible](spread-sweep.svg)

**Reading the gap.** First hold the policy’s purchase decision fixed and let it make the best true-model commitments. The remaining gap to the benchmark is the cost of buying (B) or skipping (S). Then measure the cost of its actual commitments on the paths it reaches, weighted by true probabilities. If trading and sitting out differ, assign that loss to O. Otherwise first optimize the quote in the chosen market (Q), then allow a market switch (M). Divide each cost by 30. The five CSV cost columns sum to the adaptive gap. Letters mark positive costs only. No cell incurs a market-selection cost.

**Where the assumption holds up.** At true shares 30%, 35%, 40%, 45%, 50%, 55% and 60% with fee 0.50, both adaptive policies buy, choose A tight on W and A wide on L. The gap is zero throughout. At 35% the same holds at fee 1.00, where both earn 4201/4800 points per opportunity.

**Where it costs points.** At 45%, 50%, 55% and 60% with fee 1.00, the benchmark commits to A wide. The adaptive 40% policy still buys. Its conditional quotes are optimal, so buying alone costs 31/4800, 1/80, 71/4800 and 1/75 points per opportunity respectively.

**Hand check at 50% and fee 1.00.** A’s informed share before buying is 1/6. A wide earns 30 × (1.5 − 5.5/6) = 17.50. W and L occur with probabilities 5/12 and 7/12. A’s conditional informed shares are 1/10 and 3/14, so A tight after W earns 30 gross and A wide after L earns 135/14 gross. Buying yields

```
(5/12) × 30 + (7/12) × (135/14) = 18.125 gross
18.125 − 1.00 = 17.125 net
(17.50 − 17.125) / 30 = 1/80 = 0.0125 lost per opportunity
```

The quote switch is worth only 0.625 here. Paying one point for it gives up 0.375 per round.
