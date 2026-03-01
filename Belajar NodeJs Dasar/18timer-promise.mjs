//untuk versi promise harus diimport dulu
import timers from "timers/promises";

console.info(new Date());
const name = await timers.setTimeout(5000, "Hello Abhysta");
console.info(new Date());
console.info(name);

//untuk setInterval gunakan for await untuk promise
for await (const startTime of timers.setInterval(1000, "ignored")) {
  console.info(`Start time at ${new Date()}`);
}
