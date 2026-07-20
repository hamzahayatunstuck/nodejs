const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../middleware/auth");

const router = express.Router();

// In-memory "database" — in a real app, use MongoDB/PostgreSQL etc.
const users = [];

// POST /api/auth/register
// Creates a new user account
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  // Check if email is already taken
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(409).json({ message: "Email is already registered." });
  }

  // Hash the password before storing it
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
    role: role === "admin" ? "admin" : "user", // default role is "user"
  };

  users.push(newUser);

  res.status(201).json({
    message: "User registered successfully.",
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
  });
});

// POST /api/auth/login
// Logs in a user and returns a JWT token
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  // // Find the user by email
  const user = users.find((u) => u.email === email);
  console.log(user)

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  // // Compare the provided password with the stored hash
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  // // Create a JWT token that expires in 1 hour
  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful.",
    token,
  });
});

module.exports = router;
