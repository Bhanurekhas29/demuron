<?php
function json_response(array $data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(string $message, int $status = 400): void
{
    json_response(['success' => false, 'message' => $message], $status);
}

function require_method(string $method): void
{
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        header('Allow: ' . $method);
        fail('Method not allowed', 405);
    }
}

function json_input(): array
{
    // Requiring JSON means other sites cannot post here with a plain HTML form.
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
        fail('Expected a JSON request', 415);
    }
    $data = json_decode(file_get_contents('php://input'), true);
    return is_array($data) ? $data : [];
}

// Uploads arrive as multipart forms; this custom header cannot be sent cross-site without CORS approval.
function require_app_request(): void
{
    if (($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'XMLHttpRequest') {
        fail('Request not allowed', 403);
    }
}

// Trimmed text input, limited to $max characters.
function text_value(array $input, string $key, int $max): string
{
    $value = $input[$key] ?? '';
    return is_string($value) ? mb_substr(trim($value), 0, $max) : '';
}

// A page on this site such as /contact-us, or a full http(s) address.
function is_valid_link(string $link): bool
{
    return preg_match('#^/(?!/)[^\s\\\\]*$#', $link)
        || (preg_match('#^https?://#i', $link) && filter_var($link, FILTER_VALIDATE_URL));
}
