import assert from "node:assert/strict";
import { compareRevisionSets } from "@agent-teams/behavior-revisions";
const scope = { contract: "binding", revision: "1", scope: "session-1" };
const spec = { ...scope, required: ["requested", "observed"], optional: [] };
const requested = { key: "requested", observation: { state: "known", revision: "B1" } };
const before = { ...scope, entries: [requested, { key: "observed", observation: { state: "known", revision: "B1" } }] };
const after = { ...scope, entries: [requested, { key: "observed", observation: { state: "unknown" } }] };
assert.deepEqual(compareRevisionSets(spec, before, after), { kind: "compared", complete: false, changes: [{ key: "observed", status: "unknown" }, { key: "requested", status: "unchanged" }] });
assert.deepEqual(compareRevisionSets(spec, before, { ...scope, entries: [requested] }), { kind: "refused", reason: "invalid-snapshot" });
