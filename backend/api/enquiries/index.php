<?php
// The list on the Enquiries page, or one enquiry with its full message (?id=).
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/enquiries.php';

require_method('GET');
require_permission('enquiries');

if (isset($_GET['id'])) {
    $stmt = db()->prepare('SELECT * FROM enquiries WHERE id = ?');
    $stmt->execute([(int) $_GET['id']]);
    $enquiry = $stmt->fetch() ?: fail('This enquiry no longer exists.', 404);
    json_response(['success' => true, 'enquiry' => $enquiry]);
}

$perPage = 10;
$filter = enquiry_filters($_GET);
$count = db()->prepare("SELECT COUNT(*) FROM enquiries {$filter['clause']}");
$count->execute($filter['params']);
$total = (int) $count->fetchColumn();
$page = min(max(1, (int) ($_GET['page'] ?? 1)), max(1, (int) ceil($total / $perPage)));
$offset = ($page - 1) * $perPage;
$stmt = db()->prepare("SELECT id, full_name, company_name, email, phone, service, status, created_at
    FROM enquiries {$filter['clause']} ORDER BY created_at DESC, id DESC LIMIT $perPage OFFSET $offset");
$stmt->execute($filter['params']);

json_response(['success' => true, 'items' => $stmt->fetchAll(), 'total' => $total, 'page' => $page, 'per_page' => $perPage]);
