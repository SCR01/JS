let a = "sharad";
console.log(a.length); // 6
console.log(a[0]);

console.log(`hello my name is ${a} and my name has ${a.length} characters`);

const gameName = new String("chess");
console.log(gameName);
console.log(typeof gameName); // object
console.log(gameName.__proto__); // String.prototype
console.log(gameName.__proto__.__proto__);

console.log(gameName.length); // 5
console.log(gameName.toUpperCase());
console.log(gameName.charCodeAt(1)); // 104
console.log(gameName.toLowerCase());

let ex = "rajatKumar";
console.log(ex.charAt(0)); // r
console.log(ex.indexOf("K")); // 5
const newString = ex.substring(0,4);
console.log(newString); // raja
const anotherString = ex.slice(-8,3);
console.log(anotherString); // rajat


const anotherex1 = "   rajatKumar   ";
console.log(anotherex1.trim()); // "rajatKumar"
console.log(anotherex1.trimStart()); // "rajatKumar   "
console.log(anotherex1.trimEnd()); // "   rajatKumar"    

const url = "https://www.youtube.com/watch?v=abc123";
console.log(url.replace("youtube", "vimeo")); // "https://www.vimeo.com/watch?v=abc123"
console.log(url.includes("youtube")); // true
console.log(url.startsWith("https")); // true
console.log(url.endsWith("abc123")); // true
console.log(url.split("/")); // ["https:", "", "www.youtube.com", "watch?v=abc123"]