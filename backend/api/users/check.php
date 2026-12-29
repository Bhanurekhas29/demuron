<?php
// Is this username or email free? Asked while the Add or Edit user form is being filled in.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST'); // a POST keeps email addresses out of server logs
require_super_admin();
$input = json_input();

$column = ($input['field'] ?? '') === 'email' ? 'email' : 'username';
$stmt = db()->prepare("SELECT id FROM admins WHERE $column = ? AND id <> ?");
$stmt->execute([text_value($input, 'value', 190), (int) ($input['id'] ?? 0)]);

json_response(['success' => true, 'available' => !$stmt->fetch()]);
