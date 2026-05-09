// ReturnType<F>
// Parameters<F>
// InstanceTypedFunction<Ctor>
// ConstructorParameters<Ctor>

function ExtractUserinfo(id: string, IsExtraInfo = false) {
    return {
        id,
        name : 'Adeoye',
        log: IsExtraInfo? "details" : (undefined as string | undefined)
    }
}

type GetUserReturnInfo = ReturnType<typeof ExtractUserinfo>;
type GetUserParamsInfo = Parameters<typeof ExtractUserinfo>;

const argsInfo: GetUserParamsInfo = ['123', true];
const resultInfo : GetUserReturnInfo = ExtractUserinfo(...argsInfo)

class PersonN1 {
    constructor(public name: string, public age: number){}

    greet(){
        return `Hello ${this.name}`;
    }
}

type PersonN1Instance = InstanceType<typeof PersonN1>;
type PersonN1Constructor = ConstructorParameters<typeof PersonN1>;

const resultInfo1 : PersonN1Constructor = [ 'Adeoye', 36];
const abc : PersonN1Instance = new PersonN1(...resultInfo1);

console.log(abc.greet());