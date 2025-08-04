import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tipo, setTipo] = useState("medico");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
      });

      const result = await response.json();
      if (response.ok) {
        localStorage.setItem("token", result.access_token);
        alert("Login realizado com sucesso!");
         navigate("/doctor"); // ou "/patient" conforme login
      } else {
        alert("Erro no login: " + result.detail);
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor");
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Login</h2>

      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="medico">Médico</option>
        <option value="paciente">Paciente</option>
      </select>

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
      />

      <button className="login-button">Entrar</button>

      <div className="register-options">
          <p>Não tem conta?</p>
          <button type="button" onClick={() => navigate("/register-doctor")}>
            Cadastrar como Médico
          </button>
          <button type="button" onClick={() => navigate("/register-patient")}>
            Cadastrar como Paciente
          </button>
      </div>
    </form>
  );
};

export default Login;
