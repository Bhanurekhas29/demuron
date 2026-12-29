<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
$admin = require_admin();
$format = (string) (json_input()['time_format'] ?? '');

if (!in_array($format, ['12', '24'], true)) {
    fail('Unknown time format', 422);
}
db()->prepare('UPDATE admins SET time_format = ? WHERE id = ?')->execute([$format, $admin['id']]);

json_response(['success' => true]);
