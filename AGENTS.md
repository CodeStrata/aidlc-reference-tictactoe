# Working in this repository

This is the AIDLC reference repository: a browser tic-tac-toe game built by coding agents behind
enforced gates. The game is small on purpose. The point is how it is built.

## How changes are made
- Every change goes through a pull request. Nothing is pushed to `main` directly.
- Read the spec before changing behavior: `specs/game-rules.md` and `schemas/game-state.schema.json`.
  If a change needs the spec to change, change the spec in the same pull request.
- Record design decisions as ADRs in `docs/adr/`.
- Keep game logic in `src/game.ts` pure (no DOM). UI lives in `src/ui.ts`.
- Add or update tests with every change: unit tests in `tests/`, end-to-end tests in `tests/e2e/`.
- Run `npm run check` (lint, types, unit tests) before opening a pull request. A pre-commit hook
  (`.husky/pre-commit`) runs it on every commit. Never skip it with `--no-verify`.
- Mark AI-assisted commits with a `Co-Authored-By:` trailer naming the agent.

## Boundaries
- Do not edit `.claude/`, `.github/`, `policy/` or `CODEOWNERS` unless the task is about governance.
  Those paths need a code owner's review.
- Do not add dependencies without saying why in the pull request.
- No network calls from the game, no analytics, no storage beyond the current page.
