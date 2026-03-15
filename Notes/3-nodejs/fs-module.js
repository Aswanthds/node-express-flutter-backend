// fs-module.js
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'sample.txt');
fs.writeFile(file, 'Hello from Node.js', (err) => {
  if (err) return console.error('Write error', err);
  fs.readFile(file, 'utf8', (err, data) => {
    if (err) return console.error('Read error', err);
    console.log('File contents:', data);
  });
});