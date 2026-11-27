import assert from "node:assert/strict";
import { compareRevisionSets } from "@agent-teams/behavior-revisions";
const scope = { contract: "run-plan", revision: "1", scope: "run-1" };
const spec = { ...scope, required: ["topology", "policy"], optional: [] };
const snapshot = (policy) => ({ ...scope, entries: [{ key: "topology", observation: { state: "known", revision: "T1" } }, { key: "policy", observation: { state: "known", revision: policy } }] });
assert.deepEqual(compareRevisionSets(spec, snapshot("P1"), snapshot("P2")), { kind: "compared", complete: true, changes: [{ key: "policy", status: "changed" }, { key: "topology", status: "unchanged" }] });
assert.equal(compareRevisionSets(spec, snapshot("P1"), { ...snapshot("P2"), scope: "different" }).kind, "refused");
