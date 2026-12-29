<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/users.php';

require_method('POST');
$me = require_super_admin();
$input = json_input();
$id = (int) ($input['id'] ?? 0);
$status = ($input['status'] ?? '') === 'active' ? 'active' : 'inactive';

if ($status === 'inactive' && $id === (int) $me['id']) {
    fail('You cannot deactivate yourself', 422);
}
db()->beginTransaction();
if ($status === 'inactive' && is_last_super_admin($id)) {
    fail('The last active Super Admin cannot be deactivated', 422);
}
db()->prepare('UPDATE admins SET status = ? WHERE id = ?')->execute([$status, $id]);
db()->commit();

json_response(['success' => true, 'message' => $status === 'active' ? 'User activated' : 'User deactivated']);
