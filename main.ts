// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
//
// The actual entry is the list of X posts in POSTS.json; this program's only
// job is to hand that file to the grader unchanged. It copies POSTS.json from
// the repository root into the output directory and exits 0.
//
// Environment:
//   MAKEFUN_BOT_DIR     where the repository files live
//                       (defaults to the directory this script sits in)
//   MAKEFUN_OUTPUT_DIR  where POSTS.json should be written
//                       (defaults to /output)

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(outputDir, "POSTS.json"));
