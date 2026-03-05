const express = require("express");
const {
  getAllProducts,
  getProductById,
  createProduct
} = require("../controllers/productsController");

const router = express.Router();

router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);
router.post("/products", createProduct);

module.exports = router;
