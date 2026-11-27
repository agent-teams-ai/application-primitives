import { test } from "node:test";
import assert from "node:assert/strict";
import { compare, type Observation, type Scope, type Snapshot, type Spec } from "./compare.ts";

const run = { contract: "run-plan", revision: "1", scope: "run-1" };
const runtime = { contract: "binding", revision: "1", scope: "session-1" };
const known = (revision: string): Observation => ({ state: "known", revision });
const unknown: Observation = { state: "unknown" };
function snapshot(scope: Scope, entries: readonly (readonly [string, Observation])[]): Snapshot {
  return { ...scope, entries: entries.map(([key, observation]) => ({ key, observation })) };
}

test("Orchestrator: compare topology and policy, not run authority", () => {
  const spec: Spec = { ...run, required: ["topology", "policy"], optional: [] };
  const before = snapshot(run, [["topology", known("T1")], ["policy", known("P1")]]);
  const after = snapshot(run, [["policy", known("P2")], ["topology", known("T1")]]);
  assert.deepEqual(compare(spec, before, after), {
    kind: "compared", complete: true,
    changes: [{ key: "policy", status: "changed" }, { key: "topology", status: "unchanged" }],
  });
});

test("Runtime: missing observation differs from explicit unknown", () => {
  const spec = { ...runtime, required: ["requested", "observed"], optional: [] };
  const before = snapshot(runtime, [["requested", known("B1")], ["observed", known("B1")]]);
  assert.deepEqual(compare(spec, before, snapshot(runtime, [["requested", known("B1")], ["observed", unknown]])), {
    kind: "compared", complete: false,
    changes: [{ key: "observed", status: "unknown" }, { key: "requested", status: "unchanged" }],
  });
  assert.deepEqual(compare(spec, before, snapshot(runtime, [["requested", known("B1")]])),
    { kind: "refused", reason: "invalid-snapshot" });
});

test("closed optional observation matrix", () => {
  const spec = { ...run, required: [], optional: ["k"] };
  const observations = [undefined, known("a"), unknown] as const;
  const expected = [[undefined, "added", "unknown"], ["removed", "unchanged", "unknown"], ["unknown", "unknown", "unknown"]] as const;
  for (const [i, left] of observations.entries()) {
    for (const [j, right] of observations.entries()) {
      const want = expected[i]?.[j];
      assert.deepEqual(compare(spec, snapshot(run, left ? [["k", left]] : []),
        snapshot(run, right ? [["k", right]] : [])), {
        kind: "compared", complete: want !== "unknown",
        changes: want === undefined ? [] : [{ key: "k", status: want }],
      });
    }
  }
});

test("refuses scope, duplicated membership, undeclared keys and oversized input", () => {
  const empty = snapshot(run, []);
  assert.deepEqual(compare({ ...run, required: [], optional: [] }, empty, snapshot(runtime, [])),
    { kind: "refused", reason: "scope-mismatch" });
  assert.deepEqual(compare({ ...run, required: ["x"], optional: ["x"] }, empty, empty),
    { kind: "refused", reason: "invalid-spec" });
  assert.deepEqual(compare({ ...run, required: [], optional: [] }, empty, snapshot(run, [["x", known("a")]])),
    { kind: "refused", reason: "invalid-snapshot" });
  assert.deepEqual(compare({ ...run, required: [], optional: Array.from({length: 129}, (_, i) => String(i)) }, empty, empty),
    { kind: "refused", reason: "invalid-spec" });
});

test("changed and unknown coexist; no mutation of input order", () => {
  const spec = { ...run, required: ["a", "b"], optional: [] };
  const before = snapshot(run, [["b", known("1")], ["a", known("1")]]);
  const after = snapshot(run, [["b", unknown], ["a", known("2")]]);
  assert.deepEqual(compare(spec, before, after), { kind: "compared", complete: false,
    changes: [{ key: "a", status: "changed" }, { key: "b", status: "unknown" }] });
  assert.equal(before.entries[0]?.key, "b");
});
