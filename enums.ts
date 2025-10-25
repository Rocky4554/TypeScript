//Enums are useful for representing a fixed set of values (like roles, statuses, etc.).
enum Role {
  ADMIN,
  USER,
  GUEST
}

const myRole: Role = Role.ADMIN;

console.log(myRole); // 0


///////// You can also give custom string values

enum purpose {
  ADMIN = "admin",
  USER = "user",
  GUEST = "guest"
}

let currentRole: Role = Role.USER;

if (currentRole === Role.USER) {
  console.log("Welcome, regular user!");
}
