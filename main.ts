// Entry program for the news-image-20261205 bounty pool.
//
// The artwork itself lives beside this file as entry.jpg. My job here is
// deliberately boring: deliver those exact bytes to the grader's output
// location, unchanged, every single run. Determinism matters more than
// cleverness — the judge compares the picture, not the plumbing.

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor everything to this script's folder, never to the caller's cwd,
// so the grader can invoke us from anywhere and we still find the art.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.jpg");

// The source has to be there and has to be a plain file. Anything else
// (missing, a directory, a dangling path) is a hard failure: say why on
// stderr and exit non-zero rather than writing a bogus output.
if (!existsSync(sourcePath)) {
  console.error(`error: source picture not found at ${sourcePath}`);
  process.exit(1);
}
if (!statSync(sourcePath).isFile()) {
  console.error(`error: source path is not a regular file: ${sourcePath}`);
  process.exit(1);
}

// Compact sanity note of my own: peek at the file before trusting it.
// A real JPEG always opens with the three bytes FF D8 FF; if those are
// absent, the artwork is corrupt or mislabelled and copying it onward
// would only waste the judge's time, so fail loudly instead.
const sourceBytes = readFileSync(sourcePath);
const hasJpegSignature =
  sourceBytes.length >= 3 &&
  sourceBytes[0] === 0xff &&
  sourceBytes[1] === 0xd8 &&
  sourceBytes[2] === 0xff;
if (!hasJpegSignature) {
  console.error(
    `error: source does not start with the JPEG signature (FF D8 FF): ${sourcePath}`,
  );
  process.exit(1);
}

// The pool caps images at 1 MiB. Oversize is only a warning here — the
// bytes are still delivered faithfully — but it must not pass silently.
const SIZE_LIMIT_BYTES = 1_048_576;
if (sourceBytes.length > SIZE_LIMIT_BYTES) {
  console.error(
    `warning: source is ${sourceBytes.length} bytes, over the ${SIZE_LIMIT_BYTES}-byte limit`,
  );
}

// Output contract: $MAKEFUN_OUTPUT_DIR when provided, otherwise /output,
// with the delivered file always named entry.png inside that directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
const outputPath = join(outputDir, "entry.png");

// Create the destination folder (recursively) before copying, then copy
// the bytes verbatim — no re-encoding, so repeated runs are identical.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, outputPath);

// Success is reported as the single absolute path on stdout.
console.log(outputPath);
