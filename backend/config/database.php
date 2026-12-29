<?php
require_once __DIR__ . '/config.php';

function db_connect(string $name): PDO
{
    $dsn = sprintf('mysql:host=%s;port=%s;charset=utf8mb4', env('DB_HOST', '127.0.0.1'), env('DB_PORT', '3306'));
    if ($name !== '') {
        $dsn .= ";dbname=$name";
    }
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];
    // Cloud databases accept encrypted connections only
    if (env('DB_SSL') === '1') {
        $options[PDO::MYSQL_ATTR_SSL_CA] = '/etc/ssl/certs/ca-certificates.crt';
    }
    $pdo = new PDO($dsn, env('DB_USER'), env('DB_PASS'), $options);
    $pdo->prepare('SET time_zone = ?')->execute([APP_TIMEZONE_OFFSET]);
    return $pdo;
}

function db(): PDO
{
    static $pdo = null;
    return $pdo ??= db_connect(env('DB_NAME'));
}
