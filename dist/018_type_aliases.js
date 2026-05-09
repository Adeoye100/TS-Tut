"use strict";
// Object shapes  -> similar to interfaces
// union types (A | B)
// intersection types (A & B)
const person1 = {
    id: '1',
    address: "address",
    salary: 12000,
};
function nextActionCheck(s) {
    switch (s) {
        case 'pending':
            return 'pending';
        case 'new':
            return 'new';
        case 'paid':
            return 'paid';
        default:
            break;
    }
}
