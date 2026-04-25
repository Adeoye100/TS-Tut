/*Value Must be Everything form Both types */

// type inter1 = {
//     id : string
// }
//
// type inter2 = {
//     id : number
// }
//
// type Entity = inter1 & inter2; //Both must have same properties
// const e: entity  = {
//     id: 'el',
//     createdAt : new date()
// }

type inter1 = {
    id : string,
    mail : string,
    createdAt : Date
}

type inter2 = {
    id : string,
    mail : string,
    createdAt : Date
}

type Entity = inter1 & inter2; //Both must have the same property

let e: Entity;
e = {
    id: '01',
    createdAt: new Date(),
    mail : "adAd@mailprovider.com"
};

type NumberHolderUnique = {
    a : number
}

// type NumberStringMix = NumberHolderUnique & NumberStringMix
// const bad : NumberStringMix = {a: 1, b: "2"}

type Product = {
    id: string,
    title : string,
}

type Priced = {
    price : number
}

type PricedProduct = Product & Priced
