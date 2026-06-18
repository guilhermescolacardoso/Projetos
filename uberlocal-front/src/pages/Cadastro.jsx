import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Cadastro() {

  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");
  const [bairro, setBairro] = useState("");
  const [tipo, setTipo] = useState("CLIENTE");

  async function cadastrar() {

    try {

      await api.post("/auth/register", {
        nome,
        email,
        senha,
        telefone,
        cidade,
        bairro,
        tipo
      });

      alert("Cadastro realizado com sucesso!");

      navigate("/");

    } catch (error) {

      console.error(error);

      alert("Erro ao cadastrar");
    }
  }

  return (
    <div style={{ padding: "30px" }}>

      <h1>Cadastro</h1>

      <input
        placeholder="Nome"
        onChange={(e) => setNome(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        onChange={(e) => setSenha(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Telefone"
        onChange={(e) => setTelefone(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Cidade"
        onChange={(e) => setCidade(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Bairro"
        onChange={(e) => setBairro(e.target.value)}
      />

      <br /><br />

      <select
        onChange={(e) => setTipo(e.target.value)}
      >
        <option value="CLIENTE">Cliente</option>
        <option value="MOTORISTA">Motorista</option>
      </select>

      <br /><br />

      <button onClick={cadastrar}>
        Cadastrar
      </button>

    </div>
  );
}