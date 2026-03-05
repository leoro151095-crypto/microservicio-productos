require("dotenv").config();

const pool = require("./database");

const createTableQuery = `
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

async function initializeDatabase() {
  try {
    await pool.execute(createTableQuery);
    console.log("Base de datos lista. Tabla products creada/verificada.");
  } catch (error) {
    console.error("Error creando tabla products:", error.message || error);
    if (error && error.code) {
      console.error("Codigo de error MySQL:", error.code);
    }
    process.exitCode = 1;
    throw error;
  }
}

if (require.main === module) {
  initializeDatabase()
    .then(async () => {
      await pool.end();
    })
    .catch(async () => {
      await pool.end();
    });
}

module.exports = initializeDatabase;
