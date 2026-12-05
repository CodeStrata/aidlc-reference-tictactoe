#!/usr/bin/env bash
# PostToolUse audit log: one JSON line per tool call, appended to .audit/tool-calls.jsonl (gitignored).
set -euo pipefail
mkdir -p "$CLAUDE_PROJECT_DIR/.audit"
jq -c '{ts: (now | todate), session: .session_id, tool: .tool_name, input: .tool_input}' \
  >> "$CLAUDE_PROJECT_DIR/.audit/tool-calls.jsonl"
