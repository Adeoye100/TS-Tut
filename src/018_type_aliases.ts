// Object shapes  -> similar to interfaces
// union types (A | B)
// intersection types (A & B)


type Person1 = {
    id: string;
    address : string;
    salary : number;
}

const person1 : Person1 = {
    id : '1',
    address : "address",
    salary : 12000,
};

type Status = 'new' | 'paid' | 'pending';
  function nextActionCheck(s: Status) : string {
    switch(s){
        case 'pending':
                return 'pending';

        case 'new' :
            return 'new';

        case 'paid':
            return 'paid';

            default:
                break;
    }
  }

  type ToMerge1 = {price : number};
  type ToMerge2 = {price : number};

  type MergeedProductInfo = Person1 & ToMerge2[];