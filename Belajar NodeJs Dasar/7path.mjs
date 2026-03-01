// standard library untuk bekerja dengan lokasi file

import path from "path";

const file = "/Users/Abhysta/contoh.html";

console.info(path.sep);
console.info(path.dirname(file));
console.info(path.basename(file));
console.info(path.extname(file));
console.info(path.parse(file));
