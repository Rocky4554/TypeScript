function identity<T>(value: T): T {
  return value;
}

console.log(identity<string>("Hello")); // string
console.log(identity<number>(42)); // number

// here no need of specifying T
function printValue<T>(value: T) {
  console.log(value);
}

printValue("Raunak"); // T is inferred as string
printValue(123); // T is inferred as number
