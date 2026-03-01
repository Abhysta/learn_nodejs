//Library sebagai implementasi Event Listernes
//Terdapat class bernama event emitter yang digunakan untuk menampung data listener per jenis event
//bisa melakukan emmit untuk mentrigger jenis event dan mengirim data ke event

import { EventEmitter } from "events";

const emitter = new EventEmitter();
emitter.addListener("hello", (name) => {
  console.info(`Hello ${name}`);
});

emitter.addListener("hello", (name) => {
  console.info(`Halo ${name}`);
});

emitter.emit("hello", "abhysta");
