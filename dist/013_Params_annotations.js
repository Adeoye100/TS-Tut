"use strict";
//Plain functions
function func1(a, b) {
    return a + b;
}
const num12 = [1, 2, 3];
const doubled = num12.map((n) => n * 2);
console.log(doubled);
function distanceFromOrigin(p) {
    return Math.hypot(p.x, p.y);
}
console.log(distanceFromOrigin({ x: 1, y: 2 }));
