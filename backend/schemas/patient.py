from pydantic import BaseModel

class PatientCreate(BaseModel):
    name: str
    age: int
    convenio: str
    endereco: str
    cep: str
    telefone: str
    email: str
    user_id: int

class PatientOut(PatientCreate):
    id: int
    class Config:
        orm_mode = True
