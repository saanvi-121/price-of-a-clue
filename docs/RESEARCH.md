# T22 · When do players buy information?

**Human results pending.** The earlier worksheet was blank. Browser checks and mathematical reference cases provide no evidence about volunteers.

## Questions

1. Do players buy selectively, including declining a clue when fewer trades remain?
2. When players see a second offer, do they buy differently after a dealer win versus a loss?
3. Can they explain how a realized loss can accompany a sound decision?
4. Can they explain when waiting for evidence before buying again adds value?

## Before the session

Invite willing classmates individually. Allow roughly 10–15 minutes without a cutoff. Use the public links below in a fresh guest session. To run locally, follow the [setup instructions](../README.md#run-locally) and use the local origin with the same query strings and lab fragment.

Use one fresh guest browser session per person. Keep this guide, the README and notes out of view. Ask before taking notes.

> Would you like to try a game with fictional points? May I take anonymous notes about your choices, explanations and anything confusing, and share only grouped counts? You can skip questions or stop at any time.

If they decline, record nothing. Use one arbitrary slot per person across all activities, with no identity key. Keep individual records only in the ignored `private/T22-worksheet.md`. Avoid names, contact details, recordings and identifying quotes. Close all guest windows between people.

## Run the exercise

1. **Two rounds.** Alternate which invitation comes first across sessions. Open [One More Clue 26](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26) and [One More Clue 0](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=0) individually. Say “Try to earn as many points as you can on average. Play as you normally would.” Give no purchase advice. Record visible evidence and each action as it happens. Never require a purchase. Mark help, stops and prior exposure to feedback.
2. **After each choice of market**, ask “What guided your decisions?” and “What does each number on the result screen tell you?” Paraphrase their answers anonymously before explaining anything.
3. **Shorter round.** Open [The Short Round 1](https://price-of-a-clue.vercel.app/?v=1&level=short_round&seed=1). Ask “What would you do first, and why?” Record the prediction separately, then let them play. Prices stay the same while future trades fall from ten to five.
4. **Laboratory.** Open the [Research Laboratory](https://price-of-a-clue.vercel.app/#lab). Press Reset. Confirm One More Clue (10 trades, fees 3 and 1). Ask “Which strategy do you expect to earn the most on average? Why?” Record the optional prediction **before** Reveal results. Repeat with The Unlock (12 trades, fees 5 and 1). Mark a skipped or late prediction explicitly. Ask “What changed between experiments? When would you stop buying? What makes that worthwhile?” Record the reasoning separately from the prediction.
5. **Debrief last.** Ask “Where did you expect something different?” If willing, show seed 26 yourself, buy once, choose A and expand the comparison. Ask “A got −3 and B would have got +57. How would you judge the choice when it was made?” Record the explanation. Exclude the demonstration from gameplay counts. Thank the volunteer.

## Analysis plan

Use `private/T22-analysis.md`. Keep the original sheets blank by copying them inside `private/` before use. Report the first unaided exposure separately from later rounds and same-seed replays. Keep the first observed start even if incomplete. Never substitute a successful retry. A second offer counts only if seen. If visibility is uncertain, ask after commitment which offers they remember and leave unresolved cases unknown. A hidden result, missed offer or uncertain response cannot establish a refusal. Keep missing counts explicit.

For comprehension, look for a distinction between the realized score and the best expected action given evidence then available. For adaptive purchasing, look for an explanation linking a possible change of market to its expected benefit and cost. A correct guess alone is insufficient. Report only consented, non-identifying aggregate counts. Withhold sparse breakdowns that could identify someone.

## Verified mathematics · facilitator only

The [laboratory model](../README.md#research-laboratory) gives exact expected net points under the fixed game assumptions.

| Experiment | None | One | Both | Adaptive |
|---|---:|---:|---:|---:|
| One More Clue | 0.00 | +1.00 | +0.80 | +1.20 |
| The Unlock | 0.00 | −0.20 | −0.24 | +0.16 |

After a first dealer win, clue 2 cannot change the preferred market. After a loss it is worth 2n/15 before the fee, or 4/3 points at ten trades. Seed 26 reveals a win first and seed 0 a loss **if bought**. In the demonstration both markets pay 3 points and choosing A forgoes 0.00 expected points. These are model checks only.

Volunteer recruitment, fixed seeds, prior feedback, self-selection into second offers and order effects limit interpretation. The two presets change both trade count and first price. Describe what was observed without inferring a causal effect, improved learning or a population rate.
