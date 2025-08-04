import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [isDoctor, setIsDoctor] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          senha: senha,
          is_doctor: isDoctor
        })
      });

      const result = await response.json();
      if (response.ok) {
        alert("Cadastro realizado com sucesso!");
        navigate("/login");
      } else {
        alert("Erro no cadastro: " + result.detail);
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao conectar com o servidor");
    }
  };

  return (
    <form className="register-form" onSubmit={handleRegister}>
      <h2>Cadastro</h2>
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
      <div className="checkbox-group">
        <input
          type="checkbox"
          id="isDoctor"
          checked={isDoctor}
          onChange={(e) => setIsDoctor(e.target.checked)}
        />
        <label htmlFor="isDoctor">Sou médico</label>
      </div>
      <button type="submit">Cadastrar</button>
    </form>
  );
};

export default Register;
