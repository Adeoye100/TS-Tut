/*! To understand when to let ts infer types, when ts will automatically write the types*/
let count = 10.1255;
let site = 'acedevhub';
const scores = [10, 20, 30];
// Over-annotation: There's no need to declare datatype of a variable whereby Ts already recognises it.
/* Annoatate when the type is not obvious */
export function add(a, b) {
    return a + b;
}
console.log(add(10, 20));
let maybe;
maybe = Math.random() > 0.5 ? 'hello' : 123;
