<?php
// One search endpoint. Add a new group here as each module is built.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('GET');
$admin = require_admin();

$q = mb_substr(trim((string) ($_GET['q'] ?? '')), 0, 100);
$groups = [];

if (mb_strlen($q) >= 2 && can($admin, 'enquiries')) {
    $like = '%' . addcslashes($q, '\\%_') . '%';
    $columns = ['full_name', 'company_name', 'email', 'phone', 'service', 'project_location', 'message'];
    $where = implode(' OR ', array_map(fn ($column) => "$column LIKE ?", $columns));
    $stmt = db()->prepare("SELECT id, full_name, company_name, service FROM enquiries WHERE $where ORDER BY created_at DESC LIMIT 6");
    $stmt->execute(array_fill(0, count($columns), $like));

    $items = array_map(fn ($row) => [
        'id' => $row['id'],
        'title' => $row['full_name'] . ' · ' . $row['company_name'],
        'subtitle' => $row['service'],
        'route' => '/admin/enquiries?id=' . $row['id'],
    ], $stmt->fetchAll());

    if ($items) {
        $groups[] = ['module' => 'Enquiries', 'items' => $items];
    }
}

json_response(['success' => true, 'groups' => $groups]);
