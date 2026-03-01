// Process merupakan standard library yang digunakan untuk mendapatkan informasi proses NodeJS yang sedang berjalan
// Process juga merupakan instance dari EventEmitter, sehingga kita bisa menambahkan listener kedalam Process
// https://nodejs.org/dist/latest-v16.x/docs/api/process.html
//process bisa diakses secara global namun lebih baik import

import process from "process";

process.addListener("exit", function (exitCode) {
  console.info(`Node Js Exit with code ${exitCode}`);
});

console.info(process.version);
console.table(process.argv);
console.table(process.report);
console.table(process.env);

//jika exit maka process dibawahnya tidak dieksekusi
process.exit();

console.info(`Node Js tidak eksekusi`);
