import { useState } from "react";
import api from "../services/api";

export default function SolicitarCorrida() {

  const [origem, setOrigem] = useState("");
  const [destino, setDestino] = useState("");

  async function solicitarCorrida() {

    try {

      await api.post("/corridas", {
        origem,
        destino
      });

      alert("Corrida solicitada com sucesso!");

      setOrigem("");
      setDestino("");

    } catch (error) {

      console.error(error);

      alert("Erro ao solicitar corrida");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Solicitar Corrida</h1>

      <input
        type="text"
        placeholder="Origem"
        value={origem}
        onChange={(e) => setOrigem(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Destino"
        value={destino}
        onChange={(e) => setDestino(e.target.value)}
      />

      <br /><br />

      <button onClick={solicitarCorrida}>
        Solicitar Corrida
      </button>
    </div>
  );
}