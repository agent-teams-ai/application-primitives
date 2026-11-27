export type Observation =
  | Readonly<{ state: "known"; revision: string }>
  | Readonly<{ state: "unknown" }>;

export interface Scope {
  readonly contract: string;
  readonly revision: string;
  readonly scope: string;
}

export interface Spec extends Scope {
  readonly required: readonly string[];
  readonly optional: readonly string[];
}

export interface Snapshot extends Scope {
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

function bounded(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.length > 0 &&
    value.length <= limit && !/[\uD800-\uDFFF]/u.test(value) &&
    encoder.encode(value).length <= limit;
}

function validScope(value: Scope): boolean {
  return bounded(value.contract, MAX_TEXT) && bounded(value.revision, MAX_TEXT) &&
    bounded(value.scope, MAX_TEXT);
}

function matches(spec: Scope, snapshot: Scope): boolean {
  return spec.contract === snapshot.contract &&
    spec.revision === snapshot.revision && spec.scope === snapshot.scope;
}

function index(snapshot: Snapshot, allowed: ReadonlySet<string>,
  required: readonly string[]): Map<string, Observation> | undefined {
  if (!Array.isArray(snapshot.entries) || snapshot.entries.length > MAX_KEYS) return;
  const result = new Map<string, Observation>();
  for (const entry of snapshot.entries) {
    if (!entry || !bounded(entry.key, MAX_TEXT) ||
      !allowed.has(entry.key) || result.has(entry.key)) return;
    const observation = entry.observation;
    if (!observation || typeof observation !== "object") return;
    if (observation.state === "known" && bounded(observation.revision, MAX_REVISION)) {
      result.set(entry.key, { state: "known", revision: observation.revision });
    } else if (observation.state === "unknown") {
      result.set(entry.key, { state: "unknown" });
    } else return;
  }
  if (required.some(key => !result.has(key))) return;
  return result;
}

function status(before: Observation | undefined, after: Observation | undefined): Status {
  if (before?.state === "unknown" || after?.state === "unknown") return "unknown";
  if (!before) return "added";
  if (!after) return "removed";
  return before.revision === after.revision ? "unchanged" : "changed";
}

/** TEST-only comparison of trusted plain data, not an untrusted wire decoder. */
export function compare(spec: Spec, before: Snapshot, after: Snapshot): Outcome {
  if (!validScope(spec) || !Array.isArray(spec.required) || !Array.isArray(spec.optional) ||
    spec.required.length + spec.optional.length > MAX_KEYS) {
    return { kind: "refused", reason: "invalid-spec" };
  }
  const allowed = new Set<string>();
  for (const key of [...spec.required, ...spec.optional]) {
    if (!bounded(key, MAX_TEXT) || allowed.has(key)) return { kind: "refused", reason: "invalid-spec" };
    allowed.add(key);
  }
  if (!matches(spec, before) || !matches(spec, after)) return { kind: "refused", reason: "scope-mismatch" };
  const left = index(before, allowed, spec.required);
  const right = index(after, allowed, spec.required);
  if (!left || !right) return { kind: "refused", reason: "invalid-snapshot" };
  const keys = [...new Set([...left.keys(), ...right.keys()])].sort();
  const changes = keys.map(key => ({ key, status: status(left.get(key), right.get(key)) }));
  return { kind: "compared", complete: changes.every(change => change.status !== "unknown"), changes };
}
