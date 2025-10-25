class Box<T> {
  content: T;

  constructor(value: T) {
    this.content = value;
  }

  getContent(): T {
    return this.content;
  }
}

const numberBox = new Box<number>(100);
const stringBox = new Box<string>("Hello Box!");

console.log(numberBox.getContent());
console.log(stringBox.getContent());
