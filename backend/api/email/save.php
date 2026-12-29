<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/mailer.php';

require_method('POST');
require_super_admin();
$input = json_input();
$old = email_settings();

$provider = in_array($input['provider'] ?? '', ['hostinger', 'other'], true) ? $input['provider'] : 'gmail';
$host = text_value($input, 'smtp_host', 190);
$port = (int) ($input['smtp_port'] ?? 0);
$encryption = ($input['encryption'] ?? '') === 'ssl' ? 'ssl' : 'tls';
$password = (string) ($input['password'] ?? '');
$values = [];
foreach (['email_id', 'from_name', 'from_email', 'reply_to', 'notify_to'] as $field) {
    $values[$field] = text_value($input, $field, 190);
}

$errors = [];
foreach (['email_id', 'from_email', 'reply_to', 'notify_to'] as $field) {
    if ($values[$field] !== '' && !filter_var($values[$field], FILTER_VALIDATE_EMAIL)) $errors[$field] = 'Enter a valid email address';
}
if ($host !== '' && !preg_match('/^[A-Za-z0-9.-]+$/', $host)) $errors['smtp_host'] = 'Enter a server name such as smtp.gmail.com';
if ($port < 1 || $port > 65535) $errors['smtp_port'] = 'Enter a port number';
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

$stored = $password !== '' ? encrypt_secret($password) : $old['password_enc'];
db()->prepare('REPLACE INTO email_settings (id, provider, smtp_host, smtp_port, encryption, email_id, password_enc, from_name, from_email, reply_to, notify_to) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    ->execute([$provider, $host, $port, $encryption, $values['email_id'], $stored,
        $values['from_name'], $values['from_email'], $values['reply_to'], $values['notify_to']]);

json_response(['success' => true, 'message' => 'Email settings saved']);
