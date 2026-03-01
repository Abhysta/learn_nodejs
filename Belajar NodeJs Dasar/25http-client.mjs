// NodeJS juga memiliki standard library untuk HTTP
// Salah satu fitur di module HTTP adalah HTTP Client, dimana kita bisa melakukan simulasi HTTP Request menggunakan NodeJS
// Terdapat 2 jenis module HTTP di NodeJS, HTTP dan HTTPS
// https://nodejs.org/dist/latest-v16.x/docs/api/http.html
// https://nodejs.org/dist/latest-v16.x/docs/api/https.html

import https from "https";

const url = "https://ajax-study.free.beeceptor.com";
const request = https.request(
  url,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  },
  function (response) {
    response.addListener("data", function (data) {
      console.info(`Receive : ${data}`);
    });
  }
);

const body = JSON.stringify({
  firstName: "Abhysta",
  lastName: "Huda",
});

request.write(body);
request.end();
