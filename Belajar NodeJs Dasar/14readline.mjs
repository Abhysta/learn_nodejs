// Readline merupakan standard library yang digunakan untuk membaca input
// Namun pada saat dibuat video ini, Readline hanya mendukung versi callback di versi NodeJS LTS 16.
// Di NodeJS 17 sudah mendukung Promise sehingga lebih mudah digunakan, namun itupun masih dalam tahap experimental
// https://nodejs.org/dist/latest-v16.x/docs/api/readline.html

import process from "process";
import readline from "readline";

const input = readline.createInterface({
  //untuk mengambil dan menampilkan gunakan stdin dan stdout
  input: process.stdin, //input digunakan utuk mengambil datanya dari mana disini menggunakan stdin
  output: process.stdout, //output digunakan untuk menampilkannya
});

input.question("Siapa nama anda ? :", function (nama) {
  console.info(`Hello ${nama}`);
  input.close();
});
