import { test } from "node:test";
import assert from "node:assert/strict";
import { compareRevisionSets as compare, type Observation, type Scope, type Snapshot, type Spec } from "../../../src/features/revision-evidence/application/use-cases/compare-revision-sets.ts";

const run = { schemaVersion: 1 as const, contract: "run-plan", revision: "1", scope: "run-1" };
const runtime = { schemaVersion: 1 as const, contract: "binding", revision: "1", scope: "session-1" };
const known = (revision: string): Observation => ({ state: "known", revision });
const unknown: Observation = { state: "unknown", reason: "unobserved" };
function snapshot(scope: Scope, entries: readonly (readonly [string, Observation])[]): Snapshot {
  return { ...scope, schemaVersion: 1, entries: entries.map(([key, observation]) => ({ key, observation })) };
}

await test("Orchestrator: compare topology and policy, not run authority", () => {
  const spec: Spec = { ...run, required: ["topology", "policy"], optional: [] };
  const before = snapshot(run, [["topology", known("T1")], ["policy", known("P1")]]);
  const after = snapshot(run, [["policy", known("P2")], ["topology", known("T1")]]);
  assert.deepEqual(compare(spec, before, after), {
    kind: "compared", complete: true,
    changes: [{ key: "policy", status: "changed" }, { key: "topology", status: "unchanged" }],
  });
});

await test("Runtime: missing observation differs from explicit unknown", () => {
  const spec = { ...runtime, required: ["requested", "observed"], optional: [] };
  const before = snapshot(runtime, [["requested", known("B1")], ["observed", known("B1")]]);
  assert.deepEqual(compare(spec, before, snapshot(runtime, [["requested", known("B1")], ["observed", unknown]])), {
    kind: "compared", complete: false,
    changes: [{ key: "observed", status: "unknown" }, { key: "requested", status: "unchanged" }],
  });
  assert.deepEqual(compare(spec, before, snapshot(runtime, [["requested", known("B1")]])),
    { kind: "refused", reason: "invalid-snapshot" });
});

await test("closed optional observation matrix", () => {
  const spec = { ...run, required: [], optional: ["k"] };
  const observations = [undefined, known("a"), unknown] as const;
  const expected = [[undefined, "added", "unknown"], ["removed", "unchanged", "unknown"], ["unknown", "unknown", "unknown"]] as const;
  for (const [i, left] of observations.entries()) {
    for (const [j, right] of observations.entries()) {
      const want = expected[i]?.[j];
      assert.deepEqual(compare(spec, snapshot(run, left !== undefined ? [["k", left]] : []),
        snapshot(run, right !== undefined ? [["k", right]] : [])), {
        kind: "compared", complete: want !== "unknown",
        changes: want === undefined ? [] : [{ key: "k", status: want }],
      });
    }
  }
});

await test("refuses scope, duplicated membership, undeclared keys and oversized input", () => {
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

await test("changed and unknown coexist; no mutation of input order", () => {
  const spec = { ...run, required: ["a", "b"], optional: [] };
  const before = snapshot(run, [["b", known("1")], ["a", known("1")]]);
  const after = snapshot(run, [["b", unknown], ["a", known("2")]]);
  assert.deepEqual(compare(spec, before, after), { kind: "compared", complete: false,
    changes: [{ key: "a", status: "changed" }, { key: "b", status: "unknown" }] });
  assert.equal(before.entries[0]?.key, "b");
});

await test("closed records reject extra and accessor fields without reading accessors", () => {
  const spec: Spec = { ...run, required: ["k"], optional: [] };
  const good = snapshot(run, [["k", known("a")]]);
  const extra = { ...good, extra: true };
  assert.deepEqual(compare(spec, good, extra),
    { kind: "refused", reason: "invalid-snapshot" });
  const extraObservation = { state: "unknown", reason: "unobserved", revision: "a" } as const;
  assert.deepEqual(compare(spec, good, snapshot(run, [["k", extraObservation]])),
    { kind: "refused", reason: "invalid-snapshot" });
  const accessor = { ...good, get entries(): Snapshot["entries"] { throw new Error("must not read"); } };
  assert.deepEqual(compare(spec, good, accessor), { kind: "refused", reason: "invalid-snapshot" });
});

await test("UTF-8 bounds and Unicode identity are exact", () => {
  const key = "😀".repeat(64);
  const spec = { ...run, required: [key], optional: [] };
  const good = snapshot(run, [[key, known("é".repeat(256))]]);
  assert.deepEqual(compare(spec, good, good), {
    kind: "compared", complete: true, changes: [{ key, status: "unchanged" }],
  });
  for (const invalid of ["\ud800", "😀".repeat(65), ""]) {
    assert.deepEqual(compare({ ...run, required: [invalid], optional: [] }, good, good),
      { kind: "refused", reason: "invalid-spec" });
  }
  assert.deepEqual(compare(spec, good, snapshot(run, [[key, known("é".repeat(257))]])),
    { kind: "refused", reason: "invalid-snapshot" });
  const unicode = { ...run, required: ["é", "e\u0301"], optional: [] };
  const both = snapshot(run, [["é", known("1")], ["e\u0301", known("2")]]);
  assert.deepEqual(compare(unicode, both, both), { kind: "compared", complete: true,
    changes: [{ key: "e\u0301", status: "unchanged" }, { key: "é", status: "unchanged" }] });
});

await test("duplicate observations refuse; successful output is detached", () => {
  const spec = { ...run, required: ["k"], optional: [] };
  const left = snapshot(run, [["k", known("a")]]);
  const right = snapshot(run, [["k", known("b")]]);
  assert.deepEqual(compare(spec, left, snapshot(run, [["k", known("a")], ["k", known("b")]])),
    { kind: "refused", reason: "invalid-snapshot" });
  const result = compare(spec, left, right);
  const entry = right.entries[0];
  assert.ok(entry);
  Object.assign(entry, { key: "other" });
  assert.deepEqual(result, { kind: "compared", complete: true, changes: [{ key: "k", status: "changed" }] });
});

await test("schema, observation reason, dense arrays and accessor indices are checked", () => {
  const spec: Spec = { ...run, required: ["k"], optional: [] };
  const good = snapshot(run, [["k", known("a")]]);
  const invalidVersion = { ...good };
  Object.assign(invalidVersion, { schemaVersion: 2 });
  assert.deepEqual(compare(spec, good, invalidVersion),
    { kind: "refused", reason: "invalid-snapshot" });
  const badObservation: Observation = { ...unknown };
  Object.assign(badObservation, { reason: "other" });
  assert.deepEqual(compare(spec, good, snapshot(run, [["k", badObservation]])),
    { kind: "refused", reason: "invalid-snapshot" });
  const entries = [...good.entries];
  Object.defineProperty(entries, "0", { get() { throw new Error("must not read index"); } });
  assert.deepEqual(compare(spec, good, { ...good, entries }),
    { kind: "refused", reason: "invalid-snapshot" });
  const sparse = [...good.entries];
  assert.ok(Reflect.deleteProperty(sparse, "0"));
  assert.deepEqual(compare(spec, good, { ...good, entries: sparse }),
    { kind: "refused", reason: "invalid-snapshot" });
});
