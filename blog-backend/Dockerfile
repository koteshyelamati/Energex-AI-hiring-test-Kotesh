FROM php:8.2-cli

# Install required PHP extensions
RUN docker-php-ext-install pdo pdo_mysql

# Set working directory inside container
WORKDIR /var/www/html

# Copy app files
COPY . .

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
RUN composer install --no-dev --optimize-autoloader

# Expose port 8000
EXPOSE 8000

# Start PHP's built-in server from public/
CMD sh -c "php artisan migrate --force && php -S 0.0.0.0:8000 -t public"
