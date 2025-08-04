import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PatientProfile.css";

interface PatientData {
  name: string;
  age: number;
  email: string;
  cep: string;
  convenio: string;
  endereco: string;
  telefone: string;
  foto_base64: string;
}

const PatientProfile: React.FC = () => {
  const [patient, setPatient] = useState<PatientData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatient = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Usuário não autenticado.");
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:8000/paciente/1", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Erro ao buscar dados do paciente");
        }

        const data = await response.json();
        setPatient(data);
        console.log("Dados do paciente:", data);
      } catch (error) {
        console.error(error);
        alert("Erro ao buscar dados do paciente");
        navigate("/login");
      }
    };

    fetchPatient();
  }, [navigate]);

  if (!patient) {
    return <p>Carregando informações do paciente...</p>;
  }

  return (
    <div className="patient-profile">
      <h2>Perfil do Paciente</h2>
      <p><strong>Nome:</strong> {patient.name}</p>
      <p><strong>CPF:</strong> {patient.cep}</p>
      <p><strong>Idade:</strong> {patient.age}</p>
      <p><strong>Email:</strong> {patient.email}</p>
      <p><strong>Convênio:</strong> {patient.convenio}</p>
      <p><strong>Endereço:</strong> {patient.endereco}</p>
      <p><strong>Telefone:</strong> {patient.telefone}</p>
    </div>
  );
};

export default PatientProfile;
