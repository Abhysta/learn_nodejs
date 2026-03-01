// Net merupakan standard library yang bisa digunakan untuk membuat network client dan server berbasis TCP
// Net Server dan Client merupakan object Stream, sehingga kita bisa baca datanya, tulis datanya dan juga menambahkan listener
// https://nodejs.org/dist/latest-v16.x/docs/api/net.html

import net from "net";

const server = net.createServer(function (client) {
  console.info(`Client Connected`);
  //untuk mengambil data client gunakan event atau stream
  client.on("data", function (data) {
    console.info(`Receiver data from client : ${data.toString()}`);
    //untuk menjawab atau membalas gunakan .write
    client.write(`Hello ${data.toString()}\r\n`); //\r\n dalam network dianggap sebagai baris perintah jika belum ditambahkan dianggap belum siap dikirim
  });
});
//untuk menjalankan gunakan server.listen

server.listen(3000, "localhost");
