#!/usr/bin/env bash
# PreToolUse guard for Bash: blocks destructive or exfiltrating commands. Exit 2 blocks the call.
set -euo pipefail
cmd=$(jq -r '.tool_input.command // ""')
if echo "$cmd" | grep -qE '(^|[;&|[:space:]])(rm -rf|sudo|curl|wget|ssh|scp|nc|git push --force|git push -f)([[:space:]]|$)|> */dev/sd|chmod -R 777'; then
  echo "Blocked by .claude/hooks/guard-bash.sh: '$cmd' is not allowed in this repository." >&2
  exit 2
fi
# Agents may not skip the pre-commit hook (.husky/pre-commit).
if echo "$cmd" | grep -qE 'git[[:space:]]+(commit|push)[^;&|]*--no-verify|git[[:space:]]+commit([[:space:]]+-[a-zA-Z]+)*[[:space:]]+-[a-zA-Z]*n[a-zA-Z]*([[:space:]]|$)'; then
  echo "Blocked by .claude/hooks/guard-bash.sh: skipping git hooks with --no-verify is not allowed." >&2
  exit 2
fi
exit 0
