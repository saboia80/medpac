FROM python:3.11-slim

WORKDIR /app

# Instala dependências do sistema (opcional, mas recomendado para psycopg2)
RUN apt-get update && apt-get install -y gcc libpq-dev

# Copia os arquivos de dependências
COPY requirements.txt .

# Instala as dependências Python
RUN pip install --no-cache-dir -r requirements.txt

# Copia o restante do código
COPY . .

# Comando padrão (pode ser sobrescrito pelo docker-compose)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]