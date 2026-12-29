# One container serves the website, the admin panel and the PHP API.
FROM node:22-alpine AS web
WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN VITE_API_BASE_URL= npm run build

FROM composer:2 AS vendor
WORKDIR /app
COPY backend/composer.json backend/composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --ignore-platform-reqs

FROM php:8.2-apache
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates libpng-dev libjpeg62-turbo-dev libwebp-dev libzip-dev \
    && docker-php-ext-configure gd --with-jpeg --with-webp \
    && docker-php-ext-install -j"$(nproc)" pdo_mysql gd zip \
    && a2enmod rewrite \
    && sed -i 's/AllowOverride None/AllowOverride All/g' /etc/apache2/apache2.conf \
    && rm -rf /var/lib/apt/lists/*
RUN printf 'upload_max_filesize=8M\npost_max_size=12M\nexpose_php=Off\n' > /usr/local/etc/php/conf.d/site.ini
COPY backend/api /var/www/html/api
COPY backend/config /var/www/html/config
COPY backend/includes /var/www/html/includes
COPY backend/media /var/www/html/media
COPY --from=vendor /app/vendor /var/www/html/vendor
COPY --from=web /app/dist /var/www/html
COPY deploy/htaccess /var/www/html/.htaccess
COPY deploy/setup-database.php /var/www/setup-database.php
COPY deploy/deploy.sql /var/www/deploy.sql
COPY backend/database/update_part7a.sql backend/database/update_part7b.sql backend/database/update_part7c.sql backend/database/update_part7d.sql backend/database/update_part7e.sql /var/www/
COPY deploy/start.sh /usr/local/bin/start-site
RUN chown -R www-data:www-data /var/www/html/media && chmod +x /usr/local/bin/start-site
CMD ["start-site"]
