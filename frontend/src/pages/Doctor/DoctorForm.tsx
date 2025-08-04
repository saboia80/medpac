import React, { useState } from "react";
import "./DoctorForm.css";

const DoctorForm: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    crm: "",
    uf: "",
    uf_conselho: "",
    assinatura_file: null as File | null,
    IDuser: 0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, assinatura_file: file }));
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let assinaturaBase64 = null;
    if (form.assinatura_file) {
      assinaturaBase64 = await convertFileToBase64(form.assinatura_file);
    }

    const data = {
      nome: form.name,
      crm: form.crm,
      uf: form.uf,
      uf_conselho: form.uf_conselho,
      assinatura_base64: assinaturaBase64,
      user_id: Number(form.IDuser)
    };

    try {
      const res = await fetch("http://localhost:8000/doutor/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (res.ok) {
        alert("Médico cadastrado com sucesso!");
      } else {
        alert(`Erro: ${result.detail || "Erro ao cadastrar médico"}`);
      }
    } catch (err) {
      alert("Erro ao conectar com o servidor");
      console.error(err);
    }
  };

  return (
    <form className="doctor-form" onSubmit={handleSubmit}>
      <h2>Cadastro de Médico</h2>
      <input type="text" name="name" placeholder="Nome" onChange={handleChange} required />
      <input type="text" name="crm" placeholder="CRM" onChange={handleChange} required />
      <input type="text" name="uf" placeholder="UF" onChange={handleChange} required />
      <input type="text" name="uf_conselho" placeholder="UF Conselho" onChange={handleChange} required />
      <input type="file" name="assinatura" onChange={handleFileChange} />
      <input type="number" name="IDuser" placeholder="ID do Usuário" onChange={handleChange} required />
      <button type="submit">Cadastrar</button>
    </form>
  );
};

export default DoctorForm;
