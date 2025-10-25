type User {
    name:string;
    age:number;
    email?:string;
    readonly id:number;
}

let user1:User={
    name:"Raunak",
    age:25,
    email:"kumarrauak",
    id:101,
}

let user2:User={
    name:"Ankit",
    age:30,
    id:102,
    // email is optional so not required 

}

user1.id=102; // I cannot do that beacause id id readonly