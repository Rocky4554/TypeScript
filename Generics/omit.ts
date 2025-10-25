
//Remove specific properties from a type.
interface User {
  name: string;
  age: number;
  email: string;
}

const userWithoutEmail: Omit<User, "email"> = {
  name: "Raunak",
  age: 22
};
