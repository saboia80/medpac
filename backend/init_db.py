# backend/init_db.py

from database import Base, engine
import models  # importante para registrar todos os modelos definidos

def init():
    print("Criando tabelas no banco de dados...")
    Base.metadata.create_all(bind=engine)
    print("Tabelas criadas com sucesso!")

if __name__ == "__main__":
    init()
