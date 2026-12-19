import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Deterministic copier: validate the shape of POSTS.json, then write its
// original bytes to the output directory unchanged. No network access, no
// clock reads, and no randomness, so every run produces identical output.
const inputDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function isValidPostsDocument(value: unknown): boolean {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const posts = (value as { posts?: unknown }).posts;
  return (
    Array.isArray(posts) &&
    posts.length >= 1 &&
    posts.length <= 4 &&
    posts.every((post) => typeof post === "string")
  );
}

let raw: Buffer;
try {
  raw = readFileSync(join(inputDir, "POSTS.json"));
} catch {
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  process.exit(1);
}

if (!isValidPostsDocument(parsed)) {
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
