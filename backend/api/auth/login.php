<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/rate_limit.php';

require_method('POST');
$input = json_input();
$identifier = trim((string) ($input['username'] ?? '')); // username or email
$password = (string) ($input['password'] ?? '');

if ($identifier === '' || $password === '') {
    fail('Enter your username and password', 422);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$key = mb_substr(mb_strtolower($identifier), 0, 190);

if (login_is_blocked($ip, $key)) {
    fail('Too many failed attempts. Please wait 15 minutes and try again.', 429);
}

$stmt = db()->prepare("SELECT id, username, email, full_name, role, time_format, password_hash FROM admins WHERE (username = ? OR email = ?) AND status = 'active' LIMIT 1");
$stmt->execute([$identifier, $identifier]);
$admin = $stmt->fetch();

// Verify against a dummy hash when there is no such user, so timing gives nothing away.
$hash = $admin['password_hash'] ?? '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
if (!password_verify($password, $hash) || !$admin) {
    record_failed_login($ip, $key);
    fail('Invalid username or password', 401);
}

clear_failed_logins($ip, $key);
session_regenerate_id(true);
$_SESSION['admin_id'] = $admin['id'];
unset($admin['password_hash']);
$admin['permissions'] = permissions_for((int) $admin['id']);

json_response(['success' => true, 'admin' => $admin]);
