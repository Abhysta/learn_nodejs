//library untuk bekerja dengan DNS (Domain Name Server)
//callback
// import dns from "dns";

//promise
import dns from "dns/promises";

//callback
// function callback(error, ip) {
//   console.info(ip);
// }

// dns.lookup("www.programmerzamannow.com", callback);

//promises
const address = await dns.lookup("www.programmerzamannow.com");
console.log(address.address);
console.log(address.family);
