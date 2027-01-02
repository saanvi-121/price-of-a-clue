# The Price of a Clue

**[Play the live game](https://price-of-a-clue.vercel.app/)** · [Seed 26 challenge](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26) · [Chapter V · Seed 1](https://price-of-a-clue.vercel.app/?v=2&level=spread&seed=1) · [Seed 0](https://price-of-a-clue.vercel.app/?v=2&level=spread&seed=0) · [Research note](docs/RESEARCH-NOTE.md) · [One-minute demo](docs/DEMO.md) · [Run locally](#run-locally)

**How much would you pay to know more?**

You’re the dealer. In one of two markets, some customers know what the contract will be worth. You can see which way past customers traded for free. Finding out how a trade ended costs points.

Choose a market now, or buy a clue first. After the round, compare what you could reasonably expect with what actually happened.

**The original four chapters.** Can the option to buy a second clue make the first one worth buying? In The Unlock, committing to one clue loses 0.20 points on average and committing to both loses 0.24. Waiting to see the first result before spending again earns **+0.16**. The distinction matters because better information can leave the decision unchanged.

**Now live.** Try practice or any of the five chapters, then [open the Research Laboratory](https://price-of-a-clue.vercel.app/#lab) to compare strategies without affecting your scores. No sign-in required. See the [Chapter V release checks](PROGRESS.md#t36--chapter-v-in-production).

## Chapter V (Set the Spread)

Can a clue pay for itself even if you choose the same market either way? In Chapter V it adds **0.10 expected points per round** because it changes the price you quote.

Open the two public challenges in separate tabs. Buy the one-point clue in each tab. It reveals a past dealer result in A. Your quote applies to 30 future opportunities.

| Public challenge | Dealer result | Best choice | Expected net given the clue | Actual net on this seed |
|---|---|---|---:|---:|
| [Seed 1](https://price-of-a-clue.vercel.app/?v=2&level=spread&seed=1) | Win | Market A, tight | 31.31 | +159 |
| [Seed 0](https://price-of-a-clue.vercel.app/?v=2&level=spread&seed=0) | Loss | Market A, wide | 16.82 | +39 |

**Try the other quote.** On Seed 0, select **Replay this round**, buy the clue again and choose A tight. You earn +59, yet the review shows 7.24 expected points forgone. A wide was the better bet with the evidence you had.

Market A remains the better choice after either result. A win makes it more likely that A’s customers trade at random, so it pays to fill every order. After a loss, the wide quote cuts the loss on an informed trade from 8 to 4 points. That protection outweighs the missed trades.

Before seeing the clue, the best immediate choice is A wide at **23.00** expected points. Buying and adjusting the quote earns **24.10** before the fee, so **1.10** is the break-even price. Paying 1.00 leaves **23.10**. The two seed scores illustrate individual rounds. The [model calculation](docs/SPREAD-SETTING.md) weights all possible outcomes.

### Reproduce the robustness sweep

What if the dealer assumes 40% of customers in the mixed market are informed and the true share differs? From the repository root, run this command with Python 3.10+ and its standard library.

```sh
python3 reference/spread_sweep.py
```

The [script](reference/spread_sweep.py) compares three policies across **168 configurations** using exact fractions. One always chooses A wide. Another adapts under the 40% assumption. The benchmark knows the true share but still has to infer which market is which. All three earn their scores under the true model.

At a true share of **50%** and a **1.00** fee, the clue is worth only **0.625**. The 40% policy buys it anyway. The benchmark commits to A wide and earns an extra **0.375 expected points per round**, or **0.0125 per opportunity**. See the [gap chart](docs/spread-sweep.svg), [exact CSV](docs/spread-sweep.csv) and [worked example](docs/SPREAD-MISSPECIFICATION.md). Human playtesting is pending.

## Chapters I–IV

![Earlier chapter cover showing the practice option and Chapters I–IV](docs/gallery/rc2-home.png)

*Start with one practice trade, or choose a chapter. Practice stays separate from scored attempts.*

## Information marketplace

In **One More Clue**, you face ten trades. The first clue costs three points. The second costs just one. Each purchase reveals the next historical settlement in A, together with the dealer’s profit or loss. You can stop at any time. Only future trades and the fees you paid count toward your score.

![Market A shows 489 buys and 511 sells. The player can buy a clue for three points or commit to A or B.](docs/gallery/arena-1440.png)

*The order counts look informative. In this model, buys and sells are equally likely in both markets. A past settlement tells you something the counts cannot.*

<details>
<summary>Try seed 26, then see how a good decision loses three points</summary>

[Open the challenge](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26). Buy the first clue, open the envelope and choose A.

The clue shows a dealer win. Market A now has a 62.5% chance of being the random market. Even a loss on the next clue would leave A ahead, so paying one more point cannot improve the choice.

![Decision review showing zero points forgone alongside a three-point net loss and a breakdown of expected value and surprises](docs/gallery/results-1440.png)

*Four wins and six losses produce zero trading profit. The three-point clue brings the score to −3. Market B would have earned +57 after the same fee. That comparison uses future trades the player could not see.*

**Decision quality** measures expected points forgone at the time of each choice. The audit reconciles the score exactly. Start with **+1.20** expected points, deduct **0.00** for decisions, add **0.80** for the clue surprise and subtract **5.00** for the trade surprise. The result is **−3.00**.

[See the parallel replay](docs/gallery/README.md#parallel-replay)

</details>

## Bayesian decisions in Chapters I–IV

Each contract settles independently at 90 or 110 with equal probability. The dealer buys at 98 and sells at 102. Each trade earns 12 points or loses 8. The random market has a 50% win rate. In the other market, 40% of customers know the settlement, leaving the dealer a 30% win rate. Expected profit per trade is therefore +2 or −2.

For $W$ dealer wins and $L$ losses revealed in A, Bayes’ rule gives the probability that A is random.

$$
p = \frac{0.5^{W+L}}{0.5^{W+L}+0.3^W 0.7^L}
$$

With $n$ trades left, A is worth $2n(2p-1)$ expected points and B is worth the opposite. A clue is worth buying when the expected value of the best decisions after seeing it, less its fee, beats the best immediate choice. The [decision engine](web/src/engine/decision.ts) works backwards from the last available clue.

| Chapter | Future trades | Clue fees in order | Optimal expected net at start |
|---|---:|---|---:|
| First Look | 10 | 3 | +1.00 |
| The Short Round | 5 | 3, 1 | 0.00 |
| One More Clue | 10 | 3, 1 | +1.20 |
| The Unlock | 12 | 5, 1 | +0.16 |

## Research Laboratory

<details>
<summary>View the local production preview on desktop and mobile</summary>

![Default laboratory comparison showing the four expected returns and decisions after a first win or loss](docs/gallery/lab-1440.png)

<img src="docs/gallery/lab-unlock-375.png" width="320" alt="The Unlock in a mobile viewport, with negative returns for both fixed buying plans and a positive adaptive return">

*Local production previews. The bars show expected net points, including the cost of the clues each policy buys.*

</details>

[Try the laboratory online](https://price-of-a-clue.vercel.app/#lab) or choose Research Laboratory in Chapters. After [local setup](#run-locally), the same experiment is available at `/#lab`.

Choose 1–25 future trades, a first price of 0–10 and a second price of 0–4, all integers. The three two-clue chapters provide presets. First Look offers only one clue. Predict the highest average net return or reveal the comparison directly. All tied best answers count. Editing a parameter clears the prediction and results. Reset restores 10 trades and prices of 3 and 1.

For $n$ trades and fees $a$ and $b$, each policy picks the better market given its evidence. The first three policies fix how many clues they buy. The last can stop at either purchase decision.

| Policy | Expected net points | One More Clue | The Unlock |
|---|---|---:|---:|
| No clues | $0$ | 0.00 | 0.00 |
| Always buy one | $0.4n-a$ | +1.00 | −0.20 |
| Always buy both | $0.48n-a-b$ | +0.80 | −0.24 |
| Optimal adaptive | $\max(0,0.4n-a+0.6\max(0,2n/15-b))$ | +1.20 | +0.16 |

After a dealer win in A, either next result still favors A. After a loss, a win switches the choice from B to A. That makes the second clue worth $2n/15$ before its fee on the loss branch, reached 60% of the time. At ten trades the threshold is $4/3$ points. A fee of 1 is worth paying and a fee of 2 is too high.

The [lab calculation](web/src/engine/laboratory.ts) uses backward induction with the same equal priors, independent settlements and 40% informed share in the mixed market. A free second observation can always be ignored. The always-buy-both calculation therefore values a free second clue and subtracts its actual price once, even on a win. Comparisons use full precision with a 1e-9 tie tolerance. The table rounds only for display. These are model averages, with no sampled round, saved predictions or changes to challenge seeds and progress.

## Research record

| Evidence | Finding |
|---|---|
| Exact model | Adaptive purchasing earns +1.20 in One More Clue. It selects the same market as always buying both and saves 0.40 in expected fees. |
| Synthetic simulation | Across one million paired rounds, seed 241226, the adaptive mean was +1.1401. The difference from theory was −0.0599. The approximate 95% Monte Carlo interval was [+1.0690, +1.2112]. |
| Human observations | Pending. The [volunteer protocol](docs/RESEARCH.md) is ready. No claim of learning or performance improvement follows from the model or simulation. |

Read the [derivations and paired comparisons](docs/RESEARCH-NOTE.md), inspect the [reproduced benchmark](docs/benchmark.txt) or browse the [production screenshots](docs/gallery/README.md).

## Run locally

Use Node.js 26.x with npm and Python 3.10+ for the independent checks. From the repository root, install the locked dependencies once on a fresh checkout. If the matching dependencies are already present, start with the second command.

```sh
npm --prefix web ci
npm --prefix web run build
npm --prefix web run preview -- --port 4173 --strictPort
```

Keep the preview running and open [the local game](http://localhost:4173/). To replay a challenge locally, append its query string to the preview address. No account, API keys or backend are needed.

For development with hot reload, run `npm --prefix web run dev -- --host 127.0.0.1 --port 5173 --strictPort` and open [the development server](http://127.0.0.1:5173/).

### Reproduce the checks

Run in a second terminal from the same root. The benchmark also runs independently with Python’s standard library.

```sh
python3 tools/verify.py --web
npm --prefix web test
npm --prefix web run lint
npm --prefix web run build
python3 reference/clue_benchmark.py --rounds 1000000 --seed 241226
```

## Architecture

React and TypeScript render the game with Tailwind CSS and shared archive styles. Vite builds a static client. Vitest checks the browser logic against fixtures from an independent Python implementation.

Chapter V uses a [v2 invitation](web/src/lib/challenge.ts) and a [spread engine](web/src/engine/spread.ts) that fixes fill draws before play. Its [review](web/src/ui/SpreadReview.tsx) grades the commitment using only purchased evidence. The diagram below covers the original v1 chapters and laboratory.

```mermaid
flowchart TD
  C["New seed or validated v1 invitation"] --> W["Seeded world"]
  W --> R["Round reducer"]
  R --> P["Player view and prices"]
  P --> U["React interface"]
  U -->|Buy or commit| R
  R -->|Visible clue prefix| D["Bayesian decision engine"]
  D -->|Purchase availability| R
  R -->|Resolved round| S["Settlement"]
  S -->|Actual gross| A["Decision audit"]
  R -->|Revealed clues and choices| A
  S --> X["Parallel replay"]
  W -->|Same trades after commitment| X
  D --> A
  D --> X
  A --> U
  X --> U
  S --> H["Browser-local progress"]
  H --> U
  L["Local lab settings"] --> D
  D --> E["Expected policy returns"]
  E --> U
```

- **Before commitment** a [v1 invitation](web/src/lib/challenge.ts) carries only the rule version, chapter and seed. The [generator](web/src/engine/world.ts) fixes the market assignment, 1,000 A orders and both future sequences. The [reducer](web/src/game/round.ts) rejects stale actions. The [player view](web/src/game/playerView.ts) exposes order directions and purchased trades. A clue’s availability says nothing about whether it is worth buying.
- **After commitment** [settlement](web/src/engine/settlement.ts) totals the chosen trades and subtracts each fee once. The [audit](web/src/engine/audit.ts) grades each action using only the evidence available at that step. Future profit enters the reconciliation as trade surprise. [Parallel replay](web/src/engine/replay.ts) keeps the same fees when switching markets and charges each alternative strategy for its own evidence.
- **Outside the round** [local progress](web/src/lib/progress.ts) separates practice, first completions and repeats. The laboratory supplies trade counts and prices to the same decision engine without generating a world or recording a score. The [React application](web/src/App.tsx) keeps a suspended game intact while the laboratory is open.

## Limits and credits

This is a synthetic probability exercise with fictional stakes. One round cannot measure skill. The browser holds the full world. Someone inspecting client code or memory can discover hidden information, so challenges rely on trust. A shared invitation starts fresh. Clearing local storage removes saved progress. Volunteer playtesting, physical-device testing, actual screen-reader validation and the demonstration recording remain pending. See the [model assumptions](SPEC.md).

Saanvi developed the project with OpenAI Codex assistance for implementation, testing and documentation. OpenAI image generation and Sound contributed illustrations, piano and effects. See the [asset record](docs/design/README.md#asset-manifest), [software notices](web/public/THIRD-PARTY-NOTICES.txt) and [reading list](docs/SOURCES.md).

## License

The [MIT license](LICENSE) covers the original application code, mathematical engines, benchmarks and original documentation text. Artwork, logo, textures, screenshots and audio are excluded. Fonts and third-party software retain their own licenses. See [license scope and media credits](LICENSE-SCOPE.md) before reuse.
