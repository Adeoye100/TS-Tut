
//Inference Example
const doubleFunc = (n: number) => n*2;

// Explicitly Return for Exported
export function toTitle(s: string): string {
    return `Hello ${s.toUpperCase()}`;
}

function booleanToNumber(flag: boolean): number{
    if(flag){
        return 1;
    }
    return 0;
}

async function loadCountinfered(){
    return 42;
}

loadCountinfered().then((n) => console.log());