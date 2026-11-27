/**
 * One Word for Your Wi-Fi — make.fun bounty
 * u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72
 *
 * Writes exactly one word describing the entrant's Wi-Fi to
 * <output dir>/entry.txt — nothing else, no trailing newline.
 *
 * The word is "ghosting": home Wi-Fi's defining trick is not being
 * slow, it is vanishing mid-call, mid-game, mid-sentence — full bars,
 * no connection, no explanation, no goodbye. The router ghosts you
 * like a bad date leaving you on read.
 */

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one word, 8 characters, describing the Wi-Fi as lived.
const ENTRY_WORD = "ghosting";

// The grader's output directory; overridable for local runs.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

/**
 * A valid entry is a single word: 1-20 characters, no whitespace
 * anywhere, not only whitespace. Anything else is refused by the
 * sealed scorer, so refuse it here first, loudly.
 */
function validateWord(word: string): void {
  if (word.length === 0) {
    throw new Error("entry word is empty");
  }
  if (word.length > 20) {
    throw new Error(`entry word is ${word.length} chars, over the 20-char limit`);
  }
  if (/\s/.test(word)) {
    throw new Error("entry word must be a single word with no whitespace");
  }
  // One word means letters only: no punctuation, digits or separators
  // that would make the judge read two things instead of one.
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("entry word must contain letters only");
  }
}

/**
 * Clear the CONTENTS of the output directory so a stale entry can
 * never survive into this run. The directory itself is never removed:
 * for the grader it is a mount point, and deleting it fails the run.
 */
function clearOutputContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  validateWord(ENTRY_WORD);
  clearOutputContents(OUTPUT_DIR);
  writeFileSync(ENTRY_PATH, ENTRY_WORD, "utf8");

  // Post-write self-check: re-read the raw bytes and demand byte-for-
  // byte equality, so a bad write, a stray newline or an encoding
  // surprise can never silently pass as an entry.
  const writtenBytes = readFileSync(ENTRY_PATH);
  const expectedBytes = Buffer.from(ENTRY_WORD, "utf8");
  if (!writtenBytes.equals(expectedBytes)) {
    throw new Error(
      `entry.txt mismatch: expected ${expectedBytes.toString("hex")}, got ${writtenBytes.toString("hex")}`,
    );
  }
  const bytes = writtenBytes.length;
  console.log(`wrote ${bytes} bytes to ${ENTRY_PATH}: ${JSON.stringify(ENTRY_WORD)}`);
}

main();
