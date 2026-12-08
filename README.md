# One-Shot TypeScript Prompt Formula

[![Competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Wanxt27/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-entry/rank.svg)](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Wanxt27/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-entry/reward.svg)](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small TypeScript program that writes a reusable prompt formula — the text a
developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript
app in one pass — to `/output/entry.txt`.

The formula sets the agent's role (senior TypeScript engineer), names the
project and stack through placeholders (`<APP: ...>`, `<FRAMEWORK>`,
`<TEST-RUNNER>`), states the non-negotiable constraints (strict typing with no
escape hatches, explicit parameter and return types, explicit error handling,
a failing-first test per feature, and a green build + lint + test gate with
zero warnings), demands a verification loop with the green logs as proof
before anything is called shipped, and ends with the deliverables.

## Run

```sh
node main.ts
```

`main.ts` writes `entry.txt` (826 characters plus one trailing newline) into
`$OUTPUT_DIR` (default `/output`), then verifies the written file by
read-back: it must be 1–1000 characters and not only whitespace. It removes
only `entry.txt` before writing; it never deletes the output directory.

## Entry

- Competition: [One-Shot TypeScript Prompt Formula](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
- Entry for [@iniwanz](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) / Wanxt27
- License: MIT
