const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// data sementara
let tasks = [];
let idCounter = 1;

// GET
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  const newTask = {
    id: idCounter++,
    title,
    completed: false
  };

  tasks.push(newTask);
  res.json(newTask);
});

// DELETE
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.json({ message: 'deleted' });
});

// TOGGLE
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (task) {
    task.completed = !task.completed;
    res.json(task);
  }
});

// RUN
app.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
});