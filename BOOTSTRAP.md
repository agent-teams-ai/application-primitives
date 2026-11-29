# Bootstrap and admission plan

Status: private TEST bootstrap under qualification, 2026-11-28. The actual
workspace has one package, a real profile, generated native lockfile and
local gates. See [module mapping and run evidence](docs/architecture/module-adoption.md)
and the [local TEST decision](docs/decisions/0001-behavior-revisions-test-profile.md).
Central production admission, scaffold receipt and release are not claimed.

## Source baseline

The maintained central policy inspected at
[283c9b8](https://github.com/agent-teams-ai/.github/tree/283c9b8d79580b48be5b1b8d6a94a09b9543185b)
requires full [FMS v1.1](https://github.com/agent-teams-ai/.github/blob/283c9b8d79580b48be5b1b8d6a94a09b9543185b/docs/architecture/feature-module-standard/v1.1.md),
Engineering Foundation and real required native CI at first production
bootstrap. FMS blob bd949a9a670862fea851a7791fce772fdef3b4fc, SHA-256
cfa088ef7396139554fe5e3bcc839271b23299c6b60c569a3a7f1cd7c9f0bc6c
as recorded by the GM owner. Pin and independently verify actual bytes at
adoption, not a copied string.

[Get Modular CMS](https://github.com/agent-teams-ai/get-modular/blob/27dfb4ddf67cead198fee6e781ab355c37782928/docs/architecture/common-assembly.md#consumer-module-standard)
is the composition reference inspected at 27dfb4d. Record the exact complete
document SHA-256, anchor, revision and acceptance decision with the real local
Host scope. Do not treat this link as a pinned adoption record.

Identity is a useful concrete donor, not a required dependency. Its
[PR #2](https://github.com/agent-teams-ai/identity/pull/2) implementation
reference inspected at
[dc70e20](https://github.com/agent-teams-ai/identity/tree/dc70e20e553d4a604bdf43ca7a90972504f2f91a)
contains the following patterns:

| Identity source | Reuse here |
| --- | --- |
| [BOOTSTRAP](https://github.com/agent-teams-ai/identity/blob/dc70e20e553d4a604bdf43ca7a90972504f2f91a/BOOTSTRAP.md) | Separate accepted pin, source implementation, qualification and central admission |
| [Module adoption](https://github.com/agent-teams-ai/identity/blob/dc70e20e553d4a604bdf43ca7a90972504f2f91a/docs/architecture/module-adoption.md) | One FMS profile, real graph check, public topology projection |
| [Account composition](https://github.com/agent-teams-ai/identity/blob/dc70e20e553d4a604bdf43ca7a90972504f2f91a/packages/identity/src/features/account/composition/account.module.ts) | Typed contract descriptors and explicit factories at real assembly seams |
| [Foundation config](https://github.com/agent-teams-ai/identity/blob/dc70e20e553d4a604bdf43ca7a90972504f2f91a/foundation.config.yaml) | Source boundaries, coverage, format, agent routes, decisions and applicable executable specifications |
| [Workspace](https://github.com/agent-teams-ai/identity/blob/dc70e20e553d4a604bdf43ca7a90972504f2f91a/pnpm-workspace.yaml) | Exact catalog dependencies, not copied version numbers |

Identity uses Foundation 4.0.2, FMS tooling 0.4.3, Stack 0.3.1,
Core/Assembly 0.8.0, Resources 0.2.2 and Conformance 0.5.2 in that
observed source, with Node 26.11.1 and pnpm 11.20.0. This is a donor
observation, not the selected tuple for this repository. Foundation main
[f6773b1](https://github.com/agent-teams-ai/engineering-foundation/tree/f6773b1b227036d0303cc6e809e85ce2ceaf98ab)
has source manifests for Foundation 4.1.0 and Stack 0.4.0; source versions
do not prove publication or support. At execution, consult actual registry
metadata, release/artifact evidence and exact compatible package engines,
then select the newest eligible coherent qualified tuple. TypeScript is
at least 7.0.2 in every executed compiler/parser per central policy. Stack
owns the compiler/lint/format toolchain; no second compiler route.

The central architecture [PR #472](https://github.com/agent-teams-ai/.github/pull/472)
is now merged at 8636f328; it records conditional workspace design,
not actual tooling or admission. The Identity PR has advanced since
the historical donor revision above; refresh source and published
package eligibility at execution rather than silently copying pins.

The central [Stack catalog PR #474](https://github.com/agent-teams-ai/.github/pull/474)
is now merged. Use the central maintained
reference and the reviewed current selection route, not floating "latest".
The [admission successor #447](https://github.com/agent-teams-ai/.github/pull/447)
merged at `57e3f5b91a9a0699b50d3553009b13112e0b1823`. The
[inputless repository caller](.github/workflows/repository-admission.yml)
selects that immutable implementation, which recognizes the adopted
Foundation 4.0.3 / FMS 0.4.4 / Stack 0.4.0 graph. It preserves v5 topology
and Stack compiler ownership without obsolete fields or a toolchain downgrade.
Configuration recognition, exact-head native TEST qualification, hosted
execution and required-check enforcement remain separate observations.
Production Docs enrollment and publication are outside this private TEST slice.

## P0: materialize only the first useful package

Planning files may exist before production bootstrap. This document does
not select a package version, register a fake module or make a claim that
an unconfigured repo already complies. The first materialized private TEST package is A. Preserve the
actual admission and release gates.

1. Refresh the authoritative sources, releases, supported toolchain tuple,
   and central registration inventory. Classify this repo with its actual
   producer/consumer responsibilities through the central owner; no fabricated
   row or N/A status. Record exact pins and license/publication intent before
   any public distribution.
2. After the shared-semantics discriminator for the first package, accept
   a scoped local adoption ADR. Use the published Foundation library recipe
   where applicable, preserving its reviewed intent/plan/applied receipt
   and real local mutation recovery. Do not copy Identity's receipts.
3. Materialize a private ESM workspace root, exact packageManager, native
   lockfile, strict pnpm catalog, .node-version, Stack configuration and
   actual compiler projects. Root has no runtime export. Each real package
   has its own name, version, dist exports, files and dependency declarations.
   Select Node 24 compatibility and Node 26 tooling qualification for pure
   packages where the exact selected engines support them; browser claims
   require actual browser execution and separately compiled declarations.
4. Adopt one FMS v1.1 profile mapping real source, feature roles, public
   surfaces, composition contracts, sub-features only if real, exclusions
   and explicit deviations. Use Foundation's actual parser and public FMS
   projection with digest-bound topology for the selected cohort. CMS checks
   actual consumer graph and composition, not a parallel handwritten checker.
   Record exact owner ADRs, content pins and native script routes.
5. Configure applicable Foundation capabilities: source-dependencies,
   source-coverage, suppression governance, formatting, dependency
   declarations, agent workflow, gate runner, decision and local-reference
   validation. Enable executable-specifications for a real versioned model
   or contract corpus. Activate publication/security/public-API evolution
   checks when their real artifact subject exists; no dummy baseline.
   Keep Foundation, Stack, FMS tooling and test kit development-only.
6. Establish actual check:changed, check:fast and complete check routes,
   following the owning current package commands. Complete check must reach
   strict build/typecheck, FMS/CMS graph, source coverage, typed lint,
   formatting, Foundation registry/dev-only assertions, native tests,
   package/contract checks and any selected executable-specification gates.
   CI must fail on missing/skipped/cancelled required evidence. Install
   the canonical admission caller from an accepted immutable central SHA;
   verify actual required protection and independent positive/negative
   controls. No path-based or documentation-only shortcut to full admission.
7. Build and pack the exact candidate. Qualify independent disposable
   consumers, including one with no optional package, GM runtime or Node-only
   imports for a portable pure profile. Verify the admitted native targets,
   packed exports and installed graph. Retain source/build/lock/artifact
   identity and independent expected results. Review and qualify exact head
   before ordinary merge, then verify resulting main. Source/TEST qualification
   does not confer a production dependency or release.

Do not copy Fastify, pg, Keycloak, Go, Protobuf, NATS, Dapr or Temporal into
pure libraries simply because they are used elsewhere. Such mechanisms belong
at actual process, persistence or external protocol boundaries. The proposed
packages do not run servers or own databases. See the
[implementation plan](docs/plans/implementation-plan.md) for scope.
