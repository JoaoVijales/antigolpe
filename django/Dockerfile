FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /app

RUN apt-get update && \
    apt-get install -y --no-install-recommends build-essential libpq-dev && \
    rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt && \
    pip install --no-cache-dir gunicorn

COPY . .

# Criação de usuário não-root
RUN useradd -m appuser

# Criação do diretório de logs com permissão para appuser
RUN mkdir -p /var/log/django && chown -R appuser:appuser /var/log/django

# Criação do diretório de arquivos estáticos com permissão para appuser
RUN mkdir -p /data/staticfiles && chown -R appuser:appuser /data/staticfiles

# Ajustar permissões da aplicação para o appuser
RUN chown -R appuser /app

USER appuser

# Copiar e preparar script.sh
COPY --chown=appuser:appuser script.sh /app/script.sh
RUN chmod +x /app/script.sh

EXPOSE 8000

ENTRYPOINT ["/app/script.sh"]

CMD ["gunicorn", "whatsapp_bot.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3", "--log-level", "info"]
