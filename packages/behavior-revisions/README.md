# Behavior Revisions — private TEST candidate

One synchronous, bounded comparison of owner-scoped revision evidence.
No external runtime dependencies, authorization, storage or compatibility
decision. See the [local TEST decision](../../docs/decisions/0001-behavior-revisions-test-profile.md).

```ts
import { compareRevisionSets } from "@agent-teams/behavior-revisions";
const scope = { schemaVersion: 1 as const, contract: "run", revision: "1", scope: "run-1" };
const spec = { ...scope, required: ["policy"], optional: [] };
const before = { ...scope, entries: [{ key: "policy", observation: { state: "known" as const, revision: "1" } }] };
const after = { ...scope, entries: [{ key: "policy", observation: { state: "unknown" as const, reason: "unobserved" as const } }] };
const outcome = compareRevisionSets(spec, before, after);
// compared, complete: false, policy: unknown
```

Missing required keys refuse; absent optional keys mean known absence.
Unknown makes evidence incomplete. Only trusted plain records/dense
arrays are supported, not hostile objects or wire input. Maximum 128
keys, identifiers 256 UTF-8 bytes, revisions 512 bytes, aggregate
string budget 128 KiB per input. Output is detached and ordered by raw
UTF-16 keys. No raw revision values. Do not publish or adopt this
private TEST package as production.
