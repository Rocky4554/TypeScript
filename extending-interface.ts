interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  role: string;
}

const emp: Employee = {
  name: "Raunak",
  age: 22,
  role: "Frontend Developer",
  greet() {
    console.log(`Hi, I'm ${this.name}`);
  },
};
