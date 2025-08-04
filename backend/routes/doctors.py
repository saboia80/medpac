from importlib.resources import contents
from fastapi import APIRouter, Depends, Form, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from models import Doctor, User
from database import get_db
from schemas.doctor import DoctorCreate, DoctorOut
from dependencies import get_current_user
import os

router = APIRouter(prefix="/doutor", tags=["Médicos"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/", response_model=DoctorOut)
def create_doctor(
    data: DoctorCreate,
    db: Session = Depends(get_db),
):
    if not data.assinatura_base64:
        raise HTTPException(status_code=400, detail="Assinatura obrigatória")
    doctor = Doctor(
        nome=data.nome,
        crm=data.crm,
        uf=data.uf,
        uf_conselho=data.uf_conselho,
        assinatura_base64=data.assinatura_base64,
        user_id=data.user_id
    )
    db.add(doctor)
    db.commit()
    db.refresh(doctor)
    return doctor

@router.get("/", response_model=list[DoctorOut])
def list_doctors(db: Session = Depends(get_db)):
    return db.query(Doctor).all()

@router.get("/{doctor_id}", response_model=DoctorOut)
def get_doctor(doctor_id: int, db: Session = Depends(get_db)):
    doctor = db.query(Doctor).get(doctor_id)
    if not doctor:
        raise HTTPException(status_code=404, detail="Médico não encontrado")
    return doctor

