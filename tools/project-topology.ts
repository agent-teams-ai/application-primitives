import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { projectQualitySourceTopology } from "@agent-teams/feature-module-standard/quality-topology";

const profilePath = "architecture/foundation/feature-modules.json";
const qualityPath = "architecture/foundation/quality-source-coverage.yaml";
const outputPath = "architecture/foundation/quality-source-topology.json";
const profileBytes = await readFile(profilePath, "utf8");
const qualityBytes = await readFile(qualityPath, "utf8");
const profile: unknown = JSON.parse(profileBytes);
const topology = {
  ...projectQualitySourceTopology(profile, "architecture/foundation/source-dependencies.yaml"),
  derivedFrom: [
    { path: profilePath, sha256: createHash("sha256").update(profileBytes).digest("hex") },
    { path: qualityPath, sha256: createHash("sha256").update(qualityBytes).digest("hex") },
  ],
};
if (process.argv[2] === "--write" && process.argv.length === 3) {
  await writeFile(outputPath, JSON.stringify(topology, null, 2) + "\n");
} else {
  assert.equal(process.argv.length, 2);
  const observed: unknown = JSON.parse(await readFile(outputPath, "utf8"));
  assert.deepEqual(observed, topology);
}
