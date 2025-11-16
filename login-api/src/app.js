const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta inicial de prueba
app.get("/", (req, res) => {
  res.json({ message: "API funcionando correctamente" });
});

// Rutas de autenticación
app.use("/api/auth", require("./routes/auth.routes"));

module.exports = app;
