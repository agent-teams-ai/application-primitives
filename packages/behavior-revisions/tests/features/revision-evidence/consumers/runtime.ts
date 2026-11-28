import assert from "node:assert/strict";
import { compareRevisionSets, type Spec, type Snapshot } from "@agent-teams/behavior-revisions";
const scope = { schemaVersion: 1 as const, contract: "binding", revision: "1", scope: "session-1" };
const spec: Spec = { ...scope, required: ["requested", "observed"], optional: [] };
const requested = { key: "requested", observation: { state: "known" as const, revision: "B1" } };
const before: Snapshot = { ...scope, entries: [requested, { key: "observed", observation: { state: "known", revision: "B1" } }] };
const after: Snapshot = { ...scope, entries: [requested, { key: "observed", observation: { state: "unknown", reason: "unobserved" } }] };
assert.deepEqual(compareRevisionSets(spec, before, after), { kind: "compared", complete: false,
  changes: [{ key: "observed", status: "unknown" }, { key: "requested", status: "unchanged" }] });
assert.deepEqual(compareRevisionSets(spec, before, { ...scope, entries: [requested] }),
  { kind: "refused", reason: "invalid-snapshot" });
