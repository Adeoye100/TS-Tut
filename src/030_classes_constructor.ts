class userN15 {
   id : string;
   name : string;
   email? : string;
   createdAt: Date = new Date()

    constructor(id: string, name: string, email?: string){
       // Assigning Required values to the properties
       this.id = id;
       this.name = name;
       if(email){
           this.email = email;
       }

    }
}

const result4 = new userN15("1", "Adeoye")
const result5 = new userN15("2", "Adeoye", "");

// class Bad{
//     a: string;
//     constructor(){ }
// }

class AlsoBadExample{
    constructor(a: string){}
}

console.log(result4);


