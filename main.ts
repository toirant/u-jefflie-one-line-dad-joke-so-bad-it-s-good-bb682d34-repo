// One-Line Dad Joke: So Bad It's Good
//
// Candidates drafted for this entry:
//   1. "I moved the thermostat app to my phone so I can have a heated
//       discussion with the house without leaving the couch."
//   2. "I joined the family group chat to stay in the loop, but my jokes
//       left everyone on read — I'm now officially unheard of."
//   3. "I unplugged the router for family time, but all we got was a
//       power struggle and some very current events."
//
// Candidate 3 wins on groan-to-freshness: modern dad territory (killing
// the Wi-Fi to force family time) with a double pun mechanism —
// "power struggle" and "current events" both land on the unplugging.
// Revision: "Wi-Fi" reads faster than "router" at the dinner table, and
// "got exactly what I wanted" sets the trap so the double pun springs
// as the punchline instead of trailing off after "but all we got was".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I unplugged the Wi-Fi for family time and got exactly what I wanted: a power struggle with very current events.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
