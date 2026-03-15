// classes.ts
class Person {
  constructor(public name: string) {}
  greet() { return `Hi ${this.name}`; }
}

const p = new Person('Aswanth');
console.log(p.greet());