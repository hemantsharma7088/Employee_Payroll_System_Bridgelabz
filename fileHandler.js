const fs = require('fs').promises;

async function read(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err.message);
    return null;
  }
}

async function write(filePath, data) {
  try {
    const json = JSON.stringify(data, null, 2);
    await fs.writeFile(filePath, json, 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err.message);
    return false;
  }
}

module.exports = { read, write };
const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, 'employees.json');

async function read() {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    if (err && err.code === 'ENOENT') return [];
    console.error('Error reading employees.json:', err);
    return [];
  }
}

async function write(data) {
  try {
    const json = JSON.stringify(data, null, 2);
    await fs.writeFile(filePath, json, 'utf8');
  } catch (err) {
    console.error('Error writing employees.json:', err);
  }
}

module.exports = { read, write };

