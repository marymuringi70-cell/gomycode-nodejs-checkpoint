const fs = require("fs");

// Create welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

console.log("welcome.txt has been created!");

// Read hello.txt
const data = fs.readFileSync("hello.txt", "utf8");

console.log(data);