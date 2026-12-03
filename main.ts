import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Wallet, next week a forgotten token will wave $6 at you, then charge $9 to leave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
