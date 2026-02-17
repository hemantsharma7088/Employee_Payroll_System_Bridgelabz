const express = require('express');
const path = require('path');
const fileHandler = require('./modules/fileHandler');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use('/public', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  const employees = fileHandler.readEmployees();
  res.render('index', { employees });
});

app.get('/add', (req, res) => {
  res.render('add');
});

app.post('/add', (req, res) => {
  const { name, role, salary } = req.body;
  const newEmp = {
    id: Date.now().toString(),
    name: name || '',
    role: role || '',
    salary: salary || ''
  };
  fileHandler.addEmployee(newEmp);
  res.redirect('/');
});

app.get('/edit/:id', (req, res) => {
  const emp = fileHandler.getEmployeeById(req.params.id);
  if (!emp) return res.status(404).send('Employee not found');
  res.render('edit', { emp });
});

app.post('/edit/:id', (req, res) => {
  const { name, role, salary } = req.body;
  fileHandler.updateEmployee(req.params.id, { name, role, salary });
  res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
  fileHandler.deleteEmployee(req.params.id);
  res.redirect('/');
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
