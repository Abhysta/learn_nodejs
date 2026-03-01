//untuk menjalankan debugger gunakan node inspect namafile.js
//debugger gunakan breakpoint
//perintah debugger
//cont , c = continue
//next , n = next step
//step, s = step in
//out, o = step out
//pause = pause running code

function sayHello(name) {
  debugger;
  return `Hello ${name}`;
}

const firstName = "Abhysta";
debugger;
console.info(sayHello(firstName));
