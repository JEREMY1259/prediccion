const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

function predictPrice(metros2, habitaciones) {
  const baseM2 = 1200;
  const baseHab = 8000;
  const ruido = Math.random() * 5000 - 2500; 
  return metros2 * baseM2 + habitaciones * baseHab + ruido;
}

app.post("/api/predict", (req, res) => {
  const { metros2, habitaciones } = req.body;

  if (!metros2 || !habitaciones) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  const precio = predictPrice(metros2, habitaciones);

  res.json({
    metros2,
    habitaciones,
    precio_estimado: Math.round(precio)
  });
});

app.listen(4000, () => {
  console.log("Servidor backend corriendo en http://localhost:4000");
});
