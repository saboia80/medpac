import React, { useState } from "react";
import "./PatientForm.css";

const PatientForm: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    age: 0,
    convenio: "",
    endereco: "",
    cep: "",
    telefone: "",
    email: "",
    user_id: 0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
    name: form.name,
    age: form.age,
    convenio: form.convenio,
    endereco: form.endereco,
    cep: form.cep,
    telefone: form.telefone,
    email: form.email,
    user_id: form.user_id
    };

    try {
      const res = await fetch("http://localhost:8000/paciente/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (res.ok) {
        alert("Paciente cadastrado com sucesso!");
      } else {
        alert(`Erro: ${result.detail || "Erro ao cadastrar paciente"}`);
      }
    } catch (err) {
      alert("Erro ao conectar com o servidor");
      console.error(err);
    }
  };

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <h2>Cadastro de Paciente</h2>
      <input type="text" name="name" placeholder="Nome" onChange={handleChange} required />
      <input type="number" name="age" placeholder="Idade" onChange={handleChange} required />
      <select name="convenio" onChange={handleChange} required>
        <option value="">Selecione o convênio</option>
        <option value="Unimed">Unimed</option>
        <option value="Amil">Amil</option>
        <option value="Bradesco Saúde">Bradesco Saúde</option>
        <option value="SulAmérica">SulAmérica</option>
        <option value="Outro">Outro</option>
      </select>
      <input type="text" name="endereco" placeholder="Endereço" onChange={handleChange} required />
      <input type="text" name="cep" placeholder="CEP" onChange={handleChange} required />
      <input type="tel" name="telefone" placeholder="Telefone" onChange={handleChange} required />
      <input type="email" name="email" placeholder="E-mail" onChange={handleChange} required />
      <input type="number" name="user_id" placeholder="ID do Usuário" onChange={handleChange} required />
      <button type="submit">Cadastrar</button>
    </form>
  );
};

export default PatientForm;
