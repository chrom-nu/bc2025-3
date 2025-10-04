import { Command } from "commander";
import fs from "fs";

const program = new Command();

program
  .requiredOption("-i, --input <path>", "Path to input JSON file (required)")
  .option("-o, --output <path>", "Path to output file")
  .option("-d, --display", "Display result in console");

program.parse(process.argv);
const options = program.opts();

// --- Перевірка обов’язкового параметра ---
if (!options.input) {
  console.error("Please, specify input file");
  process.exit(1);
}

// --- Перевірка, чи існує вхідний файл ---
if (!fs.existsSync(options.input)) {
  console.error("Cannot find input file");
  process.exit(1);
}

// --- Зчитування вмісту файлу ---
const data = fs.readFileSync(options.input, "utf-8");

// --- Вивід у консоль (якщо задано -d) ---
if (options.display) {
  console.log(data);
}

// --- Запис у файл (якщо задано -o) ---
if (options.output) {
  fs.writeFileSync(options.output, data);
}