type InExample1 = {role : "Admin", permissions : string[]}
type InExample2 = {role : "User", expiresAt : Date}

type UserExample = InExample1 | InExample2

/**
 * @param u1
 */
function describeUserExample(user : UserExample, u1: any = user): string {
    if ("permissions" in user) {
        return `Admin ${u1.permissions.join(',')}`
    }
    return `User ${u1.expiresAt.toISOString()}`
}

console.log(describeUserExample({role: "Admin", permissions: ["read", "write"]}));

/* Avoid Runtime Crashes */
// ?? and ||
// obj?.a

type ProfileN3 = {
    name : string;
    contact? : {email? : string};
}

const P1N3: ProfileN3 = {name: "Adeoye"};
const P2N3: ProfileN3 = {name: "Adeoye", contact: {email: "adeoye07@gmail.com"}}

const email1N3 = P1N3.contact?.email || P2N3.contact?.email;

// ?? -> uses the right hand default only when the left is null or undefined
// || -> uses the default when the letf is any falsy value (0, "", null, undefined, not a number)

const countFromServerN3 : number | null = 0
const labelfromServerN3 : string | null = null

const aN3 = countFromServerN3 ?? 100 // Keeps the 0
const bN3 = countFromServerN3 || 100; // Keeps the 100

console.log(aN3, bN3);