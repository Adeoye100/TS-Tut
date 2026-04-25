type Person = {name: string // Type/datatype is Required,
    age: number,
    email?: string // ? Optional - can be undefined or defined and be string, different from email: string | undefined

    readonly createdAt?: Date // cannot be changed
}

let person: Person = {
    name: 'John',
    age: 36,
    email:'johnbull@provider.com'
}

const user1 = {
    id : "u1",
    name: "Ad",
    createdAt: new Date(),
    email : 'Adad@outlook.com'

}

const user2 = {
    id : "u1",
    email : 'Anji@outlook.com'
}

type User1 = {email? : string};
type User2 = { id: string | undefined};

// type count = {[k: string] : number}
// type count1 = Record< "views" | "likes" | "shares", number>

// const c1: count = {views: 100, likes: 200, shares: 300}
// const c2: count1 = {views: 100, likes: 200, shares: 300}

