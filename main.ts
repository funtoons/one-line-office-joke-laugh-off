import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "Our open-plan office replaced cubicles with focus pods; now 47 of us queue daily to cry privately in the one pod whose door locks.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
