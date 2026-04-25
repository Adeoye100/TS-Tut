//Plain functions
function func1(a: number, b: number): number {
    return a + b;
}

const num12 = [1,2,3]
const doubled = num12.map((n) => n * 2);

console.log(doubled);

// const time2 = (n) => n * 2; // Always prefer using annotation
// console.log(time2(2));

type Point = {x: number, y: number};

function distanceFromOrigin(p: Point): number{
    return Math.hypot(p.x, p.y )
}
console.log(distanceFromOrigin({x: 1, y: 2}));