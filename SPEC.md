# The Price of a Clue

## Scope and user flow

The goal is to maximize expected net points over repeated rounds. Quant Lab can remain an umbrella name. A skippable tutorial teaches one dealer trade. Allow roughly 15 seconds to understand it, 20 to see the history, 20 to commit and 35 to replay. No forced countdown. Use mobile-first cards, navy, teal, warm paper, bright action controls, readable text and explicit win or loss labels. No real-money claims.

## World

One fair coin secretly assigns A and B to opposite types for a round. In R everyone chooses buy or sell randomly. In M each order independently has a 40% chance of knowing the value and buying high-value contracts or selling low-value ones. Other customers choose randomly. Each contract has a new independent settlement of 90 or 110 with equal probability. The dealer buys one unit at 98 or sells one at 102. For a customer buy the dealer earns 102 minus settlement. For a customer sell, settlement minus 98. Results are +12 or -8. Win probabilities are 0.5 in R and 0.3 in M. Expected returns per trade are +2 and -2. Customer buy probability is 0.5 in either market. With independent settlements even 1,000 directions alone do not identify the market.

## Levels in display order

| Title | Key | Trades | Fees | Optimal expected start |
|---|---|---|---|---|
| First Look | one_clue | 10 | 3 | +1.00 |
| The Short Round | short_round | 5 | 3 then 1 | 0.00 |
| One More Clue | second_clue | 10 | 3 then 1 | +1.20 |
| The Unlock | unlock | 12 | 5 then 1 | +0.16 |

All free history is from A. Show 1,000 directions with total buys and sells and a small sample plus an expandable list. Buy reveals a historical settlement and dealer result. First reveal uses history index 0, second index 1 only if offered after the first. Let the player commit at any time to either market for all future trades. Charge fees once, show the cost before each reveal and never include historical profits in the final score. Suppress stale repeated actions with step IDs. Show remaining information, market types and both future sequences only after commitment.

## Determinism

Match reference/round-v1.mjs. Each immutable world uses a versioned seed. Draw one hidden assignment, then 1,000 A history trades, all n future A trades and all n future B trades in that order. Each trade consumes three draws for high value, informed flag and random buy regardless of type. No redraws on click or render. Never let unrevealed data enter the mathematical policy. A static session is inspectable by a determined player. Keep challenges casual.

A new round receives a fresh unsigned 32-bit seed. Replay uses the same world. Share /?v=1&level=second_clue&seed=26 with the actual serving origin. Normal home has no parameters. A challenge requires exactly one supported v, level and seed, a canonical unsigned decimal integer from 0 through 4294967295 with no leading zeros except 0. Reject duplicate, negative, fractional, unknown or missing challenge values. Give a friendly way home. Transmit only the three fields in an invitation. Never include selections, market assignment, settlement data or scores. Opening a challenge starts unplayed. Offer result sharing separately. Preserve version 1 when adding experiments. Keep device-only progress versioned and tolerate blocked storage. Protect first attempts against replay duplication. Do not store personal information.

## Decision engine

W and L are observed historical dealer wins and losses in A. Set r=0.5^(W+L), m=0.3^W * 0.7^L, p=r/(r+m), q=0.5p+0.3(1-p). With n future trades, expected A=2n(2p-1) and B=-A. Compute the best value V(h) for visible history h, including buying only when available. Buy=q*V(hW)+(1-q)*V(hL)-next_fee. Fees already paid are sunk. Use full precision and tolerance 1e-9. Count any tied optimal action as correct. In a strategy replay prefer stop at a tie and A over B.

At ten trades the first win makes A 62.5% likely random. WL leaves A at 25/46, so another clue has zero gross value. After L, B leads at 58.33%. LW switches to A. LL keeps B. Further information is worth 4/3 points before the fee. The first clue is worth 4 without the option and 4.20 with it. Always buying both and optimally buying after L choose the same market. The latter saves one point on the 40% of histories beginning with W.

## Audit and replay

Net=20 times final wins minus 8n minus paid fees. For each choice add the optimum available then minus the expected value of that action to points forgone. For each new clue, surprise equals the next best value minus (the previous Buy value plus the fee for that reveal). Trade surprise equals gross minus expected value of the chosen market at commitment. Reconcile net = best start - points forgone + clue surprises + trade surprise. Use audit() as the standard. One play cannot establish human skill. Do not invent a percentage.

In parallel replay show A and B with identical paid fees. For the comparison strategies charge each its own fees on the same world. Free picks A on a tie. One buys the first. All buys all that are offered. Optimal uses the recursion. Each rule chooses its best market given its own evidence. Separate realized and expected results. Seed 26 after a W and choosing A gives -3 net, +57 in B with equal fees and 0 missed expected points.

## Research branch

Change future trade count 1 to 25 and fees 0 to 10 and 0 to 4 in integer steps for two clues. Ask for a prediction and show the four exact average net scores with a table and optional Recharts plot. Accept all ties. At fixed 40%, optimal start = max(0,0.4n-first+0.6 max(0,2n/15-second)). Never modify scored challenge records from the sandbox. Changing informed share, number of clues or introducing serial dependence requires new assumptions and independent verification. Retain v1 links. Daily puzzles, order persistence and an order-splitting control are future experiments.
