// URL merupakan standard library untuk bekerja dengan URL
// https://nodejs.org/dist/latest-v16.x/docs/api/url.html

import { URL } from "url";

const pzn = new URL("https://www.programmerzamannow.com/");

//mengubah url
pzn.host = "www.abhysta.com";
pzn.searchParams.append("status", "aktif");

console.info(pzn.toString());
console.info(pzn.href);
console.info(pzn.protocol);
console.info(pzn.host);
console.info(pzn.pathname);
console.info(pzn.searchParams);
