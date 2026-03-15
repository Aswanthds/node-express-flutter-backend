// functions.js
const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

function greet(name) {
  return `Hello ${name}`;
}



const rl = readline.createInterface({ input, output });

(async ()=> {
  const name = await rl.question('Enter your name: ');
  const add = (a, b) => a + b;
  console.log(greet(name), 'sum', add(2,3));
  rl.close();
})();