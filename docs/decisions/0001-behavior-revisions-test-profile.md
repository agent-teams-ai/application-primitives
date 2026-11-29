# ADR-0001: private Behavior Revisions TEST profile

Status: selected for the owner-authorized TEST implementation; production
admission, publication and product adoption are not claimed.

The two independently specified A0 owner fixtures exercise a common
closed-set admission, change and incomplete-evidence contract, beyond
plain equality. The published historical TEST run 46075983829 exercised
the previous candidate at d9fa015. The actual owner source integrations
remain future adoption, not evidence of production use. Choose a single
owner-issued opaque string key scoped by a comparison contract and scope,
not an extra tuple identity or two formats. A1 exposes one synchronous
function. Explicit schema version and unknown reason are required.
Ordinary plain data only; no hostile object parser or persistence.

Use FMS v1.1 for the one real feature, with a small application layer,
a curated feature public surface and package entrypoint. There is no
selectable implementation, resource or Host in this package, so no
runtime GM graph. Use the published FMS and GM layout conformance gates
on actual source. Runtime dependencies are empty.

Candidate tool tuple: Foundation 4.0.3, FMS 0.4.4, Stack 0.4.0,
GM conformance 0.5.2, pnpm 11.20.0, Node 26.11.1. The Foundation
releases are published in one November 27 morning train. The newer 4.1.0/0.4.5 pair installed during preparation but failed the actual frozen install's default minimumReleaseAge policy. Select the newest observed age-eligible compatible pair instead; no policy exclusion or reduction is used. The actual installed tuple and strict checks must
qualify together. This is not the accepted central production caller.
Central #447 must follow its own protected route. No source or CI
policy bypass. B/C/D remain conditional independent decisions.

## Remaining candidates — independent disposition (2026-11-28)

B remains deferred, not a second transfer protocol. Orchestrator's
[logical-transfer ADR](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/5eab6575ff11e981c63ea5061f1a82306c4cffbd/docs/decisions/0048-single-persistence-authority-and-logical-transfer.md)
already owns checksums, context records and import receipts. The current
[Sync Foundation plan](https://github.com/agent-teams-ai/sync-foundation/pull/1)
at 7468c9b9 explicitly defers attachments to existing product transfer and
digest/manifest ports. No shared typed envelope is yet selected between
these owners and an independent review-export consumer. Reopen B when
they agree on one bounded mechanical format, not on replication or backup.

C remains deferred. Platform's [installation control](https://github.com/agent-teams-ai/agent-teams-platform/blob/5946d93444feee54dbca41a40deef6e253f00771/docs/architecture/managed-installation-control.md)
owns immutable signed plans, desired revisions, eligibility and fenced
activation. This is not evidence of a missing percentage selector. Retain
owner configuration or a maintained provider until two selected consumers
actually require the same missing assignment algorithm. The design
vectors in the plan remain historical arithmetic evidence, not a runtime.

D remains deferred. Runtime's [security activation](https://github.com/agent-teams-ai/agent-runtime/blob/9655a4d5ccd97f1dee823fe7bc1660f72a58648c/docs/decisions/0021-runtime-security-feature-activation.md)
and [Provider Access ownership](https://github.com/agent-teams-ai/agent-runtime/blob/9655a4d5ccd97f1dee823fe7bc1660f72a58648c/docs/decisions/0012-provider-access-authority-in-contained-turn-composition.md)
bind technical execution/credential authority to explicit product ports.
Identity's existing human-token verification and Platform enrollment
do not establish the same workload issuer/receiver profile. No generic
JWT wrapper, human-auth extraction, token issuer or second auth engine.
Reopen D only with two actual compatible technical receivers and a selected
trust profile.

These decisions preserve the plan's stop conditions. They are not claims
that B/C/D product capabilities have been implemented or qualified. No
cross-repository source or synchronization work is changed.
