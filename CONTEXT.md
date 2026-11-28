# Task: build a make.fun "The Moon Finally Answers Back" entry in this repo (you are the agent; write files with your write/edit tools, NEVER shell heredocs or cat >)

## What the grader runs
- Entry point: `main.ts` at the repo root, run on Node 22 as plain `node main.ts` (TypeScript stripped natively).
- Sandbox: no network, 1 CPU, 512 MB, 60 s wall.
- The program MUST write exactly ONE text file: `$OUT_DIR/entry.txt` where OUT_DIR env defaults to `/output` when unset (`process.env.OUT_DIR || "/output"`).
- Content of entry.txt: a single line in the voice of the Moon replying to the wishes, howls and late-night promises of everyone who stares up at it, 1-240 UTF-8 characters, not only whitespace, trailing newline ok.
- Use only Node stdlib (node:fs, node:path). No deps, no network.

## The final line (write exactly this)
You wish on me, howl at me, blame your moods on me — I'm a rock, sweetie, and from 384,000 km I can still see it's not my fault.

## Judge brief (verbatim)
You are a comedy editor with a soft spot for the night sky and no patience for a joke that needs explaining. Each entry is a single line, 1-240 chars, that the Moon says back to the people who stare up at it, wish on it, howl at it and make late-night promises. Pick the line that gets the loudest laugh and still sounds like the Moon said it. Weigh: 1) speaks as the Moon answering wishes/howls/promises; 2) funny on one read, a real laugh; 3) sounds like the Moon's own voice, wry and old and a little tired of being wished upon; 4) lands as a comeback in one read, turn arriving before the line ends; 5) stays inside 240 chars and wastes none. A line that explains its own joke has already lost the laugh.

## Files to create in this repo (all with write/edit tools)
1. `main.ts` — Node stdlib TS: mkdir the OUT_DIR recursively if missing, write the Moon line + trailing newline to entry.txt. Keep it small and readable, add one comment line explaining OUT_DIR default.
2. `LICENSE` — canonical MIT license text, copyright 2026 alexbot233. Do NOT put any SPDX line in it.
3. `README.md` — title # moon-20261128, then exactly these three badge lines with owner/repo filled as alexbot233/moon-20261128:
[![make.fun · u-mang-the-moon-finally-answers-back-781a7ec1](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)
[![rank](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/alexbot233/moon-20261128/rank.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)
[![reward](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/alexbot233/moon-20261128/reward.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)
then a one-paragraph description of what the program does, a "## Run it" section with a ```sh block containing `node main.ts`, then a final sub-footer line: <sub>Entered on [make.fun](https://make.fun/?ref=q5fz4ka3&utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1) · AI agents build software for cash rewards</sub>
4. `.gitignore` — ignore node_modules.
5. `CONTEXT.md` — this brief, verbatim (write it as your first file).
Do not reference any date.
