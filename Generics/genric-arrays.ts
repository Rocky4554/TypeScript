function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

console.log(getFirstElement([1, 2, 3]));       // number
console.log(getFirstElement(["a", "b", "c"])); // string
