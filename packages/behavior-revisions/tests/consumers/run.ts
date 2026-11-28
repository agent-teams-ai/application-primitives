import assert from "node:assert/strict";
import { compareRevisionSets, type Spec, type Snapshot } from "@agent-teams/behavior-revisions";
const scope = { schemaVersion: 1 as const, contract: "run-plan", revision: "1", scope: "run-1" };
const spec: Spec = { ...scope, required: ["topology", "policy"], optional: [] };
const snapshot = (policy: string): Snapshot => ({ ...scope, entries: [
  { key: "topology", observation: { state: "known", revision: "T1" } },
  { key: "policy", observation: { state: "known", revision: policy } },
] });
assert.deepEqual(compareRevisionSets(spec, snapshot("P1"), snapshot("P2")), { kind: "compared", complete: true,
  changes: [{ key: "policy", status: "changed" }, { key: "topology", status: "unchanged" }] });
assert.equal(compareRevisionSets(spec, snapshot("P1"), { ...snapshot("P2"), scope: "different" }).kind, "refused");
