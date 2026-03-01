// Standard Library HTTP juga tidak hanya bisa digunakan untuk membuat HTTP Client, tapi juga bisa digunakan untuk membuat HTTP Server
// Untuk kasus sederhana, cocok sekali jika ingin membuat HTTP Server menggunakan standard library NodeJS, namun untuk kasus yang lebih kompleks, direkomendasikan menggunakan library atau framework yang lebih mudah penggunaannya
// https://nodejs.org/dist/latest-v16.x/docs/api/http.html

import http from "http";

//simple
// const server = http.createServer((request, response) => {
//   console.info(request.method);
//   console.info(request.url);
//   if (request.url == "/abhysta") {
//     response.write("Hello Abhysta");
//   } else {
//     response.write("Hello Server");
//   }
//   response.end();
// });

//kompleks
const server = http.createServer((request, response) => {
  console.info(request.method);
  console.info(request.url);
  if (request.method == "POST") {
    request.addListener("data", function (data) {
      response.setHeader("Content-Type", "application/json");
      response.write(data);
      response.write("\nBerhasil Menambahkan");
      response.end();
    });
  } else if (request.method == "GET") {
    response.write("Berhasil Mengambil Data");
    response.end();
  } else {
    response.write("Hello Server");
    response.end();
  }
});

server.listen(3000);
