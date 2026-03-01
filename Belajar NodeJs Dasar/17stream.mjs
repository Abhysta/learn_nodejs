// Stream adalah standard library untuk kontrak aliran data di NodeJS
// Ada banyak sekali Stream object di NodeJS
// Stream bisa jadi object yang bisa dibaca, atau bisa di tulis, dan Stream adalah turunan dari EventEmitter
// https://nodejs.org/dist/latest-v16.x/docs/api/stream.html
//file system dapat digunakan untuk membuat file dan filenya akan berbentuk stream

import fs from "fs";

const writer = fs.createWriteStream("target.log");
writer.write("Abhysta\n");
writer.write("Huda\n");
writer.close();

const reader = fs.createReadStream("target.log");
//gunakan reader.read() untuk membaca tapi lebih disarankan gunakan event
reader.on("data", (data) => {
  console.info(data.toString());
  reader.close();
});
