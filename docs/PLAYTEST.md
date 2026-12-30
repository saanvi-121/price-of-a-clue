# First playtest · facilitator guide

For the later information-purchasing exercise, use the [T22 protocol](RESEARCH.md) and its separate private worksheet. This T17 guide focuses on first-use usability.

**Goal** — Can a new player reach a market decision without help? Invite three volunteers individually. Allow about 5–10 minutes each. The game is untimed. Keep this guide and your notes out of the player's view.

## Set up

Use the local production preview on this Mac. If it has stopped, run `npm --prefix web run build` then `npm --prefix web run preview -- --port 4187 --strictPort` from the project root. Localhost links only work on the serving computer.

Use a fresh guest session for each volunteer. Close all guest windows between people. Keep one session throughout each person's rounds. Open the links yourself, one at a time, without exposing the later tasks.

| Volunteer slot | First round | Second round |
|---|---|---|
| A | [One More Clue 26](http://localhost:4187/?v=1&level=second_clue&seed=26) | [One More Clue 0](http://localhost:4187/?v=1&level=second_clue&seed=0) |
| B | [One More Clue 0](http://localhost:4187/?v=1&level=second_clue&seed=0) | [One More Clue 26](http://localhost:4187/?v=1&level=second_clue&seed=26) |
| C | [One More Clue 26](http://localhost:4187/?v=1&level=second_clue&seed=26) | [One More Clue 0](http://localhost:4187/?v=1&level=second_clue&seed=0) |

## Ask first

> Would you like to try a short game with fictional points? May I take anonymous notes about your choices and anything confusing? You can stop at any time.

If they decline, record nothing. Use only slot letters. No names, account details, recordings or identifying quotes. Write only in the ignored `private/T17-worksheet.md` or on paper. Never put individual observations in Git, the web build or PROGRESS.md.

## Run the session

1. **First round.** Read the following once, then show the first screen and start a silent timer.

   > You’re the dealer. Try to earn the most points on average. Play as you normally would and talk me through anything confusing.

   Stay quiet. Give no strategy, fee explanation or directions to controls. Let them skip purchases. Note pauses and what they expected. Log seconds to choosing A or B and to reaching the result. Around 90 seconds is an observation point, never a cutoff. If they need help, mark the unaided attempt over before helping. Record exactly what you supplied. If they stop, respect that.

2. **After commitment.** Ask “What did you use to decide?” “How did you get that score?” “What do points forgone mean to you?” Let them examine the screen. Record their explanation before offering any interpretation.
3. **Second round.** Open the other link. Use the same task. Mark prior feedback separately, even though this is a different seed. Never force a purchase to fill an empty cell.
4. **[The Short Round](http://localhost:4187/?v=1&level=short_round&seed=1).** Before any purchase or answer, ask “Would you buy the first clue here? What makes you say that?” Note the prediction separately from what they actually do.
5. **If willing**, offer [First Look](http://localhost:4187/?v=1&level=one_clue&seed=241226) and [The Unlock](http://localhost:4187/?v=1&level=unlock&seed=7). Ask “How would you try this same round again?” and “How would you invite someone to play it?” Stop before sending anything. Mark replays separately.
6. **Debrief last.** Ask “Where did you expect something different?” For a common comparison, reopen seed 26 yourself, buy once, choose A and expand **Compare both markets and strategies**. Ask “A scored −3 and B would have scored +57. What, if anything, does that tell you about choosing A at the time?” Exclude this demonstration from player counts. Thank them and close the guest session.

## Observer only · after play

A fee reduces the net once. Points forgone measure expected value missed with evidence available then. For the demonstration, A missed 0.00 expected points despite the loss. Record the player's reasoning, including uncertainty.

- Count unaided commitments out of consenting first starts, including stopped starts. Record result completion separately. One uncoached commitment is the T17 human check.
- For One More Clue, 26 reveals a dealer win first and 0 a loss. Count second purchases separately after each outcome **only when the offer was seen**. A skipped first clue creates no eligible offer. Mark unknown or unfinished choices separately. Split first attempts from later attempts after feedback.
- Report counts, not percentages. Use “unavailable” for zero opportunities. For five trades count actual skips among first tries with a known decision. Do not infer that feedback caused a change. Only share anonymous totals with permission.
- For each suspected issue, note impact, level and seed, steps, expected and observed behavior, and whether you could reproduce it independently. Rank blockers before wrong actions and hesitation. Keep raw notes private.
