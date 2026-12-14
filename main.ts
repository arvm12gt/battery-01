import { writeFileSync } from "node:fs";

const line =
  "3% left. You ignored me at 20, bargained at 10, and now you're spending me googling how long 3% lasts.";

const words = line.trim().split(/\s+/).length;
if (words > 25 || line.length > 200) {
  throw new Error(`entry over limit: ${words} words, ${line.length} chars`);
}

writeFileSync("/output/entry.txt", line + "\n");
