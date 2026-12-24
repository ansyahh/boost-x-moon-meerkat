// Entry program for the make.fun boost-x bounty, 24 December 2026 edition.
//
// The entry itself lives on X: up to four quote posts listed in POSTS.json.
// This program's only job is to sanity-check that list and copy it,
// unchanged, into the output directory. Node 22 standard library only,
// no network, deterministic output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const raw = readFileSync(sourcePath, "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error('POSTS.json must be an object like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  throw new Error('POSTS.json must carry a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json must name 1 to 4 posts, got ${posts.length}`);
}

// Each named post must be an x.com (or twitter.com) status address, every
// one from the same account, and none of them named twice.
const addressPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/;

const seenIds = new Set<string>();
let handle: string | null = null;

for (const item of posts) {
  if (typeof item !== "string") {
    throw new Error("every item in posts must be a string address");
  }
  const match = addressPattern.exec(item.trim());
  if (match === null) {
    throw new Error(`not an X post address: ${item}`);
  }
  const [, author, id] = match;
  if (handle === null) {
    handle = author.toLowerCase();
  } else if (author.toLowerCase() !== handle) {
    throw new Error("all posts must come from one X account");
  }
  if (seenIds.has(id)) {
    throw new Error(`post named twice: ${item}`);
  }
  seenIds.add(id);
}

// The list checks out: hand it over exactly as written.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
