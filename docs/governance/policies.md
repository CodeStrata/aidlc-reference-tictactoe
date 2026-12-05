# AI development policies

Owners: @anandlonkar, @sknampally. Reviewed every quarter, when the scan is rerun (next: 2027-03).

## Laws and obligations (GOVERN 1.1)
The game collects no data and has no accounts, so privacy law does not apply. Obligations are the
MIT license, the licenses of dependencies (checked in review), and the terms of the AI providers used
to build it.

## Review (GOVERN 1.5)
Every quarter the owner reruns `aidlc-assess` against this repository, compares the result to the
last one, and opens an issue for any drop.

## Training (GOVERN 2.2)
Contributors read `CLAUDE.md` and this file before their first pull request. There is no formal
course; for a two-person project this is partial by design.

## Third-party agent components (GOVERN 6.1)
No MCP servers, plugins or third-party skills are used. Adding one needs a pull request that names it,
says what it can do, pins its version, and gets code owner approval; it is then allowlisted in managed
settings.

## Fallback (GOVERN 6.2)
The game has no runtime dependency on any model. If a model provider is unavailable or compromised,
development continues by hand; nothing deployed changes.

## Incidents (GOVERN 4.3, MANAGE 2.3, MANAGE 4.3)
See [SECURITY.md](../../SECURITY.md). An agent-caused incident (for example, a leaked token or an
unreviewed change) is reported privately, contained within 24 hours (revoke tokens, revert the
change), and written up as a GitHub security advisory that names what happened and who was affected.
