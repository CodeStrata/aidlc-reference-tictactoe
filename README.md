# AIDLC reference: tic-tac-toe

A browser game of tic-tac-toe, built by coding agents behind enforced gates. The game is deliberately
small. What this repository shows is the governance around it: it is the reference for what a
well-governed AI-driven development lifecycle looks like when scanned by
[aidlc-assess](https://github.com/CodeStrata/aidlc-assessment).

Target rating: **AI-DLC** stage, **Level 3** in all seven areas (the most a configuration scan can
show), and every NIST AI RMF subcategory the scan evidences **Met**. See
[docs/governance](docs/governance/README.md) for what enforces each area.

## Play
`npm ci && npm run dev`, or the deployed version on GitHub Pages.

## Develop
- Rules: [specs/game-rules.md](specs/game-rules.md); state: [schemas/game-state.schema.json](schemas/game-state.schema.json).
- `npm run check` runs lint, types and unit tests; `npm run test:e2e` runs the browser test.
- `npm install` sets up a pre-commit hook (husky) that runs `npm run check` before each commit.
- Open a pull request. CI runs tests and policy checks, and a code owner reviews.
