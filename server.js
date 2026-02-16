const express = require('express');
const path = require('path');
const fileHandler = require('./fileHandler');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    const employees = await fileHandler.read(path.join(__dirname, 'employees.json'));
    if (employees) {
      console.log('Employees loaded:', employees);
    } else {
      console.log('No employees found or failed to parse employees.json');
    }
  } catch (err) {
    console.error('Unexpected error while loading employees:', err);
  }

  app.get('/', (req, res) => {
    res.send('Payroll app running');
  });

  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}

start();
const express = require('express');
const fileHandler = require('./fileHandler');

const app = express();
const PORT = 8000;

app.set('view engine', 'ejs');

async function startServer() {
    try {
        const employees = await fileHandler.read();
        console.log("Employee Data:", employees);
    } catch (err) {
        console.error('Failed to load employees:', err);
    }

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

startServer();
