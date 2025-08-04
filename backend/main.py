from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from routes import auth, doctors, patients

app = FastAPI(
    title="API Médicos & Pacientes",
    version="1.0.0",
)

# CORS – ajuste a origem conforme seu front
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Cria tabelas no primeiro start
Base.metadata.create_all(bind=engine)

# Registra rotas
app.include_router(auth.router)
app.include_router(doctors.router)
app.include_router(patients.router)
