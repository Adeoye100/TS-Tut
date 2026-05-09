"use strict";
function getUserN7(objN7, keyN7) {
    return objN7[keyN7];
}
const uN7 = {
    id: "u1",
    name: "Ad",
    age: 36
};
function getUserPropN7(uN7, id) {
}
const idva1N7 = getUserPropN7(uN7, "id");
function setUserPropN7(objN7, keyN7, newVal) {
    objN7[keyN7] = newVal;
}
setUserPropN7(uN7, "name", 'Jola');
