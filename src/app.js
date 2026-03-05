require("dotenv").config();

const express = require("express");
const path = require("path");
const productsRoutes = require("./routes/productsRoutes");
const initializeDatabase = require("./models/initDb");

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.use(productsRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "products", port: PORT });
});

initializeDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Microservicio de Productos ejecutandose en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("No se pudo iniciar el servicio por error de base de datos.");
    if (error && error.code) {
      console.error(`Detalle MySQL: ${error.code} - ${error.message}`);
    }
    process.exit(1);
  });
