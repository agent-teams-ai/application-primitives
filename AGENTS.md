# Repository instructions

**Live-update-first:** before applicable module design, implementation or review, read the [organization rule and maintained executable examples](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md#live-update-first-start-here). Check the current example sources and qualification status before copying them; use LMU only for qualified target profiles and keep any temporary fallback explicit in the owning plan/ADR.

Read the [implementation plan](docs/plans/implementation-plan.md),
[package contracts](docs/architecture/package-contracts.md),
[dependency and delivery architecture](docs/architecture/dependencies-and-delivery.md),
[consumer usage and authoring guide](docs/architecture/consumer-usage.md)
and [bootstrap plan](BOOTSTRAP.md) before planning, implementing or reviewing
changes. These are proposals until the relevant decisions and profiles are
accepted. Work only on the assigned slice; a future candidate is not a task.

Read current canonical owners before choosing tooling or changing boundaries:

- [Engineering Quality Standard](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md)
- [Repository admission](https://github.com/agent-teams-ai/.github/blob/main/docs/repository-admission.md#new-repository-bootstrap)
- [Ecosystem vision](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/ecosystem-vision.md)
- [FMS index](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/feature-module-standard/README.md)
- [Get Modular Consumer Module Standard](https://github.com/agent-teams-ai/get-modular/blob/main/docs/architecture/common-assembly.md#consumer-module-standard)
- [Development tools catalog](https://github.com/agent-teams-ai/.github/blob/main/docs/development-tools.md)
- [Engineering Foundation consumer adoption](https://github.com/agent-teams-ai/engineering-foundation/blob/main/docs/development/consumer-adoption.md)
- [Commit and PR authorship](https://github.com/agent-teams-ai/.github/blob/main/GOVERNANCE.md#commit-and-pull-request-authorship)

Use exact reviewed public package and compiler pins, one real FMS profile,
actual CMS composition seams, and complete Foundation coverage. Do not add
older compatibility fields, fake receipts, empty feature folders, unowned
shared code, global service bags, runtime imports of development tooling,
or optional production packages without demonstrated need.

Every independently consumable package has one owning capability contract,
curated public exports and independent installed-consumer evidence. Pure
functions remain ordinary static imports; genuine selectable implementations
and Host composition use the adopted CMS. Do not manufacture module entries
for parsers, DTOs or functions. Consumer authority, data and resources retain
their owners. Do not expand Task Verification or the delegated sync work.

First compare existing libraries, exact owner sources and accepted decisions.
Record alternatives, P/T LOC, engineer-days and U/N/C ratings for substantive
unresolved choices. Use independent expected results and negative controls;
record exact-source review and CI separately. Push useful reviewed checkpoints
to the owning PR; never claim unexecuted gates, public releases or adoption.
