//library untuk memanipulasi file
//import untuk kode bukan promise
// import fs from "fs";

//import untuk kode promise
import fs from "fs/promises";

//blocking (tidak disarankan karena akan mempengaruhi event loop)
// const buffer = fs.readFileSync("8file-system.mjs");

// console.info(buffer.toString());

// fs.writeFileSync("temp.txt", "Hello World");

//non-blocking promise
const buffer = await fs.readFile("8file-system.mjs");
console.info(buffer.toString());

await fs.writeFile("temp.txt", "Hello World");
