import fs from "fs";
for (const file of fs.readdirSync("/input")) {
  if (!file.endsWith(".in")) continue;
  const str = fs.readFileSync(`/input/${file}`, "latin1");
  fs.writeFileSync(`/output/${file.slice(0, -3)}.out`, str.replace(/[a-z]/gi, c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()), "latin1");
}
