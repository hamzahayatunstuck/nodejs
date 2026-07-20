const express = require("express");
const { verifyToken, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// GET /api/users/profile
// Any logged-in user can access this
router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Here is your profile.",
    user: req.user,
  });
});

// GET /api/users/all
// Only admins can access this
router.get("/all", verifyToken, requireAdmin, (req, res) => {
  res.json({
    message: "List of all users (admin only).",
    users: [
      { id: 1, name: "Alice", role: "admin" },
      { id: 2, name: "Bob", role: "user" },
      { id: 3, name: "Charlie", role: "user" },
    ],
  });
});

// GET /api/users/dashboard
// Any logged-in user can access this
router.get("/dashboard", verifyToken, (req, res) => {
  res.json({
    message: `Welcome to your dashboard, ${req.user.name}!`,
    role: req.user.role,
  });
});

module.exports = router;
