# T27 · One clue, two spreads

Maximize expected net points over **30 opportunities**. This proposed chapter leaves [v1](../SPEC.md) unchanged.

## Decisions and information

1. The player knows the rules below, the prior, the fee and the side of one past tight trade in A. Either commit immediately or pay **1 point** to reveal that trade’s settlement and dealer win (W) or loss (L). Its profit never scores.
2. After a reveal, commit using that evidence. In either path choose A tight, A wide, B tight, B wide or sit out. Hold the choice throughout. The hidden assignment, future orders, fills and settlements remain hidden until commitment.

Sum future dealer profits, counting each unfilled opportunity as **zero** without replacement. Sitting out earns zero gross. Deduct the fee once if purchased, even when sitting out or getting no fills. The paid fee is sunk when choosing a quote. Accept every action within 1e−9 of the unrounded maximum. For deterministic ties prefer immediate commitment over buying, then sit out, A tight, A wide, B tight, B wide.

## Market and execution rules

Draw one assignment per round. With probability 2/3, A is random (R) and B mixed (M). Otherwise A is M and B is R. Conditional on this assignment, history and future opportunities are independent. Each one-unit contract settles at 90 or 110 with equal probability.

In R all customers are uninformed. In M each customer independently has a 40% chance of being informed. Informed customers buy at 110 settlement and sell at 90 settlement. Uninformed customers choose sides by fair coin and independently accept the quote with the probability below.

| Quote | Dealer bid | Dealer ask | Uninformed fill | Informed fill | Dealer win / loss on fill |
|---|---:|---:|---:|---:|---:|
| Tight | 98 | 102 | 1 | 1 | +12 / −8 |
| Wide | 94 | 106 | 1/4 | 1 | +16 / −4 |

On a customer buy the dealer earns ask minus settlement. On a sell the dealer earns settlement minus bid. Both markets always fill tight quotes. Wide quotes fill 1/4 in R and 0.4 + 0.6/4 = 0.55 in M. Informed customers always take the profitable side, so widening loses some uninformed volume while reducing the dealer’s loss on informed fills.

## Worked round expectations

The historical side is equally likely in either state. Even given that side, W has likelihood 1/2 in R and 3/10 in M, since only uninformed customers can lose to the dealer. L has likelihood 1/2 and 7/10 respectively. Multiplying prior odds 2:1 by these likelihoods gives posterior odds 10:3 after W and 10:7 after L.

Let p be the probability that A is R. The informed share x is 0.4(1 − p) for A and 0.4p for B. Uninformed fills earn the half-spread on average. Expected gross per opportunity is therefore

- Tight = 2(1 − x) − 8x = 2 − 10x.
- Wide = 6(1 − x)/4 − 4x = 1.5 − 5.5x.

Multiply by 30 and subtract the fee only in the W and L rows. **Bold** marks the best commitment in each row. The first row excludes the option to buy.

| Evidence | Probability | p | A tight | A wide | B tight | B wide | Sit out |
|---|---:|---:|---:|---:|---:|---:|---:|
| No purchase | 1 | 2/3 | 20 | **23** | −20 | 1 | 0 |
| W | 13/30 | 10/13 | **407/13** | 374/13 | −433/13 | −88/13 | −1 |
| L | 17/30 | 10/17 | 163/17 | **286/17** | −197/17 | 88/17 | −1 |

For example, after W, A tight earns 30 × (2 − 10 × 0.4 × 3/13) − 1 = 407/13. Tight beats wide when x < 1/9. A’s informed share crosses that threshold from 6/65 after W to 14/85 after L.

**Buy once.** A remains best, but quote tight after W and wide after L. Expected net is (13/30)(407/13) + (17/30)(286/17) = 693/30 = **23.10**. Against 23 for committing to A wide, the quote choice is worth 1.10 gross and **0.10 after the fee**. The branch scores already include the fee.

**Why change the prior?** With the [original fair assignment](RESEARCH-NOTE.md), A’s probability of being R moves to 5/8 after W and 5/12 after L. Both quotes earn strictly more in R, so the better market flips. The 2:1 prior keeps A ahead even after L. The different fill rates let the preferred spread change while the market stays fixed.
