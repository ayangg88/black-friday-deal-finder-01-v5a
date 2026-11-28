// PriceLedger Apex — static build entry.
// Copies the app into the output dir, copies any screenshots, and writes
// the make.fun dossier (text, screenshots, app files) for the judge.

import { cp, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const repoDir = process.cwd();

await mkdir(outDir, { recursive: true });
await cp(join(repoDir, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(repoDir, "screenshots");
if (existsSync(shotsDir)) {
  await cp(shotsDir, join(outDir, "screenshots"), { recursive: true });
}

// buildDossier returns the dossier as canonical JSON bytes (Uint8Array),
// so write those bytes straight to dossier.json.
const dossier = await buildDossier(repoDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

await writeFile(join(outDir, "dossier.json"), dossier);
console.log("Wrote", join(outDir, "dossier.json"));
