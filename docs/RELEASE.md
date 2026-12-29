# The Price of a Clue · T19 release candidate

Local candidate **t19-rc2** on `main`. Resolve the exact commit with `git rev-parse t19-rc2`. No public release or production deployment exists. The frozen application tree is `b41509c6285f09bcef6be83779f3a5c744a2b9da` (verify with `git rev-parse t19-rc2:web`).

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

## Evidence

Five Python groups and all 763 tests passed, with clean lint and build. In the local production preview, four chapters, practice separation, purchases, settlement, decision explanations, same-round replay and selectable sharing fallbacks passed. In RC1, a seed 26 invitation reproduced the same history, first clue and expanded results in two fresh Chrome profiles. RC2 confirmed the same score. After buying once and choosing A, net was −3 versus +57 in B, both with 3 points in fees and 0.00 expected points forgone for A. A realized loss can follow a sound decision.

## Publication review

1. Review `git log --format=fuller`, `git diff --stat 67cc9d6..t19-rc2` and these notes locally. Commit metadata contains the configured author name and email. Decide whether that identity may be shared before uploading any history.
2. Confirm the intended repository owner, name, visibility and branch. Authorize the exact destination and candidate separately from deployment. No remote is configured. Keep private notes and raw audio sources outside version control.
3. After authorization, import the reviewed branch into Vercel with root **web**, framework **Vite**, Node **26.x**, install **npm ci**, build **npm run build**, output **dist**. Leave environment variables empty. Review access protection before importing, since import can start a deployment. A hosted build may need package registry access.
4. Reserve public-domain checks for T20. A loopback invitation only works on the serving computer. Browser history and preferences do not migrate between origins. Physical-device, actual screen-reader, listening comfort, native share-sheet and human playtests remain pending.

The [asset manifest](design/README.md#asset-manifest) documents the project drawings, generated illustrations, original Sound exports and locally hosted fonts. Preserve all three SIL OFL notices under web/public/fonts and the [bundled software notices](../web/public/THIRD-PARTY-NOTICES.txt). Generated media has no separate open-source license attached. This provenance review does not grant a blanket redistribution license for the repository.

## Recovery

The original rollback checkpoint is `719319fbef4a3154a8abe07d4cf47182e7200dbc`. It contains the same web tree as t19-rc1 (8e66c7d), which remains available for the previous landing page. To recover locally, create a separate detached worktree with `git worktree add --detach ../clue-recovery 719319fbef4a3154a8abe07d4cf47182e7200dbc` and repeat the checks there. The T01 baseline predates the game. There is no previous live deployment to restore. For subsequent releases, retain the last verified deployment ID. After explicit approval, promote that deployment or prepare a reviewed revert on a branch. Never rewrite shared history.
