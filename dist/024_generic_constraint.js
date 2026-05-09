"use strict";
// <T> -> constraint T so only certain shapes pare allowed
// <T extends x>, key constraint -> <K extends keyof T> -> k must be a key of T
// .length -> <T extends { length: number }>
function lenN4(xN4) {
    return xN4.length;
}
console.log((lenN4('Hola')));
console.log(lenN4([1, 2, 3, 4]));
console.log(lenN4('Hola'));
console.log(lenN4({ length: 10, tag: 'ok' }));
console.log(lenN4('Hola'));
function userN6Extract(arrN4, keyN4) {
    return arrN4.map(item => item[keyN4]);
}
const userN6 = [
    { id: '1', name: 'Adeoye', age: 32 },
    { id: '2', name: 'Adewole' }
];
console.log(userN6Extract(userN6, 'id'));
console.log(userN6Extract(userN6, 'age'));
console.log(userN6Extract(userN6, 'name'));
