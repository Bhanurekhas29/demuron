<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
require_permission('enquiries', 'edit');
$input = json_input();

if (($input['all'] ?? false) === true) {
    db()->exec("UPDATE enquiries SET status = 'read', read_at = NOW() WHERE status = 'unread' AND archived_at IS NULL");
} else {
    $id = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);
    if (!$id) {
        fail('Missing enquiry', 422);
    }
    db()->prepare("UPDATE enquiries SET status = 'read', read_at = NOW() WHERE id = ? AND status = 'unread'")
        ->execute([$id]);
}

json_response(['success' => true]);
