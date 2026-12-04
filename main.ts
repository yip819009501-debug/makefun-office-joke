import { writeFileSync } from "node:fs";
const line = "The office plant has been dead since March, but HR keeps watering it during performance reviews — it's the only thing here that still gets feedback.";
writeFileSync("/output/entry.txt", line);
console.log(line);
