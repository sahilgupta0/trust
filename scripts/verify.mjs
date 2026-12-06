import { spawnSync } from "node:child_process";
import process from "node:process";

const npm = process.env.npm_execpath;
if (!npm) {
  throw new Error("Run this script with npm run verify.");
}

for (const command of [
  "lint",
  "typecheck",
  "format:check",
  "test",
  "build",
  "test:e2e",
]) {
  const result = spawnSync(process.execPath, [npm, "run", command], {
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
