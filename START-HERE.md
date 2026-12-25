# The Price of a Clue | ready for Codex

Unzip once. In Codex select a local project and open this exact folder as the primary folder. Choose This computer, then open a new chat. Use the same personal ChatGPT login as your Plus plan. Your first prompt is below.

> Read AGENTS.md, PROGRESS.md, SPEC.md and T01 in TASKS.md. Run T01 only in this folder. Explain each check simply. Stop before any package install, push or deployment. Tell me the result and my next manual check.

A successful preflight reports 24 states, 486 paths, 7 lab cases, 1,375 fee settings and 23 reproducible example rounds. You have the benchmark and instructions. The web app still needs to be built.

## Next prompt

> Run T02 only. Follow AGENTS.md and TASKS.md. Implement it, test it and update PROGRESS.md. Give me the local URL and tell me exactly what to click. Stop before T03.

Continue using the next ID. Each time you have reviewed the changes and your manual check passes, use this prompt.

> The manual check passed. Record it. Create a local checkpoint for just the reviewed files and give me its commit ID. Do not push.

After an interruption use this.

> Read AGENTS.md, PROGRESS.md and the Git diff. Identify the last verified result, then resume only the unfinished task. Preserve all existing edits. Flag checks that still need me.

If something fails, keep the task open until it is understood. Ask for a minimal reproduction and a regression test. See docs/OPERATIONS.md for setup and release. No remote upload or API keys are needed to start. Do not edit two copies of the starter folder at once.
