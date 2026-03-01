import net from "net";

const client = net.createConnection({
  port: 3000,
  host: "localhost",
});

client.on("data", (data) => {
  console.info(`Receive data from server : ${data.toString()}`);
});

setInterval(() => {
  //mengirim ke server
  client.write("Abhysta\r\n");
}, 2000);
