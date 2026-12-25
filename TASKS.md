# The Price of a Clue | sequential tasks

Start at T01. Use AGENTS.md, SPEC.md and docs/OPERATIONS.md. Each card is one scoped task. Check PROGRESS.md before acting. Times are planning estimates. T01 to T20 are the release. T21 and T22 can be deferred for time. In T23 and T24 describe only what shipped. Page numbers refer to the companion PDF. The local documents contain all implementation instructions.

## T01 | Check the project folder

25 Dec / 20 minutes

**Implement**

Confirm the primary folder contains AGENTS.md, TASKS.md, PROGRESS.md and reference/. Inspect the Git root and existing changes. Run the version checks and python3 tools/verify.py. Initialize local main for a new standalone folder and create a baseline commit when Git identity is available. Record the result.

**Verify**

See 24 states, 486 completed paths, 7 lab cases, 1,375 settings and 23 browser rounds. Seed 26 gives A = -3, B = +57 and zero missed points. No package install or upload.

**Owner check**

Check the folder name and the four PASS lines. Ask Codex to explain why B earning more does not make A a mistake.

## T02 | Set up the playable page

25 Dec / 70 minutes

**Implement**

Scaffold React, TypeScript and Vite only inside a new web/ folder. Add Tailwind via its Vite plugin, Vitest and the scripts on page 7. Copy test data with python3 tools/verify.py --sync. Build a mobile landing page with one Start button and a rules panel.

**Verify**

The local URL opens, Start reaches the practice view, a basic test passes and the production build succeeds. Keep the lockfile. No default Vite artwork remains.

**Owner check**

Open the URL Codex prints. Choose the typography and check the button is visible on your phone-sized screen.

## T03 | Generate both markets once

25 Dec / 75 minutes

**Implement**

Port the seeded generator in reference/round-v1.mjs to pure TypeScript. Precompute the hidden identity, 1,000 trades in A and both future sequences in the specified order. Give the player view a separate public type. Keep state changes outside the generator.

**Verify**

Match every field of all 23 reference rounds. Test seeds 0 and 4294967295. Drawing a clue or rendering twice cannot advance the generator or alter future trades.

**Owner check**

Explain which customers buy a contract worth 110. Ask to see seed 26 with 489 customer buys and 511 sells.

## T04 | Finish one short practice round

25 Dec / 60 minutes

**Implement**

Show a skippable example, two markets and a single A or B commitment. Use real generated outcomes for ten trades in practice with clues temporarily off. Include the dealer breakdown and Play again. Separate practice from scored progress.

**Verify**

A customer buying at 102 on a 90 settlement pays the dealer +12. Selling to the dealer at 98 on a 90 settlement gives -8. Replaying repeats the world. New round changes the seed.

**Owner check**

Play both sides, then follow page 21 for a first Vercel build if you are ready to publish the practice page.

## T05 | Calculate the value of a clue

26 Dec / 80 minutes

**Implement**

Implement belief, action values, optimal actions and expected points forgone in a pure module. Inputs are visible dealer wins and losses, trade count and fees. Use backward induction. Never pass hidden market types or future trades into this module.

**Verify**

Match all 24 states in decisions.json within 1e-9. At ten trades a win favours A, a loss favours buying again. At five trades A and B tie. Compare before rounding.

**Owner check**

Work through 0.50 divided by 0.80 on paper. Explain why one dealer win gives A a 62.5% chance of being the random market.

## T06 | Protect purchases and commitment

26 Dec / 55 minutes

**Implement**

Write a reducer for inspect, buy, choose, resolve, replay and new round. A reveal opens exactly one designated past A trade. Show the price each time. A stale tap must carry the old step index and be ignored, even if the next clue is available.

**Verify**

Test free A and B choices, both one-clue paths, both second-clue paths, disabled actions after commitment and rapid double taps. Fees are paid exactly once.

**Owner check**

Try tapping twice quickly. A second purchase needs a fresh action. Look for a fee total of 0, 3 or 4 in the main round.

## T07 | Build the information shop

26 Dec / 65 minutes

**Implement**

Connect the main second_clue level. Show counts and a short sample from the free history with all 1,000 directions available on demand. Offer Choose A, Choose B and the next priced clue. Rephrase purchases from the dealer’s perspective.

**Verify**

Before commitment, only purchased settlements appear. No type labels, answers, future payoffs or hidden outcomes in the visible UI or accessibility tree. The first reveal unlocks the second.

**Owner check**

Try seeds 0 and 26. Check that you can tell the customer side from the dealer result and can skip both purchases.

## T08 | Settle and explain the score

26 Dec / 50 minutes

**Implement**

Commit one market for every future trade. Reveal the hidden types and show wins, losses, gross score, fees and net. Provide the underlying trades on demand. Keep the reveal immediate or skippable, with no countdown.

**Verify**

Net = 20 times wins minus 8 times trades minus fees. Seed 26, one reveal, then A gives four wins, six losses, gross 0, fee 3, net -3. A zero net is a tie.

**Owner check**

Add the ten trades yourself. Check that a loss feels understandable even before adding the decision feedback.

## T09 | Grade each choice fairly

27 Dec / 70 minutes

**Implement**

Port audit() from the Python reference. Score each action against the best available expected value at that moment. Separate missed expected points, the change due to revealed clues and the surprise from future trades. Use nonnegative regret and allow optimal ties.

**Verify**

Compare all 486 audit records. Each sum reconciles to net within 1e-9. On seed 26 the best start is +1.20, missed is 0, the clue adds 0.80 and trades subtract 5.

**Owner check**

Check that a player can finish below zero with zero missed points. Reject any arbitrary percentage labelled skill or luck.

## T10 | Show the two possible outcomes

27 Dec / 60 minutes

**Implement**

Build the parallel replay. Keep both future sequences fixed and subtract the same paid fees from A and B. Mark the actual pick. Below it compare free, one, all and optimal strategies with each strategy paying its own fees.

**Verify**

Seed 26 after one clue shows A -3 and B +57. The free rule gets 0 by choosing A on a tie. Always buying both gets -4. Replaying never changes the original score.

**Owner check**

Ask why a different market compares equal fees while a different strategy can pay a different amount.

## T11 | Explain the turning point

27 Dec / 50 minutes

**Implement**

Add a short explanation beside each decision in replay. Show what the player knew, the best action, and how a second win or loss could change the pick. Hide detailed arithmetic in an expandable section. Use the same engine as the score.

**Verify**

After W, even a second L leaves A at 54.35%. After L, a W switches the choice to A and an L keeps B ahead. Show gross clue value and fee separately.

**Owner check**

Read the explanation aloud. A friend should be able to say when another clue can change the choice.

## T12 | Check for hidden information

27 Dec / 55 minutes

**Implement**

Review the engine and UI for look-ahead errors. Test pairs of worlds with identical visible evidence and different hidden results. Exercise replay, double clicks, ties and seeded refresh. Add a failing test for each bug before fixing it.

**Verify**

Identical information always produces identical decision grades even when outcomes change. No future value is used for scoring an earlier action. Run the complete local checks.

**Owner check**

Challenge the result by asking whether changing an unseen trade would change the grade. The answer must be no.

## T13 | Make four levels from one engine

28 Dec / 50 minutes

**Implement**

Add First Look, The Short Round, One More Clue and The Unlock as configurations. Show trade count, available prices and the question for each. Keep the answers until after commitment. Offer next level and an untimed replay.

**Verify**

The optimal starting values in progression order are +1.00, 0.00, +1.20 and +0.16. First Look never offers a second clue. Test all four levels.

**Owner check**

Play the short level before reading its answer. Explain why fewer future trades lower the price worth paying for information.

## T14 | Send the same round to a friend

28 Dec / 65 minutes

**Implement**

Use only v, level and seed in a canonical query link. Validate all three strictly and recover from invalid links. Share through a user click, with copy and selectable text fallbacks. A challenge always starts unplayed. Separate result sharing from the invitation.

**Verify**

Two fresh windows reproduce each count and outcome. Seed 0 works. Reject unknown versions, levels, repeated fields and invalid integers. Neither scores nor choices appear in an invitation.

**Owner check**

Open the link on a second device once deployed. Compare the first clue before discussing answers.

## T15 | Keep progress on this device

28 Dec / 55 minutes

**Implement**

Store versioned level progress and completed practice history locally. Save scored completions once per attempt. Keep replay and challenge repeats separate from first attempts. Add clear progress. Handle private browsing, corrupt records and denied storage gracefully.

**Verify**

Refreshing a challenge restores the same world without leaking an answer. Opening the same link again cannot inflate first-attempt statistics. With storage blocked the game is still playable.

**Owner check**

Clear progress and verify the reset. Explain why scores on a second phone do not sync.

## T16 | Make the game easy to operate

28 Dec / 65 minutes

**Implement**

Check 320, 375 and 1,440 pixel widths. Fix overflowing cards, focus order, contrast and keyboard navigation. Add text labels, a results announcement and reduced-motion support. Avoid a colour-only win indicator. Verify native sharing failure paths.

**Verify**

Start, shop, select, replay and share work with keyboard alone. Test on a narrow screen. Use a browser test if available and record which checks were manual or unavailable.

**Owner check**

Play with Tab and Enter, then with one thumb. Look for text or buttons hidden under the mobile browser bar.

## T17 | Prepare the first playtest

29 Dec / 45 minutes

**Implement**

Run local verification, production build and smoke checks. Provide a short observer sheet for three volunteer testers and a neutral script. Check every invitation and seed 26 once more. Keep observations out of the repository.

**Verify**

One uncoached player can reach a decision without needing the answer. Until you observe a player, report this as untested. List bugs by impact and how to reproduce them.

**Owner check**

Watch three people play if available. Record where they hesitate, what they expected and whether they finish in about 90 seconds.

## T18 | Fix the biggest problem first

29 Dec / 55 minutes

**Implement**

Use only real observations or reproduced defects. Fix calculation errors and blocked actions before wording or styling. Add a regression test. If no feedback exists, exercise the failure cases on page 22 and label this a technical review.

**Verify**

All earlier checks still pass. Reproduce the old failure and demonstrate the fix. Make no claims about people you did not observe.

**Owner check**

Replay the confusing step without coaching. Check whether the fee and the player’s role are now obvious.

## T19 | Prepare a clean release build

29 Dec / 60 minutes

**Implement**

From a clean copy of the saved checkpoint, run the Python checks, npm ci, tests, lint and build. Validate the production preview. Review Git changes for secrets, private records, generated folders and stray files. Prepare release notes and identify the commit.

**Verify**

The build works with the committed lockfile and without a Python server. Record the commit and any missing proof. Keep a last-known-good version. Do not publish during this task.

**Owner check**

Review changed files and release notes. Authorize the exact branch or repository for publication when ready.

## T20 | Check the published game

29 Dec / 45 minutes

**Implement**

After the owner-authorized release on page 21, use the actual production URL for a signed-out smoke test. Check fresh load, four levels, replay, refresh and challenge sharing. Record the deployed commit, URL and real results in the release log.

**Verify**

The stable public URL opens without a Vercel login on two devices. Seed 26 reproduces -3 and +57. If the URL or second device is unavailable, leave that check pending.

**Owner check**

Open the link in a private window and on a phone. Share only the verified production address.

## T21 | Build the research sandbox

30 Dec / 115 minutes

**Implement**

After the core release, add a separate Lab view with integer controls for trades 1 to 25, first fee 0 to 10 and second fee 0 to 4. Ask players to predict the best strategy, then reveal all four exact returns as a table and an optional Recharts plot.

**Verify**

Match the seven lab cases, ties and the 1,375-setting formula. Return +0.16 at 12, 5, 1. Custom settings must never change a shared v1 puzzle or level records.

**Owner check**

Find the fee where buying again stops paying after a loss. Keep the table even if there is no time for a chart.

## T22 | Run the small research exercise

30 Dec / 60 minutes

**Implement**

Prepare the private worksheet from page 24. When real anonymous counts exist, summarize first attempts and explain denominators. Keep repeat play separate. If there is no evidence yet, create the protocol and clearly mark results as pending.

**Verify**

Distinguish an offer seen after W from after L. Report opportunities, purchases and missing data. No personal details, fabricated trials or claims that feedback caused improvement.

**Owner check**

Invite willing classmates yourself. Ask permission to record anonymous choices. Share only aggregate counts for the public README.

## T23 | Document and reproduce the result

31 Dec / 105 minutes

**Implement**

Write the public README and a research note. Include the playable link, screenshot, assumptions, formulas, benchmark command, exact versus simulated values, limits and credits for tools. Reproduce the million-round run once. Draft a 60-second demo script.

**Verify**

Run the documented quick start from a clean copy. Check every URL and number, including the difference between +1.20 exact and the simulated mean. Separate implemented features from future work.

**Owner check**

Record the live seed 26 example. Explain the Bayesian update without reading from the screen.

## T24 | Finish the portfolio release

1 Jan / 65 minutes

**Implement**

Recheck the final build including any lab changes and prepare the last release diff. After explicit publication approval, verify the public link and repository on a signed-out browser. Draft two truthful résumé bullets and a handoff note for the next version.

**Verify**

Mark release complete only with a working public URL, verified commit, run instructions and passing checks. Record skipped tasks honestly. Feature claims must match what a visitor can run.

**Owner check**

Read the README as a stranger. Confirm you can explain the code and reproduce the results before adding the project to your résumé.
