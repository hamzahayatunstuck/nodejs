const express = require("express");

const router = express.Router();

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
];

router.get("/", (req, res) => {
  const { minPrice, sort } = req.query;
  let result = [...products];

  if (minPrice) {
    result = result.filter((item) => item.price >= Number(minPrice));
  }

  if (sort === "price") {
    result.sort((a, b) => a.price - b.price);
  }

  res.json({
    concept: "Query strings via req.query",
    filters: { minPrice, sort },
    products: result,
  });
});

router.get("/:id", (req, res) => {
  const product = products.find((item) => item.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

module.exports = router;
