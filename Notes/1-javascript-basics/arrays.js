// arrays.js
const users = [{name:'A', age:25}, {name:'B', age:22}];
const names = users.map(u => u.name);
const adults = users.filter(u => u.age >= 18);
const totalAge = users.reduce((s, u) => s + u.age, 0);
console.log(names, adults, totalAge);