//Inference Example
const doubleFunc = (n) => n * 2;
// Explicitly Return for Exported
export function toTitle(s) {
    return `Hello ${s.toUpperCase()}`;
}
function booleanToNumber(flag) {
    if (flag) {
        return 1;
    }
    return 0;
}
async function loadCountinfered() {
    return 42;
}
loadCountinfered().then((n) => console.log());
