// Buffer merupakan object yang berisikan urutan byte dengan panjang tetap.
// Buffer merupakan turunan dari tipe data Uint8Array
// https://nodejs.org/dist/latest-v16.x/docs/api/buffer.html
//buffer merupakan byte array (tempat menyimpan data)
//buffer ada di global tidak perlu import

const buffer = Buffer.from("Abhysta Huda");
console.info(buffer);

//untuk mengubahnya kembali gunakan toString()
console.info(buffer.toString());

//membalikkan urutannya
buffer.reverse();
console.info(buffer.toString());

// Buffer juga bisa digunakan untuk melakukan encoding dari satu encoding ke encoding yang lain
// Ada banyak encoding yang didukung oleh Buffer, misal utf8, ascii,  hex, base64, base64url dan lain-lain

const bufferEncoding = Buffer.from("Abhysta Huda", "utf8");
console.info(bufferEncoding.toString("base64"));
console.info(bufferEncoding.toString("hex"));

const bufferDecoding = Buffer.from("416268797374612048756461", "hex");
console.info(bufferDecoding.toString());
