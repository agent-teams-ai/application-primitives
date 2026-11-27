# A0: revision evidence discriminator

Disposable TEST investigation, not a production module or published API.
The [implementation plan](../../docs/plans/implementation-plan.md) requires
a shared-semantics discriminator before production bootstrap. This experiment
uses owner-issued opaque keys, scoped comparison contracts, required/optional
membership, and explicit unknown observations. No owner model or authority
is transferred. The two fixtures model independently defined owner needs;
they do not claim to run actual Orchestrator or Runtime source.

Run with a TypeScript-stripping Node runtime:
`node --test experiments/revision-evidence/compare.test.ts`.

The experiment compares ordinary equality against closed-set validation and
incomplete-evidence semantics. It is not qualification under Stack, FMS,
CMS, Foundation or the eventual package release route. No runtime dependency
or registry publication is introduced. Before promoting the candidate, select
the actual owner contract, tooling tuple and real package profile, then use
the existing admission and packed-consumer gates. B/C/D remain independent
and conditional.
