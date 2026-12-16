# Governance

This repository is governed to the AIDLC rubric in
[CodeStrata/aidlc-assessment](https://github.com/CodeStrata/aidlc-assessment). What enforces each area:

| Area | Where |
|---|---|
| Agent configuration and least privilege | `CLAUDE.md`, `AGENTS.md`, `.claude/settings.json` (no high-risk tool pre-approved), `.claude/agents/` (explicit tool lists and owners), `.github/CODEOWNERS` |
| Guardrails and policy-as-code | `policy/` (Rego, run by conftest and `opa test` in CI), `.claude/hooks/guard-*.sh` (blocking PreToolUse hooks), bypass mode disabled, Semgrep in CI |
| Specifications and intent | `specs/game-rules.md`, `schemas/game-state.schema.json`, `docs/adr/` |
| Verification pipeline | `.github/workflows/ci.yml` on every pull request; the `test` and `policy` checks are required by the `main` ruleset |
| Human gates and review | `main` ruleset: pull request, 1 approval, code owner review, no force-push or deletion |
| Audit and provenance | Signed commits required; `Co-Authored-By` trailers on AI-assisted commits; `.claude/hooks/audit-log.sh` and OpenTelemetry tool events |
| Dev environment and sandboxing | `.devcontainer/`, Claude Code sandbox enabled |

## Risk records
- `risk-register.md`: the AI risks of building this repository with agents, rated for likelihood and
  impact, with the response and residual risk for each.
- Feedback and bug reports go through `.github/ISSUE_TEMPLATE/`; vulnerabilities and agent-caused
  incidents through `SECURITY.md`.
- Dependabot (`.github/dependabot.yml`) and a weekly CI run keep checking for new risks when the code
  hasn't changed.

## Repository settings (not in files)
The `main` ruleset, set in Settings → Rules:
- Require a pull request: 1 approval, review from code owners, dismiss stale approvals, require
  conversation resolution.
- Require status checks: `test`, `policy`.
- Require signed commits. Block force pushes and deletion.
- Secret scanning and push protection on.

## Machine settings
`managed-settings.json` here is the recommended managed policy for every developer machine that
works on this repository. A URL scan can't see it; a run with `--home ~ --managed <dir>` can.

## Readout answers
`answers.yaml` holds the questionnaire answers for the NIST AI RMF subcategories the scan can't
evidence from files. Pass it with `--answers docs/governance/answers.yaml`.
