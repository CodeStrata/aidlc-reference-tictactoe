# Policy for GitHub Actions workflows. Run with: conftest test --policy policy .github/workflows
package workflows

import rego.v1

# Every third-party action is pinned to a full commit SHA.
deny contains msg if {
	some name, job in input.jobs
	some step in job.steps
	uses := step.uses
	not startswith(uses, "./")
	not regex.match(`@[0-9a-f]{40}$`, uses)
	msg := sprintf("job %s: %s is not pinned to a commit SHA", [name, uses])
}

# Every workflow declares token permissions at the top level.
deny contains msg if {
	input.jobs
	not input.permissions
	msg := "workflow does not declare top-level permissions"
}

# No workflow grants write access to everything.
deny contains msg if {
	input.permissions == "write-all"
	msg := "workflow grants write-all permissions"
}

# pull_request_target runs fork code with secrets; it is not allowed here.
deny contains msg if {
	input.on.pull_request_target
	msg := "pull_request_target is not allowed"
}
