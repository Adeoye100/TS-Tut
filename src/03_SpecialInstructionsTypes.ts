//Strict NullChecks
// let title = "intro";
// title = undefined;
//Fix:
let subtitle: string | undefined = "Lorem ipsum";


// Void: Function Doesn't return a useful value
function log(msg: string){
    console.log(msg);

}

function fail(ms: string) : never{
    throw new Error(ms);
}

