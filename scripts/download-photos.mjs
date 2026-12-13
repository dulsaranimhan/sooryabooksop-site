// Downloads every product photo (and the hero image) from the shop's current website
// into /public so the new site no longer depends on the old one.
//
//   npm run photos
//
// Needs Node 18+ and internet access. Safe to re-run: files that already exist are skipped.

import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://sooryabookshop.com.lk";
const products = JSON.parse(await readFile(path.join(root, "data/products.json"), "utf8"));

const jobs = [{ url: `${ORIGIN}/atlas-stationery-hero.png`, file: path.join(root, "public/hero.png") }];
for (const file of new Set(products.map((p) => p.image).filter(Boolean))) {
  jobs.push({ url: `${ORIGIN}/products/${file}`, file: path.join(root, "public/products", file) });
}

await mkdir(path.join(root, "public/products"), { recursive: true });

const exists = (f) => access(f).then(() => true, () => false);
let done = 0;
let skipped = 0;
const failed = [];

async function run(job) {
  if (await exists(job.file)) {
    skipped++;
    return;
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(job.url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await writeFile(job.file, Buffer.from(await res.arrayBuffer()));
      done++;
      return;
    } catch (err) {
      if (attempt === 3) failed.push(`${job.url} (${err.message})`);
      else await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
}

const queue = [...jobs];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) await run(queue.shift());
  })
);

console.log(`Downloaded ${done}, already present ${skipped}, failed ${failed.length}, total ${jobs.length}.`);
if (failed.length) {
  console.log("Failed:\n" + failed.map((f) => " - " + f).join("\n"));
  process.exitCode = 1;
} else {
  await writeFile(path.join(root, ".env.local"), "NEXT_PUBLIC_LOCAL_PHOTOS=1\n", { flag: "a" });
  console.log("Photos are in /public. .env.local now sets NEXT_PUBLIC_LOCAL_PHOTOS=1. Restart `npm run dev` if it is running.");
}
