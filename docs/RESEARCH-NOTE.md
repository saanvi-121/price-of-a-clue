# When is a second clue worth buying?

[Play the game](https://price-of-a-clue.vercel.app/) · [Project overview](../README.md) · [Benchmark output](benchmark.txt) · [Volunteer protocol](RESEARCH.md)

## Abstract

A dealer chooses one of two markets for a whole round. The dealer can pay to learn the outcomes of up to two past trades before committing. In the ten-trade game, a policy that buys the second clue only after a loss chooses the same market as buying both every time. It saves 0.40 points per round on average. In **The Unlock**, this saving turns an expected loss of 0.24 into a gain of 0.16. These are exact model results. A separate million-round simulation checks the ten-trade prediction. Human observations remain pending.

## Research question

When does the right to decide later make information worth buying today? A clue can change a belief without changing the best action. The relevant comparison is the expected improvement in the eventual market choice against the cost of obtaining the evidence.

Page and Siemroth studied [information purchases in experimental asset markets](https://ideas.repec.org/a/eee/gamebe/v101y2017icp354-378.html). Here prices and probabilities are fixed so we can isolate the stopping decision. The approach follows the choice between acting now and paying for another observation described in [QuantEcon’s Bayesian treatment of Friedman and Wald](https://python.quantecon.org/wald_friedman_2.html). This exercise has a two-observation limit.

## Market model

A fair coin assigns one random market R and one mixed market M to A and B for the round. Each contract independently settles at 90 or 110 with equal probability. When a customer buys, the dealer sells at 102. When a customer sells, the dealer buys at 98. Each dealer payoff is +12 or −8.

- In R every customer chooses a side by fair coin, independently of settlement. The dealer wins half the time.
- In M each customer independently has a 40% chance of knowing the settlement. An informed customer buys at the high settlement and sells at the low one. Both trades cost the dealer 8. The remaining 60% act randomly, so the dealer wins with probability $0.6\times0.5=0.3$.

The dealer’s mean per trade is $12p_w-8(1-p_w)=20p_w-8$, hence +2 in R and −2 in M. A customer buy has probability 0.5 in either market, including among informed customers. Given the type, independent draws give any particular sequence of 1,000 directions likelihood $2^{-1000}$ under either assignment. Even conditional on a side, the win probabilities above hold by symmetry.

A paid clue reveals the settlement of the next historical A order. Its dealer win or loss carries the relevant evidence. Historical payoffs never enter the score. The player maximizes expected net points with no risk penalty, commits once to all $n$ future trades and cannot switch markets.

## Bayesian update and trading value

Let $h$ be the visible sequence with $w$ dealer wins and $l$ losses. Equal prior odds cancel in the posterior.

$$
r=0.5^{w+l},\qquad m=0.3^w 0.7^l,\qquad
p=P(A=R\mid h)=\frac{r}{r+m}.
$$

Conditional on this evidence, the next historical trade wins with probability $q=0.5p+0.3(1-p)$. Choosing A has expected gross payoff $A(h)=2n(2p-1)$, and $B(h)=-A(h)$. Write $S(h)=\max(A(h),B(h))$ for stopping now.

| Evidence in A | Posterior that A is R | Best market if stopping | Expected gross |
|---|---:|---|---:|
| None | 1/2 | A or B | 0 |
| W | 5/8 | A | n/2 |
| L | 5/12 | B | n/3 |
| WW | 25/34 | A | 16n/17 |
| WL or LW | 25/46 | A | 4n/23 |
| LL | 25/74 | B | 24n/37 |

## Backward induction

At the purchase limit, $V(h)=S(h)$. At earlier nodes let $f$ denote the **next** fee. Earlier fees are sunk. The action value of buying and then choosing optimally is

$$
Q_{\mathrm{buy}}(h)=qV(hW)+(1-q)V(hL)-f,\qquad
V(h)=\max\{S(h),Q_{\mathrm{buy}}(h)\}.
$$

Gross information value is $Q_{\mathrm{buy}}+f-S$, including any optimal later purchases at their prices. Subtract $f$ to obtain the net advantage over stopping. Buy for a positive advantage, stop for a negative one and accept either at equality. Deterministic replay favors stopping, then A. The browser compares unrounded values within $10^{-9}$.

**First clue alone.** The first result is W with probability 0.4 and L with probability 0.6. Optimal immediate selection after that clue yields $0.4(n/2)+0.6(n/3)=0.4n$ before fees.

**Second clue after W.** Both WW and WL favor A. Keeping A in both branches leaves its conditional expected payoff unchanged on average. The second clue has zero gross decision value even though the posterior moves.

**Second clue after L.** The next win probability is $23/60$. A win switches the pick to A. Another loss keeps B. The gross improvement is

$$
\frac{23}{60}\frac{4n}{23}+\frac{37}{60}\frac{24n}{37}-\frac{n}{3}
=\frac{2n}{15}.
$$

For a second fee $b$, buying after L is worthwhile below $2n/15$, tied at that price and too expensive above it. For ten trades this threshold is $4/3$. The fee of 1 clears it, while 2 does not.

## Exact policy comparison

Each rule chooses the market with higher conditional expected profit when it stops. Only its purchase rule varies. With first fee $a$ and second fee $b$, the adaptive rule should start buying when $a$ is below $0.4n+0.6\max(0,2n/15-b)$. Equality is a tie.

| Policy | Exact net expectation | Default (10, 3, 1) | The Unlock (12, 5, 1) |
|---|---|---:|---:|
| None | $0$ | 0.00 | 0.00 |
| One | $0.4n-a$ | +1.00 | −0.20 |
| Both | $0.48n-a-b$ | +0.80 | −0.24 |
| Adaptive | $\max(0,0.4n-a+0.6\max(0,2n/15-b))$ | +1.20 | +0.16 |

**One More Clue.** A single clue yields 4 gross. The option to buy after L adds $0.6(4/3-1)=0.20$ after the second fee. Paying 3 now therefore leaves 1.20. Buying both commits to 4 in fees. The adaptive rule pays 3.60 on average and reaches the same market on every path. Both select R with probability 0.62. Their expected gross equals $2(10)(2\times0.62-1)=4.80$.

**The Unlock.** One clue alone yields 4.80 gross against a price of 5. Two yield 5.76 gross against total fees of 6. After L, the second clue adds 1.60 gross at a cost of 1. The option is worth $0.6(1.60-1)=0.36$ at the start. The first purchase now unlocks 5.16 of value for 5, leaving **+0.16**. Equivalently, 5.76 gross less 5.60 in average fees gives the same answer. Relative to always buying both, the saving is exactly one point whenever W arrives first.

## Decision regret and realized outcomes

For each action $u_i$ at evidence $h_i$, the audit charges $V(h_i)-Q_{u_i}(h_i)$, using optimal continuation for a purchase. Sum those gaps to obtain points forgone $D$. If a clue is bought, its surprise is $V(h_{i+1})-[Q_{\mathrm{buy}}(h_i)+f_i]$. The fee is added back inside the brackets to isolate the change in information. Let $C$ sum these surprises. With final market $j$, gross profit $G$ and final evidence $h_*$, trade surprise is $T=G-Q_j(h_*)$.

$$
\mathrm{net}=V(\varnothing)-D+C+T=G-\sum_i f_i.
$$

Intermediate values cancel. Only purchases contribute fees. With $k$ future dealer wins, $G=20k-8n$. The [audit](../web/src/engine/audit.ts) uses the final gross only for trade surprise. Grading uses each evidence prefix before the action.

### Seed 26

[Play this v1 invitation](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26). Buying first has expected value 1.20 versus 0 for either immediate choice. W raises the probability of A being random to $0.5/(0.5+0.3)=0.625$. A is then worth 5, B −5 and buying again 4. Choosing A gives zero regret. Four wins and six losses produce zero gross.

| Term | Points |
|---|---:|
| Best starting value | +1.20 |
| Less points forgone | 0.00 |
| Clue surprise, 5 − (1.20 + 3) | +0.80 |
| Trade surprise, 0 − 5 | −5.00 |
| Net | **−3.00** |

**Counterfactual replay.** The [market comparison](../web/src/engine/replay.ts) holds the generated world and the player’s 3-point fee fixed. B’s seven wins give 60 gross and +57 net. That outcome was unavailable when choosing A. The separate strategy replay walks each policy through the same ordered evidence, revealing only what it buys and charging its own fees. Neither replay changes the grade. Replaying a known seed may change what a person remembers. The audit evaluates only the in-game information set.

## Reproduced synthetic benchmark

From the repository root with Python 3.10+ and its standard library, run

```sh
python3 reference/clue_benchmark.py --rounds 1000000 --seed 241226
```

The [fresh command output](benchmark.txt) was produced with Python 3.14.6 using the [unchanged benchmark](../reference/clue_benchmark.py). Its first tables enumerate exact policy outcomes for all chapters. Only **One More Clue** is simulated here. The default arguments give 10 future trades per market, prices 3 then 1 and the 40% informed share in M.

The generator draws a fresh assignment, two historical A trades and both future sequences per round. Each simulated trade draws a settlement, an informed-customer indicator and a random side. The benchmark omits the other 998 historical orders because their directions carry no signal and their settlements cannot be purchased. A plan for each policy follows only the prefix it would have purchased. All four scores share each of 1,000,000 worlds. Python uses its own seeded stream, distinct from [browser v1](../reference/round-v1.mjs). Seed 241226 reproduces this benchmark, while seed 26 illustrates one browser round.

| Quantity | Exact | Simulated mean | Mean − exact | Approx. 95% interval for mean |
|---|---:|---:|---:|---:|
| None | 0.0000 | −0.0593 | −0.0593 | [−0.1304, +0.0119] |
| One | +1.0000 | +0.9335 | −0.0665 | [+0.8623, +1.0046] |
| Both | +0.8000 | +0.7401 | −0.0599 | [+0.6691, +0.8112] |
| Adaptive | +1.2000 | +1.1401 | −0.0599 | [+1.0690, +1.2112] |
| Adaptive minus one | +0.2000 | +0.2066 | +0.0066 | [+0.1516, +0.2617] |
| Adaptive minus both | +0.4000 | +0.4000 | 0.0000 | [+0.3990, +0.4009] |

The final two rows use within-round differences. For a round score or paired difference $X$, the program reports $\bar X\pm1.96s_X/\sqrt{N}$ using the sample standard deviation with divisor $N-1$. The sampling unit is a whole round. Intervals describe Monte Carlo uncertainty in the mean, not the range of individual outcomes. Values are printed to four decimals. A displayed zero difference can reflect rounding.

The adaptive mean falls 0.0599 below its exact target, which lies inside the interval. The adaptive-minus-both interval is narrow because each paired difference is exactly 1 after W and 0 after L. The benchmark asserts that identity in every default round. The paired comparison against one clue is noisier because the two policies can trade in different markets.

## Laboratory verification

The [seven saved cases](../reference/lab.json) use the same model. Entries below are exact expected net points, independent of the simulation.

| Trades | First fee | Second fee | None | One | Both | Adaptive | After L if reached |
|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 0 | 0 | 0.00 | +0.40 | +0.48 | +0.48 | Buy |
| 5 | 3 | 1 | 0.00 | −1.00 | −1.60 | 0.00 | Stop |
| 10 | 4 | 1 | 0.00 | 0.00 | −0.20 | +0.20 | Buy |
| 10 | 4 | 2 | 0.00 | 0.00 | −1.20 | 0.00 | Stop |
| 12 | 5 | 1 | 0.00 | −0.20 | −0.24 | +0.16 | Buy |
| 15 | 6 | 2 | 0.00 | 0.00 | −0.80 | 0.00 | Tie |
| 25 | 10 | 4 | 0.00 | 0.00 | −2.00 | 0.00 | Stop |

Run `python3 tools/verify.py --web` and `npm --prefix web test` after [local setup](../README.md#run-locally). The [Python checker](../tools/verify.py) compares rational backward induction to the closed form for $25\times11\times5=1{,}375$ integer settings. The [TypeScript tests](../web/tests/laboratory.test.ts) independently check all four returns, ties and second-clue gains across the grid. The seven cases also check branch choices. Neither engine uses simulation to choose an action.

## Limitations and human evidence

The model fixes quotes, priors and information quality. Orders do not influence subsequent values or prices. Real market order signs can be persistent, as studied by [Tóth and colleagues](https://arxiv.org/abs/1108.1632). The equations here rely on conditional independence. A different objective, such as minimizing the chance of loss, can rank policies differently. For example, the default adaptive policy has positive expectation yet loses points in about 55.66% of rounds under exact enumeration.

**Volunteer results are pending.** The [observation protocol](RESEARCH.md) is prepared. Neither the simulation nor a browser demonstration establishes how people buy information, whether feedback causes learning or whether trading performance improves.
