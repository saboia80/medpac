from pydantic import BaseModel

class LoginInput(BaseModel):
    email: str
    senha: str

class RegisterInput(BaseModel):
    email: str
    senha: str
    is_doctor: bool = False  # Defina como True se for um médico
