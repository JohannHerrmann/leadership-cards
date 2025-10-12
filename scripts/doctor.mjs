// scripts/doctor.mjs
import os from "node:os";
import process from "node:process";

const arch = process.arch;
const platform = process.platform;
const node = process.version;
const isRosetta = os.cpus()?.[0]?.model?.includes("Apple") && arch === "x64";

console.log("— LeaderShipCards Doctor —");
console.log({ platform, arch, node, isRosetta });

if (!/^v(18|20)\./.test(node)) {
  console.error("❌ Unsupported Node version. Use Node 18 LTS or 20 LTS.");
  process.exit(1);
}

if (isRosetta) {
  console.warn("⚠️  Running under Rosetta (x64 emulation) on Apple Silicon. Prefer native ARM terminal.");
}
console.log("✅ Environment looks fine for Vite/Rollup.");
