/**
 * Route-level middleware
 * Protects specific routes by checking a simple API key header.
 */
function requireApiKey(req, res, next) {
  const apiKey = req.get("x-api-key");

  if (apiKey !== "demo-secret-key") {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Send header: x-api-key: demo-secret-key",
    });
  }

  req.user = { id: 1, name: "Demo User" };
  next();
}

module.exports = requireApiKey;
