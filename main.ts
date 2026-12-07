import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one excuse, one line, for breaking something in production.
// Written byte-for-byte to /output/entry.txt, exactly as in entry.txt.
const EXCUSE =
  "My migration ran twice because the dry-run flag only dries the logs. Production is read-only now, the rollback is queued, and I have learned nothing.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
