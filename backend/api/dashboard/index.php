<?php
// Figures for the admin dashboard. Enquiry data goes only to users who may view enquiries.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('GET');
$admin = require_admin();
session_write_close();

$projects = db()->query(
    "SELECT COUNT(*) AS total, COALESCE(SUM(featured), 0) AS featured FROM page_cards WHERE page = 'projects' AND visible = 1"
)->fetch();
$data = ['success' => true, 'projects' => ['total' => (int) $projects['total'], 'featured' => (int) $projects['featured']]];

if (can($admin, 'enquiries')) {
    $one = fn(string $sql) => db()->query($sql)->fetchColumn();
    // Counts include archived enquiries (they were still received); "new" is the inbox only.
    $first = new DateTimeImmutable('first day of this month midnight');
    $perMonth = db()->prepare("SELECT DATE_FORMAT(created_at, '%Y-%m') AS month, COUNT(*) FROM enquiries WHERE created_at >= ? GROUP BY month");
    $perMonth->execute([$first->modify('-5 months')->format('Y-m-d H:i:s')]);
    $counts = $perMonth->fetchAll(PDO::FETCH_KEY_PAIR);
    $months = [];
    for ($back = 5; $back >= 0; $back--) {
        $month = $first->modify("-$back months");
        $months[] = ['label' => $month->format('M'), 'name' => $month->format('F Y'), 'count' => (int) ($counts[$month->format('Y-m')] ?? 0)];
    }
    $data['enquiries'] = [
        'new' => (int) $one("SELECT COUNT(*) FROM enquiries WHERE status = 'unread' AND archived_at IS NULL"),
        'total' => (int) $one('SELECT COUNT(*) FROM enquiries'),
        'since' => $one("SELECT DATE_FORMAT(MIN(created_at), '%M %Y') FROM enquiries"),
        'months' => $months,
        'services' => db()->query('SELECT service AS name, COUNT(*) AS count FROM enquiries GROUP BY service ORDER BY count DESC, service LIMIT 5')->fetchAll(),
        'latest' => db()->query(
            'SELECT id, full_name AS name, service, status, created_at FROM enquiries WHERE archived_at IS NULL ORDER BY created_at DESC, id DESC LIMIT 4'
        )->fetchAll(),
    ];
}

json_response($data);
