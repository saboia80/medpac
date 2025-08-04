from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from jose import JWTError, jwt

from models import Doctor  # ou User, se você tiver uma base genérica
from database import get_db

# Define onde o token será lido
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# Sua chave secreta e algoritmo devem ser os mesmos usados ao criar o token
SECRET_KEY = "sua_chave_secreta"
ALGORITHM = "HS256"

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> Doctor:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Não foi possível validar credenciais",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: int = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = db.query(Doctor).filter(Doctor.id == user_id).first()
    if user is None:
        raise credentials_exception
    return user
