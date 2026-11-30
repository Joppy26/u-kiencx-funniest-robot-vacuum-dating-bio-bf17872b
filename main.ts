import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  "I map your flat on date one, eat your favourite sock, then spend an hour headbutting the same chair leg. Swipe right if that is your type.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
