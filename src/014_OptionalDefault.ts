function greetPersonOptional(name?: string): string {
    const upperRes = name? name?.toUpperCase() : "Guest";

    return `Hello ${upperRes}`;
}

console.log(greetPersonOptional("Adeoye"));
console.log(greetPersonOptional());

function greetPersonDefault(name: string = "Default") : string {
    return `Hello ${name.toUpperCase()}`;
}

console.log(greetPersonOptional("Adewole"));
console.log(greetPersonOptional(""));

function connect(host: string, port: number, secure?: boolean) {
    const p = port ?? 80;
    const s = secure ?? false;

    return `Connect to ${host} ${p} ${s} `;
}

connect('localhost',100,  true);