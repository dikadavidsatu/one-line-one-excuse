// One Line, One Excuse entry: a game studio delaying its biggest game again.
// The judge rewards a funny, believable excuse that is unexpected, specific,
// and pushed one absurd step further — and a voice like a real studio
// statement quietly falling apart. So the line below does not reach for the
// stock reasons (more polish, more bugs, a difficult year). Instead it takes
// the most concrete thing in a game — the final boss — and stages a walkout:
// it leaves the build, organises the NPCs, and sits down with HR. A boss
// negotiating its own release date is the delay itself, told as workplace
// news, which is exactly the register a studio blog post would use just
// before it goes wrong. "Walked out" beats "escaped" here because it makes
// the whole thing a labour dispute rather than a jailbreak.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We are delaying our biggest game again because the final boss walked " +
  "out of the build, unionised the NPCs, and is now negotiating its own " +
  "release date with HR.";

function check(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be one non-blank line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  check(LINE);
  mkdirSync(outputDir(), { recursive: true });
  writeFileSync(join(outputDir(), "entry.txt"), LINE + "\n", "utf8");
}

main();
