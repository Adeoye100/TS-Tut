"use strict";
/**
 * @param u1
 */
function describeUserExample(user, u1 = user) {
    if ("permissions" in user) {
        return `Admin ${u1.permissions.join(',')}`;
    }
    return `User ${u1.expiresAt.toISOString()}`;
}
console.log(describeUserExample({ role: "Admin", permissions: ["read", "write"] }));
const P1N3 = { name: "Adeoye" };
const P2N3 = { name: "Adeoye", contact: { email: "adeoye07@gmail.com" } };
const email1N3 = P1N3.contact?.email || P2N3.contact?.email;
// ?? -> uses the right hand default only when the left is null or undefined
// || -> uses the default when the letf is any falsy value (0, "", null, undefined, not a number)
const countFromServerN3 = 0;
const labelfromServerN3 = null;
const aN3 = countFromServerN3 ?? 100; // Keeps the 0
const bN3 = countFromServerN3 || 100; // Keeps the 100
console.log(aN3, bN3);
