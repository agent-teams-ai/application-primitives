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
const MAX_BYTES = 128 * 1024;
const encoder = new TextEncoder();

function record(value: unknown, keys: readonly string[]): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) return false;
  const own = Reflect.ownKeys(value);
  return own.length === keys.length && keys.every(key => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    return descriptor !== undefined && "value" in descriptor;
  });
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

function matches(spec: Scope, snapshot: Scope): boolean {
  return spec.contract === snapshot.contract &&
    spec.revision === snapshot.revision && spec.scope === snapshot.scope;
}

function index(snapshot: Record<string, unknown>, allowed: ReadonlySet<string>,
  required: ReadonlySet<string>): Map<string, Observation> | undefined {
  if (!validScope(snapshot) || !Array.isArray(snapshot.entries) ||
    snapshot.entries.length > MAX_KEYS) return;
  let bytes = encoder.encode(snapshot.contract).length +
    encoder.encode(snapshot.revision).length + encoder.encode(snapshot.scope).length;
  const result = new Map<string, Observation>();
  for (const entry of snapshot.entries as unknown[]) {
    if (!record(entry, ["key", "observation"]) || !bounded(entry.key, MAX_TEXT) ||
      !allowed.has(entry.key) || result.has(entry.key)) return;
    bytes += encoder.encode(entry.key).length;
    const observation = entry.observation;
    if (record(observation, ["state", "revision"]) &&
      observation.state === "known" && bounded(observation.revision, MAX_REVISION)) {
      bytes += encoder.encode(observation.revision).length;
      result.set(entry.key, { state: "known", revision: observation.revision });
    } else if (record(observation, ["state"]) && observation.state === "unknown") {
      result.set(entry.key, { state: "unknown" });
    } else return;
    if (bytes > MAX_BYTES) return;
  }
  for (const key of required) if (!result.has(key)) return;
  return result;
}

function status(before: Observation | undefined, after: Observation | undefined): Status {
  if (before?.state === "unknown" || after?.state === "unknown") return "unknown";
  if (!before) return "added";
  if (!after) return "removed";
  return before.revision === after.revision ? "unchanged" : "changed";
}

/** Comparison of trusted plain data, not a hostile object or wire decoder. */
export function compareRevisionSets(spec: Spec, before: Snapshot, after: Snapshot): Outcome {
  if (!record(spec, ["contract", "revision", "scope", "required", "optional"]) ||
    !validScope(spec) || !Array.isArray(spec.required) || !Array.isArray(spec.optional) ||
    spec.required.length + spec.optional.length > MAX_KEYS) {
    return { kind: "refused", reason: "invalid-spec" };
  }
  const allowed = new Set<string>();
  const required = new Set<string>();
  let bytes = encoder.encode(spec.contract).length +
    encoder.encode(spec.revision).length + encoder.encode(spec.scope).length;
  for (const [list, isRequired] of [[spec.required, true], [spec.optional, false]] as const) {
    for (const key of list as readonly unknown[]) {
      if (!bounded(key, MAX_TEXT) || allowed.has(key)) return { kind: "refused", reason: "invalid-spec" };
      bytes += encoder.encode(key).length;
      if (bytes > MAX_BYTES) return { kind: "refused", reason: "invalid-spec" };
      allowed.add(key);
      if (isRequired) required.add(key);
    }
  }
  if (!record(before, ["contract", "revision", "scope", "entries"]) ||
    !record(after, ["contract", "revision", "scope", "entries"]) ||
    !validScope(before) || !validScope(after)) return { kind: "refused", reason: "invalid-snapshot" };
  if (!matches(spec, before) || !matches(spec, after)) return { kind: "refused", reason: "scope-mismatch" };
  const left = index(before, allowed, required);
  const right = index(after, allowed, required);
  if (!left || !right) return { kind: "refused", reason: "invalid-snapshot" };
  const keys = [...new Set([...left.keys(), ...right.keys()])].sort();
  const changes = keys.map(key => ({ key, status: status(left.get(key), right.get(key)) }));
  return { kind: "compared", complete: changes.every(change => change.status !== "unknown"), changes };
}
