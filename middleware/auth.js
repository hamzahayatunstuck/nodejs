const jwt = require("jsonwebtoken");

const JWT_SECRET = "my_super_secret_key_change_in_production";

// Verify that the request has a valid JWT token
function verifyToken(req, res, next) {
  console.log(req.headers, 'req');
  const authHeader = req.headers.authorization;

  // Token should be sent as: Authorization: Bearer <token>
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log(decoded, 'decoded');
    req.user = decoded; // Attach user info to the request
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token." });
  }
}

// Only allow users with the "admin" role
function requireAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
}

module.exports = { verifyToken, requireAdmin, JWT_SECRET };
