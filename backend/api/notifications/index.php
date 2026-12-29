<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('GET');
require_permission('enquiries');
session_write_close(); // polled often; do not hold the session lock

$count = (int) db()->query("SELECT COUNT(*) FROM enquiries WHERE status = 'unread' AND archived_at IS NULL")->fetchColumn();
$items = db()->query(
    "SELECT id, full_name AS name, LEFT(message, 90) AS message, created_at
       FROM enquiries WHERE status = 'unread' AND archived_at IS NULL ORDER BY created_at DESC, id DESC LIMIT 8"
)->fetchAll();

json_response(['success' => true, 'count' => $count, 'items' => $items]);
