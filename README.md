# Application Primitives

Independent, selectively adopted technical libraries for the Agent Teams ecosystem.

**Status:** architecture planning. No runtime package, API, release, repository
admission or production qualification is claimed yet.

The goal is to share useful technical mechanisms once, without a universal
runtime, a common business domain or mandatory dependencies for every product.

## Start here

- [Implementation and sequencing plan](docs/plans/implementation-plan.md)
- [Package contracts and qualification scenarios](docs/architecture/package-contracts.md)
- [Dependency, composition and delivery architecture](docs/architecture/dependencies-and-delivery.md)
- [Consumer usage and authoring guide](docs/architecture/consumer-usage.md)
- [Repository bootstrap](BOOTSTRAP.md)
- [Plan self-review and corrections](docs/reviews/plan-review-2026-11-27.md)
- [Agent instructions](AGENTS.md)

The proposed first package is Behavior Revisions, conditional on useful shared
semantics. Portable Data, Rollout Selection and Workload Identity are
independent candidates, not placeholders or an approved implementation backlog.
Offline-first synchronization and Task Verification remain separate workstreams.
