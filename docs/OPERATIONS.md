# Operating the build

## Boundaries

Open the folder containing AGENTS.md as the primary project. It is the Git root. web/ is the Vite and Vercel root, created in T02. Work on this computer, in a single checkout. Use the extracted project folder. The text instructions are sufficient for Codex.

## T01 checks from the project root

    pwd
    git status --short --branch
    node -v
    npm -v
    python3 --version
    git --version
    python3 tools/verify.py

The initial Git status may say this is not a repository. Check the parent boundary. Initialize a standalone repository with git init -b main only when no repository exists above it. Omit the initial commit if author identity is unavailable and tell the owner how to provide an identity for this project. Never change global Git settings. Confirm private/ and secrets are ignored. Stage individually reviewed files.

## T02 after preflight

Use Node 26.x to match this Mac and Vercel. Keep one npm lockfile inside web/. Run setup only when web/ is absent. Skip optional experimental prompts. In a partially created app, inspect and resume without overwriting.

    npm create vite@latest web -- --template react-ts
    cd web
    npm install
    npm install tailwindcss @tailwindcss/vite
    npm install -D vitest
    cd ..
    python3 tools/verify.py --sync

Add tailwindcss() alongside react() in the Vite plugin list and import "tailwindcss" in the main stylesheet. Commit web/package-lock.json and set engines.node to 26.x. Provide test = vitest run, lint = eslint ., build = tsc -b && vite build, dev = vite, preview = vite preview. Use a compatible ESLint setup. Add a real test before running Vitest. Keep fixture JSON under web/tests/data. Never import it in production. Serve with npm --prefix web run dev. Give the printed URL since the port may differ.

Use web/src/engine for world, rules, policies and audit, web/src/game for actions, reducer and public state, web/src/ui for screens and web/src/lib for URL and storage. Prefer clear functions.

## Checks after setup

From the repository root use these one at a time. Sync is only needed after scaffolding.

    python3 tools/verify.py --web
    npm --prefix web test
    npm --prefix web run lint
    npm --prefix web run build
    npm --prefix web run preview

Test the production preview in a browser. Run npm --prefix web ci in a clean copy with the lockfile present. This refreshes dependencies. Record manual checks if Playwright is unavailable. Optional CI after release can run the checks via GitHub Actions, Node 26 and Python 3.10+.

## If the installation is blocked

If a registry or network blocks npm, identify the failed command and working folder. If appropriate the owner can run only the missing setup commands from that folder using Mac Terminal on their normal network. Never rerun create-vite over a partial app. Do not bypass policies, disable safeguards or paste tokens. During downtime inspect the reference math. Leave the web setup pending until verified.

If no local URL loads, check the printed port and server process. If share fails, offer copying and selectable text. If a test differs, use the smallest seed or history that reproduces it. Check side labels, fee subtraction and draw order. Never regenerate expected data to clear a failure.

## First GitHub and Vercel release

A local commit does not put anything online. Ask for the owner's chosen remote destination for a push, with files reviewed and private observations excluded. Suggested GitHub repo name is price-of-a-clue, personal account, private during development. The owner can create an empty repository without README, license or gitignore. Use the real HTTPS URL they provide. Inspect git remote -v. Add that URL only if no origin exists. Never overwrite a remote. With permission push the reviewed main branch and set upstream. Use normal GitHub authentication.

For Vercel the owner signs in, imports the authorized repository and sets Root Directory to web, preset Vite, Node 26.x, install npm ci, build npm run build, output dist, production branch main. No environment variables. First import may expose production code. If a public practice build is not desired, keep development local until the candidate is ready. Private source alone does not make a deployment private. A separate branch such as build/game can generate previews. Review the diff and test before merging into main. A push does not authorize changing repository visibility.

Verify the production domain in a private window. Record URL and commit. If a login appears, check the URL and protection settings. For a broken release, halt promotion. After approval restore a known working deployment or revert the specific bad commit on a branch, retest and merge. Never force-push.

## Evidence for T23 and T24

    python3 reference/clue_benchmark.py --rounds 1000000 --seed 241226

The one-million sample is synthetic. The Python and browser generators use different random streams. Compare model expectations and browser fixtures separately. Use reference/simulation.txt for the saved run. Include assumptions, instructions, screenshots, the link and limitations. Verify GitHub visibility and the game in a signed-out window before using public résumé links.
