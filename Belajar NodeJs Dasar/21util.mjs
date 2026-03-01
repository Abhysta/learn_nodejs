// Util adalah standard library yang berisikan utility-utility yang bisa kita gunakan untuk mempermudah pembuatan kode program di NodeJS
// https://nodejs.org/dist/latest-v16.x/docs/api/util.html
//%s = string
//%j = json

import util from "util";

console.info(util.format("nama : %s", "Abhysta"));

const person = { firstname: "Abhysta", lastname: "Huda" };
console.info(util.format("person : %j", person));
