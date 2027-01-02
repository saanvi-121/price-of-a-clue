# Progress

T01–T25 and D01–D04 are technically complete. T26 materials are ready. Human observations are pending. T27–T31 are complete locally through Chapter V review and challenge links. The T32 protocol, T33 spread sweep and T34 reviewer materials are complete. T35 passed clean-checkout verification. T36 published Chapter V and verified all three public challenges. The npm audit reassessment remains pending. The [game](https://price-of-a-clue.vercel.app/) and [Research Laboratory](https://price-of-a-clue.vercel.app/#lab) passed signed-out production checks. Volunteer playtesting, physical-device testing, actual screen-reader testing and demonstration recording remain pending.

| Task | Day | Result | Technical | Evidence or blocker | Owner check |
|---|---|---|---|---|---|
| T01 | 25 Dec | Checked the project folder | Passed | Four PASS lines and local baseline `be9e9f9` | Pending |
| T02 | 25 Dec | Landing page opens practice | Passed | Reference data, navigation test, lint, build, clean install and browser preview passed | Pending |
| T03 | 25 Dec | Generated both markets once per round | Passed | 23 complete rounds matched, 29 tests passed | Pending |
| T04 | 25 Dec | Play ten practice trades in A or B | Passed | 34 tests, reference checks, lint, build and browser replay passed | Gameplay and replay passed |
| T05 | 26 Dec | Calculate the value of a clue | Passed | All 24 fixture states matched within 1e-9, 62 tests passed | Pending |
| T06 | 26 Dec | Protected purchases and commitment | Passed | 93 tests, reference verification, lint, build and browser double-click passed | Pending |
| T07 | 26 Dec | Connected the One More Clue shop | Passed | 98 tests, reference checks, lint, build and browser checks passed | Pending |
| T08 | 26 Dec | Settled the chosen market and explained the score | Passed | 123 tests, reference verification, lint, build and browser checks passed | Pending |
| T09 | 27 Dec | Graded each choice using visible evidence | Passed | 486 audits matched within 1e-9, 612 tests passed, browser checks passed | Pending |
| T10 | 27 Dec | Compared both markets and four strategies | Passed | 636 tests, reference verification, lint, build and browser checks passed | Pending |
| T11 | 27 Dec | Explained when the next clue can change the pick | Passed | 639 tests, reference verification, lint, build and browser checks passed | Pending |
| T12 | 27 Dec | Check for hidden information | Passed | 65 evidence states, 664 tests, Python verification, lint, build and browser checks passed | Pending |
| T13 | 28 Dec | Make four levels from one engine | Passed | All four starting values matched, 669 tests, Python verification, lint, build and browser checks passed | Pending |
| T14 | 28 Dec | Send the same round to a friend | Passed | 726 tests, Python verification, lint, build and two fresh browser tabs matched | Pending deployment |
| T15 | 28 Dec | Keep progress on this device | Passed | 743 tests, reference checks, lint, build, browser persistence and reset passed | Pending |
| T16 | 28 Dec | Make the game easy to operate | Passed | 749 tests, reference checks, lint, build and 87 Chrome screen checks across three widths passed | Pending |
| T17 | 29 Dec | Prepare the first playtest | Passed | Protocol and blank private sheet ready. 749 tests and 23 browser invitations passed | Untested with people |
| T18 | 29 Dec | Fix the biggest problem first | Passed | Reproduced and fixed unintended purchases and commitment on double tap. 751 tests and page 22 browser checks passed | Pending |
| T19 | 29 Dec | [Clean release candidate](docs/RELEASE.md) | Passed locally | t19-rc2 · t19-rc1 and d7798f2 retained | RC2 approved |
| T20 | 29 Dec | [Check the published game](https://price-of-a-clue.vercel.app/) | Passed in Chrome | Initial deployment bfb0a91 · 156 screen checks · seed 26 reproduced | Open the invitation on a physical phone |
| T21 | 30 Dec | [Research Laboratory](docs/gallery/README.md#research-laboratory) | Passed locally | 778 tests · 7 cases · 1,375 settings · six preview sizes | Compare second fees 1 and 2 after a loss |
| T22 | 30 Dec | [Small research exercise](docs/RESEARCH.md) | Protocol ready | Local rehearsal passed · human results pending | Invite willing classmates and obtain consent |
| T23 | 31 Dec | [Document and reproduce the result](docs/RESEARCH-NOTE.md) | Passed locally | 778 tests · 1,000,000 paired rounds · all 1,375 settings | [Record seed 26](docs/DEMO.md) and explain the posterior unaided |
| T24 | 1 Jan | [Portfolio release](docs/RELEASE.md) | Technically complete | 5bacda5 · 24 production files matched · nine public screenshots | Record the demo and complete human checks |
| T25 | 2 Jan | T24 baseline recheck | Passed | 5552358 · 778 tests · Seed 26 audit matched | No new human checks |
| T26 | 2 Jan | [Facilitator plan](docs/T26.md) · [Player instructions](docs/T26-PLAYER.md) · blank private worksheet | Materials ready | Human observations pending | Run three sessions before selecting a fix |
| T27 | 2 Jan | [Spread-setting model](docs/SPREAD-SETTING.md) | Exact arithmetic passed | A tight after W, A wide after L · 23.10 net vs 23 without purchase | Search deferred to T28 |
| T28 | 2 Jan | [Exact spread search](reference/spread_search.py) | 56 of 324 cases qualify | T27 recovered · break-even fee 11/10 · net gain 1/10 | Gameplay deferred to T29 |
| T29 | 2 Jan | [Spread engine](web/src/engine/spread.ts) | Passed | 18 decision states · 37 settlements · 836 tests · v1 unchanged | Chapter selection and UI deferred to T30 |
| T30 | 2 Jan | [Set the Spread](web/src/ui/SpreadRound.tsx) | Local production preview passed | 869 tests · 6 browser settlements matched Python · v1 Seed 26 passed | Review and sharing deferred to T31 |
| T31 | 2 Jan | [Spread review](web/src/ui/SpreadReview.tsx) and v2 invitations | Local production preview passed | Both branches replayed · 877 tests · legacy Seed 26 passed | Public deployment not performed |
| T32 | 2 Jan | [Cost of assuming 40%](docs/SPREAD-MISSPECIFICATION.md) | Protocol ready | Both exact 40% checks passed | Sweep and chart deferred to T33 |
| T33 | 2 Jan | [Exact sweep](docs/SPREAD-MISSPECIFICATION.md#t33--reproduce-and-interpret-the-sweep) | Passed | 168 cells · 39 zero adaptive gaps · 504 policy scores cross-checked | Portfolio write-up deferred to T34 |
| T34 | 2 Jan | [Reviewer guide](README.md#chapter-v-set-the-spread) and [one-minute demo](docs/DEMO.md) | Materials ready | Branch scores, break-even fee and 50% case checked | T35 release verification and human playtesting pending |
| T35 | 2 Jan | Release candidate `f23a4b0` | Ready for deployment | Clean clone · 877 tests · byte-identical sweep · desktop and mobile challenges passed | Publication and human checks pending |
| T36 | 2 Jan | [Chapter V in production](#t36--chapter-v-in-production) | Published and verified | 24 files matched · public seeds 1, 0 and 26 passed | Human checks, recording and npm audit reassessment pending |

## Design review

| Stage | Result | Technical | Owner check |
|---|---|---|---|
| D01 | [Design system and interactive preview](docs/design/README.md) | Passed in isolation | Approved with dark-only identity and stronger grain |
| D02 | [Production React design and screenshots](docs/design/README.md) | Passed | Manual visual and device review pending |
| D03 | [Reveal, audio, settlement, decision analysis and parallel replay](docs/design/README.md) | Passed | Device and listening review pending |
| D04 | [Final production design audit and captures](docs/design/README.md) | Passed · identity frozen | Manual acceptance pending |

### D04 · Final design audit

- Confirmed D03 with the existing working tree. Corrected two CSS defects. The landscape envelope now fits its price and Skip control together. Mobile trade and decision disclosures now follow the same visual and keyboard order. Browser regression steps and performance measurements are in the design guide.
- Automated checks passed. `npm --prefix web test` passed all 761 tests in 17 files. `python3 tools/verify.py --web` passed all five groups including 24 decision states, 486 completed paths, 1,375 fee and trade settings and 23 seeded rounds. `npm --prefix web run lint` and `npm --prefix web run build` passed. All 22 protected source and reference files matched the earlier SHA-256 snapshot.
- Local production preview in isolated Chrome passed 156 screen checks across 320, 375, 768, 1024 and 1440 px plus 568 × 320. All four chapters and practice worked. Checked keyboard focus, Enter, Escape, reduced motion, labels, chart alternatives, sharing, history and progress separation. 40 double taps with animation and 12 reduced-motion landscape double taps produced no extra fees or commitments. Audio playback, saved mute, reloading and simulated playback failure passed.
- Two fresh profiles produced identical hashes of the seed 26 invitation, free history, first evidence and expanded results including the parallel trade tables. Both retained first-attempt progress and reopened the link unplayed. A scored −3, B +57 with the same three-point fee. Moving the replay slider preserved 0.00 expected points forgone.
- Manual acceptance pending. On a physical phone review the [seed 26 challenge](http://127.0.0.1:4192/?v=1&level=second_clue&seed=26) in both orientations, listen and mute, and use a screen reader to check the evidence and replay. No uncoached human validation or deployment is claimed.

### D03 · Completed technical verification

- Resumed the existing implementation. A reduced-motion landscape check found that scrolling a fresh second offer into the same viewport position could suppress a deliberate purchase. Bypassed the extra modal guard for reduced motion while retaining the paid row, focus protection and reducer step checks.
- Automated checks passed. `npm --prefix web test` passed 761 tests in 17 files, including all 754 existing tests and seven new regressions. `python3 tools/verify.py --web` passed all five groups. `npm --prefix web run lint` and `npm --prefix web run build` passed. All 22 protected engine, game, storage, challenge and reference files matched D02 SHA-256 hashes.
- Chrome passed 96 layout checks at 320, 375, 768 and 1440 px across all four chapters, practice, drawer, evidence, settlement and replay. Verified Enter, Escape, focus, skip, faster second reveal, 40 animated double-tap checks including landscape and 12 reduced-motion landscape double taps. Seed 26 with one clue and A retained 0.00 expected points forgone and −3 net versus +57 in B with 3 points paid in both.
- Confirmed playback of all five local assets, independent controls, mute across reload and successful settlement with rejected audio playback. No new audio was generated on resumption. See the design guide for provenance.
- Manual check pending. On a phone, open [seed 26](http://127.0.0.1:4192/?v=1&level=second_clue&seed=26), try Sound, double-tap clue 1, skip and choose A. Compare both dossiers while moving the slider. Verify comfort, real-device touch and screen-reader output separately. Human playtesting remains pending.

### D02 · Production interface

- Brought the approved typography, seal, engraved corners, physical artwork and chapter navigation into the real React app. Added a static leather texture, ivory evidence paper and immediate clue receipts. Removed the theme switch in the isolated study. The working game retains its reducer, seeded worlds, progress and challenge handling.
- Automated checks passed. `python3 tools/verify.py --web` passed all five groups. `npm --prefix web test` passed all 751 existing tests and three archive navigation tests, 754 total in 16 files. `npm --prefix web run lint` and `npm --prefix web run build` passed. SHA-256 comparisons matched all 22 files checked in the engine, game, challenge and storage modules, reference folder and test fixtures.
- Browser checks on the [local production build](http://127.0.0.1:4192/) used isolated Chrome profiles. Corrected initial cover overflow on small screens. All 72 final layout checks passed at 320, 375, 768 and 1440 px with a light OS preference and reduced motion. Exercised four levels, separate practice scores, chapter and progress drawers, Escape, order inspection, purchases, settlement and expanded replay. All four local font faces loaded. The interface stayed dark. Visible leather grain retained at least 6.78 to 1 sampled contrast for the two secondary text colours.
- Additional browser checks passed for 12 rapid double taps in 568 × 320 landscape, seed 0 keyboard play, ties, repeat play, malformed links, simulated share cancellation and blocked storage. Seed 26 after buying once gave −3 in A and +57 in B with identical 3-point fees and 0.00 expected points forgone for choosing A.
- Manual review pending. Check the grain and text on a physical phone, open the [seed 26 challenge](http://127.0.0.1:4192/?v=1&level=second_clue&seed=26), double-tap clue 1 and inspect Progress before choosing A. Real assistive technology and human playtesting remain pending. No animated reveal, audio, advanced results redesign, sandbox or deployment.

### D01 · Historical study checks

- Automated checks passed on 29 Dec. Python verification with --web passed all five groups. Vitest passed 751 of 751 tests in 15 files. Lint and production build passed with output in a temporary folder. SHA-256 comparisons matched all 67 files checked under web and reference, excluding dependencies and Python caches.
- Headless Chrome passed 60 layout checks at 320, 375, 768 and 1440 px. Checked local fonts, cover themes, drawer, practice, four chapters, rapid purchase taps, Enter, Escape, skip, reduced motion, review, replay slider, records and methodology. Chapter III with one clue and A gave −3 net, +57 in B and 0.00 expected points forgone.
- Pending human checks include design approval, real-device touch and browser chrome, screen-reader experience and uncoached playtesting. The preview uses fixed seeds and temporary records. Audio is a brief only. No production integration or publication.

## Checkpoints

Record actual commands, results, local commit IDs, the next task and any open checks. Keep private player records elsewhere.

### T01

- `pwd` confirmed the primary folder ends in `Downloads/price-of-a-clue`. It contains AGENTS.md, TASKS.md, PROGRESS.md and reference/.
- `git status --short --branch` and `git -C .. rev-parse --show-toplevel` found no existing repository. `git init -b main` created the local repository. The baseline commit above records the 17 original files.
- `git check-ignore -v private/check.txt .env .env.local` confirmed all three paths are ignored.
- `node -v` returned v26.5.0, `npm -v` returned 11.17.0, `python3 --version` returned 3.14.6 and `git --version` returned 2.50.1 (Apple Git-155).
- `python3 tools/verify.py` passed all four checks. The reference matched 24 decision states, 486 completed paths and 7 lab cases. All 1,375 settings agreed with the independent formula. All 23 seeded rounds reproduced across the four levels. Seed 26 gave A −3, B +57 with equal fees, and zero expected points missed by choosing A after the first win.
- Owner check pending. Confirm the folder name with `pwd` and rerun `python3 tools/verify.py` to see the four PASS lines.

### T02

- Added the local app, configuration, lockfile and tests in web/. Node v26.5.0. Used TypeScript 6.0 to match the ESLint parser’s supported range.
- `python3 tools/verify.py --sync` and `python3 tools/verify.py --web` each produced five PASS lines, including the four matching test fixtures.
- `npm --prefix web test` passed one test covering Start and Back to start. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web ci --offline --no-audit` installed the locked packages in a fresh temporary directory from the npm cache.
- `npm --prefix web run preview` served the production build on localhost:4173. Confirmed in the browser that Start opened Practice and showed the 12-point win example. Stopped the preview after the check.
- `npm --prefix web run dev` served http://localhost:5173/ and the landing page opened in the browser.
- Owner check pending. On this Mac, open the local URL in a phone-sized window, review the Georgia headings and system body text, and confirm Start is visible before scrolling and opens Practice.

### T03

- Reviewed T02 and reran navigation, lint and build successfully before adding the TypeScript generator and separate player view.
- `python3 tools/verify.py --web` passed all five checks. `npm --prefix web test` passed 29 tests, including all 23 examples, seeds 0 and 4294967295, clue limits and repeated React renders. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- A separate `node --input-type=module - rounds` check used deep equality against reference/round-v1.mjs for every assignment, history and future trade in all 23 examples. Seed 26 in second_clue yielded 489 customer buys and 511 sells.
- Owner check pending. Explain who buys at a value of 110 and why the seed 26 counts alone cannot identify the market.

### T04

- Confirmed the T03 baseline with 29 passing tests. Added a skippable dealer example, one market choice, ten generated trades and a dealer breakdown. Practice uses the ten-trade one_clue generator with reveals disabled and keeps results in memory.
- `python3 tools/verify.py --web` produced five PASS lines. `npm --prefix web test` passed all 34 tests, including +12 on a customer buy and −8 on a customer sell at settlement 90, commitment, replay and seed changes. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web run preview` browser check passed. Seed 3135248498 gave +80 in A and +20 in B after Play again. New round changed the seed to 2170233601. Stopped the preview and verified the local app at http://localhost:5173/.
- Owner confirmed successful manual gameplay and replay checks.

### T05

- Added a pure decision module for visible dealer outcomes, future trade count and clue fees. It evaluates both possible next clues, subtracts each future fee once and reports all optimal actions and expected points forgone.
- `python3 tools/verify.py --web` returned five PASS lines. `npm --prefix web test` passed 62 tests including all 24 decision states within 1e-9 and the prior 34 tests. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- A separate `python3 -B` comparison called the TypeScript engine via `node --input-type=module -e` for seven histories at each of 1,375 two-clue settings. All 9,625 optimal action sets matched the Python reference. The maximum absolute error across beliefs, values and points forgone was 1.78e-14.
- Owner check pending. Calculate 0.50 ÷ (0.50 + 0.30) on paper and explain why a dealer win makes A 62.5% likely to be the random market.

### T06

- Confirmed the 62-test T05 baseline. Added a reducer with step numbers for inspection, purchases, commitment, resolution, replay and new rounds. The public view exposes paid clues, fees and the next available price. The purchase control uses the existing practice styles on a local test page.
- `python3 tools/verify.py --web` produced five PASS lines. `npm --prefix web test` passed all 93 tests, including both markets after zero, one and two purchases, all 23 seeded examples, stale taps, commitment locks and resets. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- Browser check at http://localhost:5173/tests/purchases.html with seed 26. A double-click charged 3 points and revealed one dealer win (+12). A separate click raised the total to 4 and revealed one dealer loss (−8). Reload restored 0 points.
- Owner check pending. Double-tap the first purchase and check that fees stop at 3. Tap the second offer separately and check that fees reach 4.

### T07

- Reran the 93-test T06 baseline successfully. Connected Play with clues to the second_clue reducer and public view. Practice and the shop share the free history panel. Each purchased clue explains the customer action and dealer result. The round stops at commitment.
- `python3 tools/verify.py --web` returned five PASS lines. `npm --prefix web test` passed all 98 tests, including seeds 0 and 26, all 1,000 directions, free choices and paid reveals. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web run preview` served the production build locally. The accessibility tree showed only purchased results, with no market identities, future trades or recommendations. Double-clicking charged 3 once, the second purchase raised fees to 4 and choosing A locked the round. Stopped the preview after checking.
- Owner check pending. At http://localhost:5173/ expand Test a round. Compare the first customer buy and dealer result on seeds 0 and 26. Start again and choose a market immediately to verify zero fees. Seed shortcuts are local development controls.

### T08

- Confirmed the T07 baseline with 98 passing tests. The main round settles immediately using the chosen market’s original trades. Gross profit sums the dealer results. Net subtracts the paid fees once. Market identities and the trade breakdown appear after commitment.
- `python3 tools/verify.py --web` returned five PASS lines. `npm --prefix web test` passed 123 tests, including both markets and all permitted purchase counts for each of the 23 seeded examples. Repeated renders preserved the score and trade order. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web run preview` showed an immediate zero-point tie on a free B choice. Stopped the preview after testing. At http://localhost:5173/ seed 26 with one clue and A showed four wins, six losses, gross 0, fee 3 and net −3. Expanded and checked all ten dealer rows.
- Owner check pending. Select Test a round → Seed 26 → Buy clue 1 → Choose A. Expand the trades, add the dealer column and subtract the fee. Check whether the loss is clear from the breakdown.

### T09

- Confirmed T08 with 123 passing tests. Each purchase and commitment uses only evidence visible at that step. The results screen explains points forgone, clue surprises and trade surprise.
- `python3 tools/verify.py --web` returned five PASS lines. `npm --prefix web test` passed 612 tests across eight files. All 486 audit records matched the Python fixtures and reconciled to net within 1e-9. Tests also covered tied actions and grading independent of later outcomes. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web run preview` showed a +20 win with 1.20 points forgone after a free B choice. Stopped the preview. At http://localhost:5173/ seed 26 with one clue and A showed +1.20 − 0.00 + 0.80 − 5.00 = −3.00. Both actions showed zero missed points.
- Owner check pending. Select Test a round → Seed 26 → Buy clue 1 → Choose A → Review each choice. Confirm that the −3 result and zero expected points forgone make sense together.

### T10

- Reran the T09 baseline with 612 passing tests. Parallel replay uses the original seeded trades and the same paid fees for A and B. Each strategy buys its own evidence before choosing a market.
- `python3 tools/verify.py --web` returned five PASS lines. `npm --prefix web test` passed 636 tests across nine files, including replay checks for all 23 reference worlds. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web run preview` verified the actual B pick in the browser. Stopped the preview. At http://localhost:5173/ seed 26 with one clue and A showed −3 for A and +57 for B. Free, One clue, All clues and Optimal returned 0, −3, −4 and −3. Reopening preserved the original −3 and zero points forgone.
- Owner check pending. Select Test a round → Seed 26 → Buy clue 1 → Choose A → Compare both markets and strategies. Explain why the market comparison keeps the fee fixed while strategies can spend different amounts.

### T11

- Confirmed T10 with 636 passing tests. Review each choice now explains the evidence, best action and possible next outcomes using the decision engine. It separates gross clue value from the fee and puts arithmetic under Show the math.
- `python3 tools/verify.py --web` produced five PASS lines. `npm --prefix web test` passed 639 tests across ten files. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web run preview` verified the loss branch in the browser. A next win switches to A (54.35%), another loss keeps B ahead (66.22%) and Show the math displays 1.33 − 1 = +0.33. Stopped preview. Started `npm --prefix web run dev` and verified seed 26 at http://localhost:5173/. After a win, even a loss leaves A ahead at 54.35%.
- Owner check pending. Read the seed 26 and seed 0 explanations aloud to a friend and ask when buying a second clue can change the market choice.

### T12

- Confirmed T11 with 639 passing tests. Added 25 tests. Across 65 evidence states in 23 rounds, changing the hidden identity, an unrevealed historical outcome or future trades left the shop and grades identical for either pick. Changing a clue's reveal preserved the grade for buying it. No defect found or production change needed.
- `python3 tools/verify.py --web` produced five PASS lines including all four fixture matches. `npm --prefix web test` passed 664 tests across 11 files including duplicate actions, fees, optimal ties and replay. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- In `npm --prefix web run preview`, double-clicking clue 1 charged 3 points once. Stopped preview. At http://localhost:5173/ refreshing and reselecting seed 26 with the same actions reproduced the displayed results and side-by-side trades. A scored −3, B scored +57 with the same fee and points forgone were 0.00.
- Limits include inspectable client memory and no automatic restoration of a round on refresh. The paired tests cover the reference rounds, not every seed.
- Owner check pending. On seed 26 buy once and choose A. Would changing an unseen trade change the grade? No. It can change the score.

### T13

- Confirmed T12 with 664 passing tests. One ordered configuration supplies trade counts, clue prices, purchase limits, titles and questions. Play with clues starts First Look. Players can select any level, advance after committing or replay the same world without a timer. The local seed shortcuts still open One More Clue.
- `python3 tools/verify.py --web` returned five PASS lines including 24 decision states, 486 paths, 23 seeded rounds and four matching fixture files. `npm --prefix web test` passed 669 tests in 12 files. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- Played all four levels with `npm --prefix web run preview`. Trade counts were 10, 5, 10 and 12. Buying all clues cost 3, 4, 4 and 6 points. Best starting values matched +1.00, 0.00, +1.20 and +0.16. First Look offered one clue and replay reproduced the result. Returned to selection and opened practice. Stopped preview and verified the picker at http://localhost:5173/.
- `npm --prefix web ci --offline --no-audit` passed in a temporary copy of the package files. npm warned about the fsevents install script. No dependency or script approval changes.
- Owner check pending. Play The Short Round before reading its answer. Explain why fewer future trades reduce what a clue is worth.

### T14

- Confirmed T13 with 669 passing tests. Added strict challenge parsing and clean home recovery. Invitations use only v, level and seed on the serving origin. Results share separately after commitment. Both support native sharing by click, copying and selectable text.
- `python3 tools/verify.py --web` produced five PASS lines including all four fixture matches. `npm --prefix web test` passed 726 tests across 13 files, including 57 challenge checks. All 23 reference worlds reproduced. `npm --prefix web run lint` and `npm --prefix web run build` passed.
- `npm --prefix web run preview` verified the copied seed 26 invitation in two fresh tabs. Both started unpaid with 489 buys and 511 sells. All 1,000 directions, both clues (+12, −8), the chosen trades and both parallel replay columns matched. Buying twice and choosing A gave −4. Refresh reset the round. Seeds 0 and 4294967295 opened. Leading zero, overflow and duplicate seeds showed recovery to clean home. Stopped preview.
- Confirmed Copy link in the browser. Native sharing and blocked clipboard paths were tested with mocks. No invitation or score was sent. `npm --prefix web ci --offline --no-audit` passed in a temporary package copy with the existing fsevents script warning.
- Owner check pending. Locally open http://localhost:5173/?v=1&level=second_clue&seed=26 and copy the invitation into another window. After deployment open a deployed invitation on a second device and compare the first clue before discussing answers.

### T15

- Confirmed T14 with 726 passing tests. LocalStorage schema 1 records completed scores once per attempt. First scores are grouped by rule version, level and seed. Replays, repeat visits and practice appear separately. No personal details, choices, trade sequences or in-progress answers are saved.
- `python3 tools/verify.py --web` produced five PASS lines. `npm --prefix web test` passed 743 tests across 14 files, including 17 progress tests. `npm --prefix web run lint` and `npm --prefix web run build` passed. `npm --prefix web ci --offline --no-audit` passed in a temporary package copy with the existing fsevents warning.
- `npm --prefix web run preview -- --port 4185` isolated browser tests from the regular game. Refresh and a fresh tab opened seed 26 unpaid with identical visible evidence. A −3 first score stayed unchanged after a +57 repeat and +60 replay. Practice and practice replay persisted separately. A sixth completion in a second tab updated history without raising the first-attempt count. Cancel preserved the records. Confirmed deletion reset both tabs and survived reload. Stopped preview.
- Storage denial, failed writes and invalid or unsupported data were simulated in tests. Temporary scores last in memory only. Private browsing can discard saved data on close. Storage is browser and origin specific. Simultaneous writes across tabs are not transactional.
- Owner check pending. At http://localhost:5173/ finish a test round, return home, clear progress and refresh. Confirm zero completed levels and explain why another phone has separate scores.

### T16

- Confirmed T15 with 743 tests. Initial Chrome checks found 24px disclosures and share fields, a 40px-wide practice control and lost focus after navigation and purchase. Fixed target sizes, keyboard order and focus, named the scrollable order history and math controls, added a persistent result announcement and reduced-motion rules. Practice displays the existing settlement outcome. No engine or fixture changes.
- Automated checks. `python3 tools/verify.py --web` produced five PASS lines. `npm --prefix web test` passed 749 tests in 15 files including six new accessibility tests. `npm --prefix web run lint` and `npm --prefix web run build` passed. `npm --prefix web ci --offline --no-audit` passed in a temporary package copy with the existing fsevents warning.
- Browser checks. `npm --prefix web run preview -- --port 4186` served the production build. A temporary headless Chrome harness ran 29 screen checks at each of 320×568, 375×667 and 1440×900. No measured horizontal overflow, controls below 44×44 CSS pixels or unnamed interactive controls. Lowest measured text contrast was 6.02 to 1. Verified Tab and Enter, visible focus, emulated touch, reduced motion, and the polite result announcement in the accessibility tree.
- Exercised practice, all four levels, purchases, results, expanded tables, replay, level navigation, progress reset, sharing and invalid-link recovery. Simulated rejected sharing and blocked clipboard access in Chrome. Automated tests covered cancellation and unsupported payloads. Stopped the preview.
- Manual checks pending. At http://localhost:5173/ play with Tab and Enter, then on a physical phone using one thumb. Check the mobile browser bar, actual screen reader speech and the native share sheet. Browser emulation cannot confirm these.

### T17

- Confirmed T16 with 749 passing tests. Prepared the neutral script and five local invitations in docs/PLAYTEST.md. Verified all nine link occurrences against the browser-tested set. The blank three-slot worksheet is outside the web build. `git check-ignore -v private/T17-worksheet.md` confirmed exclusion from Git.
- Automated checks. `python3 tools/verify.py --web` returned five PASS lines. `npm --prefix web test` passed 749 tests in 15 files. `npm --prefix web run lint` and `npm --prefix web run build` passed. `npm --prefix web ci --offline --no-audit` passed in a temporary package copy with the existing fsevents warning.
- Browser checks only. `npm --prefix web run preview -- --port 4187 --strictPort` served the production build at http://localhost:4187/. Left it running for the facilitator. In a temporary Chrome profile at 375×667, all 23 reference invitations across four levels opened unplayed. Checked paid A decisions, fee deductions, decision feedback, both trade sequences, free B replays and reopening invitations. After reload, 23 first attempts and 23 replays persisted. A repeat raised history to 47 while first attempts stayed at 23. Seed 26 with one clue gave A −3, same-fee B +57 and 0.00 expected points forgone.
- Technical findings. No reproducible game bugs in these checks. No participant observations or usability conclusions.
- Human checks pending. Observe three consenting volunteers individually if available. Whether one uncoached player can reach a decision remains untested. Note help, hesitation, expectations, time to choice and completion around 90 seconds, purchases and comprehension privately. Log issues by impact and reproduction steps.

### T18 · Technical usability review

- Confirmed T17 with 749 tests. No completed observations were available. Used the companion PDF page 22 checklist. No game calculation error or blocked action reproduced.
- High impact. In Chrome at 568×320, open One More Clue seed 26, scroll the first purchase near the bottom and double tap at the same point. Before the fix, focus scrolled the page under the second tap. At y=290 it spent 4 points and at y=300 it chose B. Pointer purchases now focus the reveal without scrolling. Keyboard purchases still scroll to the reveal. All 12 double taps across both offers and six positions kept the correct fee and left both markets selectable.
- Direct challenges now explain the dealer's side, optional clues, fees and when the market choice becomes final. The review distinguishes the current fee from possible later fees and explains points forgone. Two new regression tests failed before the changes and passed afterward.
- Automated checks. `python3 tools/verify.py --web` returned five PASS lines. `npm --prefix web test` passed 751 tests in 15 files. `npm --prefix web run lint`, `npm --prefix web run build` and `git diff --check` passed. `npm --prefix web ci --offline --no-audit` passed in a temporary copy with the existing fsevents script warning.
- Browser checks. `npm --prefix web run preview -- --port 4187 --strictPort` served the build. At widths 320, 375 and 1440, seed 26 showed 489 buys, 511 sells and +12. Buying once and choosing A gave four wins, −3 net, +57 in B and 0.00 forgone. The breakdown matched +1.20 − 0.00 + 0.80 − 5.00. Buying twice gave −4 with 1.00 forgone. Seed 0 by keyboard gave loss then win, −4 and 0.00 forgone. Both free five-trade choices received full credit. Histories and replay tables matched across sizes. Bad link recovery, returning player counts, simulated denied storage and simulated cancelled sharing passed. Stopped preview.
- Manual checks pending. At http://localhost:5173/?v=1&level=second_clue&seed=26 repeat the landscape tap and check the dealer role and fee without coaching. No human comprehension, physical phone comparison or native share sheet verified.

### T19 · Local release candidate

- D01–D04 technically complete. The frozen design and game logic remain unchanged. The original branch held only the T01 baseline. Saved reviewed application source, lockfile, fixtures, assets, license notices and supporting documents at `d7798f2c9e6c800030132db8490f32180394e051`. This is the local rollback checkpoint. The [release notes](docs/RELEASE.md) identify the candidate by local tag `t19-rc1`.
- In a clean local Git clone without dependencies or output, `python3 tools/verify.py --web` passed five groups. `npm --prefix web ci --offline --no-audit --no-fund` installed 192 cached packages. npm warned about optional fsevents install scripts. No approval granted. `npm --prefix web test` passed 761 tests in 17 files. ESLint and the TypeScript/Vite production build passed. No Python server was needed.
- Isolated Chrome on port 4195 passed practice separation, all four levels, paid evidence, settlement, decision analysis, comparisons, replay, selectable invitation and result fallbacks, seed 0 and malformed-link recovery. Two fresh profiles matched the seed 26 history, first clue and expanded results, preserved local progress and reopened unplayed. After one purchase and A, the same 3-point fee gave −3 in A and +57 in B with 0.00 expected points forgone.
- Reviewed tracked paths, size, lockfile origins, asset provenance and common credential patterns. No matching secrets or individual playtest records found in candidate content. Private files, environment files, dependencies, generated bundles and historical captures remain excluded. The largest intentional file is a design source image under 3.5 MB. The original metadata issue is addressed locally in T20.
- No remote, upload or deployment. No cloud build, online dependency audit or device validation. Human playtesting, physical-device testing and real screen-reader checks remain pending. Owner review of the exact repository, visibility, branch, candidate and hosting access is required before publication.

### Pre-T20 · Landing-page communication and t19-rc2

- Revised the hero, premise, four stages, audience and optional explanations while preserving the approved look. Learn about the experiment moves focus without starting a game. No new artwork, links to unpublished destinations, data collection or package changes.
- All 763 tests passed in 18 files, including two new landing regressions. Python reference verification passed all five groups. Lint and production build passed.
- Production Chrome checks passed at 320, 375, 768, 1024 and 1440 px for play, practice, the experiment shortcut, both disclosures, chapter selection, navigation, sound and progress access. Verified four levels, practice separation, purchases, analysis, replay and sharing fallbacks. Seed 26 after one clue and A still gives −3 versus +57 at the same 3-point fee and 0.00 expected points forgone.
- Candidate tag `t19-rc2` follows `t19-rc1` (f47b2fb). Original rollback checkpoint d7798f2 retained. The owner subsequently approved the content. Physical-device checks, real screen readers and human testing remain pending.


### T20 · Local privacy review and publication hold

- Before rewriting, GitHub advertised only the unrelated license root on main. No candidate commits or tags were reachable there. Backed up the four local commits, both tags and pending documentation separately outside the repository. Verified the bundle and restored refs.
- Replaced author and committer emails with the GitHub noreply identity for this repository. Matched all four raw commit records after accounting for email and parent IDs. Names, dates, messages, acknowledgements and every tree stayed identical. Scanned reachable objects for the former address. See [release checkpoints and the unresolved remote privacy issue](docs/RELEASE.md#privacy-and-checkpoints).
- Local verification after the rewrite passed all 763 tests in 18 files, five Python groups, lint and production build. Seed 26 after buying once and choosing A gives −3 vs +57 at the same 3-point fee and 0.00 forgone.
- Prepared the [README](README.md) and [gallery](docs/gallery/README.md) separately from the tagged source using RC2 and D04 production screenshots. Add a verified public URL after deployment and a genuine laboratory capture after T21. The existing simulation is cited from its saved output. The full research and documentation tasks remain pending.
- At this stage there was no merge, push or deployment. Signed-out production checks, second device, volunteers and actual screen readers remain pending.

### T20 · Integrated local candidate

- Confirmed the public repository had only its expected license root, no open pull requests and no active main branch rules. Verified separate private Git bundles. Recreated the license root at `4807d551cde336d6a515e99e888ada58b67072d3` with the same file, author name, dates and message. The local recreation is unsigned.
- Local `t20-rc1` combines the cleaned histories with the [approved scope](LICENSE-SCOPE.md), README and gallery. The web, reference and tools trees are unchanged from t19-rc2. Reviewed reachable history and candidate files for personal email, common credential patterns and participant records. No matches requiring removal.
- Clean offline installation, 763 tests in 18 files, five Python groups, ESLint and production build passed. Optional fsevents script warning only. Seed 26 retained −3 and +57 with identical fees and 0.00 forgone.
- Publication paused for owner review. No push or deployment. The existing public root still exposes the previous email. Public browser, device, screen-reader and volunteer checks remain pending. T21 has not started.

### T20 · GitHub publication

- The owner approved the exact update. Verified the original single LICENSE root, no extra refs, no open pull requests and no active main rules. Replaced only main with an explicit lease. The [public repository](https://github.com/saanvi-121/price-of-a-clue) serves [`bfb0a91bee74a30f28e1fa05f22baf81da71e8fb`](https://github.com/saanvi-121/price-of-a-clue/commit/bfb0a91bee74a30f28e1fa05f22baf81da71e8fb). No tags or backup refs published.
- A fresh credential-free clone matched the approved SHA. Git integrity passed. All six commits have the approved noreply identity for both author and committer. No Gmail address or suspected credential matched the 178 reachable objects. Replacing main cannot recall cached copies or earlier clones.
- Signed-out Chrome rendered the public README and [gallery](https://github.com/saanvi-121/price-of-a-clue/blob/main/docs/gallery/README.md). All three README and four gallery images decoded with nonzero display dimensions and descriptive alt text.

### T20 · Production verification

- Vercel showed the public domain as Ready from main at `bfb0a91bee74a30f28e1fa05f22baf81da71e8fb`. All 24 public build files matched the clean release build byte for byte. The [release log](docs/RELEASE.md#production-verification) records the browser checks and limitations.
- Fresh signed-out Chrome profiles completed practice and all four chapters. Checked purchases, reveal and skip, audio, settlement, decision analysis, progress after reload, replay, challenge links and mobile layouts. No missing assets or console errors appeared in the responsive run.
- [Seed 26](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26) reproduced −3 in A and +57 in B with 3 points in fees in both markets and 0.00 expected points forgone after one clue and A.
- Rechecked 763 tests in 18 files, five Python groups, ESLint and the production build. All passed. No application or model changes.
- Pending owner check. Open the challenge in a private window on a second physical device, buy once and choose A. Native sharing, listening comfort, volunteer playtesting and actual screen-reader validation remain unverified.


### T21 · Local Research Laboratory

- Confirmed the T20 baseline at `ca5d43315e946da4a55f221e1024286d7bdf3704`. No push or deployment. Open the [local production preview](http://127.0.0.1:4211/#lab) via the landing page or chapter drawer. The laboratory is separate from the four scored chapters.
- Added bounded integer controls, the three compatible two-clue presets, reset, optional prediction, tied best answers, signed comparison bars, a return table, conditional recommendations and expandable math. The lab uses the existing decision engine without a world or stored score. No dependencies, fixtures, game rules or challenge formats changed.
- Updated the obsolete inactive-laboratory assertion while retaining the chapter checks. `npm --prefix web test` passed 778 tests in 20 files (763 existing and 15 new). Tested all four policies across 1,375 settings against independent formulas, plus the seven saved Python cases and their branch actions. `python3 -B tools/verify.py --web` passed five groups. ESLint, production build and diff checks passed.
- Local Chrome preview checked prediction, defaults, The Unlock, math disclosure, reset and slider keyboard input at 320×568, 375×812, 568×320, 768×1024, 1024×768 and 1440×960. No overflow, unnamed controls or browser errors flagged. All four chapters reached settlement. Visiting the lab during a paid seed 26 invitation and after settlement preserved the URL, saved record, −3 vs +57 with equal 3-point fees and 0.00 forgone. [Preview captures](docs/gallery/README.md#research-laboratory).
- Manual review pending. At 10 trades compare second prices 1 and 2 after a loss. At 15 trades and prices 6 and 2, check the three-way tie. Physical-device, real screen-reader and volunteer checks remain pending.


### T22 · Research preparation

- Confirmed local T21 with 778 passing tests in 20 files, five Python reference groups, lint and production build. The application, tests and reference files matched their pre-T22 checksums.
- Prepared a [facilitator protocol](docs/RESEARCH.md), blank private observation sheet and descriptive analysis template. Both templates are Git-ignored outside the web root. Record unique volunteers separately from attempts. Split second offers actually seen after a dealer win or loss, and account for missing responses, prior feedback, assistance and replays.
- **Technical rehearsal only.** Isolated Chrome opened all four protocol links on port 4211. Verified the first-clue win on seed 26 and loss on seed 0, both second offers, the seed 26 comparison, The Short Round and prediction before reveal for both laboratory presets. These checks are excluded from human counts.
- **Human results pending.** No completed volunteer records were supplied. No participation, behavior, comprehension or learning estimates are reported. The owner will invite willing classmates, obtain permission and keep individual notes private. No application changes, commit, push or deployment.

### T23 · Research record and reproduction

- Updated the [README](README.md) with the architecture, live game and local laboratory. Added a [technical note](docs/RESEARCH-NOTE.md), [raw benchmark output](docs/benchmark.txt) and [one-minute script](docs/DEMO.md). Checked the relative links and anchors, all nine original screenshot files, the live game and invitation, local setup links and three research citations.
- **Exact model.** Adaptive expected net is +1.20 in One More Clue. In The Unlock, one clue gives −0.20 and both give −0.24. Buying the second only after a loss gives +0.16. Verified the seven laboratory table rows against the fixtures.
- **Simulation.** Ran `python3 reference/clue_benchmark.py --rounds 1000000 --seed 241226` once with Python 3.14.6, 10 trades and fees 3 and 1. The adaptive mean was +1.1401, a difference of −0.0599 from theory, with an approximate 95% interval of [+1.0690, +1.2112]. Paired gains averaged +0.2066 over one and +0.4000 over both. Checked all six reported means, intervals and differences against the run.
- **Technical checks.** A clean source copy using existing dependencies passed the documented dev start, 778 tests in 20 files, five Python verification groups including 1,375 settings, ESLint and production build. No fresh dependency installation was attempted. Fresh Chrome checks reproduced the live seed 26 result with one clue and choice A (−3 versus +57, fees 3 each, 0.00 forgone) and the local default and Unlock comparisons. Application, tests and reference files are unchanged.
- **Pending.** Record the seed 26 demonstration and explain why a win shifts the probability from 50% to 62.5% without reading the screen. Volunteer observations, physical-device and actual screen-reader validation remain pending. Private worksheets remain excluded. No push or deployment.

### T24 · Published portfolio release

- Confirmed T23. Based the candidate on public main at `cab6c1ba278d2e4a859f48ed7b33da4db2dffb8d`, retaining all three subsequent file deletions since the original local checkout. All 24 production files matched a separate build of that public revision.
- Clean worktree using existing dependencies. All 778 tests, five Python groups, seven laboratory fixtures, 1,375 combinations, ESLint and production build passed. The million-round rerun matched the recorded output byte for byte.
- Chrome verified six lab sizes, keyboard disclosure, both key presets, practice, four chapters, sharing fallback, progress after reload, replay and seed 26. Nine distinct documentation images rendered locally. See [release evidence](docs/RELEASE.md).
- Published [`5bacda56682e85967220f2ae9845aea31ccc1c23`](https://github.com/saanvi-121/price-of-a-clue/commit/5bacda56682e85967220f2ae9845aea31ccc1c23) by normal fast-forward from `cab6c1b`. Vercel reported success. All 24 public files matched the approved build. GitHub rendered all nine distinct screenshots and the research note without sign-in.
- Signed-out Chrome verified both lab presets at six viewport sizes, keyboard math disclosure, practice, all four chapters, sharing fallback, saved progress and replay. [Seed 26](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26) returned −3 in A and +57 in B with equal fees of 3 and 0.00 expected points forgone.
- Résumé and interview notes remain outside the publication tree. **Pending human checks** include volunteer playtesting, a physical device, an actual screen reader and recording the [demonstration](docs/DEMO.md). No participant results are claimed.

### T25 · T24 baseline checkpoint

On 2 January 2027, a fresh clone of local branch `t24-rc1` at `555235826f153108ad4d3eccc3af3e5b5f02bf1e` was clean before setup and after the build. Node 26.5.0 and Python 3.14.6 were used.

| Command | Observed result |
|---|---|
| `npm --prefix web ci` | Passed. npm reported one moderate vulnerability and an install-script warning for fsevents 2.3.3. Dependencies unchanged. |
| `python3 tools/verify.py --web` | All five groups passed, including 486 paths, 1,375 settings, 23 rounds and four matching fixture files. |
| `npm --prefix web test` | 778 of 778 tests passed across 20 files. |
| `npm --prefix web run lint` | ESLint passed with no diagnostics. |
| `npm --prefix web run build` | TypeScript and Vite passed. |
| `python3 reference/clue_benchmark.py --rounds 1000000 --seed 241226` | Output matched `docs/benchmark.txt` byte for byte. |

**Browser check.** With `npm --prefix web run preview`, open `/?v=1&level=second_clue&seed=26`. I bought clue 1 for 3 points and broke the seal. Selling at 102 against a settlement of 90 revealed a historical win of 12. I skipped clue 2 and chose A. Four wins and six losses yielded 0 before fees and **−3 net**. Parallel replay showed B at +60 before the same fee and **+57 net**.

The audit matched the [README](README.md) exactly. Best starting value +1.20 − 0.00 points forgone + 0.80 clue surprise − 5.00 trade surprise = **−3.00**. The subsequent trades were unknown when choosing A, so B’s higher realized score did not affect decision quality.


### T27 · Spread-setting model

Checked all 15 entries in the [worked example](docs/SPREAD-SETTING.md) using exact fractions for filled wins, filled losses, no fills and sitting out. With prior odds 2 to 1 for A being random, the optimal branches give (407 + 286)/30 = 23.10 net. Changing the quote adds 1.10 before the one-point fee and 0.10 after it. No game changes or parameter search.


### T28 · Exact spread search

Run `python3 reference/spread_search.py` from the repository root. Add `--all` for every qualifying case. The [reference search](reference/spread_search.py) uses exact fractions and checks T27 only after filtering. A separate check over all 25 pairs of contingent actions per case confirmed the same 56 matches.

The grid crosses opportunities (25, 30, 35), prior probability that A is random (1/2, 3/5, 2/3, 7/10), informed share in M (3/10, 2/5, 1/2), uninformed wide fill (1/5, 1/4, 3/10) and fee (1/2, 1, 3/2). Other rules follow [T27](docs/SPREAD-SETTING.md). Each branch must have a unique winning quote across all five actions. Its market must stay the same, its spread must switch and the purchase must strictly improve expected net points.

For T27, committing immediately to A wide earns 23. Buying earns 241/10 gross and 231/10 net at fee 1. The **break-even fee is 11/10**, leaving **1/10** expected upside at the current price.

| Outcome | Probability | Best net | Runner-up net | Margin |
|---|---:|---:|---:|---:|
| W | 13/30 | A tight 407/13 | A wide 374/13 | 33/13 |
| L | 17/30 | A wide 286/17 | A tight 163/17 | 123/17 |

All three boundary checks passed. At fees 109/100, 11/10 and 111/100, buying earns 2301/100 (wins), 23 (ties, prefer immediate commitment) and 2299/100 (loses), respectively.


### T29 · Spread decisions and settlement

- **Engine.** `web/src/engine/spread.ts` evaluates expected final scores and settles seeded opportunities. `web/src/engine/world.ts` exports the existing stream without changing v1 draws. Spread rounds draw the assignment, one historical A order, then A and B futures. Every order consumes settlement, informed status, side and acceptance draws. Both quotes share the same opportunities.
- **Reference.** `reference/spread_fixtures.py` uses T28 fractions for decisions and independently reproduces seed draws and realized payoffs. Generated `reference/spread.json` and copied it to `web/tests/data/spread.json` with `python3 tools/verify.py --sync`. Updated `tools/verify.py` to recompute the reference and check the web copy. Running `python3 reference/spread_fixtures.py | cmp - reference/spread.json` confirmed byte-for-byte reproduction.
- **Coverage.** `web/tests/spread.test.ts` checks six models at start, W and L against exact fractions within 1e−9, including every available action and the ordered set of optima. The flagship buys for 23.10 versus 23, then chooses A tight on W or A wide on L. At fees 1.09, 1.10 and 1.11 the optimal sets are respectively buy alone, A wide and buy (prefer A wide), and A wide alone. Two stress cases use a fair prior and fee 30 to test strict sitting out and a five-way commitment tie.
- **Settlement.** The 37 fixtures include all five commitments with and without purchase, both hidden assignments, both clue outcomes and fractional fees. Seed 1810 has zero A-wide fills in 30 opportunities. Both that round and sitting out score 0 without a clue and −1 after purchase at the flagship fee.
- **Checks.** `python3 tools/verify.py --web` passed, including all 23 saved v1 rounds across four chapters. Seed 26 still gives A −3, B +57 with equal fees and 0.00 points forgone. `npm --prefix web test` passed 836 tests in 21 files, including 58 new tests. `npm --prefix web run lint` and `npm --prefix web run build` passed. These are engine checks only. Chapter selection and player-facing UI remain T30.


### T30 · Set the Spread

Chapter V opens from the landing picker and Chapters drawer. The round shows bid and ask, the fill trade-off, an optional historical A clue and five commitments. The result reconciles gross profit, fee and net across 30 opportunities. Chapter V scores stay on the result screen. Saved progress and challenge parsing still cover Chapters I–IV. Decision review and spread links remain T31.

**Local production browser checks.** At both viewport sizes, Tab reached the purchase control, Enter revealed one receipt and Space committed the quote. Repeated keys and double-clicks produced one charge and one settlement. No horizontal overflow appeared. Each displayed result matched the Python fixture generator’s `settlement(T27, seed, action, purchased)` in `reference/spread_fixtures.py`.

| Viewport | Seed | Path | Fills | Gross − fee = net |
|---|---:|---|---:|---:|
| 1440 × 900 | 3484173798 | Buy, A tight | 30 | 120 − 1 = 119 |
| 1440 × 900 | 2012519975 | Skip, B wide | 18 | −32 − 0 = −32 |
| 1440 × 900 | 3683130195 | Buy, sit out | 0 | 0 − 1 = −1 |
| 375 × 812 | 240953834 | Buy, A tight | 30 | −20 − 1 = −21 |
| 375 × 812 | 2958765584 | Skip, B wide | 17 | −8 − 0 = −8 |
| 375 × 812 | 4291107931 | Buy, sit out | 0 | 0 − 1 = −1 |

The legacy `/?v=1&level=second_clue&seed=26` browser replay returned A −3, B +57 and 0.00 points forgone after buying once and choosing A.

**Automated checks.** `web/tests/spreadRound.test.tsx` checks 32 rendered settlements against the saved Python fixtures, including seed 1810 with no A-wide fills (0 unpaid, −1 paid), plus a repeated-tap and reset test. `python3 tools/verify.py --web`, `npm --prefix web test` (869 tests in 22 files), `npm --prefix web run lint` and `npm --prefix web run build` passed. Mobile checks used a browser viewport. Human observations remain pending.


### T31 · Same market, different quotes

Run `npm --prefix web run build` and `npm --prefix web run preview -- --port 4173 --strictPort` if the local preview is stopped. These links work on the serving computer. **Challenge a friend** uses the current origin with only version, level and seed. Version 2 selects the spread draw order. Version 1 remains exclusive to the original four chapters.

| Local challenge | Buy one clue, then choose | Expected net after reveal | Observed settlement |
|---|---|---:|---|
| [Seed 1](http://localhost:4173/?v=2&level=spread&seed=1) | Dealer win → A tight | 407/13 ≈ 31.31 | 30 fills · 160 − 1 = 159 |
| [Seed 0](http://localhost:4173/?v=2&level=spread&seed=0) | Dealer loss → A wide | 286/17 ≈ 16.82 | 5 fills · 40 − 1 = 39 |

**Review.** A wide is the best immediate choice at 23.00. Buying and responding optimally averages 24.10 before the fee and 23.10 after it, adding 1.10 gross and 0.10 net. The review receives only the commitment and purchased evidence. Both optimal paths forgo 0.00. On seed 0, A tight realized +59 but gave up 123/17 ≈ 7.24 expected points after the loss. Skipping and choosing A wide forgoes 0.10 on either seed without revealing the hidden branch.

**Browser checks.** Fresh tabs at desktop widths (1440 for seed 1, 1280 for seed 0) and 375 × 812 mobile viewport opened Chapter V without a purchase. Verified the invitation field, hidden clue, reveal, settlement, review and identical replay text on both branches. Replaying restored the purchase offer. Checked the suboptimal seed 0 path at both sizes. [Legacy Seed 26](http://localhost:4173/?v=1&level=second_clue&seed=26) still showed −3 in A, +57 in B and 0.00 points forgone.

**Automated checks.** `python3 tools/verify.py --web` passed including 23 v1 worlds. `npm --prefix web test` passed 877 tests in 22 files, including invitation validation, replay and skipped-clue grading. `npm --prefix web run lint`, `npm --prefix web run build` and `git diff --check` passed.


### T32 · Cost of assuming 40%

The [experiment protocol](docs/SPREAD-MISSPECIFICATION.md) specifies 21 true shares and eight fees. Each policy chooses under its own assumption. The true share determines both clue weights and payoffs for all three frozen plans. The primary measure is benchmark net minus adaptive 40% net, divided by 30 opportunities.

Checked the two 40% cases with exact fractions from `scores` and `branches` in `reference/spread_search.py`. At fee 1.00 the fixed A-wide policy earns 23.00 and both adaptive policies earn 23.10, a fixed-policy gap of 1/300 per opportunity. At fee 1.10 buying ties immediate commitment at 23.00, so both adaptive policies choose A wide without paying. The sweep and chart remain T33.


### T33 · Spread misspecification sweep

Run `python3 reference/spread_sweep.py` from the root to regenerate the [CSV](docs/spread-sweep.csv) and [chart](docs/spread-sweep.svg). The [script](reference/spread_sweep.py) uses exact fractions. Repeating the command produced byte-identical files. An independent check using joint assignment and clue probabilities matched all 504 sets of policy decisions, scores and gaps.

- The benchmark matched the best of 30 plans in each of 168 cells and never trailed either comparator. Both adaptive policies agreed at 40% for all eight fees. At 1.00 the fixed policy earned 23.00 and both adaptive policies earned 23.10. At 1.10 both adaptive policies resolved the tie by committing to A wide for 23.00.
- The adaptive 40% policy matched the benchmark in 39 cells. At 35% and fee 1.00 both buy and use A tight after W and A wide after L. At 50% and the same fee the benchmark commits to A wide. Buying costs 3/8 per round or 1/80 per opportunity. The [hand calculation and attribution rules](docs/SPREAD-MISSPECIFICATION.md#t33--reproduce-and-interpret-the-sweep) explain why. No loss came from choosing the wrong market.
- Checked all 168 chart cells and verified the purchase, quote, market and sit-out costs sum to each adaptive gap. T34 retains the portfolio write-up.


### T34 · Reviewer and interview materials

Updated the [README](README.md#chapter-v-set-the-spread) with both local invitations, preview setup, the quote switch and the sweep command. The [demo](docs/DEMO.md) walks through both branches. Prepared a two-minute spoken walkthrough, one résumé bullet and three worked interview answers in the ignored local file `private/T34-interview.md`.

Checked the branch choices and scores against `reference/spread.json` and the exact calculations in `reference/spread_search.py`. The 40% model gives 24.10 gross versus 23.00 immediately, a 1.10 break-even fee and a 0.10 gain after paying 1.00. At 50%, the 40% policy pays 1.00 for 0.625 of value. The CSV confirms a loss of 0.375 per round or 0.0125 per opportunity.

`python3 reference/spread_sweep.py` regenerated the 168-row CSV and SVG byte for byte. `python3 tools/verify.py --web` passed. Checked document paths and local invitation parameters against T31. Chapter V remains local. Release verification is T35. Human playtesting and demo recording remain pending.


### T35 · Release candidate verification

**Ready for deployment, 2 January 2027.** Tested commit `f23a4b0210012ac33d1655f99a7bb307f9b8c7d0` on local branch `t35-rc1`, with web tree `add9aabcbcfcdffed661c58eb552b8a7b3255c73`. The previous HEAD was the T24 record, so the candidate captures the reviewed T25–T34 work. This checkpoint is a separate documentation change. Prior publication approval covered earlier releases only. No push or deployment took place. The README retains local Chapter V URLs.

**Clean reproduction.** Cloned the local repository with `git clone --no-hardlinks --single-branch --branch t35-rc1`. Verified HEAD and empty `git status --porcelain` before setup and after checks. To repeat from a checkout containing the candidate, use a fresh directory and select the exact revision before running these commands. Node 26.5.0, npm 11.17.0 and Python 3.14.6 matched the documented environment.

```sh
git switch --detach f23a4b0210012ac33d1655f99a7bb307f9b8c7d0
python3 tools/verify.py --web
npm --prefix web ci --offline --no-audit --no-fund
npm --prefix web test
npm --prefix web run lint
npm --prefix web run build
python3 reference/spread_sweep.py
git show HEAD:docs/spread-sweep.csv | cmp - docs/spread-sweep.csv
git show HEAD:docs/spread-sweep.svg | cmp - docs/spread-sweep.svg
python3 reference/clue_benchmark.py --rounds 1000000 --seed 241226 | cmp - docs/benchmark.txt
git status --porcelain
npm --prefix web run preview -- --host 127.0.0.1 --port 4196 --strictPort
```

- Python verification passed, including spread fixtures, all 23 v1 worlds, 1,375 lab settings and five matching fixture files. The unchanged lockfile installed 192 cached packages. All 877 tests in 22 files, ESLint and the TypeScript/Vite production build passed. npm warned about the optional fsevents 2.3.3 install script. No approval was added. The offline install did not reassess the moderate advisory reported at T25.
- The 168-configuration CSV and SVG matched the committed bytes. The million-round benchmark also matched. Checked README and demo numbers against the Python fixtures, exact branch calculations, CSV and benchmark. The 40% case gives 24.10 gross versus 23.00 immediately, a 1.10 threshold and a 0.10 net gain at fee 1.00. At 50%, paying 1.00 for 0.625 of value costs 0.375 per round or 0.0125 per opportunity.
- Checked relative paths, anchors, image files and URL responses across 52 README references and four demo references. The existing public home, laboratory and v1 Seed 26 links opened their intended screens. All 24 files served by the README preview on 4173 and clean preview on 4196 matched the clean build. Git ignores both the private interview notes and playtest worksheet. Neither file was present in the clean checkout or production output. The public facilitator instructions contain no individual observations.

**Production browser results.** Each challenge started unplayed in a new tab with its own storage origin. Used Vite on 4196 and temporary loopback servers for the same clean `web/dist` on 4197–4201. Both 1440 × 900 desktop and 375 × 812 mobile viewports produced the following results.

| Challenge | Action after one purchase | Net | Expected points forgone |
|---|---|---:|---:|
| [Chapter V Seed 1](http://localhost:4173/?v=2&level=spread&seed=1) | Dealer win, A tight optimal (31.31 expected net) | +159 | 0.00 |
| [Chapter V Seed 0](http://localhost:4173/?v=2&level=spread&seed=0) | Dealer loss, A wide optimal (16.82 expected net) | +39 | 0.00 |
| Seed 0 replay | Same loss, choose A tight | +59 | 7.24 |
| [Legacy Seed 26](http://localhost:4173/?v=1&level=second_clue&seed=26) | Choose A and expand the same-fee B comparison | −3 in A, +57 in B | 0.00 |

**Pending human checks.** Volunteer playtesting, testing on a physical mobile device, native sharing, listening comfort, actual screen-reader validation and demo recording remain pending. Browser viewport checks are technical evidence only.


### T36 · Chapter V in production

Published [`225972679ddf4df5d38de510d408982beb91090a`](https://github.com/saanvi-121/price-of-a-clue/commit/225972679ddf4df5d38de510d408982beb91090a) by fast-forwarding GitHub main from `5552358`. The review from [verified candidate `f23a4b0`](https://github.com/saanvi-121/price-of-a-clue/commit/f23a4b0210012ac33d1655f99a7bb307f9b8c7d0) to the deployed checkpoint found only a PROGRESS.md change. Both commits have web tree `add9aabcbcfcdffed661c58eb552b8a7b3255c73`. Vercel reported success for the existing production project. All 24 files served at [the public origin](https://price-of-a-clue.vercel.app/) matched the clean T35 build byte for byte.

**Public browser verification.** Opened each invitation in a separate tab. Both spread clues were hidden until purchase. Bought one clue on each path. The spread review showed 1.10 points of value before the fee and 0.10 after it.

| Public challenge | Observed choice and evidence | Net points | Expected points forgone |
|---|---|---:|---:|
| [Chapter V Seed 1](https://price-of-a-clue.vercel.app/?v=2&level=spread&seed=1) | Dealer win, A tight optimal | +159 | 0.00 |
| [Chapter V Seed 0](https://price-of-a-clue.vercel.app/?v=2&level=spread&seed=0) | Dealer loss, A wide optimal | +39 | 0.00 |
| Seed 0 replay | Dealer loss, A tight while A wide remained optimal | +59 | 7.24 |
| [Legacy Seed 26](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26) | Chose A and compared both markets with the same three-point fee | −3 in A, +57 in B | 0.00 |

The [README](README.md) and [one-minute demo](docs/DEMO.md) now use the verified public Chapter V invitations. This follow-up changes documentation only.

**Pending.** Volunteer playtests, physical-device checks including native sharing and listening comfort, screen-reader validation, demo recording and reassessment of the T25 npm audit finding remain open.
