# Behavior Revisions (private TEST candidate)

A synchronous comparison of closed, scoped revision evidence. The A0 fixtures exercise different owner semantics; they justify investigating shared validation but are not actual product integrations. Use owner-issued opaque string keys and one caller-owned comparison spec. No retained state, I/O, external runtime dependencies, authorization or compatibility decision.

```ts
import { compareRevisionSets } from "@agent-teams/behavior-revisions";
const scope = { contract: "run", revision: "1", scope: "run-1" };
const spec = { ...scope, required: ["policy"], optional: [] };
const before = { ...scope, entries: [{ key: "policy", observation: { state: "known" as const, revision: "1" } }] };
const after = { ...scope, entries: [{ key: "policy", observation: { state: "unknown" as const } }] };
const outcome = compareRevisionSets(spec, before, after);
// compared, complete: false, policy: unknown
```

A missing required key is refused. An absent optional key means known absence. Unknown is incomplete. Only trusted plain records/arrays are supported, not hostile objects or untrusted wire input. Exact limits: 128 keys, identifiers 256 UTF-8 bytes, revisions 512 bytes, aggregate string budget 128 KiB per input. Output is detached and ordered by raw UTF-16 keys. No raw revision values in output.

This is a private candidate pending owner contract decision and full repository admission/Stack/FMS qualification. Do not publish or adopt in production yet.
