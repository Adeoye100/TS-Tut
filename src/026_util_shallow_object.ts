// Partial<T> -> making all the top level fields optional

type AddressN8 = {
    line1: string;
    city?: string;
}

type User10 = {
    id: string;
    name: string;
    address?: AddressN8;
    email?: string;
}

type UserPatch10 = Partial<User10>;

const patch : UserPatch10 = {
    id: "u1",
    name: "Ad"
};
const patch11: UserPatch10 = {id: "u1", name: 'Adeoye', address: {line1: '123'}};

// Required <T>

type UserAllRequired10 = Required<User10>

const UserAllRequired11 : UserAllRequired10 = {
    id: "u1",
    name: 'Adeoye',
    address: {line1: '123', city: 'London'},
    email: "test"
};
// ReadOnly <T>
type ReadOnlyUser10 = Readonly<User10>;
const readonlyUser: ReadOnlyUser10 = {
    id : 'u3',
    name : 'name',
    address : {line1 : 'line1',
    city : 'city123'
     },
    email : 'email'
}

// Pick <T, K> -> Picking out the properties from the object
type PublicUserN10 = Pick<User10, "id" | "name">
const PublicUser : PublicUserN10 = {id: 'u4', name: 'Adeoye'};

// Omi<T,K> - removes some keys
type UserWithoutEmail10 = Omit<User10, "email">
const UserWithoutEmail : UserWithoutEmail10 = {
    id: 'u5',
    name: 'Adeoye',
    address: {line1: '123', city: 'Berlin'}
};

// omitUserN10.email = "that";

// Record<K,V>
type RoleK = 'admin' | 'user' | 'operator';
type RoleCheck = Record<RoleK, User10>

const dirN10 : RoleCheck = {
    admin : {
        id: 'u1',
        name: 'Adeoye'
    },
    user : {
        id: 'u2',
        name: 'Joy'
    },
    operator : {
        id: 'u3',
        name: 'Nelson'
    }
}
