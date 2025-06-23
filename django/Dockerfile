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

# Criar diretório para logs e garantir permissão para appuser
RUN mkdir -p /var/log/django && chown -R appuser:appuser /var/log/django

# Criar usuário não-root e ajustar permissões
RUN useradd -m appuser && chown -R appuser /app
USER appuser

# Copiar script de inicialização e garantir permissão
COPY --chown=appuser:appuser script.sh /app/script.sh
RUN chmod +x /app/script.sh

EXPOSE 8000

ENTRYPOINT ["/app/script.sh"]

CMD ["gunicorn", "whatsapp_bot.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3", "--log-level", "info"]
