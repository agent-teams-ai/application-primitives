# Application Primitives plan self-review

Date: 2026-11-27. Scope: review of the planning-only source at
[3cdb900](https://github.com/agent-teams-ai/application-primitives/tree/3cdb90076102ac8b091df1511864cb8ef724ce13)
and corrections in the subsequent commit. Three focused passes performed
by the author, not three independent reviewers. No production code,
runtime test, CI qualification, package publication, or accepted ADR
is established by this document.

## Pass 1 — ownership, dependencies and scope

- Checked the four candidate owners against the source references in the
  [implementation plan](../plans/implementation-plan.md). GM, EF, LMU,
  Platform, Identity and product authorities are preserved; no common
  domain or runtime package. Separate Task Verification from general
  evaluation; keep synchronization in the delegated workstream.
- The default graph contains zero required candidate-to-candidate edges.
  A plain consumer does not need GM runtime; use our FMS and actual CMS
  seams without duplicating their checker or forcing pure functions
  through a module factory. Optional entrypoints alone cannot guarantee
  package-level isolation.
- Corrected the no-package disposition: if A is unnecessary, do not block
  a justified independent B/C/D or fabricate a package to bootstrap.
  Added exact checkpoint packet and concrete stop rule for every candidate.

## Pass 2 — adversarial semantics and security

| Finding | Correction in package contracts |
| --- | --- |
| A comparison scope alone can conflate different required-reference schemas | Bind comparison-contract identity/revision and exact required key definition; unknown values do not imply equality; bound admission and output |
| B verified mutable bytes can change after validation; self-supplied hash is not source trust | Snapshot actual bytes, reject shared buffers, retain owned staging and verify exact payload, distinguish authenticated intent and receiver transaction |
| C unspecified bucket encoding and policy revision can silently reshuffle cohorts or redistribute ineligible targets | Candidate versioned hash/framing and exact integer thresholds, stable namespace/seed, explicit hold, independent golden vectors; no security claim |
| D old or attacker-selected verification time/keys can accept invalid credentials | Receiver-supplied time, bounded input, issuer-bound keyset revision, explicit JWT profile and rotation, independent receiver authorization, no raw credential diagnostics |

These are design corrections, not executed adversarial tests. The
[package contracts](../architecture/package-contracts.md) require real
negative oracles for each claim before implementation qualification.

## Pass 3 — delivery, maintainability and bootstrap

- Cross-checked the initial repository-local docs against Identity PR #2
  source, central main, GM CMS and Foundation source observations in
  [BOOTSTRAP](../../BOOTSTRAP.md). Source manifest versions do not establish
  release eligibility. Open central #447 is a real admission compatibility
  question, not a reason to fake a pass or downgrade.
- Recalculated conditional totals from all five rows: 2,300–5,100
  implementation/tooling LOC, 3,450–7,300 tests, 1,000–2,100 docs/config;
  first A + bootstrap 2,050–4,400 total LOC. These are ranges, not quotas.
- Added a native evidence matrix, precise pre-publication manifest
  decision and explicit separation of npm publication, exact TEST
  integration and production adoption. No new runtime delivery framework.
- Initial read-back verified seven files, 873 lines, final newlines,
  balanced fenced blocks, no trailing whitespace and 19 resolved local
  file links. Repeat structural checks after corrections before handoff.

Remaining decisions: exact first consumer seams, package API and limits,
current supported tooling cohort and admission, and optional B/C/D
profiles. The first implementation must resolve its own packet and
independently review actual code; unrelated future profiles are not gates.

## Pass 4 — implementation ergonomics and scope (follow-up)

Reviewed the earlier f3ee04e plan against the owner's request for a
multi-library execution plan. Added a per-package work breakdown with
excluded scope, minimal public API and [consumer usage](../architecture/consumer-usage.md).
The examples use the same ordinary package imports before and after
publication, with real consumer-owned GM composition only when needed.

Corrections: one trusted A spec and explicit known absence/unknown semantics;
B copies the manifest and bytes before async verification, uses two bundle
operations instead of separate manifest/staging lifecycle; C specifies
framing, integer range and hold semantics only for the conditional custom
profile; D distinguishes refusal from unavailable trust evidence and
retains owner authorization. Three illustrative C buckets were calculated
with Python's standard hashlib using two equivalent byte-length encodings.
This is a design arithmetic check, not production or independent E2E evidence.
The previously proposed four independent packages still have no required
cross-package edges. The central admission #447 and Stack #474 were
rechecked and remain open; no change to tooling pins or repository policy.

## Pass 5 — cross-document consistency and caller failure paths

Re-read the committed follow-up 9f26db4. Structural read-back found
nine Markdown files, 1,479 lines, 35 resolved local file links, balanced
fences and no trailing whitespace. Compared all five proposed public
operations against usage examples; obsolete createManifest and public
admitRevisionSet usage were absent. Four candidate stop rules remained.

Tightened the remaining ambiguity: A validates disjoint spec key lists
but cannot certify an owner revision reused for a changed definition;
B checks the envelope and reference shape, while product schema support
belongs to the receiver; C treats policy revision as opaque evidence
and distinguishes weight/bucket ranges and hold from fallback; D selects
keys only within an already trusted issuer profile and makes trusted
time units and proof validity explicit. Added minimal outcome surfaces
and one-feature file responsibility maps, without a new shared result
type, provider registry, or mandatory folder template. Kept the proposed
API sketches non-executable and pending selected-contract qualification.

These were author consistency checks and design corrections, not
independent review or implementation tests. Repeat local link and format
read-back on the final head; later implementation must use real installed
packages and the existing required gates.

## Pass 6 — execution priority, ownership and simplification

Reviewed ba14115 against the actual Orchestrator RunPlan ADR, Runtime
generation model, Platform installation-control document and Identity's
Keycloak authentication adapter. Those sources already own version/
authority semantics and JWT profile-specific mapping. Added concrete
reuse/defer decisions, without claiming that any common package has
already been proven. Corrected the ambiguous serial phase train:
bootstrap with first actual source, independent later package slices,
no forced order B/C/D, no product waiting for all four packages.

Simplified A's tuple comparison; corrected its fixture to distinguish
compared refs from the owner plan identity. B now specifies the minimal
typed envelope, bounded byte ownership transfer and exact verification
tests rather than a staging lifecycle or import service. C's custom
selector is only an alternative to the standard provider, not both.
D selects one trusted asymmetric issuer profile and rejects speculative
token/router abstractions. Product authority tests remain at the owner;
a pure package need not implement a toy product to prove a technical
contract. Kept existing estimates as conditional ranges.

## Pass 7 — checked design vectors and scope consistency

Recomputed all three conditional C1 hash vectors with Python hashlib
and Node crypto, using separate framing implementations (four-byte
big-endian UTF-8 lengths and unsigned 64-bit bucket arithmetic).
Both returned 7263, 1044 and 7056 and matching full SHA-256 values.
Added first-eight-byte digest witnesses to the contract table. This
checks the proposed algorithm's arithmetic only, not a package
implementation, distribution quality or actual provider compatibility.

The previous PR had no submitted independent review, inline threads
or check runs at this inspection. No runtime source or new CI gate is
included in this correction. Final read-back and structural validation
are separate from later independent implementation qualification.

## Pass 8 — implementation-ready bounds and exact oracles

Read the last committed plan at 11ea91b and its unchanged PR state:
Draft, no submitted reviews or inline threads at inspection. Focused on
remaining implementation decisions rather than expanding candidate scope.
Bounded the initial investigation by the existing D1 alternative estimate
and clarified minimal package acceptance without a new status system.
A now has an explicit optional-observation matrix and key-only detached
output; ordinary synchronous comparison needs no deep-clone framework.
B has a closed bounded typed envelope, exact empty/sliced-byte digest
oracles and deterministic ownership/order. C has four new precise
threshold/edge vectors. D distinguishes verification-time evidence from
fresh receiver effect admission and fixes the exclusive validity horizon.

Executed local design calculations using Python hashlib and Node
crypto in this review. The seven C inputs matched exact first-eight-byte
digest and bucket values (0, 4999, 5000, 9999 and the original three).
Node also confirmed SHA-256 for empty bytes and a sliced view of abc
against the independently calculated Python values. These are design
vector calculations, not implementation or native CI tests. No package,
new workflow, cross-package dependency, or product integration added.
The next meaningful evidence is the bounded first investigation and,
if justified, actual installed-package implementation. Further editorial
passes should address a concrete unresolved finding, not add more
frameworks or generic plan detail.

## Pass 9 — first actionable investigation and current owner alignment

Re-read the prior plan at 7e66380. Central evolution PR #472 is now
merged at 8636f328; the landed plan still proposes conditional
packages, and central #447/#474 remain open at inspection. Updated
the canonical reference and distinguished merged architecture guidance
from accepted implementation contracts. Identity #2 had advanced to
273779ac; historical donor examples remain exact pinned observations.

Mapped the first two A investigation journeys to existing RunPlan
topology/policy and Runtime binding evidence, without assuming the
proposed comparison is necessary. Added an explicit simpler-key
alternative before API freeze; no dual API or speculative migration.
Removed ambiguity about B creation vs verification, C dependency
closure, D trust availability and key refusal, and mechanical test
orchestration vs independent fixture evidence. No estimates, package
graph, runtime scope or required tooling rules were expanded.
Routine private code choices do not require new ADRs.

Recomputed the seven documented rollout vectors and two SHA-256
byte vectors in the local environment with Python hashlib/struct
and Node v22.16.0 crypto/Buffer. All full digests and integer buckets
matched the documented witnesses; empty and sliced abc digests
matched. These were design calculations, not installed package tests
or qualification on the selected Node/Stack cohort. No independent
review was submitted at inspection. Further plan editing should
address a concrete finding; the next evidence-bearing action is the
bounded A investigation when implementation is assigned.
