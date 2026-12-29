<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/users.php';

require_method('POST');
$me = require_super_admin();
$input = json_input();

$id = (int) ($input['id'] ?? 0);
$fullName = text_value($input, 'full_name', 100);
$username = text_value($input, 'username', 60);
$email = text_value($input, 'email', 190);
$mobile = text_value($input, 'mobile', 20);
$password = (string) ($input['password'] ?? '');
$confirm = (string) ($input['confirm_password'] ?? '');
$role = ($input['role'] ?? '') === 'Super Admin' ? 'Super Admin' : 'Custom';
$status = ($input['status'] ?? '') === 'inactive' ? 'inactive' : 'active';

$errors = [];
if ($fullName === '') $errors['full_name'] = 'Enter the full name';
if (!preg_match('/^[A-Za-z0-9._-]{3,60}$/', $username)) $errors['username'] = '3 or more letters, numbers, dots, dashes or underscores';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/@[^@]+\.[^@.]{2,}$/', $email)) $errors['email'] = 'Enter a valid email address';
if ($mobile !== '') {
    $digits = preg_replace('/\D/', '', $mobile);
    if (!preg_match('/^\+?[0-9 -]+$/', $mobile) || strlen($digits) < 10 || strlen($digits) > 15) {
        $errors['mobile'] = 'Use 10 to 15 digits, for example +971 50 123 4567';
    }
}
if (!$id || $password !== '' || $confirm !== '') {
    if ($rules = password_rule_errors($password)) $errors['password'] = 'Password needs: ' . implode(', ', $rules);
    if ($password !== $confirm) $errors['confirm_password'] = 'Passwords do not match';
}
foreach (['username' => $username, 'email' => $email] as $column => $value) {
    $stmt = db()->prepare("SELECT id FROM admins WHERE $column = ? AND id <> ?");
    $stmt->execute([$value, $id]);
    if ($stmt->fetch() && empty($errors[$column])) $errors[$column] = "This $column is already used";
}
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

db()->beginTransaction();
if ($id) {
    $stmt = db()->prepare('SELECT id FROM admins WHERE id = ? FOR UPDATE');
    $stmt->execute([$id]);
    if (!$stmt->fetch()) fail('User not found', 404);
    if ($id === (int) $me['id'] && $status === 'inactive') fail('You cannot deactivate yourself', 422);
    if (($role !== 'Super Admin' || $status !== 'active') && is_last_super_admin($id)) {
        fail('This is the last active Super Admin, so its access cannot be lowered', 422);
    }
    db()->prepare('UPDATE admins SET full_name = ?, username = ?, email = ?, mobile = ?, role = ?, status = ? WHERE id = ?')
        ->execute([$fullName, $username, $email, $mobile ?: null, $role, $status, $id]);
    if ($password !== '') {
        db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')->execute([password_hash($password, PASSWORD_BCRYPT), $id]);
    }
} else {
    db()->prepare('INSERT INTO admins (full_name, username, email, mobile, role, status, password_hash) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([$fullName, $username, $email, $mobile ?: null, $role, $status, password_hash($password, PASSWORD_BCRYPT)]);
    $id = (int) db()->lastInsertId();
}

db()->prepare('DELETE FROM user_permissions WHERE user_id = ?')->execute([$id]);
if ($role === 'Custom') {
    $insert = db()->prepare('INSERT INTO user_permissions (user_id, page_key, can_view, can_add, can_edit, can_delete) VALUES (?, ?, ?, ?, ?, ?)');
    foreach (PAGE_ACTIONS as $page => $allowed) {
        $given = is_array($input['permissions'][$page] ?? null) ? $input['permissions'][$page] : [];
        $flags = [];
        foreach (ALL_ACTIONS as $action) {
            $flags[$action] = in_array($action, $allowed, true) && !empty($given[$action]);
        }
        $flags['view'] = $flags['view'] || $flags['add'] || $flags['edit'] || $flags['delete'];
        if ($flags['view'] && $page !== 'dashboard') {
            $insert->execute([$id, $page, 1, (int) $flags['add'], (int) $flags['edit'], (int) $flags['delete']]);
        }
    }
}
db()->commit();

json_response(['success' => true, 'message' => 'User saved']);
