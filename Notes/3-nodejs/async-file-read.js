// async-file-read.js
const fs = require('fs').promises;
const path = require('node:path');

async function readFileAsync(file) {
  try {
    const data = await fs.readFile(file, 'utf8');
    console.log(`--- Content of ${path.basename(file)} ---\n`);
    console.log(data);
  } catch (err) {
    console.error('Error reading file:', err.message);
  }
}

// process.argv[2] takes the first word you type after the filename
const targetFile = process.argv[2] || __filename; 
readFileAsync(targetFile);
