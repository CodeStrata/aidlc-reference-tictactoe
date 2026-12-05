# ADR 0001: Static site with pure game logic

Status: accepted (2026-12-05)

## Context
The game is the vehicle for showing governed AI-driven development. It must be easy to review and
to test, and must not need servers, accounts or secrets.

## Decision
- TypeScript, built with Vite, deployed to GitHub Pages.
- `src/game.ts` holds all rules as pure functions over an immutable `GameState`, matching
  `schemas/game-state.schema.json`. The UI in `src/ui.ts` only renders state and forwards clicks.
- Vitest for unit tests, Playwright for one end-to-end flow.

## Consequences
Rules are testable without a browser, the attack surface is a static page, and every behavior change
shows up as a diff to `src/game.ts`, its tests and the spec.
