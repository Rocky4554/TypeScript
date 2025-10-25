class Person {
  constructor(public name: string, public age: number) {}

  greet() {
    console.log(`Hi, I'm ${this.name}`);
  }
}

const p1 = new Person("Raunak", 22);
p1.greet();

//////////

class BankAccount {
  public owner: string;
  private balance: number;
  protected accountType: string;

  constructor(owner: string, balance: number, accountType: string) {
    this.owner = owner;
    this.balance = balance;
    this.accountType = accountType;
  }

  deposit(amount: number) {
    this.balance += amount;
    console.log(`New Balance: ${this.balance}`);
  }
}

const acc = new BankAccount("Raunak", 1000, "Savings");
acc.deposit(500); // ✅ Works
// acc.balance = 5000; ❌ Error: balance is private

//TypeScript allows you to declare and initialize properties directly in the cons
class Student {
  constructor(public name: string, private rollNo: number) {}

  showDetails() {
    console.log(`${this.name}'s roll number is ${this.rollNo}`);
  }
}

const s1 = new Student("Raunak", 101);
s1.showDetails();


