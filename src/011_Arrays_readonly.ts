const Ad: readonly number[] = [1, 2, 3];

//Generic form
const Ad2: ReadonlyArray<number> = [1, 2, 3];
const Ad3 = [1, 2, 3];

Ad3[0] = 10 // Mutable
// Ad1[0] = 11 // Immutable
// Ad1.push(4)

// Ad1.splice(0, 1)

//Parsing Mutable Array to readonly, while readonly is allowed

function sum(nums: readonly number[]): number{
     let s =0;
     for(const n of nums){
         s += n;
     }
     return s;
}

console.log(sum(Ad));

const res = Ad.map((n) => n * 8);