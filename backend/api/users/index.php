<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('GET');
require_super_admin();

$perPage = 10;
$page = max(1, (int) ($_GET['page'] ?? 1));
$where = [];
$params = [];

$q = mb_substr(trim((string) ($_GET['q'] ?? '')), 0, 100);
if ($q !== '') {
    $like = '%' . addcslashes($q, '\\%_') . '%';
    $where[] = '(full_name LIKE ? OR username LIKE ? OR email LIKE ? OR mobile LIKE ?)';
    array_push($params, $like, $like, $like, $like);
}
if (in_array($_GET['status'] ?? '', ['active', 'inactive'], true)) {
    $where[] = 'status = ?';
    $params[] = $_GET['status'];
}
$clause = $where ? 'WHERE ' . implode(' AND ', $where) : '';

$count = db()->prepare("SELECT COUNT(*) FROM admins $clause");
$count->execute($params);
$total = (int) $count->fetchColumn();
$page = min($page, max(1, (int) ceil($total / $perPage)));
$offset = ($page - 1) * $perPage;

$stmt = db()->prepare("SELECT id, full_name, username, email, mobile, role, status FROM admins $clause ORDER BY id LIMIT $perPage OFFSET $offset");
$stmt->execute($params);
$users = $stmt->fetchAll();
foreach ($users as &$user) {
    $user['permissions'] = (object) permissions_for((int) $user['id']);
}

json_response(['success' => true, 'users' => $users, 'total' => $total, 'page' => $page, 'per_page' => $perPage]);
