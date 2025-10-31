// let n=5;

// for(let i = 0; i< n; i++){
//     console.log("hello, ",i);
// }

// let args = process.argv;

// for(let i = 2; i < args.length; i++){
//     console.log("hello & welcome to ", args[i]);
// }

// lecture 7 exports
const someValue = require("./math");

// console.log(someValue);  // 123
// 2 way to receive information
// console.log(someValue);  // { sum: [Function: sum], mul: [Function: mul], g: 9.8, Pi: 3.14 }
console.log(someValue.sum(2,3));  // 5

const info = require("../Fruits");

console.log(info);
console.log(info[0].name);  // apple