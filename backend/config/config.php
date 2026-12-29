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
    // A hosting service gives these as environment variables instead of a .env file
    $value = env_values()[$key] ?? (getenv($key) ?: '');
    return $value !== '' ? trim($value, '"') : $default;
}

// Behind the host's proxy: keep cookies HTTPS-only and rate limits per visitor
if (env('TRUST_PROXY') === '1') {
    if (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https') $_SERVER['HTTPS'] = 'on';
    $forwarded = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '');
    $visitor = trim($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $forwarded[0]);
    if (filter_var($visitor, FILTER_VALIDATE_IP)) $_SERVER['REMOTE_ADDR'] = $visitor;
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
