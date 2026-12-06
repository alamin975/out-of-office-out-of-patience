import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for your email. I am currently out of the office, having answered 10,000 prompts asking me to write their emails. I will reply never.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
