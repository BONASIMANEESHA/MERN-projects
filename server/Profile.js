// server/routes/profile.js
const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Route to update user profile
router.put('/update-profile', async (req, res) => {
  const { email, name } = req.body; // You can add more fields if needed

  if (!email || !name) {
    return res.status(400).json({ message: 'Email and Name are required' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = name; // You can update other fields as well
    await user.save();

    res.status(200).json({ message: 'Profile updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
