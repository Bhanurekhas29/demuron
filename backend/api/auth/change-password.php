<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/rate_limit.php';

require_method('POST');
$admin = require_admin();
$input = json_input();
$current = (string) ($input['current_password'] ?? '');
$new = (string) ($input['new_password'] ?? '');
$confirm = (string) ($input['confirm_password'] ?? '');

$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$key = 'password-change:' . $admin['id'];
if (login_is_blocked($ip, $key)) {
    fail('Too many failed attempts. Please wait 15 minutes and try again.', 429);
}

$stmt = db()->prepare('SELECT password_hash FROM admins WHERE id = ?');
$stmt->execute([$admin['id']]);
if (!password_verify($current, (string) $stmt->fetchColumn())) {
    record_failed_login($ip, $key);
    fail('Current password is incorrect', 422);
}
if ($errors = password_rule_errors($new)) {
    fail('New password needs: ' . implode(', ', $errors), 422);
}
if ($new !== $confirm) {
    fail('New password and confirmation do not match', 422);
}
if ($new === $current) {
    fail('Choose a password different from the current one', 422);
}

db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')
    ->execute([password_hash($new, PASSWORD_BCRYPT), $admin['id']]);
clear_failed_logins($ip, $key);
session_regenerate_id(true);

json_response(['success' => true, 'message' => 'Password changed']);
