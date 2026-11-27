# Application Primitives: implementation plan

Status: proposed, 2026-11-27. Owner requested a single reusable multi-package
repository and detailed architecture before implementation. This plan is the
repository-local execution handoff; it does not authorize production code,
public release or unrelated migrations. Select the unresolved contracts through
the owner route before freezing dependent code. Scope of this PR: documentation.

## 1. Objectives and boundaries

Provide small independently useful application mechanisms for future
Orchestrator, Runtime v3, Platform, Identity, Review Router and external
consumers. Preserve explicit ownership, module replacement readiness,
portability, predictable recovery and low coupling. Shared source and tooling
are economical; independent packages and release versions prevent a monolith.

This elaborates the central
[evolution library plan](https://github.com/agent-teams-ai/.github/blob/c9ec1002623fe51635206bbb802a7698201ca927/docs/architecture/evolution-library-delivery-plan.md)
([PR #472](https://github.com/agent-teams-ai/.github/pull/472), unmerged at
inspection). The central record is ecosystem direction, not adopted runtime
policy. [Bootstrap](../../BOOTSTRAP.md) owns actual tooling adoption; the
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

## 4. Delivery train

| Phase | Work and output | Exit / dependency |
| --- | --- | --- |
| P0a | Refresh exact sources; compare owner implementations; choose D1 first slice and expected two independent fixtures | Shared mechanism proved necessary or explicit no-package disposition |
| P0b | Bootstrap real first package following BOOTSTRAP; accept precise local FMS/CMS/tooling scope | Exact installed tooling, real graph, full gates, valid and invalid controls; central admission separately verified |
| P1 | A reference-set validator/comparator, immutable snapshots and explicit incomplete evidence; no hashing unless needed | Independent expectations and packed consumer; A no optional runtime dependencies |
| P2 | Qualify two independently wired A consumers, actual CMS composition where applicable; source/TEST use | Node and browser claims separately; no source aliases, same installed artifact where promised; owner-local tests remain |
| P3 | Select B or C only when actual product seam and coordination are ready | D2/D3 decision, real donor inventory, distinct packed consumer and rejection suite |
| P4 | Select D only after trust profile/issuer and two compatible receiver seams are named | Real verification, substitution/rotation/refusal and no raw-token diagnostics |
| P5 | Release/adopt selected packages individually, or continue exact TEST integration without public release | Public exports, compatibility, exact artifacts, protected release and consumer-owned adoption |

P1 and P2 are one useful vertical slice; phase labels do not justify empty
PRs or packages. If A is eliminated, select the next independently justified
B/C/D seam before materializing P0b; do not invent A just to fill the workspace.
P0b and packed qualification then apply to that actual first package. P0a design and existing Engineering Foundation/eval work can
run independently. Do not block a product's unrelated work on B/C/D or
stronger live, offline or native profiles. When a candidate is eliminated,
retain a short reason and actual owner reuse route. One coherent Draft PR
per delivery slice, push checkpoints promptly and do not overwrite another
agent's active branch.

## 5. Estimates for conditional selected slices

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

## 6. Implementation handoff and checkpoints

Before dependent implementation, put a short decision packet in the owning
plan or ADR: exact consumer sources and owner, one real behavior, supported
profile, required and unsupported inputs/limits, API sketch, concrete
dependency closure, strongest existing alternative and first positive and
rejecting oracles. Include the decision identity and selected source/toolchain
pins in its Draft PR. A package name is not permission to implement every
candidate API. No new governance schema is required for the packet.

| Checkpoint | Implementer output | Reviewer checks |
| --- | --- | --- |
| A0 or first selected discriminator | Two independently specified use cases; existing code/library inventory; actual common operation or no-package result | Same semantics rather than similar field names; no duplicate GM/owner authority |
| P0b source bootstrap | Actual recipe, reviewed plan and receipts, exact manifest/lock, one FMS profile, real Stack projects and actual native gates | No empty features, drifted content pins, unowned sources, duplicate compiler/checker or fake admission |
| Core implementation | Small named operations, explicit rejection, bounded inputs, private implementation, curated declaration surface | Independent expected outputs, negative controls, no hidden deps or leaks |
| Installed-candidate qualification | Clean built tarball(s), exact SHA/digest, two real independently wired TEST consumers | Correct artifacts and native runtime, optional deps absent from ordinary consumer, bad binding/contract rejected |
| Final review and delivery | Exact head evidence, supported profile, limitations, migration note, release decision | No unresolved material findings, all applicable checks pass; postmerge verified separately |

Use the existing independent review route for implementation. Three focused
self-review passes for the plan (ownership/dependency, adversarial semantics,
delivery/tooling) are recorded separately in the
[review record](../reviews/plan-review-2026-11-27.md). This planning review
is not independent review, production or native execution evidence. Do not
wait for a future optional package when the selected slice already has a
complete path.

## 7. Definition of done and review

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
