FROM php:8.2-fpm

# Instala extensões necessárias (ajuste conforme seu projeto)
RUN apt-get update && apt-get install -y \
    zip unzip curl libzip-dev libonig-dev libxml2-dev \
    && docker-php-ext-install pdo pdo_mysql zip

WORKDIR /var/www/html

# Instala Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copia o código do projeto
COPY . .

# Instala dependências do PHP (se houver composer.json)
RUN [ -f composer.json ] && composer install || echo "No composer.json found"

EXPOSE 9000
CMD ["php-fpm"]
