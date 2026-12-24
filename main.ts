// Boost-x entry checker, edition of 24 December 2026.
//
// The real entry is the set of quote posts on X named in POSTS.json.
// This program validates that list locally and mirrors it, byte for
// byte, into the output folder. It also prints a one-line summary so
// a human running it by hand can see what was accepted. Only the
// Node standard library is used, and nothing touches the network.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

function fail(reason: string): never {
  throw new Error(`POSTS.json rejected: ${reason}`);
}

let document: unknown;
try {
  document = JSON.parse(readFileSync(sourcePath, "utf8"));
} catch {
  fail("the file does not parse as JSON");
}

if (typeof document !== "object" || document === null || Array.isArray(document)) {
  fail('expected an object shaped like {"posts": [...]}');
}

const posts = (document as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('the "posts" field must be an array');
}
if (posts.length === 0 || posts.length > 4) {
  fail(`between 1 and 4 posts are allowed, found ${posts.length}`);
}

// A valid entry names status pages on x.com or twitter.com, every
// one of them written by the same account, with no repeats.
const statusPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/;

const seenStatusIds = new Set<string>();
let account: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    fail("every post must be given as a string address");
  }
  const match = statusPattern.exec(entry.trim());
  if (match === null) {
    fail(`not an X status address: ${entry}`);
  }
  const author = match[1].toLowerCase();
  const statusId = match[2];
  if (account === null) {
    account = author;
  } else if (author !== account) {
    fail("all posts must belong to a single X account");
  }
  if (seenStatusIds.has(statusId)) {
    fail(`the same post is named twice: ${entry}`);
  }
  seenStatusIds.add(statusId);
}

// Everything checks out: mirror the list exactly as written and
// report a short summary of what was accepted.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
console.log(`accepted ${posts.length} post(s) from @${account}`);
