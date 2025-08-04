from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from schemas.auth import LoginInput, RegisterInput
from models import User
from database import get_db
from utils import verify_password, create_token, hash_password
from schemas.user import Token
from fastapi import Body

router = APIRouter(tags=["Auth"], prefix="")
@router.post("/login", response_model=Token)
def login(data: LoginInput = Body(...), db: Session = Depends(get_db)):
    user = db.query(User).first()
    if not user or not verify_password(data.senha, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciais inválidas"
        )
    # Monte as informações que você realmente quer colocar no token
    token_data = {
        "sub": str(user.id), # subject → identificador único
        "email": user.email  # (opcional)
    }
    token = create_token(token_data)   # agora é um dict
    return {"access_token": token, "token_type": "bearer"}


@router.post("/register")
def register(data: RegisterInput = Body(...), db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == data.email).first()
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Usuário já existe")
    
    new_user = User(
        email=data.email,
        hashed_password=hash_password(data.senha),
        is_doctor=data.is_doctor  # Defina como True se for um médico
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return new_user
