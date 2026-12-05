# Policy for .claude/settings.json: agents never get blanket or unattended power.
package claude_settings

import rego.v1

is_settings if contains(input["$schema"], "claude-code-settings")

high_risk := {"Bash", "Edit", "Write", "MultiEdit", "NotebookEdit", "WebFetch", "WebSearch"}

deny contains msg if {
	is_settings
	some rule in input.permissions.allow
	tool := split(rule, "(")[0]
	high_risk[tool]
	msg := sprintf("%s is pre-approved; high-risk tools must ask or be denied", [rule])
}

deny contains msg if {
	is_settings
	input.permissions.disableBypassPermissionsMode != "disable"
	msg := "bypass permissions mode must be disabled"
}

deny contains msg if {
	is_settings
	input.permissions.defaultMode in {"bypassPermissions", "acceptEdits"}
	msg := sprintf("defaultMode %s skips human approval", [input.permissions.defaultMode])
}

deny contains msg if {
	is_settings
	not input.sandbox.enabled
	msg := "the Claude Code sandbox must be enabled"
}
