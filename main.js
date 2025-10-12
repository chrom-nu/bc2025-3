import { Command } from "commander";
import fs from "fs";

const program = new Command();

program
  .requiredOption("-i, --input <path>", "Path to input JSON file (required)")
  .option("-o, --output <path>", "Path to output file")
  .option("-d, --display", "Display result in console")
  .option("-c, --cylinders", "Display number of cylinders (cyl field)")
  .option("-m, --mpg <number>", "Filter cars with mpg less than specified value");

program.parse(process.argv);
const options = program.opts();

// --- Перевірка обов’язкового параметра ---
if (!options.input) {
  console.error("Please, specify input file");
  process.exit(1);
}

// --- Перевірка, чи існує файл ---
if (!fs.existsSync(options.input)) {
  console.error("Cannot find input file");
  process.exit(1);
}

// --- Зчитування JSON ---
let carsData;
try {
  const rawData = fs.readFileSync(options.input, "utf-8");
  carsData = JSON.parse(rawData); // передбачається, що JSON - масив об'єктів
} catch (err) {
  console.error("Error reading or parsing JSON file");
  process.exit(1);
}

// --- Фільтрація по mpg ---
if (options.mpg) {
  const mpgValue = parseFloat(options.mpg);
  if (!isNaN(mpgValue)) {
    carsData = carsData.filter(car => car.mpg < mpgValue);
  }
}

// --- Формування виводу ---

function myMap(arr, callback)
{
  let retArr = []

  for (let i = 0; i < arr.length; i++) 
    retArr.push(callback(arr[i]));

  return retArr;
}


// || operator here is used to prevent 
// undefined value appearing in the line varible
// Also, I found that the nullish coalescing operator is preffered. 

const outputLines = myMap(carsData, car => {
  let line = car.model ?? "";          // поле моделі завжди виводимо
  if (options.cylinders) {
    line += ` ${car.cyl ?? ""}`;       // додаємо cyl якщо вказано -c
  }
  line += ` ${car.mpg ?? ""}`;         // mpg завжди додаємо
  return line.trim();
}).join("\n");


// --- Вивід ---
if (options.display) {
  console.log(outputLines);
}

if (options.output) {
  fs.writeFileSync(options.output, outputLines);
}
