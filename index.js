const express = require("express");
const path = require("path");

const requestLogger = require("./middleware/logger");
const requireApiKey = require("./middleware/auth");
const errorHandler = require("./middleware/errorHandler");
const userRoutes = require("./routes/users");
const productRoutes = require("./routes/products");

const app = express();
const PORT = 3000;

// ---------------------------------------------------------------------------
// MIDDLEWARE
// Middleware = functions with (req, res, next) that run before route handlers.
// They can read/modify req/res, end the response, or call next() to continue.
// ---------------------------------------------------------------------------

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.use((req, res, next) => {
  res.locals.appName = "Express Concepts Demo";
  next();
});

// ---------------------------------------------------------------------------
// 1) ROUTING WITHOUT express.Router (all routes defined directly on `app`)
// Good for tiny apps; harder to maintain as the app grows.
// ---------------------------------------------------------------------------

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Express concepts demo",
    sections: {
      withoutRouter: "Routes defined directly on app (see /hello, /search)",
      withRouter: "Folder-based routes mounted at /api/users and /api/products",
      reqDemo: "GET /demo/request-object",
      resDemo: "GET /demo/response-object",
      middleware: "POST /demo/protected (needs x-api-key header)",
    },
  });
});

app.get("/hello", (req, res) => {
  res.send("Hello World - direct route without express.Router()");
});

app.get("/search", (req, res) => {
  const { q, page = 1 } = req.query;

  res.json({
    concept: "Direct routing + req.query",
    searchTerm: q || null,
    page: Number(page),
  });
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  res.status(201).json({
    concept: "Direct routing + req.body",
    received: { name, email, message: message || "" },
  });
});

// ---------------------------------------------------------------------------
// 2) FOLDER-BASED ROUTING (using express.Router in separate files)
// Each file in /routes exports a router, then app.use() mounts it on a path.
// ---------------------------------------------------------------------------

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

// ---------------------------------------------------------------------------
// 3) REQUEST OBJECT (req) - common properties and methods
// ---------------------------------------------------------------------------

app.get("/demo/request-object", (req, res) => {
  res.json({
    concept: "Request object (req) properties and methods",
    method: req.method,
    url: req.url,
    originalUrl: req.originalUrl,
    path: req.path,
    baseUrl: req.baseUrl,
    hostname: req.hostname,
    protocol: req.protocol,
    ip: req.ip,
    params: req.params,
    query: req.query,
    body: req.body,
    headers: {
      host: req.get("host"),
      userAgent: req.get("user-agent"),
      contentType: req.get("content-type"),
      accept: req.get("accept"),
    },
    acceptsJson: req.accepts("json"),
    isXhr: req.xhr,
    secure: req.secure,
    cookies: req.cookies || {},
  });
});

// Route params example: /demo/request-object/42?source=homepage
app.get("/demo/request-object/:id", (req, res) => {
  res.json({
    concept: "req.params for URL path parameters",
    id: req.params.id,
    query: req.query,
    fullPath: req.originalUrl,
  });
});

// ---------------------------------------------------------------------------
// 4) RESPONSE OBJECT (res) - common methods
// ---------------------------------------------------------------------------

app.get("/demo/response-object", (req, res) => {
  const format = req.query.format;

  if (format === "text") {
    res.type("text/plain");
    return res.send("Plain text response via res.send()");
  }

  if (format === "redirect") {
    return res.redirect("/hello");
  }

  if (format === "status") {
    return res.status(202).json({ message: "Accepted via res.status(202)" });
  }

  if (format === "cookie") {
    res.cookie("demo", "cookie-value", { maxAge: 60000 });
    return res.json({ message: "Cookie set via res.cookie()" });
  }

  if (format === "download") {
    const filePath = path.join(__dirname, "test.txt");
    return res.download(filePath, "example.txt");
  }

  res.json({
    concept: "Response object (res) methods",
    tryTheseQueryParams: {
      "?format=text": "res.type() + res.send()",
      "?format=redirect": "res.redirect()",
      "?format=status": "res.status() + res.json()",
      "?format=cookie": "res.cookie()",
      "?format=download": "res.download()",
    },
    locals: res.locals,
  });
});

// ---------------------------------------------------------------------------
// 5) ROUTE-SPECIFIC MIDDLEWARE (runs only for this route)
// ---------------------------------------------------------------------------

app.post(
  "/demo/protected",
  requireApiKey,
  (req, res) => {
    res.json({
      concept: "Route-level middleware (auth check before handler)",
      user: req.user,
      body: req.body,
    });
  }
);

// ---------------------------------------------------------------------------
// 404 + ERROR MIDDLEWARE (always last)
// ---------------------------------------------------------------------------

app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    path: req.originalUrl,
    method: req.method,
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
