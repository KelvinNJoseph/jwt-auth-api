const jwt = require('jsonwebtoken');
require('dotenv').config();
const CustomAPIError = require('../errors/custom-error');

// Login Controller
const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new CustomAPIError("Please provide username and password", 400);
  }

  // Normally you would validate username/password against DB
  const id = new Date().getDate(); // demo unique id

  // Keep JWT payload small → only id + username
  const token = jwt.sign(
    { id, username },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  res.status(200).json({ msg: 'User logged in successfully', token });
};

// Dashboard Controller (Protected)
const dashboard = async (req, res) => {
  console.log(req.user)

  const luckyNumber = Math.floor(Math.random() * 100);
  res.status(200).json({
    msg: `Hello ${req.user.username}`,
    secret: `Here is your authorized data, your lucky number is ${luckyNumber}`,
  });
};

module.exports = {
  login,
  dashboard
};
