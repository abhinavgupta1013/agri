const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// User Model (to be created)
// const User = require('../../models/User');

// @route   POST api/users
// @desc    Register a user
// @access  Public
router.post('/', async (req, res) => {
  const { name, email, password } = req.body;

  // Simple validation
  if (!name || !email || !password) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  try {
    // Check for existing user
    // Uncomment when User model is created
    /*
    const user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    const newUser = new User({
      name,
      email,
      password
    });

    // Create salt & hash
    const salt = await bcrypt.genSalt(10);
    newUser.password = await bcrypt.hash(password, salt);

    const savedUser = await newUser.save();

    const token = jwt.sign(
      { id: savedUser.id },
      process.env.JWT_SECRET || 'jwtSecret',
      { expiresIn: 3600 }
    );

    res.json({
      token,
      user: {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email
      }
    });
    */
    
    // Temporary response until User model is created
    res.json({ msg: 'User registration endpoint (implement with User model)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;