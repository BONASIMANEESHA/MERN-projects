// server/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  // Add any other fields you want to store (e.g., password, progress, etc.)
});

const User = mongoose.model('User', userSchema);

module.exports = User;
