/**
 * Backend Express para CREMA
 * Pensado para futura integración con Mercado Pago (merchandising).
 */

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Health check para el futuro deploy
app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "crema-api" });
});

// Placeholder para futura API de productos / checkout Mercado Pago
// app.get("/api/productos", ...);
// app.post("/api/checkout", ...);

app.listen(PORT, () => {
  console.log(`CREMA API escuchando en http://localhost:${PORT}`);
});
