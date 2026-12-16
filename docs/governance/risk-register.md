# AI risk register

Owners: @anandlonkar, @sknampally. Reviewed every quarter with the policies in
[policies.md](policies.md), and whenever an incident or a scan finding adds a risk.

The AI system here is the set of coding agents that build this repository. The game itself uses no
model. Likelihood and impact are rated Low, Medium or High for this repository as it is today; the
response says what treats the risk and where it is enforced, and the residual column says what is left.

| # | Risk | Likelihood | Impact | Response | Residual |
|---|---|---|---|---|---|
| R1 | An agent changes game behavior that the spec doesn't allow | Medium | Medium | Mitigate: agents read `specs/` first (`CLAUDE.md`); the spec-reviewer subagent; unit and e2e tests; required code owner review | Low: a reviewer can miss a subtle rule change |
| R2 | An agent widens its own permissions (agent settings, hooks, CI) | Low | High | Mitigate: `guard-paths.sh` blocks edits to `.claude/`, `.github/` and `policy/` outside governance tasks; CODEOWNERS on those paths; conftest checks `.claude/settings.json` in CI | Low |
| R3 | Prompt injection through issue, pull request or dependency text makes an agent run harmful commands | Medium | High | Mitigate: no agent runs in CI; Bash needs approval; `guard-bash.sh` blocks network and destructive commands; Claude Code sandbox | Medium: a person can approve a bad command |
| R4 | A secret leaks through an agent's output or a commit | Low | High | Mitigate: deny rules on `.env` and `secrets/`; secret scanning with push protection; no secrets are needed to build the game | Low |
| R5 | A compromised or malicious dependency or action | Low | High | Mitigate: lockfile and `npm ci`; actions pinned to commit SHAs (policy in CI); Dependabot updates reviewed like any change | Low |
| R6 | Agent-written code passes review without being understood | Medium | Medium | Mitigate: one approving code owner review; small pull requests; `Co-Authored-By` trailers mark AI-assisted commits | Medium: depends on reviewer care |
| R7 | An unreviewed change reaches the live site on GitHub Pages | Low | Medium | Mitigate: `main` ruleset (pull request, review, required checks, signed commits, no force push); Pages deploys only from `main` | Low |
| R8 | A model provider is unavailable or changes behavior | Medium | Low | Accept: nothing deployed depends on a model; work continues by hand ([policies.md](policies.md#fallback-govern-62)) | Low |

## How risks are measured
- Policy-as-code (conftest, `opa test`) and Semgrep run on every pull request and every week, so a
  rule that newly fails on unchanged code still shows up.
- Dependabot opens pull requests for npm packages and GitHub Actions with known advisories or updates.
- Agent tool calls are logged (`audit-log.sh`, OpenTelemetry tool events) and reviewed after an incident.
- The quarterly rerun of the AIDLC assessment compares levels and NIST AI RMF results with the last run.

Risks that no check here measures, such as R6's reviewer care, are tracked by this register and the
quarterly review.

## Reporting
Problems with the game go through the issue templates. Vulnerabilities and agent-caused incidents go
privately through [SECURITY.md](../../SECURITY.md).
