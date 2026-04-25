/*! Fixed length and types */
// Only two Item specified
const  userEntry = ["Ad", 19]

type ResponseRow = [status: number, message?: string]

const LM10: ResponseRow = [200]
// console.log(userEntry);


//ReadOnly Tuple

const corners: readonly [number, number] = [1, 10];
