#!/bin/sh
set -e  # faz o script parar se algum comando falhar

echo "Running makemigrations..."
python manage.py makemigrations

echo "Running migrate..."
python manage.py migrate --noinput


echo "Running collectstatic..."
chown -R 1000:1000 ./staticfiles
chmod -R u+rwX ./staticfiles
python manage.py collectstatic --noinput

echo "Starting application..."
exec "$@"
