<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
require_permission('enquiries', 'edit');
$input = json_input();
$status = $input['status'] ?? '';
if (!in_array($status, ['read', 'unread'], true)) {
    fail('Unknown status', 422);
}
db()->prepare('UPDATE enquiries SET status = ?, read_at = ' . ($status === 'read' ? 'NOW()' : 'NULL') . ' WHERE id = ?')
    ->execute([$status, (int) ($input['id'] ?? 0)]);
json_response(['success' => true, 'message' => "Marked as $status"]);
