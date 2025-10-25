//Interfaces describe the shape of an object — like a contract that defines what properties an object must have.

interface User {
  name: string;
  age: number;
  isAdmin?: boolean; // optional
  print(str: string): string;
}

const user1: User = {
  name: "Raunak",
  age: 22,  // ✅ Added comma
  print: (str: string): string => {  // ✅ Matches signature with parameter and return type
    return str;  // ✅ Returns a string
  }
};

// interface is functions
function printUser(user: User) {
  console.log(`${user.name} is ${user.age} years old.`);
}

printUser({ name: "Amit", age: 23 });