from pydantic import BaseModel
from typing import Optional

class DoctorCreate(BaseModel):
    nome: str
    crm: str
    uf: str
    uf_conselho: str
    assinatura_base64: Optional[str]
    user_id: int 

class DoctorOut(BaseModel):
    id: int
    nome: str
    crm: str
    uf: str
    uf_conselho: str
    assinatura_base64: str
    
class DoctorOut(DoctorCreate):
    id: int

    class Config:
        orm_mode = True
