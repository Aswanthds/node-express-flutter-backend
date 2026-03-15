// async-await.js
// Node.js 18+ has built-in fetch support, so node-fetch is no longer needed.
const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
}

(async () => {
  const rl = readline.createInterface({ input, output });

  try {
    const todoId = await rl.question('Enter a TO-DO ID (e.g., 1-200): ');
    const url = `https://jsonplaceholder.typicode.com/todos/${todoId}`;
    
    console.log(`\nFetching from: ${url}...`);
    
    const data = await fetchJson(url);
    console.log('Fetched Data:', data);
  } catch (err) {
    console.error('Fetch error:', err.message);
  } finally {
    rl.close();
  }
})();