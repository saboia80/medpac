import React, { useEffect, useState } from "react";
import "./DoctorProfile.css";

interface DoctorData {
  nome: string;
  crm: string;
  uf: string;
  uf_conselho: string;
  foto?: string; // base64 ou URL
}

const DoctorProfile: React.FC = () => {
  const [doctor, setDoctor] = useState<DoctorData | null>(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await fetch("http://localhost:8000/doutor/1", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setDoctor(data);
        } else {
          console.error("Erro ao buscar dados do médico.");
        }
      } catch (error) {
        console.error("Erro na requisição:", error);
      }
    };

    fetchDoctor();
  }, []);

  if (!doctor) return <p>Carregando dados...</p>;

  return (
    <div className="doctor-profile-container">
      <h2>Perfil do Médico</h2>

      {doctor.foto && (
        <img
          className="doctor-photo"
          src={doctor.foto}
          alt="Foto do Médico"
        />
      )}

      <div className="doctor-info">
        <p><strong>Nome:</strong> {doctor.nome}</p>
        <p><strong>CRM:</strong> {doctor.crm}</p>
        <p><strong>UF:</strong> {doctor.uf}</p>
        <p><strong>UF do Conselho:</strong> {doctor.uf_conselho}</p>
      </div>
    </div>
  );
};

export default DoctorProfile;
