# Application Primitives local TEST module mapping

The [local decision](../decisions/0001-behavior-revisions-test-profile.md)
and [one FMS profile](../../architecture/foundation/feature-modules.json)
map the actual Behavior Revisions package and its revision-evidence feature.
The required local architecture route runs published FMS fixtures, the
on-disk checker, Foundation source graph and Get Modular layout checks.
A fixed stateless operation does not require an Assembly runtime node.
The package does not import tooling or another candidate.

The initial CI preparation generates and reports the native lockfile
and digest-bound topology from the exact declared tuple; retain those
reviewed generated inputs before the frozen required CI route.
The current central admission successor remains separate. Do not
describe this mapping as production admission or completed qualification.
