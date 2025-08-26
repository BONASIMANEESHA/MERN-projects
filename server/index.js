const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/learn', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const UserSchema = new mongoose.Schema({
  email: String,
  phone: String,
  password: String,
});

const User = mongoose.model('User', UserSchema);

app.post('/register', async (req, res) => {
  const { email, phone, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.json({ status: 'error', error: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ email, phone, password: hashedPassword });

  await user.save();
  res.json({ status: 'ok' });
});

// app.post('/login', async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });

//   if (!user) {
//     return res.json({ status: 'error', error: 'User not found' });
//   }

//   const isPasswordValid = await bcrypt.compare(password, user.password);
//   if (!isPasswordValid) {
//     return res.json({ status: 'error', error: 'Invalid password' });
//   }

//   const token = jwt.sign({ email: user.email }, 'secret123');
//   res.json({ status: 'ok', token });
// });

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return res.json({ status: 'error', error: 'User not found' });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.json({ status: 'error', error: 'Invalid password' });
  }

  // Include username (or phone, if you prefer)
  const token = jwt.sign(
    { email: user.email, phone: user.phone }, // add more fields if needed
    'secret123'
  );

  res.json({ status: 'ok', token });
});


app.listen(5000, () => console.log('Server running on http://localhost:5000'));

// Inside your server
app.post('/saveProgress', async (req, res) => {
  const { email, progress } = req.body;
  
  // Save the progress in the database or just return a success message
  // Example: Save to MongoDB

  await User.updateOne({ email }, { $set: { progress } });

  // Send recommendations based on progress (this can be dynamic or static based on progress)
  res.json({ status: 'ok' });
});

