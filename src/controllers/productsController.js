const pool = require("../models/database");

async function getAllProducts(req, res) {
  const query = "SELECT id, name, description, price, created_at FROM products ORDER BY id DESC";

  try {
    const [rows] = await pool.execute(query);
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: "Error al consultar productos" });
  }
}

async function getProductById(req, res) {
  const { id } = req.params;

  const query = "SELECT id, name, description, price, created_at FROM products WHERE id = ?";

  try {
    const [rows] = await pool.execute(query, [id]);
    const row = rows[0];

    if (!row) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    return res.json(row);
  } catch (error) {
    return res.status(500).json({ error: "Error al consultar producto" });
  }
}

async function createProduct(req, res) {
  const { name, description, price } = req.body;

  if (!name || !description || price === undefined) {
    return res.status(400).json({
      error: "Campos requeridos: name, description, price"
    });
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({ error: "price debe ser un numero mayor o igual a 0" });
  }

  const insertQuery = "INSERT INTO products (name, description, price) VALUES (?, ?, ?)";

  try {
    const [result] = await pool.execute(insertQuery, [name, description, numericPrice]);
    return res.status(201).json({
      id: result.insertId,
      name,
      description,
      price: numericPrice
    });
  } catch (error) {
    return res.status(500).json({ error: "Error al crear producto" });
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct
};
