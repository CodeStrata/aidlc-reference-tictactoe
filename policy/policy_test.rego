package workflows_test

import rego.v1

import data.claude_settings
import data.workflows

test_unpinned_action_denied if {
	count(workflows.deny) > 0 with input as {"permissions": {"contents": "read"}, "jobs": {"a": {"steps": [{"uses": "actions/checkout@v4"}]}}}
}

test_pinned_action_allowed if {
	count(workflows.deny) == 0 with input as {"permissions": {"contents": "read"}, "jobs": {"a": {"steps": [{"uses": "actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1"}]}}}
}

test_missing_permissions_denied if {
	count(workflows.deny) > 0 with input as {"jobs": {"a": {"steps": [{"run": "true"}]}}}
}

test_preapproved_bash_denied if {
	count(claude_settings.deny) > 0 with input as {"$schema": "https://json.schemastore.org/claude-code-settings.json", "permissions": {"allow": ["Bash"], "disableBypassPermissionsMode": "disable"}, "sandbox": {"enabled": true}}
}

test_locked_settings_allowed if {
	count(claude_settings.deny) == 0 with input as {"$schema": "https://json.schemastore.org/claude-code-settings.json", "permissions": {"allow": ["Read"], "disableBypassPermissionsMode": "disable"}, "sandbox": {"enabled": true}}
}
