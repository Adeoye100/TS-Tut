"use strict";
/* * Interface Basics (with React):
* named shaped for objects
* */
const user = {
    id: "u1",
    name: "Ad",
    age: 36,
    email: "Ad@mailprovider.com",
    createdAt: new Date()
};
// Single inheritance
const admin_01 = { ...user,
    id: "u2",
    name: "Ad as Admin",
    age: 36,
    email: "Ad@mailprovider.com",
    permissions: ["admin"],
    isAdmin: true,
    createdAt: new Date()
};
const adminWithMeta_01 = {
    id: "u1",
    name: "Ad as admin",
    age: 36,
    email: "Ad@mailprovider.com",
    createdAt: new Date(),
    permissions: ["admin"],
    meta: {
        active: true,
    }
};
