const sum = (a, b) => a+b;
const mul = (a, b) => a*b;
const g = 9.8;
const Pi = 3.14;

// 1 way 
// module.exports = 123;


//2 way
// let obj = {
//     sum : sum,
//     mul : mul,
//     g : g,
//     Pi : Pi
// }
// module.exports = obj; 


// 3 way
module.exports = {
    sum : sum,
    mul : mul,
    g : g,
    Pi : Pi
}

// 4 way
module.exports.sum = (a, b) => a+b;
module.exports.mul = (a, b) => a*b;
module.exports.g = 9.8;
module.exports.Pi = 3.14;
