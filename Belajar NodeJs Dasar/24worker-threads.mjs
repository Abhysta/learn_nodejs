// Worker Threads adalah standard library yang bisa kita gunakan untuk menggunakan thread ketika mengeksekusi JavaScript secara paralel
// Worker Threads sangat cocok ketika kita membuat kode program yang butuh jalan secara paralel, dan biasanya kasusnya adalah ketika kode program kita membutuhkan proses yang CPU intensive, seperti misalnya enkripsi atau kompresi
// Cara kerja Worker Threads mirip dengan Web Worker di JavaScript Web API
// https://nodejs.org/dist/latest-v16.x/docs/api/worker_threads.html

import { threadId, Worker } from "worker_threads";

const worker1 = new Worker("./24worker.mjs");
const worker2 = new Worker("./24worker.mjs");

worker1.addListener("message", (message) => {
  console.info(`Thread ${threadId} receive message : ${message}`);
});
worker2.addListener("message", (message) => {
  console.info(`Thread ${threadId} receive message : ${message}`);
});

worker1.postMessage(10);
worker2.postMessage(10);
