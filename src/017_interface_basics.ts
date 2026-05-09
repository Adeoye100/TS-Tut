/* * Interface Basics (with React):
* named shaped for objects
* */

interface User_01 {
    id: string;
    name: string;
    age: number;
    email? : string;
    readonly createdAt?: Date;
}

const user: User_01 = {
    id: "u1",
    name: "Ad",
    age: 36,
    email: "Ad@mailprovider.com",
    createdAt : new Date()
};

// Single inheritance
const admin_01 : Admin_01 = {...user,
    id: "u2",
    name: "Ad as Admin",
    age: 36,
    email: "Ad@mailprovider.com",
    permissions : ["admin"],
    isAdmin: true,
    createdAt : new Date()
};

// interface Admin_01 extends User_01 {
//     isAdmin: boolean,
//     permissions: string["admin"]
// }


interface WithMeta1{
    meta?: {
        active : boolean
    }
}

interface Admin_01 {
}

// MULTIPLE INHERITANCE
interface AdminWithMeta extends Admin_01, WithMeta1{

}

const adminWithMeta_01: AdminWithMeta = {
    id: "u1",
    name: "Ad as admin",
    age: 36,
    email: "Ad@mailprovider.com",
    createdAt : new Date(),
    permissions: ["admin"],
    meta : {
        active : true,
    }
};