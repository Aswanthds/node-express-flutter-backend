// types.ts
type ID = string | number;

let count: number = 0;
let username: string = 'aswanth';

type User = { id: ID; name: string; active?: boolean; };

const user: User = { id: 'u1', name: 'A' };
console.log(user);