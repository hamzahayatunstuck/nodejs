const express = require("express");
const requireApiKey = require("../middleware/auth");

const router = express.Router();

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
  { id: 3, name: "Jim" },
];

router.get("/", (req, res) => {
  res.json({
    concept: "Folder-based routing with express.Router()",
    count: users.length,
    users,
  });
});

router.get("/:id", (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

router.post("/", requireApiKey, (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

router.delete("/:id", requireApiKey, (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  const [removed] = users.splice(index, 1);
  res.json({ message: "User deleted", user: removed });
});

module.exports = router;
