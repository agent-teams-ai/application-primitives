import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { parseModuleProfile } from "./module-profile.ts";

await test("the actual module profile is nonempty and the empty mutation is refused", async () => {
  const value: unknown = JSON.parse(
    await readFile("architecture/foundation/feature-modules.json", "utf8"),
  );
  assert.ok(typeof value === "object" && value !== null && !Array.isArray(value));
  assert.ok(parseModuleProfile(value).length > 0);
  assert.throws(
    () => parseModuleProfile({ ...value, modules: [] }),
    /FMS profile must declare at least one module/,
  );
});
