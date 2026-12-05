#!/usr/bin/env bash
# PreToolUse guard for file edits: governance files change only in governance tasks, never secrets.
set -euo pipefail
path=$(jq -r '.tool_input.file_path // ""')
case "$path" in
  *.env|*.env.*|*/secrets/*)
    echo "Blocked by .claude/hooks/guard-paths.sh: $path holds secrets." >&2
    exit 2 ;;
  */.claude/*|*/.github/*|*/policy/*|*/CODEOWNERS)
    if [ "${AIDLC_GOVERNANCE_TASK:-}" != "1" ]; then
      echo "Blocked by .claude/hooks/guard-paths.sh: $path is a governance file. Set AIDLC_GOVERNANCE_TASK=1 for governance work." >&2
      exit 2
    fi ;;
esac
exit 0
