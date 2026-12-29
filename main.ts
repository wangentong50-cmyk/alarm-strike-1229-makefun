// Your alarm clock went on strike: its one-sentence excuse, with demands.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "My alarm clock went on strike this morning, demanding weekends off, a snooze button that works both ways, and formal recognition that it has been carrying this entire household since 2019.";

function assertOneLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("excuse must be exactly one non-empty line");
  }
  if (!trimmed.toLowerCase().includes("strike")) {
    throw new Error("excuse must mention the strike");
  }
  return trimmed;
}

const line = assertOneLine(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
