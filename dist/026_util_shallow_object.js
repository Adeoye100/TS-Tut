"use strict";
// Partial<T> -> making all the top level fields optional
const patch = {
    id: "u1",
    name: "Ad"
};
const patch11 = { id: "u1", name: 'Adeoye', address: { line1: '123' } };
const UserAllRequired11 = {
    id: "u1",
    name: 'Adeoye',
    address: { line1: '123', city: 'London' },
    email: "test"
};
const readonlyUser = {
    id: 'u3',
    name: 'name',
    address: { line1: 'line1',
        city: 'city123'
    },
    email: 'email'
};
// Pick <T, K> -> Picking out the properties from the object
