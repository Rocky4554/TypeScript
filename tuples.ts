let userData: [string, number, boolean];

userData = ["Raunak", 22, true]; // ✅
userData = [22, "Raunak", true]; // ❌ Wrong order

//Tuples are useful for things like returning multiple values:

function getUser(): [string, number] {
  return ["Raunak", 22];
}

const [name, age] = getUser();
console.log(name, age);
