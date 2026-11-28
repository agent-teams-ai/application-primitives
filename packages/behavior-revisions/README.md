# Behavior Revisions — private TEST candidate

One synchronous bounded comparison of closed, owner-scoped revision evidence.
No external runtime dependencies, storage, authorization or compatibility claim.

```ts
import { compareRevisionSets, type Spec, type Snapshot } from "@agent-teams/behavior-revisions";
const scope = { schemaVersion: 1 as const, contract: "run-plan", revision: "1", scope: "run-1" };
const spec: Spec = { ...scope, required: ["topology", "policy"], optional: [] };
const snapshot = (policy: string): Snapshot => ({ ...scope, entries: [
  { key: "topology", observation: { state: "known", revision: "T1" } },
  { key: "policy", observation: { state: "known", revision: policy } },
] });
const result = compareRevisionSets(spec, snapshot("P1"), snapshot("P2"));
// compared, complete: true, policy changed, topology unchanged
```

The installed Run fixture exercises this example. Missing required keys
refuse; absent optional keys mean known absence. Unknown (unobserved or
unavailable) makes evidence incomplete. Only trusted plain records and
dense arrays, not hostile objects or wire input. Maximum 128 keys,
identifiers 256 UTF-8 bytes, revisions 512 bytes, aggregate string
budget 128 KiB per input. Detached ordered key/status output, no raw
revision values. Node 26 TEST profile only; no publication or production adoption.
