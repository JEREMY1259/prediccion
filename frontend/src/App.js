import React, { useState } from "react";
import "./App.css";

function App() {
  const [metros2, setMetros2] = useState("");
  const [habitaciones, setHabitaciones] = useState("");
  const [resultado, setResultado] = useState(null);

  const enviar = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:4000/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ metros2, habitaciones })
    });

    const data = await res.json();
    setResultado(data.precio_estimado);
  };

  return (
    <div className="container">
      <h1>Predicción de Precio</h1>

      <form onSubmit={enviar}>
        <label>Metros cuadrados</label>
        <input type="number" value={metros2} onChange={(e) => setMetros2(e.target.value)} />

        <label>Habitaciones</label>
        <input type="number" value={habitaciones} onChange={(e) => setHabitaciones(e.target.value)} />

        <button type="submit">Predecir</button>
      </form>

      {resultado !== null && (
        <div className="resultado">
          Precio estimado: <strong>S/ {resultado}</strong>
        </div>
      )}
    </div>
  );
}

export default App;
