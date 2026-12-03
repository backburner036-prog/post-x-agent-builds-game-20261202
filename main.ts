// post-x-agent-builds-game-20261202 — entrypoint.
// The entry's work is the X post named in POST.json, so this program only
// copies POST.json from the repository into the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
// Validate the entry first: POST.json must parse and name the X post.
const post = JSON.parse(readFileSync(join(repoDir, "POST.json"), "utf8")) as {
  url: string;
};
if (typeof post.url !== "string" || !post.url.startsWith("https://x.com/")) {
  throw new Error("POST.json must contain an https://x.com/ post URL");
}
copyFileSync(join(repoDir, "POST.json"), join(outDir, "POST.json"));
console.log(`POST.json -> ${join(outDir, "POST.json")} (${post.url})`);
