<?php
// Local development only (php -S). The built-in server ignores .htaccess,
// so only API scripts and uploaded images are allowed through.
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$isApi = preg_match('#^/api/[A-Za-z0-9_\-/]+\.php$#', $path);
$isMedia = preg_match('#^/media/[A-Za-z0-9_\-/]+\.(png|jpe?g|webp|gif)$#i', $path);

if (($isApi || $isMedia) && is_file(__DIR__ . $path)) {
    return false;
}

http_response_code(404);
header('Content-Type: application/json');
echo json_encode(['success' => false, 'message' => 'Not found']);
