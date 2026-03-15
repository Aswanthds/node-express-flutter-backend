// generics.ts
function pair<T, U>(a: T, b: U): [T, U] {
  return [a, b];
}

const p = pair<number, string>(1, 'one');
console.log(p);