// Report merupakan fitur yang terdapat di NodeJS untuk membuat laporan secara otomatis dalam file ketika sesuatu terjadi pada aplikasi NodeJS kita
// https://nodejs.org/dist/latest-v16.x/docs/api/report.html
//penggunaan saat run tuliskan node --report-uncaught-exception --report-on-signal --report-on-fatalerror namafile.mjs

import process from "process";

//namun setelah di definisikan tidak perlu penggunaan run sebelumnya
process.report.reportOnFatalError = true;
process.report.reportOnUncaughtException = true;
process.report.reportOnSignal = true;
process.report.filename = "report.json";

function sampleError() {
  throw new Error("Ups");
}

sampleError();
