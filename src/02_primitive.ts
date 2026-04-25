/*Basic parameters */
let userName : string = "John";
let age : number = 40;
let isFootballer : boolean= true;

// Bigint = for large integers
const big : bigint = 2n ** 63n -1n;


// @ts-ignore
// OPerator '+' cannot be appied to types 'bigint' an 'number'.
// Or can be ignore
// const mixed = big + age;

 function yearsToDay(years : number) : number {
     return years * 365;
 }

 console.log(yearsToDay(20));