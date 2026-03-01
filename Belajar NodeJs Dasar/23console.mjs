// Console adalah standard library yang sudah sering kita gunakan
// Secara global, object console bisa kita gunakan tanpa harus melakukan import module, dan console melakukan print text nya ke stdout
// Namun jika kita juga bisa membuat object Console sendiri jika kita mau
// https://nodejs.org/dist/latest-v16.x/docs/api/console.html

import { Console } from "console";
import fs from "fs";

const logFile = fs.createWriteStream("application.log");

const log = new Console({
  stdout: logFile,
  stderr: logFile,
});

log.info("Hello World");
log.error("Hello World");

const person = {
  firstName: "Abhysta",
  lastName: "Huda",
};
log.table(person);
