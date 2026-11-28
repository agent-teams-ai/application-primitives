import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = process.cwd();
const packageRoot = resolve("packages/behavior-revisions");
const temp = await mkdtemp(join(tmpdir(), "primitives-packed-"));
function pnpm(args: string[], cwd: string): void {
  execFileSync("pnpm", args, { cwd, stdio: "inherit" });
}
const dependencyFields = [
  "dependencies",
  "optionalDependencies",
  "peerDependencies",
  "peerDependenciesMeta",
  "bundleDependencies",
  "bundledDependencies",
] as const;
function assertDependencyFreeManifest(manifest: unknown): asserts manifest is Record<string, unknown> {
  assert.ok(typeof manifest === "object" && manifest !== null && !Array.isArray(manifest));
  for (const field of dependencyFields) {
    assert.ok(!(field in manifest), `Packed manifest must not declare ${field}`);
  }
}
try {
  pnpm(["pack", "--pack-destination", temp], packageRoot);
  const archive = join(temp, "agent-teams-behavior-revisions-0.0.0.tgz");
  console.log("Packed SHA-256:", createHash("sha256").update(await readFile(archive)).digest("hex"));
  for (const fixture of ["run", "runtime"]) {
    const cwd = join(temp, fixture);
    await mkdir(cwd);
    const source = await readFile(join(packageRoot, "tests/features/revision-evidence/consumers", fixture + ".ts"), "utf8");
    // Same independent oracle, with exactly the public package boundary
    // substituted for its workspace source entrypoint in the isolated consumer.
    const sourceImport = 'from "../../../../src/index.ts"';
    assert.equal(source.split(sourceImport).length, 2);
    await writeFile(join(cwd, "check.ts"), source.replace(sourceImport, 'from "@agent-teams/behavior-revisions"'));
    await writeFile(join(cwd, "package.json"), JSON.stringify({ private: true, type: "module",
      packageManager: "pnpm@11.20.0", dependencies: { "@agent-teams/behavior-revisions": "file:" + archive } }));
    await writeFile(join(cwd, ".npmrc"), "ignore-scripts=true\n");
    pnpm(["install", "--ignore-scripts", "--offline"], cwd);
    pnpm(["install", "--frozen-lockfile", "--ignore-scripts", "--offline"], cwd);
    const manifest: unknown = JSON.parse(await readFile(join(cwd, "node_modules/@agent-teams/behavior-revisions/package.json"), "utf8"));
    assertDependencyFreeManifest(manifest);
    for (const field of dependencyFields) {
      assert.throws(
        () => {
          assertDependencyFreeManifest({ ...manifest, [field]: {} });
        },
        { message: `Packed manifest must not declare ${field}` },
      );
    }
    // Strict declaration check against the installed artifact, with the producer's admitted compiler.
    await writeFile(join(cwd, "tsconfig.json"), JSON.stringify({ compilerOptions: {
      target: "ES2024", module: "NodeNext", moduleResolution: "NodeNext", strict: true,
      noUncheckedIndexedAccess: true, exactOptionalPropertyTypes: true, noEmit: true,
      typeRoots: [join(root, "node_modules/@types")], types: ["node"],
    }, files: ["check.ts"] }));
    pnpm(["exec", "stack-toolchain", "compile", "--project", join(cwd, "tsconfig.json")], root);
    execFileSync(process.execPath, ["check.ts"], { cwd, stdio: "inherit" });
    console.log("Installed consumer passed:", fixture);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
