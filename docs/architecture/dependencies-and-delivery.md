# Package boundaries, module composition and delivery

Status: proposed. The [plan](../plans/implementation-plan.md) owns the phase
order and estimates. [Package contracts](package-contracts.md) own semantics.

## 1. Workspace topology

Target (not a directory creation checklist):

```text
application-primitives/
  AGENTS.md
  BOOTSTRAP.md
  docs/
  architecture/                  # one FMS profile, Foundation and ADR evidence
  package.json                   # private tooling-only root
  pnpm-workspace.yaml
  pnpm-lock.yaml
  toolchain.config.json
  foundation.config.yaml
  packages/
    behavior-revisions/          # first candidate; materialize only if selected
      package.json
      src/
        index.ts                # curated public entry
        features/
          revision-evidence/    # one technical capability, no empty layers
            contracts/         # owned external shapes where actually needed
            application/       # validator/comparator and needed ports
      tests/
        features/
          revision-evidence/
        module/                 # actual export/install boundary checks
    portable-data/               # conditional
    rollout-selection/           # conditional
    workload-identity/           # conditional
  tests/qualification/            # independent packed test Hosts, not production
```

The exact source paths follow the real selected FMS role and current public
recipe. A pure computation may need a smaller feature shape; a provider
adapter may need inbound/outbound ports, adapters and composition. No empty
layer or placeholder module. Add sub-features only for meaningful ownership,
independent change and parent visibility; declare all parent republication and
composition-contract edges. Never make each helper a feature or graph node.

For the first profile, a small feature-owned implementation can start
with the following responsibility map. Names are illustrative; follow the
selected public FMS recipe and profile, not a parallel folder standard.

| Package | One feature | First files/responsibilities, only when needed |
| --- | --- | --- |
| A | revision-evidence | Curated public surface; spec/observation types; validation and comparison |
| B | bundle-integrity | Public bundle/manifest types; bounded snapshot/validation; create and verify operations; selected digest adapter only if necessary |
| C | cohort-assignment | Policy/target/outcome types; policy admission; deterministic selection; provider adapter only for a selected profile |
| D | workload-verification | Trust/evidence types and verification use case; maintained JOSE adapter; safe failure mapping |

Keep these together as one feature while they share one cohesive contract.
Tests mirror the owning feature and package public surface; native and
installed-consumer fixtures stay in their real qualification boundary.
There is no obligation to create domain, ports, adapters or composition
directories that contain no real artifact. Use a second feature when
it owns a distinct invariant or independently changeable responsibility,
and a second package only when an external consumption, release,
dependency or trust boundary calls for it.

Every package owns a stable scoped name and version, ESM dist exports,
declarations, package documentation and tests. Root is private, no runtime
barrel or common library export. Names proposed:
`@agent-teams/behavior-revisions`, `@agent-teams/portable-data`,
`@agent-teams/rollout-selection`, `@agent-teams/workload-identity`.
Names/availability/license checked before external publication; not published
or reserved by this document. Keep independent versions and existing MVP
breaking-change policy. A later repo split preserves import name, contract,
history and qualification where possible. Separate sooner if credential
trust, native build, release access or maintenance responsibilities demand it.

## 2. Dependency graph (default first slices)

```text
products / disposable consumers
  -> selected public package APIs or consumer adapters
  -> actual consumer composition (Get Modular when adopted)
  -> Extension Foundation / Live Module Updates only for qualified dynamic seam

behavior-revisions  -> standard portable language APIs
portable-data       -> standard portable APIs + selected digest adapter
rollout-selection   -> selected standard digest API (only if C1 is justified)
workload-identity   -> selected JOSE/protocol dependency in its adapter

developer tooling -> Foundation / Stack / FMS / GM Conformance (dev only)
```

No required edges between the four packages. A product may map a verified
revision reference into its rollout decision, but C takes its own narrow
candidate identifiers; it does not import A for convenience. B's manifest
digest is not A's behavior identity. D never consumes B/C. An eval result,
artifact signature or behavior fingerprint never grants permission. Future
shared dependencies need a named invariant, allowed direction, independent
installed closure and explicit decision; no cycle, common util dumping ground
or cross-package deep import. Reuse identical standard algorithms through
maintained implementations, not through a universal internal hash API.
Business DTOs, authorization, persistence and owner-specific version models
stay with the product.

## 3. Use our module architecture without overbuilding it

Adopt full FMS v1.1 and exact applicable CMS in P0. The package is the
production module; a feature owns its real technical capability, not a
pretend DDD business aggregate. One source graph, one profile, one dependency
policy. Public package roots re-export only owned feature contracts and
behavior; no internal adapters, test helpers or composition types leak
through declaration files. Private helpers use ordinary imports.

For genuinely configurable or independently managed implementations, create
consumer-owned capability contracts and typed factories. In the actual
composition boundary use the selected public Get Modular
`defineContract`, `declareModule`, `implement` and group/Assembly
operations according to the exact adopted CMS (verify API before coding).
Do not hard-code capability revisions in declarations separately from
descriptors. Domain/application interfaces remain ordinary TS. One Host
composition root selects exact bindings; no second fallback assembly or
runtime service registry. Registration/discovery is inert and acquires no
resource. A resource-owning implementation registers actual release under
the applicable owner/public GM Resources or native Effect scope. No artificial
resource scope for a pure library.

A's ordinary comparator remains synchronously callable as a fixed public
library dependency. An application that selects different revision evidence
providers may wrap that dependency inside its existing composition.
Qualify two independently specified owner journeys for the shared claim;
neither has to add GM just to call a fixed comparator. At each genuinely
selectable seam, use the adopted GM graph and test the actual alternative
and wrong/missing binding; if no such seam exists, explain that fact and
retain the actual applicable CMS scope. Do not invent a module manager or
a second checker. The [consumer guide](consumer-usage.md) demonstrates
the distinction between a normal import and a real composition boundary.

No new GM adapter package unless actual multiple consumers require the same
typed contract and the exact optional dependency can be kept out of the
ordinary installed/runtime and declaration graph. An opt-in subpath is not
by itself proof that npm will omit its package-level dependencies. A consumer
adapter may live entirely in that consumer. If it needs a genuinely distinct
dependency/lifecycle boundary, use a separate optional package. Qualify both
plain usage and actual modular usage. For a qualified live seam, Extension
Foundation owns artifact admission and LMU coordinates replacement; the
product Host owns head, state, permission, actual execution and cleanup.
No LMU runtime import from A/B/C/D in the initial profiles.

## 4. Development before public npm release

Keep normal public package imports; use one pnpm workspace with explicit
workspace protocol for genuine internal edges. There are none between
A/B/C/D in the first profiles; do not introduce workspace dependencies
to simulate an architecture graph. Maintain exact catalog,
frozen native lock and trusted build. See [pnpm workspaces](https://pnpm.io/11.x/workspaces).

| Mode | Contract |
| --- | --- |
| Workspace | Build selected package with its actual strict compiler, test through its real public surface |
| Local cross-repo development | Explicit external checkout/build or a local packed artifact in a disposable consumer; no committed absolute paths, source aliases or mutable branch pins |
| Cross-repo TEST CI | Exact producer commit, package/version, toolchain, lock, build command and artifact digest, installed into independent disposable consumer |
| Production adoption | Existing owner-admitted exact released package, lock and integrity; any alternate source-based production route requires explicit selection and qualification |

Concrete P2 procedure: select reviewed source SHA, clean frozen install in
producer; execute real build and checks, pack only the selected public
package with intended manifest/exports; capture artifact size/SHA-256 and
source/build provenance. Stage exact verified transitive unpublished
artifacts too (workspace packing converts declarations to versions; it
does not make unpublished siblings available to a registry consumer).
Install in two clean independent test consumers, freeze each actual lock
for its selected artifact graph, inspect installed declarations/runtime
resolution and version/digest evidence; run ordinary usage, composition
where applicable and negative cases. Do not let pnpm silently fetch an older
matching registry version. Repeat from clean inputs or retain verified bytes
under the owner's evidence retention policy. Do not claim cross-platform
tarball byte identity from a single build. Keep secrets out of artifact
provenance. No candidate install script runs with privileged credentials.

This uses the same shape as
[LMU composed packed reference](https://github.com/agent-teams-ai/live-module-updates/blob/f38f2e634e7b9e28e4294f1ea8f7ead909e35ab9/tests/qualification/composed-document/README.md)
and Identity's existing exact TEST candidate route. It does not depend on
public npm publication. Git-SHA dependency is only an alternative after
proving the selected manager builds/installs correct monorepo package and
exact closure; do not assume Git URL to workspace root installs a subpackage.
Do not write a package manager, custom registry, or global source resolver.
Foundation local-mode remains specifically its published development tooling;
do not turn off its registry/dev-only assertion for this workflow.

### One shared engineering workspace, no shared runtime umbrella

Use root-owned exact dependency catalog, compiler presets, FMS/Foundation
policy and native quality entry points. A new package contributes its real
source/test roots, manifest, compiler coverage, feature profile facts and
qualification cases to that existing route. Do not clone root CI or
compiler configuration into each package; avoid per-package build wrappers
that recursively invoke the root. Filtered commands are developer feedback,
not replacements for complete required gates. Maintain a simple package
dependency inventory with existing Foundation checks; no new graph manager.

Default root exports no runtime API. A package has one small documented
public root; add subpaths only for a distinct consumer surface. If optional
code needs a dependency that would enter the ordinary package's dependency
closure, split the adapter when justified. A separate package is not
required for a private helper, type or one SDK call. Do not add a package
solely to reuse a handful of identical lines.

Future dependencies between packages follow one directional public edge,
reviewed with exact SemVer/compatibility, independent pack/install and
negative deep-import/cycle controls. Never share domain types or mutable
state by crossing into another feature's internals. A change to a package's
source repository must not force its consumers to change import names.

### Practical growth and test ownership

Use the existing root build/quality route and public Foundation/FMS
mechanisms. For each new package, add only its actual manifest/catalog
edges, feature ownership, compiler/test roots and independent fixture.
One reviewable root integration change is enough; no per-package copy of
CI, no global registry of package lifecycles, no new affected-build engine.
Reuse the smallest test runner and fixture route supported by the chosen
Stack/Foundation cohort. Parameterize repetitive input cases, not expected
answers. Share mechanical pack/install orchestration only when useful;
keep separate owner fixture code, input and expected output. One exact
artifact may serve both consumers and multiple supported environments
where proven; do not rebuild or run an identical matrix twice simply
because both are listed as qualifications.
Use package-level version changes without forcing unrelated releases.

Keep mechanical contract cases and installed usage in the library;
authorization, business commit, durable recovery and real rollout
activation stay with the product. A library fixture may demonstrate
the caller boundary with a small independent owner adapter, not a
second implementation of a product service. A failed product authority
case is not solved by widening the library. Native platform and
security claims need real relevant integration; do not demand a full
Orchestrator/Platform deployment for every pure library PR.

Shared engineering infrastructure is not shared runtime code. Do not
create a fifth package for B/C hashing, A/C ordering, common result
types, clocks, IDs or validation wrappers. The same standard algorithm
or tiny language operation can be used directly in independently owned
features. Extract only a genuinely repeated nontrivial contract, with
its existing owner and independent dependency evidence.

## 5. Checks and release

Use [BOOTSTRAP](../../BOOTSTRAP.md) for actual toolchain and adoption. Reject
missing/wrong package exports, undeclared dependency, cycle, forbidden
deep import, production-to-dev-only import, optional dependency leak and
unowned source. Compile ordinary package consumer without Node/browser
globals where claimed; compile actual independent Node and browser
entrypoints separately. Native execution must exercise actual packed bytes.
Use existing Foundation executable-specification catalog only for genuine
owner contract/model evidence; static catalog checking cannot execute or
prove semantic tests. Native scripts bind the selected real tests. No
passing empty fixture, generated expected result from implementation or
type cast hiding a wiring defect.

Release a selected package only after exact source, package inventory,
declaration/runtime API, native qualification, independent review and
required protected checks. Add versioned compatibility baseline and migration
note when applicable. Publish individually; no forced lockstep versions.
Public API evolution and removal of donor copies are owner decisions.
A private workspace root never publishes. For a package intended for
publication, explicitly review its manifest publication settings, scope,
access, license and version; a locally private TEST package cannot be
published as-is simply because packing succeeded.

## 6. Native qualification matrix

| Subject | Initial native evidence if selected | Do not claim |
| --- | --- | --- |
| A | Selected supported Node profile(s); real browser only if claimed; two independently wired owner fixtures including plain use, actual CMS alternate/wrong binding at real seams | Cross-runtime identical LLM output, current grants, semantic compatibility |
| B | Two mechanical owner envelopes; actual digest implementation in each claimed runtime, mutable input and memory-limit controls | Cross-tenant import, sync, filesystem/archive safety, durable import without owner transaction |
| C | Two real selection seams, independent boundary/golden vectors, exact standard provider or selected algorithm | Sticky reassignment across changed policy, permission or live activation |
| D | Actual cryptographic adapter, selected issuer/key profile, receiver integration, expiry/rotation/substitution controls and safe diagnostics | Replay prevention, immediate revocation, SPIFFE or federation without separate native evidence |

For each claimed platform use the real selected runtime and installed bytes;
a browser bundle compile alone is not browser qualification. Independent
consumer fixtures must differ in ownership and useful behavior, not just
folder names. Reuse identical evidence when inputs are demonstrably identical;
do not turn this table into a mandatory cross-product runtime test fleet.
