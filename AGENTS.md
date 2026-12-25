# Codex project instructions

Build The Price of a Clue, an untimed, mobile-first game about buying evidence, aimed at students. Explain decisions in plain English.

## Workflow

- Read PROGRESS.md and the requested ID in TASKS.md, then SPEC.md and the relevant part of docs/OPERATIONS.md. Check the working folder and Git status first. Preserve existing edits. Work only on the requested task unless the user explicitly requests a sequence. No other chat should edit the same files concurrently.
- Implement, test, correct and rerun. Do independent work if a dependency is blocked. Never claim an unperformed test. Update the current line and matching row in PROGRESS.md. Record technical checks separately from human checks. Give the changed files, exact checks and results, a local URL when available, one manual test and one idea the user should learn. Stop after the requested task.
- T01 creates a local baseline when safe. After that, checkpoint only reviewed files on request. Never change global Git identity, overwrite user work or upload source, publish, make purchases or change repository visibility without authorization. Keep credentials and personal observations out of version control.

## Engineering

- Keep production code inside web/. Use React, TypeScript, Vite, Tailwind, npm and Vitest. Optional charting comes in T21. Keep the engine, public state, presentation and URL handling separate. Deploy a static client with no API key or Python service. Use no live trading, real money, accounts, AI tutor, analytics, 3D or public leaderboard.
- Reference Python and the independent seeded world examples are test oracles. Do not adjust them to make a mismatch pass. Do not import reference JSON into production or grade based on hidden outcomes. Use a regression test for each confirmed bug. Never hardcode outcomes by seed.
- Root setup and test commands are in docs/OPERATIONS.md. No install is required for T01 if Node, Python, Git and npm are available. The browser app is built only from T02 onward.
