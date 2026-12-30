# The Price of a Clue · Release record

[Play the game](https://price-of-a-clue.vercel.app/) · [Seed 26](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26) · [GitHub](https://github.com/saanvi-121/price-of-a-clue)

## T24 · Published portfolio release

The [game](https://price-of-a-clue.vercel.app/) and [Research Laboratory](https://price-of-a-clue.vercel.app/#lab) are live without sign-in. Explore the [research note](RESEARCH-NOTE.md), [benchmark output](benchmark.txt), [research protocol](RESEARCH.md), [gallery](gallery/README.md) and [demo script](DEMO.md).

The public parent is `cab6c1ba278d2e4a859f48ed7b33da4db2dffb8d`. Its web tree matches T20. A fresh build of that parent matched all 24 production files byte for byte. The candidate preserves the public history and the removal of three setup files. The generator, decision engine, settlement, audit, replay, reference fixtures, dependency lockfile and runtime assets are unchanged.

### Local verification

- Follow the [reproduction commands](../README.md#reproduce-the-checks). A clean worktree with existing dependencies passed 778 tests in 20 files, ESLint and a production build. No new installation. Python checked 24 decision states, 486 paths, seven saved lab cases, 1,375 parameter settings, 23 browser rounds, seed 26 and fixture parity.
- The documented million-round Python rerun matched the saved bytes. The exact adaptive expectation is +1.20 and the synthetic mean is +1.1401. This benchmark covers One More Clue. The Unlock’s +0.16 is analytic.
- Chrome checked 320×568, 375×812, 568×320, 768×1024, 1024×768 and 1440×960. Default and Unlock returns matched the tables. Space opened the math explanation at all six sizes. A raw Enter event alone did not activate it. A complete Enter key event did. No layout overflow, unnamed controls, console errors or failed HTTP responses were flagged.
- Practice and four chapters reached settlement. Verified separate invitation and result fields, the copy fallback, replay, unplayed reopening and progress persistence after reload. A lab visit preserved the paid challenge and grade. Seed 26 after one clue gave −3 in A and +57 in B with 3 points charged in each and 0.00 expected points forgone.
- Nine distinct README and gallery screenshots decoded with nonzero dimensions and alt text in local Chrome. All existing third-party notices, font licenses and media exclusions remain in effect.

### Publication and handoff

GitHub main advanced by normal fast-forward to [`5bacda56682e85967220f2ae9845aea31ccc1c23`](https://github.com/saanvi-121/price-of-a-clue/commit/5bacda56682e85967220f2ae9845aea31ccc1c23). Vercel reported a successful deployment for that commit. All 24 public files matched the clean build byte for byte. The application tree is `0a8d175a4a4432e4b5fe926fa03e6ed3af20850f`. The subsequent release record changes documentation only. Keep the public parent as the recovery baseline.

- Fresh signed-out Chrome verified the README, gallery, nine distinct screenshots with alt text, mathematical notation in the research note and the benchmark output.
- The public laboratory passed prediction, reveal, keyboard math disclosure, reset and price adjustment at all six sizes listed above. In policy order (none, one, both, adaptive), the default returned 0.00, +1.00, +0.80 and +1.20. The Unlock returned 0.00, −0.20, −0.24 and +0.16.
- The live game passed practice, all four chapters, clue reveal, invitation and result separation, copy fallback, fresh reopening, saved progress and replay. [Seed 26](https://price-of-a-clue.vercel.app/?v=1&level=second_clue&seed=26) reproduced −3 in A and +57 in B after identical fees of 3, with 0.00 expected points forgone for buying once and choosing A. The lab preserved the paid round and subsequent review. No missing assets or console errors were observed.

**Outstanding human validation.** Volunteer playtesting, a physical device, an actual screen reader and recording the demonstration are pending. For a future revision, preserve v1 challenge semantics and rerun the independent checks before changing any assumptions.

## T20 · Production history

The initial production deployment used [`bfb0a91bee74a30f28e1fa05f22baf81da71e8fb`](https://github.com/saanvi-121/price-of-a-clue/commit/bfb0a91bee74a30f28e1fa05f22baf81da71e8fb) from `main` (local tag `t20-rc1`). The application tree is `b41509c6285f09bcef6be83779f3a5c744a2b9da`. The documentation update leaves that tree unchanged.

## Changes since t19-rc1

The cover now asks “How much would you pay to know more?” and introduces the dealer’s choice, fictional stakes and beginner-friendly entry. Learn about the experiment leads to four stages, a guide to decision quality and replay, and optional mathematical concepts and assumptions. No new gameplay, outbound links, tracking, assets or dependencies. The original design, rule version, engine, progress and audio remain unchanged.

## What players can try

- A dealer tutorial, separate practice history and four scored chapters from First Look through The Unlock.
- Optional evidence with explicit fees, an accessible seal interaction, immediate reduced-motion receipts and repeat-tap protection.
- An audit based on the evidence available at each choice, settlement and same-world strategy comparisons.
- Version 1 challenge links without scores or selections. Recipients start unplayed. Progress and optional audio preferences stay in their own browser.

## Build and preview

Use Node 26.x and the committed web/package-lock.json. The local check used Node 26.5.0, npm 11.17.0 and Python 3.14.6. From a fresh checkout with the packages already cached run these commands from the repository root.

```sh
python3 tools/verify.py --web
npm --prefix web ci --offline --no-audit --no-fund
npm --prefix web test
npm --prefix web run lint
npm --prefix web run build
npm --prefix web run preview -- --host 127.0.0.1 --port 4196 --strictPort
```

An incomplete cache stops the offline install. No Python service, credentials, external assets or environment variables are required by the browser. The local macOS install warned about an unapproved optional fsevents 2.3.3 script. No script approval was added. No online vulnerability audit or Linux cloud build was performed.

## Local preview evidence

Five Python groups and all 763 tests passed, with clean lint and build. In the local production preview, four chapters, practice separation, purchases, settlement, decision explanations, same-round replay and selectable sharing fallbacks passed. In RC1, a seed 26 invitation reproduced the same history, first clue and expanded results in two fresh Chrome profiles. RC2 confirmed the same score. After buying once and choosing A, net was −3 versus +57 in B, both with 3 points in fees and 0.00 expected points forgone for A. A realized loss can follow a sound decision.

## Privacy and checkpoints

| Local revision | Verified commit |
|---|---|
| T01 baseline | `be9e9f9bc4209a852e6dc04fd495773a8daadb2b` |
| D04 rollback | `d7798f2c9e6c800030132db8490f32180394e051` |
| t19-rc1 | `f47b2fb6a926f4be7ca1b04a8d9aa8e587ed6ab6` |
| t19-rc2 | `fe78885999adf7cc3e8bce2a05c944aee28b8898` |

The owner authorized a metadata-only rewrite of the four unpublished commits. Both lightweight tags now follow the corresponding rewritten commits. The repository-local email is `300945748+saanvi-121@users.noreply.github.com`. Names, timestamps, messages, AI credits and complete file trees match the originals. RC2 root tree is `1b4b8044709b5a6acedead85aa268d831cc8e744`. The documentation edits are separate from the tag. Older checkpoint IDs embedded in immutable snapshots are superseded by this table.

A restore-tested private backup is outside the repository. Old objects may also remain in local reflogs. Never publish old objects, private backups or a copy of the Git directory. Use only explicitly reviewed refs. Local checks after rewriting passed 763 tests, five Python groups, lint and build.

## Local T20 verification

The clean offline install used the committed lockfile and 192 cached packages. The optional fsevents warning remained. No script approval was added. All 763 tests across 18 files, five Python reference groups, ESLint and the TypeScript/Vite build passed. The application, third-party notices, fonts, reference fixtures and verification tools match t19-rc2. The README and gallery use seven genuine D04 and RC2 production captures.

## T20 GitHub publication

- The owner approved the exact update. Verified the original single LICENSE root, no extra refs, no open pull requests and no active main rules. Replaced only main with an explicit lease. The [public repository](https://github.com/saanvi-121/price-of-a-clue) initially published [`bfb0a91bee74a30f28e1fa05f22baf81da71e8fb`](https://github.com/saanvi-121/price-of-a-clue/commit/bfb0a91bee74a30f28e1fa05f22baf81da71e8fb). No tags or backup refs published.
- A fresh credential-free clone matched the approved SHA. Git integrity passed. All six commits have the approved noreply identity for both author and committer. No Gmail address or suspected credential matched the 178 reachable objects. Replacing main cannot recall cached copies or earlier clones.
- Signed-out Chrome rendered the public README and [gallery](https://github.com/saanvi-121/price-of-a-clue/blob/main/docs/gallery/README.md). All three README and four gallery images decoded with nonzero display dimensions and descriptive alt text.

The owner approved the [MIT scope and exclusions](../LICENSE-SCOPE.md). The original license file is byte-identical. Local root `4807d551cde336d6a515e99e888ada58b67072d3` preserves the original author name, message, tree and both timestamps. GitHub committed and signed the original. The local recreation uses the owner's noreply identity for author and committer and carries no GitHub signature. Both source histories and pending documentation were backed up privately before integration.

## Production verification

The Vercel Hobby dashboard showed the domain as Ready and linked the initial deployment to the commit above. All 24 files served from the production origin matched the clean build. The release configuration uses the web root, Vite, Node 26.x, npm ci, npm run build and dist output. The application needs no environment variables.

| Signed-out Chrome check | Result |
|---|---|
| Access and navigation | No login required. The experiment shortcut, both explanations, tutorial, practice and four scored chapters worked. |
| Layout | 156 screen checks passed across 320×568, 375×812, 568×320, 768×1024, 1024×768 and 1440×960. No overflow, undersized controls or missing control names flagged by the checks. No console or asset errors observed. |
| Evidence | Purchase, keyboard seal opening, skip, reduced motion and the faster second reveal worked. Repeated taps kept fees at 3 then 4 and did not commit a market. |
| Outcomes | All chapters reached settlement, expandable decision feedback and parallel strategy comparisons. Practice stayed outside the four scored first attempts. History persisted across reloads. |
| Challenges | Two independent profiles produced matching histories, first clues and expanded results. Reopening started unplayed. Replay, seed 0, invalid seed recovery and separate invitation and result copy fallbacks passed. |
| Audio | Playback advanced for piano and all four effects. Independent switches, mute, saved settings and simulated playback rejection passed. An initial fixed-delay piano check ran too early to confirm playback. The repeat waited for actual media progress. |

**Seed 26.** Buy the first clue and choose A. The historical win pays no trading points. Gross trading profit is 0 in A and +60 in B. Both pay the same 3-point fee, giving **−3 in A and +57 in B**. Expected points forgone remain **0.00** in the review and replay.

**Pending manual checks.** Mobile sizes were emulated on one computer. Open the public invitation on a second physical device without signing in. Check native sharing and listening comfort. Actual screen-reader validation and volunteer playtesting remain pending.

The [asset manifest](design/README.md#asset-manifest) documents the project drawings, generated illustrations, original Sound exports and locally hosted fonts. Preserve all three SIL OFL notices under web/public/fonts and the [bundled software notices](../web/public/THIRD-PARTY-NOTICES.txt). Generated media has no separate open-source license attached. This provenance review does not grant a blanket redistribution license for the repository.

## Recovery

The privacy-updated rollback checkpoint is `d7798f2c9e6c800030132db8490f32180394e051`. It contains the same web tree as t19-rc1 (f47b2fb), which remains available for the previous landing page. To recover locally, create a separate detached worktree with `git worktree add --detach ../clue-recovery d7798f2c9e6c800030132db8490f32180394e051` and repeat the checks there. The T01 baseline predates the game. For recovery, identify the verified deployment by its exact source commit in Vercel and confirm its domain and build before promotion. After explicit approval, promote that deployment or prepare a reviewed revert on a branch. Never rewrite shared history.
