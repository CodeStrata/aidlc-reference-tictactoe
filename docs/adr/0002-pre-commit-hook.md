# ADR 0002: Pre-commit hook runs the same checks as CI

Status: accepted (2026-12-06)

## Context
CI runs lint, type checks and unit tests on every pull request, and merges require it to pass. Agents
and people only find out about a failure after pushing. The AIDLC assessment also expects checks to
run before code leaves the developer's machine.

## Decision
- Use husky (dev dependency) to install a Git pre-commit hook on `npm install`.
- `.husky/pre-commit` runs `npm run check`, the same command CI runs, so there is one definition of
  "passes".
- Agent instructions forbid `--no-verify`, and `.claude/hooks/guard-bash.sh` blocks it for Claude Code.

## Consequences
Failures show up at commit time, before a push. A person can still bypass a local hook, so CI's
required status checks stay the enforced gate; the hook is a fast early check, not a control.
