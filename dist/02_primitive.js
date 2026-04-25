"use strict";
/*Basic parameters */
let userName = "John";
let age = 40;
let isFootballer = true;
// Bigint = for large integers
const big = 2n ** 63n - 1n;
// @ts-ignore
// OPerator '+' cannot be appied to types 'bigint' an 'number'.
// Or can be ignore
// const mixed = big + age;
function yearsToDay(years) {
    return years * 365;
}
console.log(yearsToDay(20));
