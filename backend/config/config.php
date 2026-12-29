<?php
// Loads backend/.env and defines the site constants.
function env_values(): array
{
    static $values = null;
    if ($values === null) {
        $file = dirname(__DIR__) . '/.env';
        $values = is_file($file) ? parse_ini_file($file, false, INI_SCANNER_RAW) : [];
    }
    return $values ?: [];
}

function env(string $key, string $default = ''): string
{
    $value = env_values()[$key] ?? '';
    return $value !== '' ? trim($value, '"') : $default;
}

define('SITE_NAME', 'Demuron');
define('APP_ENV', env('APP_ENV', 'production'));
define('FRONTEND_ORIGINS', array_map('trim', explode(',', env('FRONTEND_ORIGINS'))));

define('APP_TIMEZONE', 'Asia/Dubai');
define('APP_TIMEZONE_OFFSET', '+04:00'); // Dubai has no daylight saving
define('DATE_FORMAT', 'd/m/Y');
define('TIME_FORMAT', 'h:i A'); // 12-hour; 24-hour is 'H:i'

define('MEDIA_DIR', dirname(__DIR__) . '/media');

date_default_timezone_set(APP_TIMEZONE);
