// A mock-official ruling that makes replying more expensive than conceding.
const fs = require("node:fs");

const entry =
  "Official ruling: whoever replies next hosts Thanksgiving, explains this entire thread to Grandma, and washes every dish alone. Court adjourned.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
console.log(entry);
