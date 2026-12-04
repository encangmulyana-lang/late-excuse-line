import * as fs from "node:fs";

const LINE =
  // One sentence: an absurd GPS detour that escalates into an accidental wedding role.
  "Sorry I'm late — the GPS rerouted me through a wedding, and I am now legally the best man.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
