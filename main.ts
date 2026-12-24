import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const answer = text ? lines.map((line) => [...line].reverse().join("")).join("\n") + "\n" : "";
writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), answer);
