// "Type Parameters" <T> -> placeholder
// How TS infers <T> from the argument automatically

/* ! Generics:
A function where the types are blank and are then filled in later
*/
 // TS will try to understand what T should be

function id<T>(x: T) : T{
    return x;
}    // Infers T :
    // id(S) -> T is a number
   //  id('string') -> T is a string
  //   id<number>(S)

const xyzz = id(5);
console.log(xyzz + 1, id(["Adeoye"]))

console.log(id(10));

function firstGen<T>(arr: T[]): T | undefined {
    return arr[1]; // Output Increases by 1
}

console.log(firstGen([1,2,3]));

// Without Generics -> (x: unknown) => unknown
// with generics: (x: T) => T // Keep the exact type

function wrap<T>(value: T) : {value : T}{
    return {value};
}