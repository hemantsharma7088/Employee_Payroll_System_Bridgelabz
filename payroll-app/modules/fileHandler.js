const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'employees.json');

function readEmployees() {
  try {
    const raw = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    return [];
  }
}

function writeEmployees(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
}

function getEmployeeById(id) {
  const all = readEmployees();
  return all.find(e => e.id === id);
}

function addEmployee(emp) {
  const all = readEmployees();
  all.push(emp);
  writeEmployees(all);
}

function updateEmployee(id, updates) {
  const all = readEmployees();
  const idx = all.findIndex(e => e.id === id);
  if (idx === -1) return false;
  all[idx] = { ...all[idx], ...updates };
  writeEmployees(all);
  return true;
}

function deleteEmployee(id) {
  const all = readEmployees();
  const filtered = all.filter(e => e.id !== id);
  writeEmployees(filtered);
}

module.exports = {
  readEmployees,
  writeEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee
};
