import { useState, useEffect } from "react";
import api from "../services/api";

export default function Dashboard() {

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  const [origem, setOrigem] = useState("");
  const [destino, setDestino] = useState("");
  const [corridas, setCorridas] = useState([]);

  async function carregarCorridas() {

    try {

      const response = await api.get(
        "/corridas"
      );

      setCorridas(response.data);

    } catch (error) {

      console.error(error);
    }
  }

  useEffect(() => {

    carregarCorridas();

  }, []);

  async function solicitarCorrida() {

    try {

      await api.post("/corridas", {
        origem,
        destino
      });

      alert(
        "Corrida solicitada com sucesso!"
      );

      setOrigem("");
      setDestino("");

      carregarCorridas();

    } catch (error) {

      console.error(error);

      alert(
        "Erro ao solicitar corrida"
      );
    }
  }

  async function aceitarCorrida(id) {

    try {

      await api.put(
        `/corridas/${id}/aceitar`,
        usuario.nome,
        {
          headers: {
            "Content-Type": "text/plain"
          }
        }
      );

      carregarCorridas();

    } catch (error) {

      console.error(error);

      alert(
        "Erro ao aceitar corrida"
      );
    }
  }

  async function finalizarCorrida(id) {

    try {

      await api.put(
        `/corridas/${id}/finalizar`
      );

      carregarCorridas();

    } catch (error) {

      console.error(error);

      alert(
        "Erro ao finalizar corrida"
      );
    }
  }

  return (
    <div style={{ padding: "30px" }}>

      <h1>Dashboard</h1>

      <h2>
        Bem-vindo, {usuario?.nome}
      </h2>

      <p>
        <strong>Email:</strong>{" "}
        {usuario?.email}
      </p>

      <p>
        <strong>Cidade:</strong>{" "}
        {usuario?.cidade}
      </p>

      <p>
        <strong>Tipo:</strong>{" "}
        {usuario?.tipo}
      </p>

      <hr />

      {usuario?.tipo === "CLIENTE" && (
        <>
          <h2>Solicitar Corrida</h2>

          <input
            type="text"
            placeholder="Origem"
            value={origem}
            onChange={(e) =>
              setOrigem(e.target.value)
            }
          />

          <br /><br />

          <input
            type="text"
            placeholder="Destino"
            value={destino}
            onChange={(e) =>
              setDestino(e.target.value)
            }
          />

          <br /><br />

          <button
            onClick={solicitarCorrida}
          >
            Solicitar Corrida
          </button>

          <hr />
        </>
      )}

      <h2>Corridas</h2>

      {corridas.length === 0 ? (
        <p>
          Nenhuma corrida encontrada.
        </p>
      ) : (
        corridas.map((corrida) => (
          <div
            key={corrida.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <p>
              <strong>Origem:</strong>{" "}
              {corrida.origem}
            </p>

            <p>
              <strong>Destino:</strong>{" "}
              {corrida.destino}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {corrida.status}
            </p>

            {corrida.nomeMotorista && (
              <p>
                <strong>Motorista:</strong>{" "}
                {corrida.nomeMotorista}
              </p>
            )}

            {usuario?.tipo === "MOTORISTA" &&
             corrida.status === "PENDENTE" && (
              <button
                onClick={() =>
                  aceitarCorrida(
                    corrida.id
                  )
                }
              >
                Aceitar Corrida
              </button>
            )}

            {usuario?.tipo === "MOTORISTA" &&
             corrida.status === "ACEITA" &&
             corrida.nomeMotorista === usuario.nome && (
              <button
                onClick={() =>
                  finalizarCorrida(
                    corrida.id
                  )
                }
              >
                Finalizar Corrida
              </button>
            )}

            {corrida.status === "FINALIZADA" && (
              <p>
                ✅ Corrida concluída
              </p>
            )}

          </div>
        ))
      )}

    </div>
  );
}