from sqlalchemy import Column, Integer, String, ForeignKey
from database import Base
from sqlalchemy import Boolean, Column, Integer, String, Text
from sqlalchemy.orm import relationship

class Doctor(Base):
    __tablename__ = "doctors"
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, nullable=False)
    crm = Column(String, nullable=False)
    uf = Column(String, nullable=False)
    uf_conselho = Column(String, nullable=False)
    assinatura_base64 = Column(Text, nullable=True)  # Caminho do base64 como texto
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="doctor")
    
class Patient(Base):
    __tablename__ = "patients"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    age = Column(Integer)
    convenio = Column(String)
    endereco = Column(String)
    cep = Column(String)
    telefone = Column(String)
    email = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    user = relationship("User", back_populates="patient")

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_doctor = Column(Boolean, default=False)

    doctor = relationship("Doctor", back_populates="user", uselist=False)
    patient = relationship("Patient", back_populates="user", uselist=False)

