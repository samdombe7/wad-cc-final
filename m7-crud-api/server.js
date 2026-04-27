const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Connect DB
mongoose.connect('mongodb://127.0.0.1:27017/test');

// Model (no schema file, direct)
const Student = mongoose.model('Student', {
  name: String,
  age: Number
});

// CREATE
app.post('/add', async (req, res) => {
  await Student.create(req.body);
  res.send("Added");
});

// READ
app.get('/get', async (req, res) => {
  res.send(await Student.find());
});

// UPDATE
app.put('/update/:id', async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

// DELETE
app.delete('/delete/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(3000);