"use strict";
// // Values, can be this or that
//
// function printId(id: string | number){
// // if (typeof id === 'string'){
// //     id.toUpperCase()
// // }else{
// //     id.toFixed(2)
// //}
// }
//
// /**/
// type Admin = {
//     role : 'Admin',
//     permissions : string[],
//     loyaltyPoints : number
// }
//
// type Customer = {
//     role : 'Customer',
//     loyaltyPoints : number
// }
//
// function describeUser(u : 'Admin' | Customer){
//     if(u.role === 'Admin'){
//     console.log(u.permissions);
//     }else{
//     console.log(loyaltyPoints);
//     }
// }
//
// function describeUserWithOperator(u: Admin | Customer){
//     if('permission' in u){
//         console.log(u.role, 'Admin user');
//     }else{
//         console.log(u.loyaltyPoints);
//     }
// }
//
// /*! Array of Unions,
// * Union of Arrays*/
//
// /*Allows both No.'s and string at the same time*/
// const arrOfUnion: (string | number)[] = ["a", 1, "b","2"]
//
// // Allows either no.'s and array, if-else form
// const unionOfArrays: string[] | number[] = Math.random() > 0.1 ? ["x",] : [1,2]
//
// // unionOfArrays.push("z");
//
