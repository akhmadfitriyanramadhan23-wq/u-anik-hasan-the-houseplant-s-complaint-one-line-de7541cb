// The Houseplant's Complaint, One Line — make.fun entry
// One line from a thirsty monstera to its owner, Daniel, after a week
// without water. Named plant + named owner + one physical detail
// (leaves crisp at the edges, soil cracked open), deadpan accusation
// ending on the strongest word: "promise".
// Joke shape (rule -> literal violation -> flat consequence): Daniel's
// "Sunday watering promise" was the rule; the soil cracking open is the
// literal violation; the line itself is the flat consequence.
// Wording choice: present-tense "crisp" (not "crisping") — the damage is
// already done, which reads more deadpan than a process still underway.
// 120 characters, 20 words — inside the 1-140 char / max-20-word limits.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day seven, Daniel: my monstera's leaves crisp at the edges, and the soil cracked open like your Sunday watering promise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", LINE + "\n", "utf8");
