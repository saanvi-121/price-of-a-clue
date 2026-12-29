# The Price of a Clue · T20 release candidate

Local **t20-rc1** combines the approved t19-rc2 application with the license, scope notice, README, gallery and release records. Resolve its exact commit with `git rev-parse t20-rc1`. No public release or production deployment exists. The frozen application tree is `b41509c6285f09bcef6be83779f3a5c744a2b9da` (verify with `git rev-parse t19-rc2:web`).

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

## T20 publication hold

The [public destination](https://github.com/saanvi-121/price-of-a-clue) advertised only the independent license root on main. Its single file is the MIT license. The commit metadata contains a personal email. The license text contains the copyright holder’s name, without an email. No production URL or deployed commit exists for the game.

The owner approved the [MIT scope and exclusions](../LICENSE-SCOPE.md). The original license file is byte-identical. Local root `4807d551cde336d6a515e99e888ada58b67072d3` preserves the original author name, message, tree and both timestamps. GitHub committed and signed the original. The local recreation uses the owner's noreply identity for author and committer and carries no GitHub signature. Both source histories and pending documentation were backed up privately before integration.

The proposed replacement of main is a non-fast-forward update. The signed public root must stay outside the published ancestry. Updating a ref cannot recall prior clones or guarantee removal from caches. Neither the original root nor any backup refs should be uploaded.

## Publication review

1. Obtain separate approval for the exact t20-rc1 commit and remote update. Recheck every advertised ref, open pull request and rule. Stop if anything has changed. Limit the replacement to main with an explicit lease on the exact original SHA in the private backup. Leave local tags local unless separately approved.
2. Verify remote main matches the approved SHA, then obtain deployment approval. Keep private notes and raw audio outside version control.
3. After authorization, import the reviewed branch into Vercel with root **web**, framework **Vite**, Node **26.x**, install **npm ci**, build **npm run build**, output **dist**. Leave environment variables empty. Review access protection before importing, since import can start a deployment. A hosted build may need package registry access.
4. Reserve public-domain checks for T20. A loopback invitation only works on the serving computer. Browser history and preferences do not migrate between origins. Physical-device, actual screen-reader, listening comfort, native share-sheet and human playtests remain pending.

The [asset manifest](design/README.md#asset-manifest) documents the project drawings, generated illustrations, original Sound exports and locally hosted fonts. Preserve all three SIL OFL notices under web/public/fonts and the [bundled software notices](../web/public/THIRD-PARTY-NOTICES.txt). Generated media has no separate open-source license attached. This provenance review does not grant a blanket redistribution license for the repository.

## Recovery

The privacy-updated rollback checkpoint is `d7798f2c9e6c800030132db8490f32180394e051`. It contains the same web tree as t19-rc1 (f47b2fb), which remains available for the previous landing page. To recover locally, create a separate detached worktree with `git worktree add --detach ../clue-recovery d7798f2c9e6c800030132db8490f32180394e051` and repeat the checks there. The T01 baseline predates the game. There is no previous live deployment to restore. For subsequent releases, retain the last verified deployment ID. After explicit approval, promote that deployment or prepare a reviewed revert on a branch. Never rewrite shared history.
