const ROLES = ["Admin", "user", "operator"]  as const

//Deriving a union from the array
type Role = (typeof ROLES)[number]

function setRole(r: Role){
    console.log("Role set");
}

setRole("user");