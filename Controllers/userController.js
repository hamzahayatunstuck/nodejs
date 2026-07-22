const User = require("../models/User");

function handleDbError(res, err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed.",
        errors: Object.values(err.errors).map((e) => ({
          field: e.path,
          message: e.message,
        })),
      });
    }
  
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email is already registered." });
    }
  
    return res.status(500).json({ message: "Server error.", error: err.message });
  }

const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;
  console.log('registerUser', req.body);
    try {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({ message: "Email is already registered." });
      }
      console.log('second', req.body);
  
      const newUser = await User.create({
        name,
        email,
        password,
        role: role === "admin" ? "admin" : "user",
      });
  
      res.status(201).json({
        message: "User registered successfully.",
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      });
    } catch (err) {
        console.log('error in registerUser', err);
        
    return res.status(500).json({ message: "Validation error.", error: err.message });
    }
  }
  const loginUser = async (req, res) => {
    const { email, password } = req.body;
  
    try {
      // password has `select: false` on the schema, so ask for it explicitly.
      const user = await User.findOne({ email }).select("+password");
  
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password." });
      }
  
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid email or password." });
      }
  
      const token = jwt.sign(
        { id: user._id, name: user.name, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "1h" }
      );
  
      res.json({
        message: "Login successful.",
        token,
      });
    } catch (err) {
      handleDbError(res, err);
    }
  }
  module.exports = { registerUser , loginUser};