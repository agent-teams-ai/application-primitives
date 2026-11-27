# Consumer usage and authoring guide

Status: proposed, implementation handoff. The examples below illustrate
minimal caller-facing APIs from the [package contracts](package-contracts.md).
They are TypeScript sketches, not executable examples, published exports or
frozen interfaces. Product-local variables and functions are intentionally
named as such. Do not copy them into production without the selected contract
and real compile/qualification evidence. The [plan](../plans/implementation-plan.md)
owns priority, scope and estimates.

## 1. Consumer experience and minimal public API

A normal consumer imports only the selected package root, supplies data and
calls one operation. No AppPrimitives instance, global initializer, required
GM container, telemetry backend or organization authentication. Default
values, where safe, are documented by the package; authority, scope, issuer,
version and policy are never inferred from global state. Prefer immutable
value inputs, ordinary functions and narrow tagged results. Use Promise
only for actual async work (crypto/protocol); don't make pure comparison async.

| Package | Candidate ordinary exports | Runtime dependencies | Who supplies policy |
| --- | --- | --- | --- |
| Behavior Revisions | compareRevisionSets and its data/outcome types | No required external runtime package | Comparison spec, scope and opaque references: consumer |
| Portable Data | createBundle, verifyBundle and bundle/outcome types | Selected maintained digest API, no new crypto library if native works | Format ownership, authorized intent and import: consumer |
| Rollout Selection | selectRollout and assignment/outcome types, if C is needed | Selected hash API or standard provider; no A/B/D | Scope, policy revision, weights, eligibility: consumer |
| Workload Identity | verifyWorkloadCredential and trust/evidence/outcome types | Selected maintained JOSE adapter dependency | Trusted issuer, keyset, time and actual receiver grants: consumer |

For the proposed first slices, prefer the following small outcome surfaces.
Field names and reason code examples are candidates, not another shared
protocol or exhaustive enum. The actual package owns them.

| Call | Successful or ordinary result | Expected non-success |
| --- | --- | --- |
| A compare | kind=compared; complete; ordered changes containing key and status | kind=refused; invalid-input, scope/contract-mismatch |
| B create/verify | kind=created or verified; bundle with normalized manifest and byte copies | kind=refused; limit, unsupported-envelope, payload-mismatch |
| C select | kind=selected; candidateId, policyRevision, algorithmRevision; or kind=hold with valid policy/algorithm evidence | kind=refused; invalid-policy or unavailable digest, no hidden fallback |
| D verify | kind=verified; minimal scoped evidence and proof validity | kind=refused for invalid credential; kind=unavailable for unavailable trust evidence |

A's complete flag describes observation coverage, not compatibility.
Known changes and unknown evidence may coexist. An empty changes
array alone is not evidence of completion; use the tagged outcome
and coverage defined in the package contract. B's envelope is not
an import receipt. C's hold is an ordinary policy outcome, not an
exception. D's unavailable/refused distinction is diagnostic and never
permits an effect. Keep outcome handling explicit at the product boundary.

No common base interfaces, generic Result SDK, shared error classes, or
required cross-package contracts. Keep diagnostics actionable and bounded:
an expected refusal has a stable reason owned by the feature and field/key
location only when safe. Invalid deployment settings fail explicitly.
Do not attach secrets, full claims, raw prompts or full payload bytes to
errors. Do not accept extra fields silently when the selected contract is
closed. Unexpected failures propagate or map to a documented failure at
the real boundary; never become success. Exact names are reviewed before
freeze and documented in the package README. Examples follow the proposed
outcome tags below; no need to add unrelated methods for symmetry.

## 2. A — compare admitted revision evidence

Caller owns the comparison spec; the package owns normalization, validation
and comparison. Illustrative single-call usage:

```ts
import { compareRevisionSets } from "@agent-teams/behavior-revisions";

// Tuple-key candidate; simplify consistently if D1 selects owner-issued keys.
const key = { authority: "orchestrator", kind: "instructions", subject: "lead" };
const spec = {
  comparisonContract: { id: "run-evidence", revision: "1" },
  scope: "run-fixture-17",
  requiredKeys: [key],
  optionalKeys: [],
};
const before = {
  schemaVersion: 1 as const,
  comparisonContract: spec.comparisonContract,
  scope: spec.scope,
  entries: [{ key, observation: { state: "known" as const, revision: "i2" } }],
};
const after = {
  ...before,
  entries: [{ key, observation: { state: "known" as const, revision: "i3" } }],
};
const result = compareRevisionSets(spec, before, after);
if (result.kind === "compared") {
  // complete: true; exactly one change with status "changed"
  // consumer decides whether to replan, not the comparator
}
```

Keep caller-local RunPlan identities, policy snapshots and persistence.
Do not use the package to rewrite prompts, generate IDs for all modules,
or implement a second version repository. No opaque class or snapshot
constructor is necessary for ordinary usage. If the expected observation
is unavailable, supply an explicit unknown entry; never turn omitted
required evidence into a passing comparison. Report known changes even
when other observations are incomplete.

## 3. B — export and verify a bounded logical bundle

The package is not an import service. A product first selects and serializes
its own authorized data. It uses the mechanical envelope only if B1 is
selected after transfer/sync coordination.

```ts
import { createBundle, verifyBundle } from "@agent-teams/portable-data";

const exported = await createBundle({
  exportId: "export-fixture-42",
  owner: "project-management",
  format: { id: "project-export", revision: "1" },
  payloads: [
    { id: "project-record", schema: "project/v1", bytes: projectBytes },
  ],
});
if (exported.kind === "created") {
  // The trusted caller owns exported.bundle and its byte copies.
  // The owner chooses any selected encoding/transport.
}

// On the receiving side, after decoding bounded input:
const verified = await verifyBundle(receivedBundle); // decoded owner input
if (verified.kind === "verified") {
  // trusted receiver validates the verified manifest against authorized intent,
  // checks fresh grants and deletion policy, then commits using its own
  // import receipt and the exact verified byte copies.
  await projectImportOwner.commitVerifiedBundle(verified.bundle);
}
```

The example does not make createBundle authorize export or verifyBundle
authorize import. The owner commit operation must itself check authorization,
scope, migration and receipt semantics at its actual effect boundary.
Unknown commit outcomes reconcile the original import attempt. Retain
the exact verified copies; no second read from mutable input. Ordinary
trusted caller code must not modify them before committing. A hostile
boundary or streaming import requires separately qualified custody. Do not
introduce a filesystem/zip adapter to satisfy the in-memory profile.

## 4. C — select an eligible rollout candidate

First try existing configuration/OpenFeature. Only if the selected provider
cannot supply the common stable assignment guarantee:

```ts
import { selectRollout } from "@agent-teams/rollout-selection";

const policy = {
  schemaVersion: 1 as const,
  revision: "preview-policy-7",
  scope: "project-fixture",
  namespace: "preview",
  candidates: [
    { id: "baseline", weight: 5000 },
    { id: "candidate", weight: 5000 },
  ],
};
const selected = await selectRollout(policy, {
  key: "target-1",
  eligibleCandidateIds: ["baseline", "candidate"],
});
if (selected.kind === "selected") {
  // Under the candidate algorithm: "candidate".
  // This is assignment evidence, not a permission or deployment receipt.
  await rolloutOwner.requestAuthorizedActivation(selected);
}
```

If the chosen candidate is ineligible the result is hold, not a hidden
fallback. Caller-supplied policy/eligibility are trusted owner inputs, not
untrusted request claims. Persist assignment only when a product requires
stickiness across policy changes. The deployment owner decides stop,
rollback and migration and checks current grants; LMU performs a qualified
replacement if appropriate. C never imports A, LMU or Task Verification.

## 5. D — verify one workload credential profile

A receiver chooses its issuer and trusted key material at its existing
configuration boundary. Use a real maintained JOSE implementation.
No public token issuer, refresh client, remote discovery or account service
is part of D1.

```ts
import { verifyWorkloadCredential } from "@agent-teams/workload-identity";

const result = await verifyWorkloadCredential(
  rawToken,
  trustedWorkloadProfile, // receiver-owned issuer/audience/keyset/purpose
  receiverClock.nowEpochSeconds(), // trusted receiver time, not a request field
);
if (result.kind === "verified") {
  await receiverOwner.authorizeAndPerform(result.evidence, requestedEffect);
} else {
  // "refused" or "unavailable": no effect; map bounded reason at the edge
}
```

The selected profile defines trusted time range, claims, algorithm and
key overlap. A verified result is an observation at its verifiedAt;
the receiver checks fresh time against exclusive usableUntil and
current trust and grants at effect admission. A delayed async return
cannot renew evidence or authorize an expired token. No raw token in logging or diagnostics.
Human-account binding, provider sessions, local-only execution and product
membership remain their existing owners. If no matching receiver profile
exists, use the existing narrow owner adapter instead of D.

## 6. Real composition with Get Modular

Do not make a pure function a separately managed module. For A and B the
ordinary fixed import is usually sufficient. A product already using GM
can call the library from its owning application/use case or adapter,
depending on the package's architectural role and its own import policy.

Where a consumer actually chooses between implementations, expose a
consumer-owned semantic port and make the choice at the existing
composition root. The following is an illustrative owner adapter, not
a new shared GM package:

```ts
// consumer feature/application port (owner-local)
type CandidateSelection = (input: OwnerSelectionInput) => Promise<OwnerSelection>;
```

```ts
// consumer feature/adapters: chosen implementation, not a second resolver
import { selectRollout } from "@agent-teams/rollout-selection";

const selectCandidate: CandidateSelection = async (input) =>
  toOwnerOutcome(await selectRollout(input.policy, input.target));
```

At the actual consumer composition seam, define the capability descriptor
and use the selected public Get Modular declaration, implementation and
group APIs to bind the adapter (or a genuinely different standard provider).
The exact owner contract, types and declaration syntax come from the
consumer's pinned CMS and package cohort. The
[Identity account module](https://github.com/agent-teams-ai/identity/blob/dc70e20e553d4a604bdf43ca7a90972504f2f91a/packages/identity/src/features/account/composition/account.module.ts)
shows the real pattern; do not clone its server/database dependencies.
Test alternate binding and missing/wrong binding only where this is a real
selection seam. No new package wrapping every primitive in GM registration.

Composition of multiple independent capabilities is owned by the product:

```text
product rollout policy -> C assignment -> product current authority check
  -> product update intent -> qualified EF/LMU host operation (if selected)
  -> product records actual behavior references -> A comparison (if useful)

B data envelope and D receiver verification may be used independently.
```

These are product call relations, not package dependencies or an
implementation obligation for all products. C does not call A or LMU.
No new orchestrator in this workspace.

## 7. Adding a selected package and using unpublished bytes

Use the actual [bootstrap](../../BOOTSTRAP.md) and public Foundation library
recipe; keep a private root and only real package folders. Typical authoring
flow (commands illustrate the intended pnpm route; exact scripts are created
and verified at bootstrap, not currently available):

```sh
# Producer, from an exact reviewed source revision:
pnpm install --frozen-lockfile --ignore-scripts
pnpm check
pnpm --filter @agent-teams/behavior-revisions pack --pack-destination "$ARTIFACT_DIR"

# Disposable consumer, with the selected verified local .tgz:
pnpm add --ignore-scripts "$PACKAGE_TARBALL"
```

The producer check/build and pack must yield real dist JS/declarations and
the intended manifest; confirm the archive contains only admitted files.
For an initial private package, use the existing authorized repository
read/CI artifact route, not public npm or a new registry. Pin source
and digest; stage only the selected artifact and genuine transitive
unpublished dependencies. Do not expose private retrieval credentials
to candidate build/install scripts. Qualify in an isolated consumer
without source checkout aliases and retain the artifact identity.
Record digest, version, source/toolchain/lock and complete transitive
artifacts. Consumer executes its real check and actual public import, not
checkout source aliases. For repeatable TEST CI, stage the same verified
relative archive inputs in an isolated work directory and lock the installed
closure; the exact current consumer script/manifest changes remain in TEST
scope until its production admission. Do not commit absolute developer
paths or floating Git branches. Use stable public names after publication;
the application code's import does not change when switching sources.

A new package requires a meaningful capability, its feature-owned source
and tests, actual compiler coverage, FMS profile facts, declared dependency
edges, a short README, exact artifact qualification and an owner decision
for any new public contract. It reuses the existing root policy and native
gate. Add no service, infra, test harness or SDK without a concrete selected
boundary. For each public operation, provide a minimal example, typed error
semantics, supported environment/limits and a negative case. If the simplest
example needs an entire framework, revisit the API before release.

See [dependency and delivery architecture](dependencies-and-delivery.md)
for the authoritative workspace and evidence rules.
