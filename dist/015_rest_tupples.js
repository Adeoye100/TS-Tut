"use strict";
function sumAllNumbers(...xs) {
    return xs.reduce((s, n) => s + n, 0);
}
console.log(sumAllNumbers(1, 2, 3, 4));
//Tuple test: fixed length and types
function makeRange(...args) {
    const [start, end, step = 1] = args;
    const out = [];
    for (let i = start; i <= end; i += step)
        out.push(i);
    return out;
}
console.log(makeRange(1, 5));
console.log(makeRange(2, 10, 2));
console.log(makeRange(5, 10, 2));
function draw(x, y) {
    console.log(makeRange(x, y));
}
//Not a fixed number
//
// const points = [10,20,30,40]
// draw(...points)
const pointsFixed = [10, 20, 30, 40];
// @ts-ignore
draw(...pointsFixed);
