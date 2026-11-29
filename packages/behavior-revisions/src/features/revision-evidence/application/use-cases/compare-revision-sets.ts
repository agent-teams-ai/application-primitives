export type Observation =
  | Readonly<{ state: "known"; revision: string }>
  | Readonly<{ state: "unknown"; reason: "unobserved" | "unavailable" }>;

export interface Scope {
  readonly contract: string;
  readonly revision: string;
  readonly scope: string;
}

export interface Spec extends Scope {
  readonly schemaVersion: 1;
  readonly required: readonly string[];
  readonly optional: readonly string[];
}

export interface Snapshot extends Scope {
  readonly schemaVersion: 1;
  readonly entries: readonly Readonly<{ key: string; observation: Observation }>[];
}

export type Status = "added" | "removed" | "unchanged" | "changed" | "unknown";

export type Outcome =
  | Readonly<{ kind: "refused"; reason: "invalid-spec" | "invalid-snapshot" | "scope-mismatch" }>
  | Readonly<{
      kind: "compared";
      complete: boolean;
      changes: readonly Readonly<{ key: string; status: Status }>[];
    }>;

const MAX_KEYS = 128;
const MAX_TEXT = 256;
const MAX_REVISION = 512;
const encoder = new TextEncoder();

function record(value: unknown, keys: readonly string[]): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const proto: unknown = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) {
    return false;
  }
  return Reflect.ownKeys(value).length === keys.length && keys.every((key) => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    return descriptor !== undefined && "value" in descriptor;
  });
}

// Ordinary dense plain arrays only, without holes or accessor indices.
function dense(value: unknown): value is readonly unknown[] {
  if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype ||
    value.length > MAX_KEYS || Reflect.ownKeys(value).length !== value.length + 1) {
    return false;
  }
  for (let i = 0; i < value.length; i += 1) {
    const descriptor = Object.getOwnPropertyDescriptor(value, String(i));
    if (descriptor === undefined || !("value" in descriptor)) {
      return false;
    }
  }
  return true;
}

function bounded(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.length > 0 &&
    value.length <= limit && !/[\uD800-\uDFFF]/u.test(value) &&
    encoder.encode(value).length <= limit;
}

function validScope(value: Record<string, unknown>): value is Record<string, unknown> & Scope {
  return bounded(value.contract, MAX_TEXT) && bounded(value.revision, MAX_TEXT) &&
    bounded(value.scope, MAX_TEXT);
}

type AdmittedSpec = Readonly<{
  scope: Scope;
  allowed: ReadonlySet<string>;
  required: ReadonlySet<string>;
}>;

function admitSpec(spec: unknown): AdmittedSpec | undefined {
  if (!record(spec, ["schemaVersion", "contract", "revision", "scope", "required", "optional"]) ||
    spec.schemaVersion !== 1 || !validScope(spec) || !dense(spec.required) || !dense(spec.optional) ||
    spec.required.length + spec.optional.length > MAX_KEYS) {
    return undefined;
  }
  const allowed = new Set<string>();
  const required = new Set<string>();
  for (const [list, isRequired] of [[spec.required, true], [spec.optional, false]] as const) {
    for (const key of list) {
      if (!bounded(key, MAX_TEXT) || allowed.has(key)) {
        return undefined;
      }
      allowed.add(key);
      if (isRequired) {
        required.add(key);
      }
    }
  }
  return { scope: spec, allowed, required };
}

function snapshotRecord(value: unknown): (Record<string, unknown> & Scope) | undefined {
  if (!record(value, ["schemaVersion", "contract", "revision", "scope", "entries"]) ||
    value.schemaVersion !== 1 || !validScope(value)) {
    return undefined;
  }
  return value;
}

function matches(spec: Scope, snapshot: Scope): boolean {
  return spec.contract === snapshot.contract &&
    spec.revision === snapshot.revision && spec.scope === snapshot.scope;
}

function readObservation(value: unknown): Observation | undefined {
  if (record(value, ["state", "revision"]) &&
    value.state === "known" && bounded(value.revision, MAX_REVISION)) {
    return { state: "known", revision: value.revision };
  }
  if (record(value, ["state", "reason"]) && value.state === "unknown" &&
    (value.reason === "unobserved" || value.reason === "unavailable")) {
    return { state: "unknown", reason: value.reason };
  }
  return undefined;
}

function index(snapshot: Record<string, unknown>, spec: AdmittedSpec): Map<string, Observation> | undefined {
  if (!dense(snapshot.entries)) {
    return undefined;
  }
  // The count and per-string bounds imply an aggregate string budget below
  // 128 KiB: 3 scope coordinates + 128 * (key + revision + fixed state labels).
  const result = new Map<string, Observation>();
  for (const entry of snapshot.entries) {
    if (!record(entry, ["key", "observation"]) || !bounded(entry.key, MAX_TEXT) ||
      !spec.allowed.has(entry.key) || result.has(entry.key)) {
      return undefined;
    }
    const observation = readObservation(entry.observation);
    if (observation === undefined) {
      return undefined;
    }
    result.set(entry.key, observation);
  }
  for (const key of spec.required) {
    if (!result.has(key)) {
      return undefined;
    }
  }
  return result;
}

function status(before: Observation | undefined, after: Observation | undefined): Status {
  if (before?.state === "unknown" || after?.state === "unknown") {
    return "unknown";
  }
  if (before === undefined) {
    return "added";
  }
  if (after === undefined) {
    return "removed";
  }
  return before.revision === after.revision ? "unchanged" : "changed";
}

function compareInputs(spec: unknown, before: unknown, after: unknown): Outcome {
  const admitted = admitSpec(spec);
  if (admitted === undefined) {
    return { kind: "refused", reason: "invalid-spec" };
  }
  const leftInput = snapshotRecord(before);
  const rightInput = snapshotRecord(after);
  if (leftInput === undefined || rightInput === undefined) {
    return { kind: "refused", reason: "invalid-snapshot" };
  }
  if (!matches(admitted.scope, leftInput) || !matches(admitted.scope, rightInput)) {
    return { kind: "refused", reason: "scope-mismatch" };
  }
  const left = index(leftInput, admitted);
  const right = index(rightInput, admitted);
  if (left === undefined || right === undefined) {
    return { kind: "refused", reason: "invalid-snapshot" };
  }
  const keys = [...new Set([...left.keys(), ...right.keys()])].toSorted(
    (a, b) => a < b ? -1 : a > b ? 1 : 0,
  );
  const changes = keys.map((key) => ({ key, status: status(left.get(key), right.get(key)) }));
  return { kind: "compared", complete: changes.every((change) => change.status !== "unknown"), changes };
}

/** Comparison of trusted plain data, not a hostile object or wire decoder. */
export function compareRevisionSets(spec: Spec, before: Snapshot, after: Snapshot): Outcome {
  return compareInputs(spec, before, after);
}
