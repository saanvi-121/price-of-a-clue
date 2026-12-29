# The Price of a Clue

**How much would you pay to know more?**

You’re the dealer. Two markets offer the same prices, but in one of them some customers know what the contract will be worth. You can see a thousand past orders for free. Finding out how one of those trades ended costs points.

Choose a market now, or buy a clue first. After the round, compare what you could reasonably expect with what actually happened.

[Run locally](#run-locally) · [Picture guide](docs/gallery/README.md) · [Model and assumptions](SPEC.md) · [Release status](docs/RELEASE.md)

**Live demo pending.** The game runs locally while publication is under review.
<!-- Add the verified signed-out production link and seed 26 invitation after T20. -->

![The dark green chapter cover with two illustrated market cards, a practice option and the four chapters](docs/gallery/rc2-home.png)

*Start with one practice trade, or choose a chapter. Practice stays separate from scored attempts.*

## Would you buy the next clue?

In **One More Clue**, you face ten trades. The first clue costs three points. The second costs just one. Either fee comes out of your score, whichever market you pick.

![Market A shows 489 buys and 511 sells. The player can buy a clue for three points or commit to A or B.](docs/gallery/arena-1440.png)

*The order counts look informative. In this model, buys and sells are equally likely in both markets. A past settlement tells you something the counts cannot.*

<details>
<summary>Try seed 26, then see how a good decision loses three points</summary>

With the [local server](#run-locally) running, [open the challenge](http://127.0.0.1:5173/?v=1&level=second_clue&seed=26). Buy the first clue, open the envelope and choose A.

The clue shows a dealer win. Market A now has a 62.5% chance of being the random market. Even a loss on the next clue would leave A ahead, so paying one more point cannot improve the choice.

![Decision review showing zero points forgone alongside a three-point net loss and a breakdown of expected value and surprises](docs/gallery/results-1440.png)

*Four wins and six losses produce zero trading profit. The three-point clue brings the score to −3. Market B would have earned +57 after the same fee. That comparison uses future trades the player could not see.*

The audit reconciles the score exactly. Start with **+1.20** expected points, deduct **0.00** for decisions, add **0.80** for the clue surprise and subtract **5.00** for the trade surprise. The result is **−3.00**.

[See the parallel replay](docs/gallery/README.md#parallel-replay)

</details>

## The mathematics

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

## Run locally

Use Node.js 26.x with npm. Python 3.10+ runs the independent reference checks. From the repository root, run

```sh
npm --prefix web ci
npm --prefix web run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the game](http://127.0.0.1:5173/). No account, API keys or backend are needed.

### Reproduce the checks

```sh
python3 tools/verify.py --web
npm --prefix web test
npm --prefix web run lint
npm --prefix web run build
python3 reference/clue_benchmark.py --rounds 1000000 --seed 241226
```

The [recorded simulation](reference/simulation.txt) estimates **+1.1401** points for the optimal policy in One More Clue. Its approximate 95% interval of +1.0690 to +1.2112 includes the exact **+1.20**. Sampling variation affects the estimate. The decision engine calculates the expectation directly.

## How it works

- **World.** The [seeded generator](web/src/engine/world.ts) fixes both markets’ future trades before any purchase. Invitations contain only a rule version, chapter and seed.
- **Play.** A [round reducer](web/src/game/round.ts) handles purchases and commitment. The [player view](web/src/game/playerView.ts) supplies visible information to the React and TypeScript interface.
- **Review.** [Settlement](web/src/engine/settlement.ts) counts realized points. The [audit](web/src/engine/audit.ts) grades each action using the evidence then available. [Replay](web/src/engine/replay.ts) keeps the same world and charges each alternative strategy its own fees.
- **Delivery.** Vite builds a static site. Progress and sound preferences stay in browser storage on the current origin.

## Limits and credits

This is a synthetic probability exercise with fictional stakes. One round cannot measure skill. The browser holds the full world, so challenges rely on trust. A shared invitation starts fresh. Clearing local storage removes saved progress. Volunteer, physical-device and screen-reader checks are pending.

Saanvi developed the project with OpenAI Codex assistance for implementation, testing and documentation. OpenAI image generation and Sound contributed illustrations, piano and effects. See the [asset record](docs/design/README.md#asset-manifest), [software notices](web/public/THIRD-PARTY-NOTICES.txt) and [reading list](docs/SOURCES.md).

## License

The [MIT license](LICENSE) covers the original application code, mathematical engines, benchmarks and original documentation text. Artwork, logo, textures, screenshots and audio are excluded. Fonts and third-party software retain their own licenses. See [license scope and media credits](LICENSE-SCOPE.md) before reuse.
