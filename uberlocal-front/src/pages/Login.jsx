import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const navigate = useNavigate();

  async function entrar() {

    try {

      const response = await api.post("/auth/login", {
        email,
        senha
      });

      localStorage.setItem(
        "usuario",
        JSON.stringify(response.data)
      );

      alert("Login realizado com sucesso!");

      navigate("/dashboard");

    } catch (error) {

      console.error(error);

      alert("Email ou senha inválidos");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>UberLocal</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      <br /><br />

      <button onClick={entrar}>
        Entrar
      </button>

      <br /><br />

      <button onClick={() => navigate("/cadastro")}>
        Criar Conta
      </button>

    </div>
  );
}