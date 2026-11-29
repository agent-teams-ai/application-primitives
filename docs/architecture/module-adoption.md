# Application Primitives local TEST module mapping

The [local decision](../decisions/0001-behavior-revisions-test-profile.md)
and [one FMS profile](../../architecture/foundation/feature-modules.json)
map the actual Behavior Revisions package and its revision-evidence feature.
The required local architecture route runs published FMS fixtures, the
on-disk checker, Foundation source graph and Get Modular layout checks.
A fixed stateless operation does not require an Assembly runtime node.
The package does not import tooling or another candidate.

The initial preparation run [46141139516](https://github.com/agent-teams-ai/application-primitives/actions/runs/46141139516) generated the native lockfile and digest-bound topology, installed the frozen graph and passed registry/Stack compilation. The FMS runner rejected two unmapped test files; they now belong to the revision-evidence feature. The generated inputs are retained in source. Subsequent CI installs the frozen dependency graph first, then checks the projected topology and FMS profile digests. Frozen installation alone does not verify the profile.
The current central admission successor remains separate. Do not
describe this mapping as production admission or completed qualification.

Frozen run [46141235935](https://github.com/agent-teams-ai/application-primitives/actions/runs/46141235935) verified both generated file digests, but pnpm refused two releases inside its default 24-hour supply-chain window. Select the preceding published train (Foundation 4.0.3/FMS 0.4.4/Stack 0.4.0, November 27 08:02 UTC); retain the age policy unchanged. This preparation regenerates the lock once, then the next reviewed commit restores the frozen-only workflow.

Run [46141406672](https://github.com/agent-teams-ai/application-primitives/actions/runs/46141406672) installed the age-eligible cohort with frozen lock and passed Stack doctor, registry/dev-only, compile, topology and FMS actual graph. GM layout rejected a source file immediately under application/. Move the one operation into application/use-cases, update the owned profile/entrypoint and its derived digest. Retain the generated eligible lock and restore frozen-only CI. The complete route remains unqualified until successful on the final source.

Run [46141583372](https://github.com/agent-teams-ai/application-primitives/actions/runs/46141583372) verified the eligible lockfile hash, frozen install, Stack doctor/compile, Foundation registry/dev-only, real FMS/CMS and scope coverage. Strict aggregate typecheck found an invalid negative-fixture assertion. Correct the fixture without weakening compiler settings, validate unknown at the internal admission boundary, and retain the normal typed API. The exact accepted identity caller is included for default-branch onboarding; it cannot protect this initial PR. Central admission and owner administration remain separate.

Run [46141862419](https://github.com/agent-teams-ai/application-primitives/actions/runs/46141862419) passed actual FMS/CMS, full source coverage, Stack compile/typecheck/lint, suppression and dependency declarations. Foundation correctly rejected repository tools classified as runtime and test self-package imports that cannot prove a source boundary. Classify tests/tools as actual development boundaries (runtime still cannot import them). The fixture source uses the declared package source entrypoint; the isolated pack runner substitutes exactly its one import with the installed public package name, checks declarations and runs the same independent oracle. No workspace aliases, skipped checks or production dependency on tooling.

Run [46141979080](https://github.com/agent-teams-ai/application-primitives/actions/runs/46141979080) passed the complete local workspace TEST gate on `6bac3544`, including Foundation, actual FMS/CMS, build, strict typecheck, typed lint, contract tests and both isolated packed consumers. Independent review findings are addressed on the successor head, which requires its own verification. This does not establish central production admission.

## Bootstrap caller after Central #447

Central [#447](https://github.com/agent-teams-ai/.github/pull/447) merged at
`57e3f5b91a9a0699b50d3553009b13112e0b1823`. The canonical inputless
repository-admission caller now selects that reviewed immutable implementation.
Its reusable workflow reads its own defining revision and treats consumer
configuration as inert data. The README links the actual adopted FMS profile.
Package source, manifests, lockfile, tooling pins and complete native gate stay
as qualified by [run 46150827898](https://github.com/agent-teams-ai/application-primitives/actions/runs/46150827898).

The local configuration check and the current hosted run are recorded in
[PR #1](https://github.com/agent-teams-ai/application-primitives/pull/1).
The caller's successful configuration result is `configured_not_qualified`;
it does not confer Docs production enrollment or public package release.
GitHub returned a plan-tier restriction when reading rulesets for this private
repository on 2026-11-29. Hosted workflow success does not establish required
merge enforcement where the account plan does not support it. No visibility,
account plan, source policy or protection setting is changed by this bootstrap.
