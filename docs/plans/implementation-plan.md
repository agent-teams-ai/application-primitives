# Application Primitives: implementation plan

Status: owner-authorized bounded TEST implementation, 2026-11-28. A1 uses
one selected private package with real feature source and qualification.
See the [local decision and independent candidate dispositions](../decisions/0001-behavior-revisions-test-profile.md).
Production admission, publication and product integration remain separate.
B/C/D are conditional; no unrelated migrations or speculative packages.

## 1. Objectives and boundaries

Provide small independently useful application mechanisms for future
Orchestrator, Runtime v3, Platform, Identity, Review Router and external
consumers. Preserve explicit ownership, module replacement readiness,
portability, predictable recovery and low coupling. Shared source and tooling
are economical; independent packages and release versions prevent a monolith.

This elaborates the central
[evolution library plan](https://github.com/agent-teams-ai/.github/blob/8636f328f4ac7b1b6eeb764d1414391849fdc783/docs/architecture/evolution-library-delivery-plan.md)
([PR #472](https://github.com/agent-teams-ai/.github/pull/472), now merged).
The central document retains proposed, conditional architecture semantics;
its merge does not select a package API, tooling tuple or production
adoption. This repository owns the concrete implementation handoff. [Bootstrap](../../BOOTSTRAP.md) owns actual tooling adoption; the
[package contracts](../architecture/package-contracts.md) own bounded proposed
semantics and scenarios; [dependencies and delivery](../architecture/dependencies-and-delivery.md)
owns the workspace and installed-consumer mechanism.

Non-goals: application runtime platform, common domain model, shared database,
framework, service locator, event bus, orchestration engine, universal plugin
loader, policy engine, distributed identity provider, general AI evaluator,
CRDT or sync engine. Do not clone fixed pure utilities for style or force
interfaces into small ordinary functions. No need for a web service or sidecar.

## 2. Candidate inventory and decisions

| Candidate | Actual product seam | What we do |
| --- | --- | --- |
| Behavior Revisions (A) | RunPlan/Runtime harness/instructions and observed revision evidence | First discriminator, then bounded pure library if shared semantic operation is useful |
| Portable Data (B) | Project export/import and separate review artifact export | Conditional common mechanical envelope; coordinate with sync workstream before selecting durable format |
| Rollout Selection (C) | Platform installation policy and another product's real staged capability selection | Conditional deterministic selection or a standard adapter; not another rollout controller |
| Workload Identity (D) | Runtime Security/Provider Access and Platform receiver or another real trust-boundary consumer | Conditional one protocol verification adapter; no Identity account service import |
| Reproducible failure testing | Runtime and LMU failure oracles | Existing Engineering Foundation/test kits, not here |
| AI behavior evaluation | Owner-local paired experiments | Separate development/qualification scope, no new runtime package |
| Task Verification | Existing engine verifies assigned LLM task completion | Existing repository, unchanged; not a general eval library |
| Local-first / synchronization | Separate agent's offline/replication architecture | Out of scope; coordinate B, no implementation |
| Native/Wasm extension execution | Actual EF/SPI and Runtime executor owners | Keep there; no runtime duplication here |

Evidence to refresh before each dependent phase:

- [Orchestrator immutable Run plan](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/296173655e886896ebc24c472cf71e4c7f8faa66/docs/decisions/0065-immutable-run-plan-and-work-placement.md)
  and [policy snapshot](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/296173655e886896ebc24c472cf71e4c7f8faa66/docs/decisions/0063-typed-run-resilience-policy-snapshot.md):
  product semantics remain there.
- [Runtime v3](https://github.com/agent-teams-ai/agent-runtime/blob/e7fa39a169277089fc10dbe6f679d49f537c9539/docs/architecture/agent-runtime-greenfield-foundation-plan.md):
  execution, package, wire, capability, storage and profile identity remain distinct.
- [Platform installation control](https://github.com/agent-teams-ai/agent-teams-platform/blob/08ab481d123ec6c1f9355c1e02b1381764aff793/docs/architecture/managed-installation-control.md):
  desired/accepted/observed revisions, authority, rollback remain there.
- [Extension Foundation OCI ADR](https://github.com/agent-teams-ai/extension-foundation/blob/90ae169e3ec4cdacac5042a6384a84fd12f3ac40/docs/decisions/0002-oci-oras-and-cosign-distribution-baseline.md):
  executable artifacts, not generic user-data authority.
- [Identity implementation reference](https://github.com/agent-teams-ai/identity/tree/dc70e20e553d4a604bdf43ca7a90972504f2f91a):
  issuer/account boundaries and actual module/tooling example; no human-account
  or token-ledger ownership moves here.

### Concrete reuse decisions before writing code

The current source review does not prove that four packages are needed.
The journeys below are proposed independent fixtures, not existing
adoptions or a requirement to wait for two completed products.

| Candidate | First useful shared operation | Existing owner / simpler starting point |
| --- | --- | --- |
| A | Compare retained Run behavior and requested/observed Runtime binding evidence, including an unavailable observation | Orchestrator RunPlanVersion and RunPolicySnapshot stay local; [Runtime generation model](https://github.com/agent-teams-ai/agent-runtime/blob/e7fa39a169277089fc10dbe6f679d49f537c9539/docs/architecture/execution-generation-model.md) owns epochs, continuity and fences. Compare typed refs and a small Map first; no package if ordinary equality suffices |
| B | Verify two different product export envelopes against actual bytes | Product schema and import stay local; EF owns executable artifacts. Compare existing formats before choosing an envelope with the sync/transfer owner |
| C | Repeat scoped assignment and hold an ineligible selected candidate | Platform controls desired/observed state and rollout. Native config or existing OpenFeature provider first; no custom selector unless a real gap remains |
| D | Verify one agreed technical credential profile at independent receivers and reject human-session substitution | [Identity Keycloak adapter](https://github.com/agent-teams-ai/identity/blob/dc70e20e553d4a604bdf43ca7a90972504f2f91a/packages/identity/src/features/account/adapters/inbound/keycloak-authentication.ts) already uses JOSE, bounded bearer input, explicit issuer/audience/algorithm/claims, trusted time and owner-specific mapping. Reuse the pattern or existing adapter where semantics agree; no copying AccountId, admitted clients or human proof |

For each investigation record three results in the existing decision packet:
the common useful operation and independent examples; the simpler existing
mechanism and its precise gap; and reuse, implement, or defer disposition.
Do not create a wrapper that merely renames an SDK call. Independent
disposable fixtures can qualify the claimed shared mechanism before products
are ready. Do not create a permanent investigation harness or require
finished product integration to decide the library contract.

## 3. Decision docket

U = confidence in fitness, N = achievable reliability within that stated scope,
C = implementation/maintenance complexity, 1–10 (higher C = harder). P = new
handwritten implementation/integration LOC, T = tests/fixtures LOC. Days are
engineer-days for one experienced engineer with prerequisites and focused
review; no elapsed-time promise. All estimates have limited confidence until
source inventory and qualification. Rows are alternatives, never additive.
Counts exclude generated/vendored code, docs/config, deployment, other-product
integration and already existing owner code. No alternative may override an
accepted product ADR.

### D0 — workspace topology

| Option | P / T / days | U/N/C | Tradeoff and discriminator |
| --- | --- | --- | --- |
| One private workspace, independent packages (recommended) | 0–100 / 100–250 / 1–3 | 9/8/4 | Shared tooling, separate dependency closure; pack A and install alone |
| Separate repo per candidate | 0–150 / 150–350 / 3–6 per repo | 7/8/6 | Administrative/trust isolation; extra admission, release and source coordination |
| One aggregate package | 100–300 / 150–400 / 1–3 | 3/5/5 | Couples optional dependencies and versions; reject if installing A loads security SDK |

The owner created this workspace for the proposed multi-package direction;
exact package names and adoption remain proposals. Split when ownership, security,
runtime or release needs justify it; preserve import names and history.

### D1 — Behavior Revisions

| Option | P / T / days | U/N/C | Tradeoff and discriminator |
| --- | --- | --- | --- |
| Use existing typed owner refs only | 0–150 / 150–400 / 1–2 | 8/8/2 | Best if no repeated operation; two seams must show whether comparisons drift |
| Small reference-set validator/comparator (conditional recommendation) | 400–900 / 700–1,400 / 3–6 | 7/8/4 | Reuse normalization and change evidence; reject wrong scope, missing and duplicate inputs |
| Add public fingerprint/serialization profile immediately | 700–1,400 / 1,100–2,200 / 5–9 | 5/7/6 | Useful only for required cross-runtime identity; privacy, format and migration cost; separate exact-byte vectors |

Do the D1 discriminator first. Do not introduce a hash, generalized snapshot,
global revision registry or compatibility policy by default. B/C/D do not
need A to start or operate. A must not replace the owner revision or fence.

### D2 — Portable Data

| Option | P / T / days | U/N/C | Tradeoff and discriminator |
| --- | --- | --- | --- |
| Owner formats plus standard tooling (retain if enough) | 0–250 / 200–500 / 1–3 | 7/8/3 | No common format dependency; compare independently produced bundles |
| Bounded logical manifest + byte verification (conditional recommendation) | 600–1,300 / 900–1,800 / 4–8 | 6/8/6 | Share structural/integrity checks; qualify exact payloads, no authority or large archive claim |
| Archive/stream adapter and durable staging immediately | 1,400–3,000 / 1,800–3,600 / 8–15 | 5/7/8 | Large exports, filesystem/cleanup hazards; requires real large-data need and native proof |

No selected durable format until sync owner coordination and two real
mechanical seams. EF remains executable artifact owner. No restore/import
authorization, synchronization, compression or archive algorithm in B1.

### D3 — Rollout Selection

| Option | P / T / days | U/N/C | Tradeoff and discriminator |
| --- | --- | --- | --- |
| Existing config/standard OpenFeature provider (recommended baseline) | 0–250 / 150–400 / 1–3 | 8/8/3 | Mature provider interface; verify stable assignment and required receipt semantics |
| Small deterministic assignment kernel (if gap remains) | 400–900 / 600–1,300 / 3–6 | 6/8/5 | Stable scoped bucket and traceable choice; exact algorithm/identity vectors |
| General rollout controller | Not a valid alternative | — | Platform and products already own durable rollout policy, status and rollback |

Only two defensible approaches within scope; a second controller violates
ownership. No assignment result is an authorization or live activation.

### D4 — Workload Identity

| Option | P / T / days | U/N/C | Tradeoff and discriminator |
| --- | --- | --- | --- |
| Existing consumer-specific verified credential adapter | 0–250 / 200–500 / 1–3 | 8/8/4 | Safest if profiles differ; compare actual issuers and receiver rules |
| Narrow shared verifier for one admitted JWT workload profile (conditional) | 700–1,500 / 1,000–2,200 / 5–10 | 6/7/7 | Standard JOSE SDK, explicit trust configuration; negative substitution and rotation tests |
| SPIFFE workload adapter for actual SPIFFE topology | 900–1,900 / 1,300–2,800 / 7–13 | 4/7/8 | Strongly useful for real trust domains; live Workload API/receiver and rotation needed |

A token-exchange client is not the same profile as a verifier. RFC 8693
exchange or SPIFFE may be evaluated later for a concrete supported issuer.
Do not silently widen a JWT verification claim or add multiple trust modes.
Choose only after D4 actual issuer/receiver proof and review. No issuer,
credentials store, authorization engine or replacement for Identity.

## 4. Execution slices and strict scope

Every package is a complete, independently useful technical capability,
not a stage in a single platform implementation. The following work
breakdown is the implementation checklist for the selected profile only.
The investigation rows are not additional architecture decisions. Stop
after investigation if reuse eliminates the proposed package.

| Slice | Deliverable | Excluded from this slice |
| --- | --- | --- |
| A: investigate | Compare actual RunPlan and Runtime binding reference sets; hand-write independent before/after outcomes | Global model, new registry, dependency migration |
| A1a | Exact comparison spec, closed key/observation types and bounded input admission | Persisting, ordering revisions, hashing |
| A1b | Synchronous comparison and change evidence; one public feature | Diffing prompts/config contents, compatibility engine |
| A1c | Ordinary packed consumer plus two different owner journeys; applicable real GM composition evidence | LMU update or provider replay |
| B: investigate | Compare existing project and review export formats; agree with offline/transfer owner | CRDT, sync protocol, archive system |
| B1a | Bounded manifest and logical ID validation, SHA-256 through maintained API | File paths, network, signer, schema migration |
| B1b | Create and verify bundle over owned byte copies, all-or-nothing verification | Actual import transaction, staging service |
| B1c | Two independent envelope fixtures; tamper/limit/mutation controls | Distributed restore, large-file streams |
| C: investigate | Test existing OpenFeature provider or owner-native configuration against two real selection needs | Building a flag server |
| C1a | If missing: pure policy/eligibility input validation and stable assignment algorithm | Store, mutable global context, live deployment |
| C1b | Typed selection/hold/refusal; exact independent vectors and two owner fixtures | Sticky migration, A/B experiment analytics |
| D: investigate | Name actual issuer, audience, token kind, allowed algorithms, key lifecycle and two compatible receivers | Speculative federation, human login, new IAM |
| D1a | One trusted policy/keyset profile and maintained JOSE adapter; bound input | Custom cryptography, issuer/key fetching |
| D1b | Verified identity evidence or refusal/unavailable; no raw token diagnostics | Product authorization, grants, token ledger |
| D1c | Real signed controls, rotation and two receiver fixtures with independent policy checks | Token exchange, SPIFFE, immediate revocation |

The scope of A1a–c, B1a–c, C1a–b and D1a–c is already included in the
package estimates; do not sum these rows as additional work. Do not split
a single capability into unrelated releases just to meet a task checklist.
Each selected package PR includes its actual positive and negative tests,
public usage example and exact packed artifact qualification. No dependency
on another candidate package is needed to finish it.

### Scope escalation and minimality

Use the smallest of these levels that satisfies the accepted guarantee:
(1) existing standard/owner function; (2) one pure technical feature;
(3) narrow adapter for a real different environment; (4) separate qualified
package only for distinct dependencies, contract or lifecycle.
Do not add an interface for a single pure helper, a generic provider base
class, a framework-level Result, another configuration schema/registry,
or a reusable hook just because a second use might appear later.

A package's scope changes only if a concrete consumer needs a stronger
behavior that the existing profile cannot express. Record the missing
guarantee, rejected simpler approach, new dependency and incremental
production/test cost, and update the owning decision before adding it.
File or LOC thresholds are review signals, not automatic split rules.
Keep an optional follow-up outside the current PR; an unselected stronger
profile must not delay an independent useful slice.

For caller-facing API design, package installation, and composition examples
use the [consumer usage and authoring guide](../architecture/consumer-usage.md).
The [package contracts](../architecture/package-contracts.md) remain the sole
proposed semantic definitions. Examples are not an independent API authority.

## 5. Delivery train

| Phase | Work and output | Exit / dependency |
| --- | --- | --- |
| P0a | Investigate A first; choose A or another justified candidate | Reuse / bounded package / defer decision with two independent examples |
| P0b | Bootstrap with the first actual useful source, following BOOTSTRAP | Actual local FMS/CMS scope, exact tooling, real graph and gates; central admission separately verified |
| P1 | Implement only the selected bounded feature and API | Independent positive and refusing cases; no optional runtime coupling |
| P2 | Pack and qualify that package in independent TEST consumers | Exact installed artifact, declared runtime, no source aliases; applicable real CMS seams only |
| P3 | Repeat P1/P2 for each independently selected B/C/D | Each package's own decision and evidence; no A dependency |
| P4 | Release/adopt selected packages individually or continue exact TEST integration | Exact public artifact, compatibility, protected delivery and consumer-owned adoption |

The first useful implementation is P0b + P1 + P2 in one coherent PR, with
reviewable checkpoints. Do not require a green empty FMS graph before source
exists. Later packages reuse the admitted root, toolchain and gate instead
of re-bootstrapping. P3 is not a serial queue: C can precede B if justified;
D waits for its own trust contract, not for B/C. Investigations can proceed
in parallel; coordinate shared root and lockfile changes through one
integration owner and revalidate the combined head. Product adoption of A
never waits for B/C/D. If A is eliminated, do not invent it to fill the
workspace. An unselected stronger profile is not a gate for other work.

### First implementation handoff

Once implementation is assigned, the immediate task is A investigation,
not four packages. Read RunPlan and Runtime binding owners, independently
write the expected comparison outcomes and compare a simple typed-ref
solution against the proposed operation. If a shared useful mechanism
remains, resolve D1, record local adoption and materialize that feature
with the workspace. Otherwise keep the owner code and record no-package
or deferred disposition. Do not implement fingerprints, B, C or D under
the A assignment. Other package investigations require their own scope.

Bound the initial investigation to the D1 existing-owner alternative
estimate (1–2 engineer-days, including focused review). This is a planning
budget, not a deadline that justifies a false conclusion. Use the existing
RunPlan/Runtime documents and two small independent fixtures; no native
agent, provider calls or whole-product environment is needed to decide
A's pure comparison contract. If the evidence remains insufficient,
record the exact missing seam and defer instead of widening the spike.

### First investigation: two concrete owner mappings

Use actual owner vocabulary rather than inventing a shared Run model.
The sources in section 2 establish where these concepts belong, not an
already implemented common API. These are proposed disposable fixtures,
not observed product data. They need no provider, database or GM wiring.

| Owner | Compared keys (illustrative owner-local mappings) | Before -> after | Independently expected result |
| --- | --- | --- | --- |
| Orchestrator RunPlanVersion | topology-reference, resilience-policy snapshot revision | T1/P1 -> T1/P2 under one run evidence scope | topology unchanged; policy changed; complete |
| Runtime generation/binding | requested binding revision, observed binding revision | B1/B1 -> B1/explicitly unknown under one session evidence scope | requested unchanged; observed unknown; incomplete |

Use real owner fields when the dependent source is available. Runtime
generation, public epoch, custody and fences are not interchangeable
with the binding reference; they must not become an ordering or
compatibility claim. Fixture scopes and keys are local to each owner;
do not compare the two fixture families to each other. Compare the
smallest owner-local typed-ref solution against A1, including missing
required keys, wrong scope and unknown vs known. If owner checks already
suffice, record reuse/defer; do not build a package just to reproduce
these examples. If both need the same nontrivial validation and
incomplete-evidence semantics, propose only that shared operation.

The tuple key shape in A1 is a candidate, not a requirement to introduce
three new identity types in each product. If a single owner-issued
opaque key under the existing scope/spec is sufficient for all selected
cases, choose that simpler representation in D1 before freezing the
API; preserve exact identity, closed membership and deterministic
ordering. Do not support both key representations or write a migration
for a never-released sketch. Adjust examples and oracles together when
the decision is selected.

### Minimal implementation acceptance

| Slice | Required useful end result | Stop at |
| --- | --- | --- |
| A1 | One synchronous public comparison; owner spec and two snapshots; detached ordered outcome; real installed usage | No separate admission API, serializer, history or persistence |
| B1 | Two async public operations over typed in-memory bundles; complete integrity check and detached output bytes | No wire codec, archive, stream, signing or import transaction |
| C1 | One async selector if the standard option fails the discriminator; versioned assignment and hold/refusal | No provider SDK wrapper alongside custom selection, flag service or state |
| D1 | One async verifier for an agreed asymmetric JWT profile with bounded trust evidence | No token acquisition, discovery, authorization, federation or human-authentication changes |

The package-level scope and exact proposed oracles live in
[package contracts](../architecture/package-contracts.md). The first
public surface may be smaller than the example if the owner decision
eliminates a use case; changes that alter semantics or safety require
review, not silent weakening. Do not treat estimated LOC or number of
tests as an acceptance target. A shorter implementation meeting the
same contract is preferable.

The selected slice is done only when its README example is exercised
against actual installed public bytes, its positive and negative contract
cases pass and the real applicable full gate is observed. Public npm
publication and central production adoption are separate from exact TEST
qualification. Preserve the current central admission and tooling routes;
never weaken checks to hide a mismatch. Use one coherent Draft PR per
slice, push checkpoints promptly and do not overwrite active branches.

## 6. Estimates for conditional selected slices

| Work | P LOC | T LOC | Docs/config LOC | Days | U/N/C |
| --- | ---: | ---: | ---: | ---: | --- |
| P0 repository bootstrap (once) | 200–500 tooling | 250–600 | 350–700 | 2–5 | 7/8/5 |
| A reference-set validation/comparison | 400–900 | 700–1,400 | 150–300 | 3–6 | 7/8/4 |
| B bounded envelope | 600–1,300 | 900–1,800 | 150–350 | 4–8 | 6/8/6 |
| C bounded assignment | 400–900 | 600–1,300 | 150–300 | 3–6 | 6/8/5 |
| D one verification profile | 700–1,500 | 1,000–2,200 | 200–450 | 5–10 | 6/7/7 |
| All four conditional + bootstrap | 2,300–5,100 | 3,450–7,300 | 1,000–2,100 | 17–35 | not aggregated |

A + P0 is 600–1,400 implementation/tooling, 950–2,000 tests, 500–1,000
docs/config = 2,050–4,400 total handwritten LOC. P0 is counted once.
These are planning ranges, not quotas, package count goals or proof of
reliability. Reuse can eliminate B/C/D or even A. Actual integrations,
additional native targets and security profiles are separately estimated.
Existing released Foundation/GM implementation is not included.

## 7. Implementation handoff and checkpoints

Before dependent implementation, put a short decision packet in the owning
plan or ADR: exact consumer sources and owner, one real behavior, supported
profile, required and unsupported inputs/limits, API sketch, concrete
dependency closure, strongest existing alternative and first positive and
rejecting oracles. Include the decision identity and selected source/toolchain
pins in its Draft PR. A package name is not permission to implement every
candidate API. No new governance schema is required for the packet.

| Checkpoint | Implementer output | Reviewer checks |
| --- | --- | --- |
| First selected investigation | Two independently specified use cases; existing code/library inventory; actual common operation or no-package result | Same semantics rather than similar field names; no duplicate GM/owner authority |
| P0b source bootstrap | Actual recipe, reviewed plan and receipts, exact manifest/lock, one FMS profile, real Stack projects and actual native gates | No empty features, drifted content pins, unowned sources, duplicate compiler/checker or fake admission |
| Core implementation | Small named operations, explicit rejection, bounded inputs, private implementation, curated declaration surface | Independent expected outputs, negative controls, no hidden deps or leaks |
| Installed-candidate qualification | Clean built tarball(s), exact SHA/digest, two independently wired TEST consumers for the shared claim | Correct artifacts/native runtime, optional deps absent, negative contract case and applicable bad binding rejected |
| Final review and delivery | Exact head evidence, supported profile, limitations, migration note where applicable, release disposition | No unresolved material findings, all applicable checks pass; postmerge verified separately |

Use the existing plan/ADR, PR and check evidence to record checkpoints.
Do not build a new task state machine, evidence database, mandatory
manifest or status service. "Implementation ready" describes an
accepted bounded packet; "TEST qualified" describes an executed exact
artifact and profile; "admitted/released/adopted" are later owner facts.
A blocked admission or release does not erase a valid TEST result, and a
TEST result never bypasses required checks for merging or production.
Resolve ordinary private code/layout choices in implementation review.
Reserve owner decisions for public semantics, compatibility, authority,
dependency or supported-runtime changes; do not create a separate ADR
or approval for every private helper or test.

Use the existing independent review route for implementation. The plan's
focused author self-reviews and actual limited evidence are recorded in the
[review record](../reviews/plan-review-2026-11-27.md). This planning review
is not independent review, production or native execution evidence. Do not
wait for a future optional package when the selected slice already has a
complete path.

## 8. Definition of done and review

For each selected package: accepted bounded semantics; no duplicate owner;
strict actual FMS/CMS scope; clean public declaration graph; exact package
and dependency closure; independent positive and deliberately rejecting
cases; useful installed consumer behavior; no mandatory optional dependency;
bounded input/resource behavior; explicit unsupported profiles and upgrade
notes; native evidence for the claimed environments. Run real required
quality gates, not grep-only proxies. Review exact final head for ownership,
security/failure/recovery, compatibility, developer ergonomics and minimality.
Correct material findings and repeat applicable tests. Document measured
limitations. Publication and product adoption are separate, with explicit
owner approval.

Stop if a standard library already supplies the contract or a second
consumer only needs a similarly named but different concept. Do not delete
existing consumer implementations before parity and owner-authorized cutover.
